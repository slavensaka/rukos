const { supabaseAdmin } = require('../lib/supabase.ts');

async function checkProjectStructure() {
  try {
    const { data, error } = await supabaseAdmin
      .from('Project')
      .select('*')
      .eq('slug', 'karlovacko-radler')
      .single();

    if (error) {
      console.error('Error:', error);
      return;
    }

    console.log('Project:', data.title);
    console.log('Client:', data.client);
    console.log('Year:', data.year);
    console.log('Category:', data.category);
    console.log('\nFirst 3 content blocks:');
    if (data.contentBlocks) {
      data.contentBlocks.slice(0, 3).forEach((block, i) => {
        console.log(`${i}: ${block.type}`);
      });
    } else {
      console.log('No content blocks found');
    }

  } catch (err) {
    console.error('Error:', err.message);
  }
}

checkProjectStructure();
