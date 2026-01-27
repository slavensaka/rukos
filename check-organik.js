const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkOrganik() {
  console.log('=== Checking Organik Project ===\n');

  const { data: project, error } = await supabase
    .from('Project')
    .select('*')
    .eq('slug', 'organik')
    .single();

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('Cover Image:');
  console.log(project.coverImage);
  console.log('');

  console.log('Media Array:');
  if (project.media && Array.isArray(project.media)) {
    project.media.forEach((url, i) => {
      console.log(`  [${i}]: ${url}`);
    });
  } else {
    console.log('  (none)');
  }
  console.log('');

  console.log('Content Blocks:');
  if (project.contentBlocks && Array.isArray(project.contentBlocks)) {
    project.contentBlocks.forEach((block, i) => {
      console.log(`  Block #${i + 1} (${block.type}):`);
      if (block.type === 'image') {
        console.log(`    URL: ${block.content}`);
      } else {
        console.log(`    Text preview: ${(block.contentHr || block.content || '').substring(0, 60)}...`);
      }
    });
  } else {
    console.log('  (none)');
  }
}

checkOrganik().catch(console.error);
