const { supabaseAdmin } = require('../lib/supabase.ts');

async function createKarlovackoProject() {
  try {
    console.log('Creating Karlovačko Radler project via Supabase...\n');

    // Main intro text from PDF
    const introTextHr = `Vektorske ilustracije za ambalažu Karlovačke pivovare. Tehnika ilustracije prilagođena je tisku na etikete i tisku na lim s ograničenim brojem boja.`;

    const introTextEn = `Vector illustrations for Karlovačko Brewery packaging. The illustration technique is adapted for printing on labels and printing on cans with a limited number of colors.`;

    // Credits
    const creditsTextHr = `Ilustracija: Davor Rukovanjski
Dizajn ambalaže: Octopus Ink (Miran Tomičić, Tanja Pružek–Šimpović)
Klijent: Octopus Ink / Karlovačka pivovara d.d.`;

    const creditsTextEn = `Illustration: Davor Rukovanjski
Packaging design: Octopus Ink (Miran Tomičić, Tanja Pružek–Šimpović)
Client: Octopus Ink / Karlovačka pivovara d.d.`;

    // Content blocks matching PDF structure
    const contentBlocks = [
      // Main image with both products
      {
        id: `block-1-${Date.now()}`,
        type: 'image',
        content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_01.jpg',
        caption: 'Karlovačko Radler',
        captionHr: 'Karlovačko Radler'
      },

      // Intro text
      {
        id: `block-2-${Date.now()}`,
        type: 'text',
        content: introTextEn,
        contentHr: introTextHr
      },

      // Lemon variant
      {
        id: `block-3-${Date.now()}`,
        type: 'image',
        content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_02.jpg',
        caption: 'Karlovačko Radler lemon.',
        captionHr: 'Karlovačko Radler limun.'
      },

      // Grapefruit variant
      {
        id: `block-4-${Date.now()}`,
        type: 'image',
        content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_03.jpg',
        caption: 'Karlovačko Radler grapefruit.',
        captionHr: 'Karlovačko Radler grejp.'
      },

      // Credits
      {
        id: `block-5-${Date.now()}`,
        type: 'text',
        content: creditsTextEn,
        contentHr: creditsTextHr
      },
    ];

    const mediaImages = contentBlocks
      .filter(block => block.type === 'image')
      .map(block => block.content);

    // Get current max order from Supabase
    const { data: maxOrderData } = await supabaseAdmin
      .from('Project')
      .select('order')
      .order('order', { ascending: false })
      .limit(1)
      .single();

    const nextOrder = (maxOrderData?.order || 0) + 1;

    // Delete old one if exists
    await supabaseAdmin
      .from('Project')
      .delete()
      .eq('slug', 'karlovacko-radler');

    // Create new
    const { data, error } = await supabaseAdmin
      .from('Project')
      .insert([{
        title: 'Karlovačko Radler',
        titleHr: 'Karlovačko Radler',
        slug: 'karlovacko-radler',
        description: 'Illustrations for beer packaging',
        descriptionHr: 'Ilustracije za ambalažu piva',
        coverImage: '/projects/karlovacko/slike/Karlovacko_Radler_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Illustration',
        year: '2023 – 2024',
        client: 'Octopus Ink',
        featured: false,
        archived: false,
        order: nextOrder,
      }])
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ Karlovačko Radler project created successfully via Supabase!');
    console.log('Project ID:', data.id);
    console.log('Slug:', data.slug);
    console.log('Order:', nextOrder);
    console.log('Content blocks:', contentBlocks.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/karlovacko-radler');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createKarlovackoProject();
