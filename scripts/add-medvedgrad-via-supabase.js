require('dotenv/config');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addMedvedgradProject() {
  try {
    console.log('🔄 Adding Medvedgrad Brewery project to Supabase...\n');

    // Check if project already exists
    const { data: existing } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'pivovara-medvedgrad')
      .single();

    if (existing) {
      console.log('⚠️  Project already exists. Deleting...');
      await supabase
        .from('Project')
        .delete()
        .eq('slug', 'pivovara-medvedgrad');
    }

    const projectData = {
      title: 'Medvedgrad Brewery',
      titleHr: 'Pivovara Medvedgrad',
      slug: 'pivovara-medvedgrad',
      description: null,
      descriptionHr: null,
      coverImage: '/projects/medvedgrad/slike/Medvedgrad_viz_01.jpg',
      media: [
        '/projects/medvedgrad/slike/Medvedgrad_viz_01.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_03.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_04.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_05.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_06.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_07.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_08.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_09.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_10.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_11.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_12.jpg',
        '/projects/medvedgrad/slike/Medvedgrad_viz_13.jpg'
      ],
      contentBlocks: [
        {
          id: 'block-1-medvedgrad',
          type: 'text',
          content: "Medvedgrad Brewery's labels were redesigned at the end of 2018. Existing illustrations by Tomislav Tomić, for the labels of 'Crna kraljica' and 'Dva klasa', were given backgrounds in order to fit into the new design by Andrea Knapić.",
          contentHr: 'Krajem 2018. redizajnirane su etikete Pivovare Medvedgrad. Postojećim ilustracijama autora Tomislava Tomića, za etikete piva Crna kraljica i Dva klasa, dodana je pozadina kako bi se uklopile u novi dizajn autorice Andree Knapić.'
        },
        {
          id: 'block-2-medvedgrad',
          type: 'heading',
          content: 'Crna kraljica (Black Queen)',
          contentHr: 'Crna kraljica'
        },
        {
          id: 'block-3-medvedgrad',
          type: 'text',
          content: "In the mid-15th century, the notorious Counts of Celje lived in the Medvedgrad fortress, situated on the southern slopes of Medvednica, sowing fear and terror among the inhabitants of what was then Zagreb. Especially infamous was Countess Barbara of Celje, known as the Black Queen, a cruel beauty with long black hair, always dressed in black. She practiced black magic and commanded a fearsome raven, trained to gouge out eyes and tear the skin of anyone who crossed its mistress. The terrifying hobbies of the Black Queen are humorously illustrated on the new label for the dark beer.",
          contentHr: 'Sredinom 15. stoljeća u utvrdi Medvedgrad smještenoj na južnim obroncima Medvednice živjeli su zloglasni grofovi Celjski koji su sijali strah i teror među stanovnicima tadašnjeg Zagreba, a posebno je strašna bila grofica Barbara Celjska, poznata kao Crna kraljica, okrutna ljepotica duge crne kose, uvijek odjevena u crno. Bavila se crnom magijom, vladala strašnim gavranom, istreniranim da kopa oči i trga kožu onima koji su se zamjerili gospodarici. Strašni hobiji Crne kraljice duhovito su ilustrirani na novoj etiketi crnog piva.'
        },
        {
          id: 'block-4-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_03.jpg'
        },
        {
          id: 'block-5-medvedgrad',
          type: 'heading',
          content: 'Dva klasa (Two Classes)',
          contentHr: 'Dva klasa'
        },
        {
          id: 'block-6-medvedgrad',
          type: 'text',
          content: "'Dva klasa' was the first Croatian wheat beer, brewed from wheat and barley malt. The revised illustration tells the story of the Zagreb region, whose president was Stjepan Radić, and celebrates the importance of the connection between the City of Zagreb and today's Zagreb County, which supplied Zagreb with food grown by local farmers. Radić is the symbol of the farmer and their importance to Croatia. Ivan Tišov's painting, 'Stjepan Radić among the peasants' from 1928, is humorously reinterpreted as a farmer among city dwellers. The city dwellers are characters from Krešo Golik's legendary film, 'One Song a Day Takes Mischief Away', further emphasizing the inseparable bond between city and countryside.",
          contentHr: "Dva klasa prvo je hrvatsko pšenično pivo, a proizvodi se od pšeničnog i ječmenog slada. Dorađena ilustracija priča priču o Zagrebačkoj oblasti čiji je predsjednik bio Stjepan Radić, te baštini važnost povezanosti Grada Zagreba i današnje Zagrebačke županije koja je snabdjevala Zagreb namirnicama koje su uzgajali seljaci. Radić je simbol seljaka i njihove važnosti za Hrvatsku. Slika Ivana Tišova, 'Stjepan radić među seljacima' iz 1928. duhovito je reinterpretirana kao seljak među građanima Zagreba. Likovi građana su pak akteri legendarnog filma redatelja Kreše Golika, 'Tko pjeva zlo ne misli', pa je na taj način naglašena neraskidiva povezanost sela i grada."
        },
        {
          id: 'block-7-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_04.jpg'
        },
        {
          id: 'block-8-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_05.jpg'
        },
        {
          id: 'block-9-medvedgrad',
          type: 'heading',
          content: '8 Sons',
          contentHr: '8 Sons'
        },
        {
          id: 'block-10-medvedgrad',
          type: 'text',
          content: "Moersleutel Brewery from the Netherlands is a family brewery with a story similar to Medvedgrad Brewery. The four sons of both founders continue to create outstanding craft beers and develop a successful family business. The name 'Moersleutel' means 'wrench', making them 'beer engineers'. The beer '8 Sons' is a collaboration between the two breweries. In line with its name, the main motif on the label is the number eight, which is also the symbol for infinity. The four Dutch sons are depicted as four wrenches, while the four Zagreb, bear-like sons surf on an infinite wave of beer through outer space.",
          contentHr: "Pivovara Moersleutel iz Nizozemske je obiteljska pivovara koja ima sličnu priču kao i Pivovara Medvedgrad. Četiri sina oba osnivača nastavljaju stvarati vrhunska craft piva, kao i razvijati uspješan obiteljski biznis. Naziv pivovare Moersleutel je riječ koja znači 'ključ', ali onaj inženjerski, strojarski, pa ih čini 'pivskim inženjerima'. Pivo '8 Sons' kolaboracija je dvaju pivovara. Sukladno imenu piva, glavni motiv na etiketi je broj osam, ujedno i znak beskonačnosti. Četiri nizozemska sina prikazana su kao četiri ključa na kojima četiri zagrebačka, medvjedolika sina surfaju po beskonačnom valu piva kroz svemirsko prostranstvo."
        },
        {
          id: 'block-11-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_06.jpg'
        },
        {
          id: 'block-12-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_07.jpg'
        },
        {
          id: 'block-13-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_08.jpg'
        },
        {
          id: 'block-14-medvedgrad',
          type: 'heading',
          content: 'Gavran (Raven)',
          contentHr: 'Gavran'
        },
        {
          id: 'block-15-medvedgrad',
          type: 'text',
          content: "The 'Gavran' label interprets the legend of the terrifying, loyal assistant of the cruel Black Queen, the raven Tugomir, who, along with black magic, helped her spread fear throughout Medvedgrad. Tugomir was the queen's lover, cursed, and in the form of a large raven, he terrorized all who opposed her.",
          contentHr: 'Etiketa piva Gavran interpretacija je legende o zastrašujućem, vjernom pomoćniku okrutne Crne kraljice, gavranu Tugomiru, koji joj je omogućio da, uz crnu magiju, bude strah i trepet Medvedgrada. Tugomir je bio kraljičin ljubavnik na kojeg je bačen urok, a u obliku velikog gavrana terorizirao je sve koji su joj se zamjerili.'
        },
        {
          id: 'block-16-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_09.jpg'
        },
        {
          id: 'block-17-medvedgrad',
          type: 'heading',
          content: 'Strossmayer',
          contentHr: 'Strossmayer'
        },
        {
          id: 'block-18-medvedgrad',
          type: 'text',
          content: "Bishop, writer and Croatian great Josip Juraj Strossmayer, founder of the Croatian Academy of Sciences and Arts and the University of Zagreb, advocated for the inclusion of Marija Jurić Zagorka into the editorial office of the newspaper Obzor, despite opposition from other members, thus starting her professional path as the first female journalist in Central Europe, and proving to be a pioneer in the fight for women's rights. The illustration humorously reinterpreted Eugène Delacroix's painting 'Liberty Leading the People' – Strossmayer leads books, magazines, and paintings by Croatian authors, symbols of education and art, followed by reporter Zagorka and cameramen, symbolizing women's emancipation and a connection to today's times.",
          contentHr: "Biskup, pisac i hrvatski velikan Josip Juraj Strossmayer, osnivač HAZU-a i Hrvatskog i zagrebačkog sveučilišta, založio se za primanje Marije Jurić Zagorke u uredništvo novina Obzor, nasuprot protivljenju članova, čime je započeo njezin profesionalni put kao prve novinarke srednje Europe, čime se pokazao i kao pionirom borbe za ženska prava. Ilustracija je duhovita reinterpretacija slike Eugène Delacroixa 'Sloboda predvodi narod' – Strossmayer predvodi knjige, časopise i slike hrvatskih autora, simbole obrazovanja i umjetnosti, a slijedi ga izvjestiteljica Zagorka sa snimateljima, simbolizirajući žensku emancipaciju i poveznicu s današnjim vremenom."
        },
        {
          id: 'block-19-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_10.jpg'
        },
        {
          id: 'block-20-medvedgrad',
          type: 'heading',
          content: 'Newsletter and Production',
          contentHr: 'Newsletter i proizvodnja'
        },
        {
          id: 'block-21-medvedgrad',
          type: 'text',
          content: 'Illustrations created for Medvedgrad Brewery newsletter and production process visualization.',
          contentHr: 'Ilustracije kreirane za newsletter Pivovare Medvedgrad i vizualizacija procesa proizvodnje.'
        },
        {
          id: 'block-22-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_11.jpg'
        },
        {
          id: 'block-23-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_12.jpg'
        },
        {
          id: 'block-24-medvedgrad',
          type: 'image',
          content: '/projects/medvedgrad/slike/Medvedgrad_viz_13.jpg'
        },
        {
          id: 'block-25-medvedgrad',
          type: 'text',
          content: 'Illustrator: Davor Rukovanjski\nAuthor of original \'Crna kraljica\' and \'Dva klasa\' illustrations: Tomislav Tomić\nLabel design and concept: Andrea Knapić\nClient: Medvedgrad Brewery d.d.',
          contentHr: 'Ilustracija: Davor Rukovanjski\nAutor izvornih ilustracija Crna kraljica i Dva klasa: Tomislav Tomić\nDizajn i idejni koncept etiketa: Andrea Knapić\nKlijent: Pivovara Medvedgrad d.d.'
        }
      ],
      category: 'Illustration',
      year: '2018 – 2024',
      client: 'Medvedgrad Brewery',
      featured: false,
      archived: false,
      order: 5
    };

    const { data, error } = await supabase
      .from('Project')
      .insert([projectData])
      .select();

    if (error) {
      console.error('❌ Error inserting project:', error);
      throw error;
    }

    console.log('✅ Medvedgrad Brewery project added successfully!');
    console.log('Project ID:', data[0].id);
    console.log('Slug:', data[0].slug);
    console.log('Order:', data[0].order);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addMedvedgradProject();
