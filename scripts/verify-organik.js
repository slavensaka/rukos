require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyOrganikProject() {
  try {
    console.log('🔍 Verifying Organik project in Supabase...\n');

    const { data, error } = await supabase
      .from('Project')
      .select('*')
      .eq('slug', 'organik')
      .single();

    if (error) {
      console.error('❌ Error fetching project:', error);
      throw error;
    }

    if (!data) {
      console.log('❌ Project not found!');
      process.exit(1);
    }

    console.log('✅ Project found in database!\n');
    console.log('━'.repeat(50));
    console.log('📋 Project Details:');
    console.log('━'.repeat(50));
    console.log('ID:', data.id);
    console.log('Slug:', data.slug);
    console.log('Title (EN):', data.title);
    console.log('Title (HR):', data.titleHr);
    console.log('Category:', data.category);
    console.log('Year:', data.year);
    console.log('Client:', data.client);
    console.log('Order:', data.order);
    console.log('Featured:', data.featured);
    console.log('Archived:', data.archived);
    console.log('Cover Image:', data.coverImage);
    console.log('\n📸 Media Files:', data.media.length);
    data.media.forEach((m, i) => console.log(`  ${i + 1}. ${m}`));
    console.log('\n📝 Content Blocks:', data.contentBlocks.length);
    data.contentBlocks.forEach((block, i) => {
      console.log(`  ${i + 1}. [${block.type}] ${block.id}`);
    });
    console.log('\n✅ Verification complete!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

verifyOrganikProject();
# Trigger Vercel redeploy
