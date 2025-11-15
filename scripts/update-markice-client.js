const { supabaseAdmin } = require('../lib/supabase.ts');

async function updateMarkiceClient() {
  try {
    console.log('Updating Marke Osijek client fields...\n');

    const { data, error } = await supabaseAdmin
      .from('Project')
      .update({
        client: 'Croatian Post',
        clientHr: 'Hrvatska pošta'
      })
      .eq('slug', 'hrvatska-posta-marke-osijek')
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ Marke Osijek client updated successfully!');
    console.log('Client EN:', data.client);
    console.log('Client HR:', data.clientHr);

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

updateMarkiceClient();
