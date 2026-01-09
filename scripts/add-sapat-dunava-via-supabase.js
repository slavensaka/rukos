require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addSapatDunavaProject() {
  try {
    console.log('🔄 Adding Sapat Dunava project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'sapat-dunava')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'sapat-dunava');
    }

    const projectData = {
      title: 'Šapat Dunava / Whispers of the Danube',
      titleHr: 'Šapat Dunava',
      slug: 'sapat-dunava',
      description: 'Museum exhibition design',
      descriptionHr: 'Dizajn muzejskog postava',
      coverImage: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_01.jpg',
      media: [
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_01.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_02.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_03.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_04.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_05.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_06.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_07.jpg',
        '/projects/sapat_dunava/slike/Sapat_Dunava_viz_08.jpg',
        '/projects/sapat_dunava/Studio_Rukovanjski_Obad_Sapat_Dunava_1920px_EN.pdf',
        '/projects/sapat_dunava/Studio_Rukovanjski_Obad_Sapat_Dunava_1920px_HR.pdf'
      ],
      contentBlocks: [
        {
          id: 'block-1-sapat',
          type: 'text',
          content: "The museum exhibition 'Whispers of the Danube' tells the story of the cultural and natural heritage along the Danube River through an immersive spatial experience. The design creates a journey through different historical periods and ecosystems, using multimedia installations and carefully curated artifacts.",
          contentHr: "Muzejski postav 'Šapat Dunava' priča priču o kulturnoj i prirodnoj baštini duž rijeke Dunav kroz imerzivu prostornu doživljaj. Dizajn kreira putovanje kroz različita povijesna razdoblja i ekosustave, koristeći multimedijalne instalacije i pažljivo odabrane artefakte."
        },
        {
          id: 'block-2-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_01.jpg'
        },
        {
          id: 'block-3-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_02.jpg'
        },
        {
          id: 'block-4-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_03.jpg'
        },
        {
          id: 'block-5-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_04.jpg'
        },
        {
          id: 'block-6-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_05.jpg'
        },
        {
          id: 'block-7-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_06.jpg'
        },
        {
          id: 'block-8-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_07.jpg'
        },
        {
          id: 'block-9-sapat',
          type: 'image',
          content: '/projects/sapat_dunava/slike/Sapat_Dunava_viz_08.jpg'
        },
        {
          id: 'block-10-sapat',
          type: 'pdf',
          content: '/projects/sapat_dunava/Studio_Rukovanjski_Obad_Sapat_Dunava_1920px_EN.pdf',
          contentHr: '/projects/sapat_dunava/Studio_Rukovanjski_Obad_Sapat_Dunava_1920px_HR.pdf'
        },
        {
          id: 'block-11-sapat',
          type: 'text',
          content: "Design: Davor Rukovanjski\nStudio: Rukovanjski & Obad\nClient: Museum of Natural History",
          contentHr: "Dizajn: Davor Rukovanjski\nStudio: Rukovanjski & Obad\nKlijent: Prirodoslovni muzej"
        }
      ],
      category: 'Design',
      year: '2024',
      client: 'Museum of Natural History',
      featured: false,
      archived: false,
      order: 7
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Sapat Dunava project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addSapatDunavaProject();
