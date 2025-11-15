const { supabaseAdmin } = require('../lib/supabase.ts');

async function createMarkiceProject() {
  try {
    console.log('Creating Hrvatska Pošta - Marke Osijek project via Supabase...\n');

    // Main intro text
    const introTextHr = `Dizajn poštanskih maraka s motivima osječke Tvrđe i Konkatedrale sv. Petra i Pavla.

Autori fotografija su osječki fotografi Mario Đurkić (Tvrđa) i Roko Poljak (Konkatedrala). Marke su otisnute i izdane 2025., u nakladi od 25.000 primjeraka po motivu, u arčićima od 10 maraka. Kako sam i sam Osječanin (nastanjen u Zagrebu), autorstvo ovog izdanje maraka je kompletno osječko :)`;

    const introTextEn = `Postage stamp design featuring motifs of Osijek Tvrđa (Fort) and the Co-Cathedral of St. Peter and Paul.

The photographs were taken by Osijek photographers Mario Đurkić (Tvrđa) and Roko Poljak (Co-Cathedral). The stamps were printed and issued in 2025, in an edition of 25,000 per motif, in sheets of 10 stamps each. As a native of Osijek myself (now living in Zagreb), the authorship of this stamp issue is entirely from Osijek :)`;

    // Credits text
    const creditsTextHr = `Dizajn: Davor Rukovanjski
Fotografije: Mario Đurkić, Roko Poljak
Priprema za tisak: Goran Saleo (Hrvatska pošta)
Tisak: AKD d.o.o.`;

    const creditsTextEn = `Design: Davor Rukovanjski
Photography: Mario Đurkić, Roko Poljak
Prepress: Goran Saleo (Croatian Post)
Print: AKD d.o.o.`;

    // Content blocks matching PDF structure
    const contentBlocks = [
      // Main intro text
      {
        id: `block-1-${Date.now()}`,
        type: 'text',
        content: introTextEn,
        contentHr: introTextHr
      },

      // First image - FDC with both stamps
      {
        id: `block-2-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_01.jpg',
        caption: 'Croatian Tourism – Osijek',
        captionHr: 'Hrvatski turizam – Osijek'
      },

      // Credits
      {
        id: `block-3-${Date.now()}`,
        type: 'text',
        content: creditsTextEn,
        contentHr: creditsTextHr
      },

      // Tvrda stamp close-up
      {
        id: `block-4-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_02.jpg',
        caption: 'Osijek – Tvrđa stamp, dimensions 48.2 × 29.82 mm',
        captionHr: 'Marka Osijek–Tvrđa, dimenzije 48,2×29,82 mm.'
      },

      // Cathedral stamp close-up
      {
        id: `block-5-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_03.jpg',
        caption: 'Osijek – Co-Cathedral of St. Peter and Paul stamp, dimensions 29.82 × 48.2 mm.',
        captionHr: 'Marka Osijek–Konkatedrala sv. Petra i Pavla, dimenzije 29,82×48,2 mm.'
      },

      // FDC detail
      {
        id: `block-6-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_04.jpg',
        caption: `FDC (First Day Cover), dimensions 170 × 115 mm.

A commemorative envelope featuring the new postage stamp, special first day cancellation, and accompanying texts — popular among philatelists and stamp enthusiasts.`,
        captionHr: `FDC (First Day Cover odnosno omotnica prvog dana), dimenzije 170×115 mm.

Prigodna omotnica na kojoj se nalazi nova poštanska marka, prigodni žig prvog dana izdanja te prateći tekstovi — popularna među filatelistima i zaljubljenicima u poštanske marke.`
      },

      // Cathedral sheet
      {
        id: `block-7-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_05.jpg',
        caption: 'Co-Cathedral sheet, dimensions 179 × 126.7 mm.',
        captionHr: 'Arak Konkatedrala, dimenzije 179×126,7 mm.'
      },

      // Tvrda sheet
      {
        id: `block-8-${Date.now()}`,
        type: 'image',
        content: '/projects/markice/slike/HP_marke_Osijek_viz_06.jpg',
        caption: 'Tvrđa sheet, dimensions 126.7 × 179 mm.',
        captionHr: 'Arak Tvrđa, dimenzije 126,7×179 mm.'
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
      .eq('slug', 'hrvatska-posta-marke-osijek');

    // Create new
    const { data, error } = await supabaseAdmin
      .from('Project')
      .insert([{
        title: 'Croatian Tourism – Osijek',
        titleHr: 'Hrvatski turizam – Osijek',
        slug: 'hrvatska-posta-marke-osijek',
        description: 'Postage stamp design',
        descriptionHr: 'Dizajn poštanskih marki',
        coverImage: '/projects/markice/slike/HP_marke_Osijek_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Graphic Design',
        year: '2024',
        client: 'Hrvatska pošta',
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

    console.log('✅ Hrvatska Pošta – Marke Osijek project created successfully via Supabase!');
    console.log('Project ID:', data.id);
    console.log('Slug:', data.slug);
    console.log('Order:', nextOrder);
    console.log('Content blocks:', contentBlocks.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/hrvatska-posta-marke-osijek');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createMarkiceProject();
