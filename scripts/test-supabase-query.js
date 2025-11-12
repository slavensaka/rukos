const { supabaseAdmin } = require('../lib/supabase.ts');

async function testQuery() {
  try {
    console.log('Testing Supabase query...\n');

    const { data, error, count } = await supabaseAdmin
      .from('Project')
      .select('*', { count: 'exact' })
      .eq('archived', false)
      .order('order', { ascending: true });

    if (error) {
      console.error('❌ Supabase error:', error);
      return;
    }

    console.log(`✅ Found ${count} projects`);
    console.log('\nProject slugs:');
    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.slug} (order: ${p.order})`);
    });

    const zpk = data.find(p => p.slug === 'zagrebacki-plivacki-klub');
    if (zpk) {
      console.log('\n✅ ZPK found!');
      console.log('Has contentBlocks:', !!zpk.contentBlocks);
      if (zpk.contentBlocks) {
        console.log('ContentBlocks count:', Array.isArray(zpk.contentBlocks) ? zpk.contentBlocks.length : 'Not an array');
      }
    } else {
      console.log('\n❌ ZPK NOT found in Supabase results!');
    }

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

testQuery();
