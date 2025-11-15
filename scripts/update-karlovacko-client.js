const { supabaseAdmin } = require('../lib/supabase.ts');

async function updateKarlovackoClient() {
  try {
    console.log('Updating Karlovačko Radler client fields...\n');

    const { data, error } = await supabaseAdmin
      .from('Project')
      .update({
        client: 'Karlovačko Brewery',
        clientHr: 'Karlovačka pivovara'
      })
      .eq('slug', 'karlovacko-radler')
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ Karlovačko Radler client updated successfully!');
    console.log('Client EN:', data.client);
    console.log('Client HR:', data.clientHr);

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

updateKarlovackoClient();
