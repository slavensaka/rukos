require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addUnionProject() {
  try {
    console.log('🔄 Adding Union Pivo project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'union-pivo')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'union-pivo');
    }

    const projectData = {
      title: 'Union Beer',
      titleHr: 'Union Pivo',
      slug: 'union-pivo',
      description: 'Illustration for logo redesign and Union beer packaging',
      descriptionHr: 'Ilustracija za redizajn logotipa i ambalaže Union piva',
      coverImage: '/projects/union/slike/Union_pivo_viz_01.jpg',
      media: [
        '/projects/union/slike/Union_pivo_viz_01.jpg',
        '/projects/union/slike/Union_pivo_viz_02.jpg',
        '/projects/union/slike/Union_pivo_viz_03.jpg',
        '/projects/union/slike/Union_pivo_viz_04.jpg',
        '/projects/union/slike/Union_pivo_viz_05.jpg',
        '/projects/union/slike/Union_pivo_viz_06.jpg',
        '/projects/union/slike/Union_pivo_viz_07.jpg',
        '/projects/union/slike/Union_pivo_viz_08.jpg',
        '/projects/union/slike/Union_pivo_viz_09.jpg',
        '/projects/union/slike/Union_pivo_viz_10.jpg',
        '/projects/union/slike/Union_pivo_viz_11.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-union',
          type: 'text',
          content: "The illustration project for the Union Brewery logo redesign, commissioned by Octopus Ink studio, represents an innovative visual identity solution for Union Brewery, where the Ljubljana dragon – symbol of the city and brewery – is integrated directly onto the Union logo. This solution transcends previous variations where the dragon stood above or behind the logo, making the sign and logo a unified whole that is used as such in all applications. The dragon on the logo, in gold color on a red background, symbolizes the strength and tradition of Union Brewery.\n\nAdditionally, panoramas of Ljubljana center and the historic Union factory from the 19th century were illustrated in a linear style. The panorama of Ljubljana center is used on lager and premium Union beer packaging, showing the bridge and buildings around the river. The factory panorama on unfiltered Union packaging evokes history from 1864.\n\nThe illustrations are widely used from small formats such as t-shirts and stickers for hospitality venue windows to a large mural on the walls of the Union factory itself. This system ensures consistency across all media, strengthening brand presence. The solution is adapted for print and digital applications, with an emphasis on authentic, historically inspired expression.",
          contentHr: "Projekt ilustracije za redizajn logotipa Pivovare Union, naručen od studija Octopus Ink, predstavlja inovativno rješenje vizualnog identiteta Pivovare Union, gdje je ljubljanski zmaj – simbol grada i pivovare – integriran direktno na Union logotip. Ovo rješenje nadilazi prethodne varijante gdje je zmaj stajao iznad ili iza logotipa, čineći znak i logotip jedinstvenom cjelinom koja se kao takva koristi u svim aplikacijama. Zmaj na logotipu, u zlatnoj boji na crvenoj podlozi, simbolizira snagu i tradiciju Pivovare Union.\n\nDodatno su ilustrirane panorame centra Ljubljane i povijesne tvornice Union iz 19. stoljeća u linearnom stilu. Panorama centra Ljubljane koristi se na ambalaži lager i premium Union piva, prikazujući most i zgrade oko rijeke. Panorama tvornice na ambalaži nefiltriranog Uniona evocira povijest iz 1864. godine.\n\nIlustracije se široko koriste od malih formata poput majica i naljepnica za izloge ugostitelja do velikog murala na zidovima same tvornice Union. Ovaj sustav osigurava konzistentnost preko svih medija, pojačavajući brend prisutnost. Rješenje je prilagođeno tisku i digitalnim aplikacijama, s naglaskom na autentičan, povijesno inspiriran izričaj."
        },
        {
          id: 'block-2-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_01.jpg',
          caption: 'Union Brewery sign and logo.',
          captionHr: 'Znak i logotip Pivovare Union.'
        },
        {
          id: 'block-3-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_02.jpg',
          caption: 'Comparison of previous Union Brewery visual identities with the new design.',
          captionHr: 'Usporedba prethodnih vizualnih identiteta Pivovare Union s novim dizajnom.'
        },
        {
          id: 'block-4-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_03.jpg',
          caption: 'Illustration of Ljubljana center.',
          captionHr: 'Ilustracija centra Ljubljane.'
        },
        {
          id: 'block-5-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_04.jpg',
          caption: 'Union Nefiltrirano 0.5 L glass bottles wrapped in paper wrapper.',
          captionHr: 'Staklene boce Union Nefiltrirano 0,5 L omotane su u papirnati omotač.'
        },
        {
          id: 'block-6-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_05.jpg',
          caption: 'Union Pils and Union Lager six pack packaging.',
          captionHr: 'Ambalaža Union Pils i Union Lager six pack.'
        },
        {
          id: 'block-7-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_06.jpg',
          caption: 'Premium Union beer packaging.',
          captionHr: 'Ambalaža Premium Union piva.'
        },
        {
          id: 'block-8-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_07.jpg',
          caption: 'Union visuals on official Union Brewery t-shirts.',
          captionHr: 'Union vizuali na službenim majicama Pivovarne Union.'
        },
        {
          id: 'block-9-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_08.jpg',
          caption: 'Illustration of Union Brewery from the late 19th and early 20th century.',
          captionHr: 'Ilustracija Pivovarne Union s kraja 19. i početka 20. stoljeća.'
        },
        {
          id: 'block-10-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_09.jpg',
          caption: 'Union visuals on the brewery facade in Ljubljana.',
          captionHr: 'Union vizuali na fasadi pivovare u Ljubljani.'
        },
        {
          id: 'block-11-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_10.jpg',
          caption: 'Union Lager, Union Nefiltrirano Dark and Nefiltrirano Light packaging.',
          captionHr: 'Ambalaža Union Lager, Union Nefiltrirano Tamno i Nefiltrirano Svjetlo.'
        },
        {
          id: 'block-12-union',
          type: 'image',
          content: '/projects/union/slike/Union_pivo_viz_11.jpg',
          caption: 'Union visuals on a hospitality venue window in Ljubljana center.',
          captionHr: 'Union vizuali na izlogu ugostiteljskog objekta u centru Ljubljane.'
        },
        {
          id: 'block-13-union',
          type: 'text',
          content: "Illustration: Davor Rukovanjski\nPackaging design: Octopus Ink (Miran Tomičić, Tanja Pružek–Šimpović)\nClient: Octopus Ink / Pivovarna Laško Union",
          contentHr: "Ilustracija: Davor Rukovanjski\nDizajn ambalaže: Octopus Ink (Miran Tomičić, Tanja Pružek–Šimpović)\nKlijent: Octopus Ink / Pivovarna Laško Union"
        }
      ],
      category: 'Illustration',
      year: '2019',
      client: 'Octopus Ink',
      featured: false,
      archived: false,
      order: 1
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Union Pivo project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addUnionProject();
