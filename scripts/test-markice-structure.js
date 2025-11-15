const { supabaseAdmin } = require('../lib/supabase.ts');

async function testMarkiceStructure() {
  try {
    const { data, error } = await supabaseAdmin
      .from('Project')
      .select('*')
      .eq('slug', 'hrvatska-posta-marke-osijek')
      .single();

    if (error) {
      console.error('Error:', error);
      return;
    }

    console.log('Title EN:', data.title);
    console.log('Title HR:', data.titleHr);
    console.log('Client:', data.client);
    console.log('Year:', data.year);
    console.log('\nContent blocks:', data.contentBlocks.length);

    data.contentBlocks.forEach((block, i) => {
      console.log(`\nBlock ${i}:`);
      console.log('  Type:', block.type);
      if (block.type === 'text') {
        console.log('  Content (EN):', block.content.substring(0, 80) + '...');
        console.log('  Content (HR):', block.contentHr?.substring(0, 80) + '...');
      } else {
        console.log('  Image:', block.content);
        if (block.caption) {
          console.log('  Caption (EN):', block.caption.substring(0, 60) + '...');
        }
        if (block.captionHr) {
          console.log('  Caption (HR):', block.captionHr.substring(0, 60) + '...');
        }
      }
    });

  } catch (err) {
    console.error('Error:', err.message);
  }
}

testMarkiceStructure();
