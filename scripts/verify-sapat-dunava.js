require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifySapatDunava() {
  try {
    console.log('🔍 Verifying Sapat Dunava project...\n');

    const { data, error } = await supabase
      .from('Project')
      .select('*')
      .eq('slug', 'sapat-dunava')
      .single();

    if (error) {
      console.error('❌ Error fetching project:', error);
      throw error;
    }

    if (!data) {
      console.error('❌ Project not found!');
      process.exit(1);
    }

    console.log('✅ Project found in database!\n');
    console.log('='.repeat(60));
    console.log('📋 Project Details');
    console.log('='.repeat(60));
    console.log(`ID: ${data.id}`);
    console.log(`Title: ${data.title}`);
    console.log(`Title (HR): ${data.titleHr}`);
    console.log(`Slug: ${data.slug}`);
    console.log(`Description: ${data.description}`);
    console.log(`Description (HR): ${data.descriptionHr}`);
    console.log(`Category: ${data.category}`);
    console.log(`Year: ${data.year}`);
    console.log(`Client: ${data.client}`);
    console.log(`Order: ${data.order}`);
    console.log(`Featured: ${data.featured}`);
    console.log(`Archived: ${data.archived}`);
    console.log(`Cover Image: ${data.coverImage}`);
    console.log(`\nMedia files (${data.media?.length || 0}):`);
    data.media?.forEach((m, i) => console.log(`  ${i + 1}. ${m}`));
    console.log(`\nContent blocks (${data.contentBlocks?.length || 0}):`);
    data.contentBlocks?.forEach((block, i) => {
      console.log(`  ${i + 1}. Type: ${block.type}, ID: ${block.id}`);
    });
    console.log('\n' + '='.repeat(60));
    console.log('✅ Verification complete!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

verifySapatDunava();
