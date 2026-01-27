const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const STORAGE_BASE = `${supabaseUrl}/storage/v1/object/public/project-images`;

function convertLegacyUrl(legacyUrl) {
  if (!legacyUrl || !legacyUrl.startsWith('/projects/')) {
    return legacyUrl;
  }

  // Extract folder and filename from /projects/folder/filename.jpg
  const parts = legacyUrl.replace('/projects/', '').split('/');
  const folderName = parts[0];
  const filename = parts[parts.length - 1];

  // Convert to Supabase Storage URL: folder/slike/filename
  return `${STORAGE_BASE}/${folderName}/slike/${filename}`;
}

async function fixLegacyUrls(slug) {
  console.log(`\n=== Fixing ${slug} ===\n`);

  const { data: project, error } = await supabase
    .from('Project')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error:', error);
    return;
  }

  const updates = {};
  let changeCount = 0;

  // Fix coverImage
  if (project.coverImage && project.coverImage.startsWith('/projects/')) {
    const newUrl = convertLegacyUrl(project.coverImage);
    console.log('Cover Image:');
    console.log(`  OLD: ${project.coverImage}`);
    console.log(`  NEW: ${newUrl}`);
    updates.coverImage = newUrl;
    changeCount++;
  }

  // Fix media array
  if (project.media && Array.isArray(project.media)) {
    const newMedia = project.media.map(convertLegacyUrl);
    const mediaChanges = project.media.filter((url, i) => url !== newMedia[i]);

    if (mediaChanges.length > 0) {
      console.log(`\nMedia Array: ${mediaChanges.length} changes`);
      updates.media = newMedia;
      changeCount += mediaChanges.length;
    }
  }

  // Fix contentBlocks
  if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
    const newBlocks = project.contentBlocks.map(block => {
      if (block.type === 'image' && block.content) {
        return {
          ...block,
          content: convertLegacyUrl(block.content)
        };
      }
      return block;
    });

    const blockChanges = project.contentBlocks.filter((block, i) =>
      block.type === 'image' && block.content !== newBlocks[i].content
    );

    if (blockChanges.length > 0) {
      console.log(`Content Blocks: ${blockChanges.length} changes`);
      updates.contentBlocks = newBlocks;
      changeCount += blockChanges.length;
    }
  }

  if (changeCount === 0) {
    console.log('✓ No changes needed');
    return;
  }

  // Update database
  console.log(`\nTotal: ${changeCount} URL changes`);
  console.log('Updating database...');

  const { error: updateError } = await supabase
    .from('Project')
    .update(updates)
    .eq('id', project.id);

  if (updateError) {
    console.error('✗ Failed:', updateError.message);
  } else {
    console.log(`✓ Successfully updated!`);
  }
}

async function main() {
  const slugs = process.argv.slice(2);

  if (slugs.length === 0) {
    console.log('Usage: node fix-legacy-urls.js <slug1> [slug2] ...');
    return;
  }

  for (const slug of slugs) {
    await fixLegacyUrls(slug);
  }

  console.log('\n=== Done ===');
}

main().catch(console.error);
