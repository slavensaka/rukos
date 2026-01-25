const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.production' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function deleteDuplicate() {
  console.log('\n🗑️  Deleting duplicate "homepower" project from PRODUCTION...\n');

  // Delete the old "homepower" slug
  const { error } = await supabase
    .from('Project')
    .delete()
    .eq('slug', 'homepower');

  if (error) {
    console.error('❌ Error deleting project:', error);
    process.exit(1);
  }

  console.log('✅ Successfully deleted "homepower" project from PRODUCTION');
  console.log('✓ Kept "home_power" project\n');
}

deleteDuplicate();
