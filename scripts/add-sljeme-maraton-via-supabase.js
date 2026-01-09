require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addSljemeMaratonProject() {
  try {
    console.log('🔄 Adding Sljeme Maraton project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'sljeme-maraton')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'sljeme-maraton');
    }

    const projectData = {
      title: 'Sljeme Run',
      titleHr: 'Sljemenski maraton',
      slug: 'sljeme-maraton',
      description: 'Design and illustration for running competition',
      descriptionHr: 'Dizajn i ilustracije za trkačka natjecanja',
      coverImage: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_01.jpg',
      media: [
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_01.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_02.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_03.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_04.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_05.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_01.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_02.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_03.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_04.jpg',
        '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_05.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-sljeme',
          type: 'text',
          content: "The Sljeme Run draws inspiration each year for its motif from the title and visuals of some anthology rock band, album, or song. In 2021, it was the legendary Pink Floyd album Animals. Siniša Mareković, the author of the race visual identity concepts, commissioned an illustration where, instead of the factory from the original album cover, there is Sljeme, the peak of Medvednica hill, three chimneys (two from Zagreb's heating plants in Trešnjevka and Savica, and the third from the Zrinski mine on Medvednica), and the Sljeme transmitter tower. Above hovers the boar, the mascot of Sljeme Athletics Club, the race organizer, tied with a rope to the chimney on which its owner, the Snow Queen, is leaning as she prepares for the race. The Snow Queen is the hotel under Sljeme, in front of which is the start and finish of the Sljeme Run.\n\nAlong with the main visual, a t-shirt, medal, runner's buff, and bib numbers were also designed for the competitors.",
          contentHr: "Sljemenski maraton svake godine inspiraciju za motiv crpi iz naslova i vizuala nekog antologijskog rock benda, albuma ili pjesme. 2021. godine bio je to legendarni album Pink Floyda 'Animals'. Siniša Mareković, autor koncepata vizualnih identiteta utrka naručio je ilustraciju na kojoj je umjesto tvornice s originalnog covera albuma vrh Medvednice – Sljeme, tri dimnjaka (dva od zagrebačke toplane na Trešnjevci i Savici i treći od rudnika Zrinski na Medvednici) i Sljemenski toranj. Iznad lebdi vepar, maskota Atletskog kluba Sljeme, organizatora utrke, vezan uzicom za dimnjak na koji se naslonila njegova vlasnica, Snježna kraljica, pripremajući se za utrku. Snježna kraljica je hotel pod Sljemenom ispred kojeg je start i cilj Sljemenskog maratona.\n\nUz glavni vizual dizajnirana je i majica, medalja, trkački šal i startni brojevi za natjecatelje."
        },
        {
          id: 'block-2-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_01.jpg',
          caption: 'T-shirt.',
          captionHr: 'Majica.'
        },
        {
          id: 'block-3-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_02.jpg',
          caption: 'T-shirt.',
          captionHr: 'Majica.'
        },
        {
          id: 'block-4-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_03.jpg',
          caption: 'Medal.',
          captionHr: 'Medalja.'
        },
        {
          id: 'block-5-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_04.jpg',
          caption: "'Buff' (runner's scarf).",
          captionHr: "'Bu' (trkački šal/marama)."
        },
        {
          id: 'block-6-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_05.jpg',
          caption: 'Medal (photo: Dinko Božulić, Sljeme AC).',
          captionHr: 'Medalja (foto: Dinko Božulić, AK Sljeme).'
        },
        {
          id: 'block-7-sljeme',
          type: 'text',
          content: "Sljeme Run 2022\n\n'Runners on the Storm' is the name of the 2022 Sljeme Marathon. The inspiration is, obviously, the song 'Riders on the Storm' by The Doors from the 1971 album 'L.A. Woman'. The name is rendered in stylized typography in the hippie style of the period when the band was at the peak of its popularity. The twisted letters with the upper ascending/descending line symbolize Sljeme with the transmitter tower at the top. Above the peak is depicted the face of frontman Jim Morrison framed by storm clouds. Although the visual identity foreshadowed a summer storm—which are common in August when the race is held—this one passed with ideal sunny and dry weather.\n\nAlong with the main visual, a t-shirt, medal, runner's buff, and bib numbers were also designed for the competitors.",
          contentHr: "Sljemenski maraton 2022.\n\n'Runners on the Storm' naziv je Sljemenskog maratona 2022. godine. Inspiracija je, očito, pjesma 'Riders on the Storm' The Doorsa s albuma 'L.A. Woman' iz 1971. Naziv je izveden stiliziranom tipografijom u hippie stilu razdoblja kad je bend bio na vrhuncu popularnosti. Vitičasta slova gornjom uzlazno/silaznom linijom simboliziraju Sljeme s tornjem odašiljača na vrhu. Iznad vrha je prikazano lice frontmana Jima Morissona uokvireno olujnim oblacima. Iako je vizualni identitet predskazivao ljetnu oluju, koje su u Augustu, kad se održava utrka uobičajene - ova je prošla s idealnim sunčanim i suhim vremenom.\n\nUz glavni vizual dizajnirana je i majica, medalja, trkački šal i startni brojevi za natjecatelje."
        },
        {
          id: 'block-8-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_01.jpg',
          caption: 'T-shirt.',
          captionHr: 'Majica.'
        },
        {
          id: 'block-9-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_02.jpg',
          caption: 'T-shirt.',
          captionHr: 'Majica.'
        },
        {
          id: 'block-10-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_03.jpg',
          caption: 'Medal.',
          captionHr: 'Medalja.'
        },
        {
          id: 'block-11-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_04.jpg',
          caption: "'Buff' (runner's scarf).",
          captionHr: "'Bu' (trkački šal/marama)."
        },
        {
          id: 'block-12-sljeme',
          type: 'image',
          content: '/projects/sljeme_maraton/slike/Sljemenski_maraton_2022_05.jpg',
          caption: 'Bib number (photo: Dinko Božulić, Sljeme AC).',
          captionHr: 'Startni broj (foto: Dinko Božulić, AK Sljeme).'
        },
        {
          id: 'block-13-sljeme',
          type: 'text',
          content: "Illustration/design: Davor Rukovanjski\nAuthor of the visual identity concept: Siniša Mareković\nPhotography: Dinko Božulić, Sljeme AC\nClient: Sljeme AC",
          contentHr: "Ilustracija/dizajn: Davor Rukovanjski\nAutor koncepta vizualnog identiteta: Siniša Mareković\nFotografije: Dinko Božulić, AK Sljeme\nKlijent: Atletski klub Sljeme"
        }
      ],
      category: 'Design / Illustration',
      year: '2021–2022',
      client: 'Sljeme Athletic Club / AK Sljeme',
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

    console.log('✅ Sljeme Maraton project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addSljemeMaratonProject();
