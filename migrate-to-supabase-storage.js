const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';
const PROJECTS_DIR = './public/projects';

async function createBucket() {
  console.log('1. Checking if bucket exists...\n');

  const { data: buckets, error: listError } = await supabase.storage.listBuckets();

  if (listError) {
    console.error('Error listing buckets:', listError);
    return false;
  }

  const bucketExists = buckets.some(b => b.name === BUCKET_NAME);

  if (bucketExists) {
    console.log(`✓ Bucket "${BUCKET_NAME}" already exists\n`);
    return true;
  }

  console.log(`Creating bucket "${BUCKET_NAME}"...`);

  const { data, error } = await supabase.storage.createBucket(BUCKET_NAME, {
    public: true,
    fileSizeLimit: 10485760, // 10MB
    allowedMimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/webm']
  });

  if (error) {
    console.error('Error creating bucket:', error);
    return false;
  }

  console.log(`✓ Bucket "${BUCKET_NAME}" created successfully\n`);
  return true;
}

async function uploadFile(filePath, storagePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const contentType = getContentType(filePath);

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, fileBuffer, {
      contentType,
      upsert: true,
      cacheControl: '31536000' // 1 year
    });

  if (error) {
    throw error;
  }

  return data;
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
  return types[ext] || 'application/octet-stream';
}

async function walkDirectory(dir, baseDir = dir) {
  const files = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...await walkDirectory(fullPath, baseDir));
    } else if (stat.isFile()) {
      // Skip backup files
      if (!item.endsWith('.backup')) {
        const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
        files.push({
          fullPath,
          relativePath
        });
      }
    }
  }

  return files;
}

async function uploadAllImages() {
  console.log('2. Scanning for images...\n');

  if (!fs.existsSync(PROJECTS_DIR)) {
    console.error(`Directory ${PROJECTS_DIR} does not exist!`);
    return [];
  }

  const files = await walkDirectory(PROJECTS_DIR);
  console.log(`Found ${files.length} files to upload\n`);

  console.log('3. Uploading images to Supabase Storage...\n');

  const uploadedFiles = [];
  let successCount = 0;
  let errorCount = 0;

  for (const file of files) {
    try {
      const storagePath = file.relativePath;
      const fileSizeMB = (fs.statSync(file.fullPath).size / 1024 / 1024).toFixed(2);

      await uploadFile(file.fullPath, storagePath);

      const publicUrl = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(storagePath).data.publicUrl;

      console.log(`✓ ${storagePath} (${fileSizeMB}MB)`);

      uploadedFiles.push({
        path: storagePath,
        url: publicUrl
      });

      successCount++;
    } catch (error) {
      console.error(`✗ ${file.relativePath}: ${error.message}`);
      errorCount++;
    }
  }

  console.log(`\n4. Upload complete!`);
  console.log(`   Success: ${successCount}`);
  console.log(`   Errors: ${errorCount}`);
  console.log(`   Total: ${files.length}\n`);

  return uploadedFiles;
}

async function updateDatabaseUrls(uploadedFiles) {
  console.log('5. Updating database URLs...\n');

  // Get all projects
  const { data: projects, error: fetchError } = await supabase
    .from('Project')
    .select('*');

  if (fetchError) {
    console.error('Error fetching projects:', fetchError);
    return;
  }

  console.log(`Found ${projects.length} projects in database\n`);

  for (const project of projects) {
    let updated = false;
    const updates = {};

    // Update coverImage
    if (project.coverImage && project.coverImage.startsWith('/projects/')) {
      const matchingFile = uploadedFiles.find(f =>
        project.coverImage === `/projects/${f.path}` ||
        project.coverImage === `/${f.path}`
      );

      if (matchingFile) {
        updates.coverImage = matchingFile.url;
        updated = true;
      }
    }

    // Update media array
    if (project.media && Array.isArray(project.media)) {
      const updatedMedia = project.media.map(mediaUrl => {
        if (mediaUrl.startsWith('/projects/')) {
          const matchingFile = uploadedFiles.find(f =>
            mediaUrl === `/projects/${f.path}` ||
            mediaUrl === `/${f.path}`
          );
          return matchingFile ? matchingFile.url : mediaUrl;
        }
        return mediaUrl;
      });

      if (JSON.stringify(updatedMedia) !== JSON.stringify(project.media)) {
        updates.media = updatedMedia;
        updated = true;
      }
    }

    // Update contentBlocks
    if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
      const updatedBlocks = project.contentBlocks.map(block => {
        if (block.type === 'image' && block.content.startsWith('/projects/')) {
          const matchingFile = uploadedFiles.find(f =>
            block.content === `/projects/${f.path}` ||
            block.content === `/${f.path}`
          );

          if (matchingFile) {
            return { ...block, content: matchingFile.url };
          }
        }
        return block;
      });

      if (JSON.stringify(updatedBlocks) !== JSON.stringify(project.contentBlocks)) {
        updates.contentBlocks = updatedBlocks;
        updated = true;
      }
    }

    // Perform update if needed
    if (updated) {
      const { error: updateError } = await supabase
        .from('Project')
        .update(updates)
        .eq('id', project.id);

      if (updateError) {
        console.error(`✗ Error updating project ${project.slug}:`, updateError);
      } else {
        console.log(`✓ Updated project: ${project.slug}`);
      }
    } else {
      console.log(`- No updates needed for: ${project.slug}`);
    }
  }

  console.log('\n6. Database update complete!\n');
}

async function main() {
  console.log('=== Supabase Storage Migration ===\n');
  console.log(`Supabase URL: ${supabaseUrl}`);
  console.log(`Bucket name: ${BUCKET_NAME}\n`);

  try {
    // Step 1: Create bucket
    const bucketReady = await createBucket();
    if (!bucketReady) {
      console.error('Failed to create/verify bucket');
      return;
    }

    // Step 2-4: Upload all images
    const uploadedFiles = await uploadAllImages();

    if (uploadedFiles.length === 0) {
      console.log('No files uploaded, skipping database update');
      return;
    }

    // Step 5-6: Update database URLs
    await updateDatabaseUrls(uploadedFiles);

    console.log('=== Migration Complete! ===\n');
    console.log('Next steps:');
    console.log('1. Test the images on your site');
    console.log('2. Update getImageUrl() helper to handle Supabase URLs');
    console.log('3. Remove CDN_COMMIT references from code\n');

  } catch (error) {
    console.error('Migration failed:', error);
  }
}

main();
