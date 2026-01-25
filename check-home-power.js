const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function check() {
  const { data, error } = await supabase
    .from('Project')
    .select('id, slug, title, order, createdAt')
    .or('slug.eq.homepower,slug.eq.home_power')
    .order('createdAt', { ascending: true });

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('\nHome Power projects:\n');
  data.forEach((p, i) => {
    console.log(`${i + 1}. slug: "${p.slug}"`);
    console.log(`   title: ${p.title}`);
    console.log(`   order: ${p.order}`);
    console.log(`   created: ${p.createdAt}`);
    console.log(`   id: ${p.id}\n`);
  });
}

check();
