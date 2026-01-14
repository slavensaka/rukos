require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addPitroidProject() {
  try {
    console.log('🔄 Adding Pitroid project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'pitroid')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'pitroid');
    }

    const projectData = {
      title: 'Pitroid',
      titleHr: 'Pitroid',
      slug: 'pitroid',
      description: 'Illustration system for the insecticide packaging redesign',
      descriptionHr: 'Ilustracije za redizajn linije ambalaže insekticida',
      coverImage: '/projects/insekticid/Pitroid_viz_01.jpg',
      media: [
        '/projects/insekticid/Pitroid_viz_01.jpg',
        '/projects/insekticid/Pitroid_viz_02.jpg',
        '/projects/insekticid/Pitroid_viz_03.jpg',
        '/projects/insekticid/Pitroid_viz_04.jpg',
        '/projects/insekticid/Pitroid_viz_05.jpg',
        '/projects/insekticid/Pitroid_viz_06.jpg',
        '/projects/insekticid/Pitroid_viz_07.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-pitroid',
          type: 'text',
          content: "In 2004, the redesign of the Pitroid insecticide packaging line represented a bold and unconventional move within the Croatian FMCG market. The client embraced a concept proposed by Nikola Žinić, Creative Director of Bruketa & Žinić, replacing a long-standing, generic packaging system that had fallen behind the competition with an unexpected and highly distinctive visual language inspired by classic 1950s and 1960s Hollywood horror and science-fiction movie posters.\n\nThe new line comprised 16 products, each illustrated with stylized insects depicted in dramatic low-angle perspective, making them appear oversized and menacing. In the background, a metropolitan skyline reminiscent of New York City created the impression of giant mutated insects invading an urban environment — a visual metaphor for the threat these products are designed to eliminate.\n\nThe range included sprays, traps, coils, sticky strips, as well as electric and portable devices with their corresponding refills, targeting mosquitoes, cockroaches, ants, flies and moths. A clear color-coding system was introduced to distinguish indoor and outdoor use, while each product featured a dominant insect illustration to indicate its specific purpose.\n\nThe design was highly successful and remained on retail shelves for more than a decade, until the next redesign in 2015. It was also selected for inclusion in the collection of the Museum of Contemporary Art in Zagreb.",
          contentHr: "Redizajn linije ambalaže insekticida Pitroid 2004. godine. bio je hrabar i inovativan iskorak u svojoj kategoriji proizvoda na hrvatskom tržištu. Klijent je pristao na ideju Nikole Žinića, kreativnog direktora agencije Bruketa & Žinić, da se do tad dugotrajni, generički dizajn ambalaže, koji je zaostajao za konkurencijom, zamijeni neočekivanim rješenjem baziranim na reinterpretaciji postera holivudskih horor i znanstvenofantastičnih filmova iz pedesetih i šezdesetih godina dvadesetog stoljeća.\n\nLinija od 16 proizvoda ilustrirana je stiliziranim kukcima, prikazanim u prvom planu iz donje stražnje perspektive, kako bi se doimali velikima i prijetećima, i panoramom velegrada, nalik na New York, u drugom planu - čime se dobio dojam gigantskih mutiranih kukaca koji napadaju grad - opasnosti koje se treba efikasno riješiti. Ambalaža je uključivala sprejeve, zamke, spirale, ljepljive trake, električne i mobilne aparate s pripadajućim punjenjima, za borbu protiv komaraca, žohara, mrava, muha i moljaca. Proizvodi su kodirani bojama ovisno u upotrebi u zatvorenim ili vanjskim prostorima i prikazom dominantnog kukca ovisno o namjeni proizvoda.\n\nDizajn bio dobro prihvaćen i imao dosta uspjeha, zadržao se na policama više od desetljeća (do redizajna 2015), a uvršten je i u fundus Muzeja Suvremene Umjetnosti u Zagrebu."
        },
        {
          id: 'block-2-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_01.jpg'
        },
        {
          id: 'block-3-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_02.jpg',
          caption: 'Pitroid packaging – baits, sprays and fly traps.',
          captionHr: 'Pitroid ambalaža - mamci, sprejevi i muholovke.'
        },
        {
          id: 'block-4-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_03.jpg',
          caption: 'Packaging of the electric device and mosquito coils.',
          captionHr: 'Prikaz ambalaže električnog aparata i spirala protiv komaraca.'
        },
        {
          id: 'block-5-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_04.jpg',
          caption: 'The packaging for the mobile device was developed later, in 2008, with a new mosquito illustration.',
          captionHr: 'Ambalaža za mobilni aparat nastala je naknadno, 2008. - s novom ilustracijom komaraca.'
        },
        {
          id: 'block-6-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_05.jpg',
          caption: 'Sleeve and packaging design for mosquito repellent sticks. The color code indicates the type of fragrance emitted by the product.',
          captionHr: 'Plašt i prikaz ambalaže štapića protiv komaraca. Kolor kod označava vrstu mirisa kojeg emitira proizvod.'
        },
        {
          id: 'block-7-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_06.jpg',
          caption: 'Packaging sleeve design for liquid refills and tablets for electric anti-mosquito heaters. The blue color suggests nighttime use.',
          captionHr: 'Prikaz dizajna plašta ambalaže tekućeg punjenja i tableta za električne aparate protiv komaraca. Plava boja sugerira noćnu upotrebu.'
        },
        {
          id: 'block-8-pitroid',
          type: 'image',
          content: '/projects/insekticid/Pitroid_viz_07.jpg',
          caption: 'While the earliest concepts explored a more literal homage to vintage horror and sci-fi posters, the production one adopted a city-scape backdrop, reinforcing the narrative of an urban invasion and positioning Pitroid as a powerful, visually iconic defender against pests.',
          captionHr: 'Dok je početni koncept ilustracije istraživao doslovniju posvetu klasičnim horor i znanstvenofantastičnim plakatima, konačna produkcijska verzija usvojila je pozadinu gradske panorame, čime se dodatno naglasila narativna ideja urbane invazije i Pitroid pozicionirao kao snažan, vizualno ikoničan brand insekticida.'
        },
        {
          id: 'block-9-pitroid',
          type: 'text',
          content: "Ilustration: Davor Rukovanjski\nConcept & Design: Bruketa&Žinić OM / Davor Bruketa, Nikola Žinić (Creative Directors)\nClient: Neva d.o.o.",
          contentHr: "Ilustracije: Davor Rukovanjski\nDizajn: Bruketa&Žinić OM / Davor Bruketa, Nikola Žinić (kreativni direktori)\nKlijent: Neva d.o.o."
        }
      ],
      category: 'Illustration',
      year: '2004',
      client: 'Bruketa & Žinić OM / Neva',
      featured: false,
      archived: false,
      order: 10
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Pitroid project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addPitroidProject();
