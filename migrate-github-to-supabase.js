const { createClient } = require('@supabase/supabase-js');
const https = require('https');
const fs = require('fs');
const path = require('path');

require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';
const CDN_COMMIT = 'de36bfe';
const CDN_BASE = `https://cdn.jsdelivr.net/gh/slavensaka/rukos@${CDN_COMMIT}/public/projects`;

async function ensureBucket() {
  console.log('1. Checking Supabase Storage bucket...\n');

  const { data: buckets, error } = await supabase.storage.listBuckets();

  if (error) {
    console.error('Error listing buckets:', error);
    return false;
  }

  const bucketExists = buckets.some(b => b.name === BUCKET_NAME);

  if (!bucketExists) {
    console.log('Creating bucket...');
    const { error: createError } = await supabase.storage.createBucket(BUCKET_NAME, {
      public: true,
      fileSizeLimit: 10485760, // 10MB
      allowedMimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/webm']
    });

    if (createError) {
      console.error('Error creating bucket:', createError);
      return false;
    }
  }

  console.log(`✓ Bucket "${BUCKET_NAME}" ready\n`);
  return true;
}

async function downloadFromCDN(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }

      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', reject);
    }).on('error', reject);
  });
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm'
  };
  return types[ext] || 'image/jpeg';
}

async function getAllProjectImages() {
  console.log('2. Scanning local project images...\n');

  const PROJECTS_DIR = './public/projects';
  const images = [];

  if (!fs.existsSync(PROJECTS_DIR)) {
    console.log('No local projects directory found. Will fetch from database URLs.');
    return [];
  }

  function walkDir(dir, baseDir = dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        walkDir(fullPath, baseDir);
      } else if (stat.isFile() && !file.endsWith('.backup')) {
        const relativePath = path.relative(PROJECTS_DIR, fullPath).replace(/\\/g, '/');
        images.push({
          localPath: fullPath,
          storagePath: relativePath,
          cdnUrl: `${CDN_BASE}/${relativePath}`
        });
      }
    }
  }

  walkDir(PROJECTS_DIR);
  console.log(`Found ${images.length} local images\n`);
  return images;
}

async function uploadToSupabase(imageBuffer, storagePath, contentType) {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, imageBuffer, {
      contentType,
      upsert: true,
      cacheControl: '31536000'
    });

  if (error) throw error;
  return data;
}

async function migrateImages() {
  console.log('3. Migrating images to Supabase Storage...\n');

  const images = await getAllProjectImages();

  if (images.length === 0) {
    console.log('No images found to migrate');
    return [];
  }

  const uploadedUrls = [];
  let successCount = 0;
  let errorCount = 0;

  for (const image of images) {
    try {
      // Read from local file
      const imageBuffer = fs.readFileSync(image.localPath);
      const contentType = getContentType(image.localPath);
      const fileSizeMB = (imageBuffer.length / 1024 / 1024).toFixed(2);

      await uploadToSupabase(imageBuffer, image.storagePath, contentType);

      const { data } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(image.storagePath);

      console.log(`✓ ${image.storagePath} (${fileSizeMB}MB)`);

      uploadedUrls.push({
        oldPath: `/projects/${image.storagePath}`,
        newUrl: data.publicUrl
      });

      successCount++;
    } catch (error) {
      console.error(`✗ ${image.storagePath}: ${error.message}`);
      errorCount++;
    }
  }

  console.log(`\n4. Upload summary:`);
  console.log(`   Success: ${successCount}`);
  console.log(`   Errors: ${errorCount}\n`);

  return uploadedUrls;
}

async function updateDatabase(uploadedUrls) {
  console.log('5. Updating database URLs...\n');

  const { data: projects, error } = await supabase
    .from('Project')
    .select('*');

  if (error) {
    console.error('Error fetching projects:', error);
    return;
  }

  console.log(`Found ${projects.length} projects\n`);

  for (const project of projects) {
    const updates = {};
    let hasUpdates = false;

    // Update coverImage
    if (project.coverImage && project.coverImage.startsWith('/projects/')) {
      const match = uploadedUrls.find(u => u.oldPath === project.coverImage);
      if (match) {
        updates.coverImage = match.newUrl;
        hasUpdates = true;
      }
    }

    // Update media array
    if (project.media && Array.isArray(project.media)) {
      const updatedMedia = project.media.map(url => {
        if (url.startsWith('/projects/')) {
          const match = uploadedUrls.find(u => u.oldPath === url);
          return match ? match.newUrl : url;
        }
        return url;
      });

      if (JSON.stringify(updatedMedia) !== JSON.stringify(project.media)) {
        updates.media = updatedMedia;
        hasUpdates = true;
      }
    }

    // Update contentBlocks
    if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
      const updatedBlocks = project.contentBlocks.map(block => {
        if (block.type === 'image' && block.content.startsWith('/projects/')) {
          const match = uploadedUrls.find(u => u.oldPath === block.content);
          return match ? { ...block, content: match.newUrl } : block;
        }
        return block;
      });

      if (JSON.stringify(updatedBlocks) !== JSON.stringify(project.contentBlocks)) {
        updates.contentBlocks = updatedBlocks;
        hasUpdates = true;
      }
    }

    if (hasUpdates) {
      const { error: updateError } = await supabase
        .from('Project')
        .update(updates)
        .eq('id', project.id);

      if (updateError) {
        console.error(`✗ ${project.slug}:`, updateError.message);
      } else {
        console.log(`✓ ${project.slug}`);
      }
    } else {
      console.log(`- ${project.slug} (no changes)`);
    }
  }

  console.log('\n6. Database update complete!\n');
}

async function main() {
  console.log('=== GitHub → Supabase Storage Migration ===\n');

  try {
    const bucketReady = await ensureBucket();
    if (!bucketReady) {
      console.error('Failed to setup bucket');
      return;
    }

    const uploadedUrls = await migrateImages();

    if (uploadedUrls.length === 0) {
      console.log('No images migrated');
      return;
    }

    await updateDatabase(uploadedUrls);

    console.log('=== Migration Complete! ===\n');
    console.log('Next steps:');
    console.log('1. Update getImageUrl() helper');
    console.log('2. Update admin CRUD for Supabase Storage uploads');
    console.log('3. Test on localhost and production\n');

  } catch (error) {
    console.error('Migration failed:', error);
  }
}

main();
