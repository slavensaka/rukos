require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addOrganikProject() {
  try {
    console.log('🔄 Adding Organik (F5) project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'organik')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'organik');
    }

    const projectData = {
      title: 'F5 / OrganiK',
      titleHr: 'F5 / OrganiK',
      slug: 'organik',
      description: 'CD packaging design',
      descriptionHr: 'Dizajn ambalaže nosača zvuka',
      coverImage: '/projects/organik/Organic_viz_01.jpg',
      media: [
        '/projects/organik/Organic_viz_01.jpg',
        '/projects/organik/Organic_viz_02.jpg',
        '/projects/organik/Organic_viz_03.jpg',
        '/projects/organik/Organic_viz_04.jpg',
        '/projects/organik/Organic_viz_05.jpg',
        '/projects/organik/Organic_viz_06.jpg',
        '/projects/organik/Organic_viz_07.jpg',
        '/projects/organik/Organic_viz_08.jpg',
        '/projects/organik/Organic_viz_09.jpg',
        '/projects/organik/Organic_viz_10.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-organik',
          type: 'text',
          content: "Packaging design for the third album of the band Fali V, this time with a new lineup and a new name – F5. The inspiration for the design came from the music video for the single 'Listen to', by Marko Belić, from which visuals were taken, along with processed photographs by the author Petar Vučetić.",
          contentHr: "Dizajn CD-a trećeg albuma grupe Fali V, ovoga puta s novom postavom i novim imenom – F5. Inspiracija za dizajn došla je od videospota za singl 'Listen to', autora Marka Belića, iz kojeg su preuzeti vizuali, uz obrađene fotografije autora Petra Vučetića."
        },
        {
          id: 'block-2-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_01.jpg'
        },
        {
          id: 'block-3-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_02.jpg'
        },
        {
          id: 'block-4-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_03.jpg'
        },
        {
          id: 'block-5-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_04.jpg'
        },
        {
          id: 'block-6-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_05.jpg'
        },
        {
          id: 'block-7-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_06.jpg'
        },
        {
          id: 'block-8-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_07.jpg'
        },
        {
          id: 'block-9-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_08.jpg'
        },
        {
          id: 'block-10-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_09.jpg'
        },
        {
          id: 'block-11-organik',
          type: 'image',
          content: '/projects/organik/Organic_viz_10.jpg'
        },
        {
          id: 'block-12-organik',
          type: 'text',
          content: "Design: Davor Rukovanjski\nVisuals from the video for the single 'Listen to' by Marko Belić\nPhotographs of F5 members: Petar Vučetić\nPublisher: Dallas Records\nClient: Robert Nappholz / F5",
          contentHr: "Dizajn: Davor Rukovanjski\nVizuali iz videa za singl 'Listen to': Marko Belić\nFotografije članova F5: Petar Vučetić\nIzdavač: Dallas Records\nKlijent: Robert Nappholz / F5"
        }
      ],
      category: 'Design',
      year: '2014',
      client: 'F5',
      featured: false,
      archived: false,
      order: 6
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Organik (F5) project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addOrganikProject();
