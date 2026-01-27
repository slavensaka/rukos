const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkHomePower() {
  console.log('=== Checking Home Power Block IDs ===\n');

  const { data: project, error } = await supabase
    .from('Project')
    .select('*')
    .eq('slug', 'homepower')
    .single();

  if (error) {
    console.error('Error:', error);
    return;
  }

  if (!project.contentBlocks) {
    console.log('No content blocks');
    return;
  }

  console.log(`Total blocks: ${project.contentBlocks.length}\n`);

  project.contentBlocks.forEach((block, index) => {
    console.log(`Block #${index + 1}:`);
    console.log(`  Type: ${block.type}`);
    console.log(`  ID: ${block.id}`);
    console.log(`  Content preview: ${block.content?.substring(0, 60) || '(empty)'}...`);
    console.log('');
  });

  // Check for duplicates
  const ids = project.contentBlocks.map(b => b.id);
  const uniqueIds = new Set(ids);

  if (ids.length !== uniqueIds.size) {
    console.log('❌ DUPLICATE IDs FOUND!');
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    console.log('Duplicate IDs:', duplicates);
  } else {
    console.log('✓ All IDs are unique');
  }
}

checkHomePower().catch(console.error);
