const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

function generateUniqueId() {
  return `block-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

async function fixBlockIds() {
  console.log('=== Fixing Content Block IDs ===\n');

  const { data: projects, error } = await supabase
    .from('Project')
    .select('*');

  if (error) {
    console.error('Error fetching projects:', error);
    return;
  }

  console.log(`Checking ${projects.length} projects...\n`);

  let fixedCount = 0;

  for (const project of projects) {
    if (!project.contentBlocks || !Array.isArray(project.contentBlocks)) {
      console.log(`⊘ ${project.slug} - No content blocks`);
      continue;
    }

    // Check if any blocks are missing IDs or have duplicate IDs
    const blockIds = project.contentBlocks.map(b => b.id).filter(Boolean);
    const uniqueIds = new Set(blockIds);
    const hasMissingIds = project.contentBlocks.some(b => !b.id);
    const hasDuplicateIds = blockIds.length !== uniqueIds.size;

    if (hasMissingIds || hasDuplicateIds) {
      console.log(`\n❌ ${project.slug} - Fixing block IDs...`);
      console.log(`   Total blocks: ${project.contentBlocks.length}`);
      console.log(`   Missing IDs: ${hasMissingIds ? 'YES' : 'NO'}`);
      console.log(`   Duplicate IDs: ${hasDuplicateIds ? 'YES' : 'NO'}`);

      // Assign new unique IDs to all blocks
      const fixedBlocks = project.contentBlocks.map((block, index) => {
        const oldId = block.id;
        const newId = generateUniqueId();

        // Small delay to ensure unique timestamps
        const delay = index * 10;
        const uniqueId = `block-${Date.now() + delay}-${Math.random().toString(36).substring(2, 9)}`;

        console.log(`   Block #${index + 1} (${block.type}): ${oldId || 'NO ID'} → ${uniqueId}`);

        return {
          ...block,
          id: uniqueId
        };
      });

      // Update in database
      const { error: updateError } = await supabase
        .from('Project')
        .update({ contentBlocks: fixedBlocks })
        .eq('id', project.id);

      if (updateError) {
        console.log(`   ✗ Failed to update: ${updateError.message}`);
      } else {
        console.log(`   ✓ Updated successfully!`);
        fixedCount++;
      }
    } else {
      console.log(`✓ ${project.slug} - All block IDs are unique (${project.contentBlocks.length} blocks)`);
    }
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total projects: ${projects.length}`);
  console.log(`Fixed projects: ${fixedCount}`);
  console.log(`Already OK: ${projects.length - fixedCount}`);
}

fixBlockIds().catch(console.error);
