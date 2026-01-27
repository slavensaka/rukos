const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const STORAGE_BASE = `${supabaseUrl}/storage/v1/object/public/project-images`;

async function fixOrganikUrls() {
  console.log('=== Fixing Organik Image URLs ===\n');

  const { data: project, error } = await supabase
    .from('Project')
    .select('*')
    .eq('slug', 'organik')
    .single();

  if (error) {
    console.error('Error:', error);
    return;
  }

  const updates = {};

  // Fix coverImage
  if (project.coverImage && project.coverImage.startsWith('/projects/')) {
    const filename = project.coverImage.split('/').pop();
    const newUrl = `${STORAGE_BASE}/organik/slike/${filename}`;
    console.log('Cover Image:');
    console.log(`  OLD: ${project.coverImage}`);
    console.log(`  NEW: ${newUrl}`);
    updates.coverImage = newUrl;
  }

  // Fix media array
  if (project.media && Array.isArray(project.media)) {
    const newMedia = project.media.map(url => {
      if (url.startsWith('/projects/')) {
        const filename = url.split('/').pop();
        return `${STORAGE_BASE}/organik/slike/${filename}`;
      }
      return url;
    });

    console.log('\nMedia Array:');
    project.media.forEach((oldUrl, i) => {
      if (oldUrl !== newMedia[i]) {
        console.log(`  [${i}]:`);
        console.log(`    OLD: ${oldUrl}`);
        console.log(`    NEW: ${newMedia[i]}`);
      }
    });

    updates.media = newMedia;
  }

  // Fix contentBlocks
  if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
    const newBlocks = project.contentBlocks.map(block => {
      if (block.type === 'image' && block.content && block.content.startsWith('/projects/')) {
        const filename = block.content.split('/').pop();
        return {
          ...block,
          content: `${STORAGE_BASE}/organik/slike/${filename}`
        };
      }
      return block;
    });

    console.log('\nContent Blocks:');
    project.contentBlocks.forEach((block, i) => {
      if (block.type === 'image' && block.content !== newBlocks[i].content) {
        console.log(`  Block #${i + 1}:`);
        console.log(`    OLD: ${block.content}`);
        console.log(`    NEW: ${newBlocks[i].content}`);
      }
    });

    updates.contentBlocks = newBlocks;
  }

  // Update database
  console.log('\nUpdating database...');
  const { error: updateError } = await supabase
    .from('Project')
    .update(updates)
    .eq('id', project.id);

  if (updateError) {
    console.error('✗ Failed:', updateError.message);
  } else {
    console.log('✓ Successfully updated organik project!');
  }
}

fixOrganikUrls().catch(console.error);
