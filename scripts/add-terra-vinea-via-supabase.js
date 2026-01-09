require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addTerraVineaProject() {
  try {
    console.log('🔄 Adding Terra Vinea project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'terra-vinea')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'terra-vinea');
    }

    const projectData = {
      title: 'Terra Vinea',
      titleHr: 'Terra Vinea',
      slug: 'terra-vinea',
      description: 'Redesign of private label wine line for Konzum and Mercator',
      descriptionHr: 'Redizajn linije privatne marke vina za Konzum i Mercator',
      coverImage: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_01.jpg',
      media: [
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_01.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_02.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_03.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_04.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_05.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_06.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_07.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_08.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_09.jpg',
        '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_10.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-terra',
          type: 'text',
          content: "The redesign of the Terra Vinea private label wine line aims to present consumers with a more attractive and engaging product on the shelves of Konzum and Mercator stores. The line of eighteen products was limited in its existing form by the label design and was inconspicuous on the shelf.\n\nThe wines in the line originate from different geographical regions across all wine-growing areas of Croatia, Slovenia, and North Macedonia, and this diversity has been utilized as the foundation for the new visual expression. Each label is unique, featuring a specially illustrated stylized wine-growing panorama that matches the wine's origin and character. The colors of each label are also adapted to the color and character of the individual wine. A new, modern, and dynamic Terra Vinea logo has been created, derived from script typography and printed in gold foil. In the center of the label, above the name of the individual wine, a golden square frame highlights the essential part of the illustration that symbolizes the grape variety and geographical origin. The Terra Vinea line on the store shelf collectively forms a colorful gallery of wine-growing panoramas, while each individual label can be observed and compared with its neighbor.\n\nIn addition to the 0.75 L and 1 L labels, two 3 L Bag in Box packages have also been designed.",
          contentHr: "Redizajn linije privatne marke vina Terra Vinea ima za cilj predstaviti potrošačima atraktivniji i zanimljiviji proizvod s polica Konzumovih i Mercatorovih trgovina. Linija vina od osamnaest proizvoda bila je u postojećem obliku ograničena dizajnom etikete i neuočljiva na polici.\n\nVina u liniji različitog su geografskog podrijetla iz svih vinorodnih regija Hrvatske, Slovenije i Sjeverne Makedonije i ta raznolikost iskorištena je kao nositelj novog vizualnog izričaja. Svaka etiketa zasebna je, posebno ilustrirana stilizirana vinorodna panorama koja odgovara podrijetlu i karakteru vina. Boje svake etikete također su prilagođene boji i karakteru pojedinog vina. Napravljen je i novi, suvremen i dinamičan Terra Vinea logotip, izveden iz script tipografije, otisnut zlatnom folijom. U sredini etikete, iznad naziva pojednog vina, zlatni kvadratni okvir stavlja u fokus bitni dio ilustracije koji simbolizira sortu i geografsko podrijetlo. Linija Terra Vinea na polici trgovine skupno čini šarenu galeriju vinorodnih panorama, a svaku pojedinu etiketu može se promatrati i uspoređivati s susjednom.\n\nUz etikete 0,75 L i 1 L dizajnirane su i dvije Bag in Box ambalaže od 3 L."
        },
        {
          id: 'block-2-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_01.jpg',
          caption: 'Terra Vinea logo and typical illustration.',
          captionHr: 'Terra Vinea logotip i tipična ilustracija.'
        },
        {
          id: 'block-3-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_02.jpg',
          caption: 'Terra Vinea Graševina 0.75 L label.',
          captionHr: 'Etiketa Terra Vinea Graševina 0,75 L.'
        },
        {
          id: 'block-4-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_03.jpg',
          caption: 'Terra Vinea Malvazija 0.75 L label.',
          captionHr: 'Etiketa Terra Vinea Malvazija 0,75 L.'
        },
        {
          id: 'block-5-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_04.jpg',
          caption: 'Terra Vinea Cabernet Sauvignon 0.75 L label.',
          captionHr: 'Etiketa Terra Vinea Cabernet Sauvignon 0,75 L.'
        },
        {
          id: 'block-6-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_05.jpg',
          caption: 'Bag in Box packaging Terra Vinea Vranac 3 L and Graševina 3 L packaging sleeve.',
          captionHr: 'Bag in Box ambalaža Terra Vinea Vranac 3 L i plašt ambalaže Graševina 3 L.'
        },
        {
          id: 'block-7-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_06.jpg',
          caption: 'Terra Vinea 0.75 L and 1 L product line for Mercator.',
          captionHr: 'Terra Vinea 0,75 L i 1 L linija za Mercator.'
        },
        {
          id: 'block-8-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_07.jpg',
          caption: 'Terra Vinea 0.75 L product line for Konzum.',
          captionHr: 'Terra Vinea 0,75 L linija za Konzum.'
        },
        {
          id: 'block-9-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_08.jpg'
        },
        {
          id: 'block-10-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_09.jpg',
          caption: 'Terra Vinea packaging on Konzum shelf.',
          captionHr: 'Terra Vinea ambalaža na polici Konzuma.'
        },
        {
          id: 'block-11-terra',
          type: 'image',
          content: '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_10.jpg',
          caption: 'Terra Vinea packaging on Konzum shelf.',
          captionHr: 'Terra Vinea ambalaža na polici Konzuma.'
        },
        {
          id: 'block-12-terra',
          type: 'text',
          content: "Design and illustrations: Davor Rukovanjski\nClient: KONZUM plus d.o.o. / Mercator d.o.o.",
          contentHr: "Dizajn i ilustracije: Davor Rukovanjski\nKlijent: KONZUM plus d.o.o. / Mercator d.o.o."
        }
      ],
      category: 'Design / Illustration',
      year: '2021–2024',
      client: 'Konzum / Mercator',
      featured: false,
      archived: false,
      order: 2
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Terra Vinea project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addTerraVineaProject();
