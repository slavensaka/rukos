require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function syncSapatDunavaToProduction() {
  try {
    console.log('🔄 Syncing Sapat Dunava project to production...\n');

    // Get current project from database
    console.log('📥 Fetching current project data...');
    const { data: currentProject, error: fetchError } = await supabase
      .from('Project')
      .select('*')
      .eq('slug', 'sapat-dunava')
      .single();

    if (fetchError) {
      console.error('❌ Error fetching project:', fetchError);
      throw fetchError;
    }

    if (!currentProject) {
      console.error('❌ Project not found in database!');
      process.exit(1);
    }

    console.log('✅ Found project in database');
    console.log('   Title:', currentProject.title);
    console.log('   Cover Image:', currentProject.coverImage);
    console.log('   Media count:', currentProject.media?.length || 0);
    console.log('   Content blocks:', currentProject.contentBlocks?.length || 0);

    console.log('\n✅ Project is already in production database!');
    console.log('='.repeat(60));
    console.log('Production Project Details:');
    console.log('='.repeat(60));
    console.log('ID:', currentProject.id);
    console.log('Slug:', currentProject.slug);
    console.log('Title:', currentProject.title);
    console.log('Title (HR):', currentProject.titleHr);
    console.log('Cover Image:', currentProject.coverImage);
    console.log('Order:', currentProject.order);
    console.log('Year:', currentProject.year);
    console.log('Client:', currentProject.client);
    console.log('\n🌐 Live URL: https://rukos.vercel.app/projects/sapat-dunava');
    console.log('\nℹ️  Note: Changes are already live since local and production use the same database.');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

syncSapatDunavaToProduction();
