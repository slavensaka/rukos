const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const STORAGE_BASE = `${supabaseUrl}/storage/v1/object/public/project-images`;
const BUCKET_NAME = 'project-images';

async function fixProjectUrls(slug) {
  console.log(`\n=== Fixing ${slug} Image URLs ===\n`);

  // Get project from database
  const { data: project, error } = await supabase
    .from('Project')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching project:', error);
    return;
  }

  // Check if project has legacy URLs
  const hasLegacyUrls =
    (project.coverImage && project.coverImage.startsWith('/projects/')) ||
    (project.media && project.media.some(url => url.startsWith('/projects/'))) ||
    (project.contentBlocks && project.contentBlocks.some(b => b.type === 'image' && b.content && b.content.startsWith('/projects/')));

  if (!hasLegacyUrls) {
    console.log('✓ All URLs already point to Supabase Storage - no changes needed');
    return;
  }

  // Check if images exist in Storage
  const { data: files, error: storageError } = await supabase.storage
    .from(BUCKET_NAME)
    .list(`${slug}/slike`, {
      limit: 100,
      offset: 0,
    });

  if (storageError) {
    console.error('Error checking storage:', storageError);
    return;
  }

  if (files.length === 0) {
    console.error(`❌ No images found in storage at ${slug}/slike/`);
    console.error('   Images need to be uploaded to Supabase Storage first!');
    return;
  }

  console.log(`✓ Found ${files.length} images in storage\n`);

  const updates = {};
  let changeCount = 0;

  // Fix coverImage
  if (project.coverImage && project.coverImage.startsWith('/projects/')) {
    const filename = project.coverImage.split('/').pop();
    const newUrl = `${STORAGE_BASE}/${slug}/slike/${filename}`;
    console.log('Cover Image:');
    console.log(`  OLD: ${project.coverImage}`);
    console.log(`  NEW: ${newUrl}`);
    updates.coverImage = newUrl;
    changeCount++;
  }

  // Fix media array
  if (project.media && Array.isArray(project.media)) {
    const newMedia = project.media.map(url => {
      if (url.startsWith('/projects/')) {
        const filename = url.split('/').pop();
        return `${STORAGE_BASE}/${slug}/slike/${filename}`;
      }
      return url;
    });

    const mediaChanges = project.media.filter((url, i) => url !== newMedia[i]);
    if (mediaChanges.length > 0) {
      console.log(`\nMedia Array (${mediaChanges.length} changes):`);
      project.media.forEach((oldUrl, i) => {
        if (oldUrl !== newMedia[i]) {
          console.log(`  [${i}]: ${oldUrl.split('/').pop()} → Supabase Storage`);
          changeCount++;
        }
      });
      updates.media = newMedia;
    }
  }

  // Fix contentBlocks
  if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
    const newBlocks = project.contentBlocks.map(block => {
      if (block.type === 'image' && block.content && block.content.startsWith('/projects/')) {
        const filename = block.content.split('/').pop();
        return {
          ...block,
          content: `${STORAGE_BASE}/${slug}/slike/${filename}`
        };
      }
      return block;
    });

    const blockChanges = project.contentBlocks.filter((block, i) =>
      block.type === 'image' && block.content !== newBlocks[i].content
    );

    if (blockChanges.length > 0) {
      console.log(`\nContent Blocks (${blockChanges.length} changes):`);
      project.contentBlocks.forEach((block, i) => {
        if (block.type === 'image' && block.content !== newBlocks[i].content) {
          console.log(`  Block #${i + 1}: ${block.content.split('/').pop()} → Supabase Storage`);
          changeCount++;
        }
      });
      updates.contentBlocks = newBlocks;
    }
  }

  // Update database
  console.log(`\nTotal changes: ${changeCount}`);
  console.log('Updating database...');

  const { error: updateError } = await supabase
    .from('Project')
    .update(updates)
    .eq('id', project.id);

  if (updateError) {
    console.error('✗ Failed:', updateError.message);
  } else {
    console.log(`✓ Successfully updated ${slug}!`);
  }
}

async function main() {
  const slugs = process.argv.slice(2);

  if (slugs.length === 0) {
    console.log('Usage: node fix-project-urls.js <slug1> [slug2] [slug3] ...');
    console.log('Example: node fix-project-urls.js sapat-dunava pitroid');
    return;
  }

  for (const slug of slugs) {
    await fixProjectUrls(slug);
  }

  console.log('\n=== Done ===');
}

main().catch(console.error);
