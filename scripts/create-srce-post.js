const { supabaseAdmin } = require('../lib/supabase.ts');

async function createSrceProject() {
  try {
    console.log('Creating SRCE project via Supabase...\n');

    // Text content from PDF - Croatian
    const mainTextHr = `Sveučilišni računski centar Sveučilišta u Zagrebu (Srce) najstarija je infrastrukturna ustanova hrvatske akademske i znanstvene zajednice u području izgradnje i primjene informacijskih i komunikacijskih tehnologija (ICT). Sastavnica je Sveučilišta u Zagrebu, koje je, kao tada jedino sveučilište u Hrvatskoj i osnovalo Srce 1971. godine. Srce je računski centar koji raspolaže značajnim računalnim sredstvima i središte je nacionalne e-infrastrukture (računalne, komunikacijske i informacijske infrastrukture), ali i ekspertno i obrazovno središte za primjenu ICT.

Zadatak je bio iskoristiti arhivske materijale Srca, koji su bili na raspolaganju, u relativno kratkom vremenskom okviru i prikazati ih na zanimljiv i interaktivan način. Dostupni arhivski materijali (fotografije, vizuali, dokumenti) uglavnom su preuzimani s web stranica, iz redovitih internih publikacija Srca i promotivnih i informativnih materijala koje objavljuje za promociju svojih usluga. Građa raznolike grafičke kvalitete i karaktera obrađena je računalnom manipulacijom (korištenje half-screen rastera) kako bi se kompenzirala niska rezulucija pojedinih vizuala i istovremeno postigao zabavan retro sistem lejauta knjige. Kako Srce ima početke u ranim sedamdesetim godinama prošlog stoljeća, napravljen je vizualni kod koji podsjeća na pikselizirane grafike niske rezolucije starih računala.

Interaktivni elementi su, prema želji i ideji klijenta prikazani kao pop-up vizuali koji se pojavljuju kroz knjižni blok. Od jednostavnih pop-up prozora do kompeksnijih sistema koji se presavijaju, pomiću i otkrivaju dodatni nivo informacija o pojedinom vremenskom poglavlju. Tako je postignuta veća emotivna povezanost čitatelja s tematikom vezanom za povijest i djelatnost Srca.

Dizajn monografije popraćen je i linearnim ilustracijama računala korištenih u Srcu u od početaka do 2023. Smisao je dati dodatnu vizualnu vrijednost sadržaju i u jednakom stilu prikazati napredak tehnologije u radoblju od pola stoljeća.`;

    // Text content from PDF - English
    const mainTextEn = `The University Computing Centre of the University of Zagreb (Srce) is the oldest infrastructural institution of the Croatian academic and scientific community in the field of development and application of information and communication technologies (ICT). It is a component of the University of Zagreb, which, at the time, as the only university in Croatia, founded Srce in 1971. Srce is a computing center that possesses significant computing resources and is the hub of the national e-infrastructure (computing, communication, and information infrastructure), as well as an expert and educational center for the application of ICT.

The purpose was to utilize Srce's archival materials, which were available, within a relatively short timeframe, and present them in an engaging and interactive manner. The available archival materials (photographs, visuals, documents) were mostly taken from websites, regular internal publications of Srce, and promotional and information materials it publishes to promote its services. Materials of various graphical quality and character were processed by digital manipulation (using half-screen raster technique) to compensate for the low resolution of some visuals while at the same time achieving a fun, retro book layout system. As Srce's beginnings trace back to the early seventies of the last century, a visual code reminiscent of the pixelated low-resolution graphics of old computers was created.

Interactive elements, at the client's request and according to their ideas, are displayed as pop-up visuals appearing throughout the book block. These range from simple pop-up windows to more complex systems that fold, move, and reveal an additional layer of information about a particular chronological chapter. This approach creates a stronger emotional connection for the reader to the topics related to the history and activities of Srce.

The monograph design also features linear illustrations of computers used at Srce from its beginnings up to 2023. The aim is to provide extra visual value to the content and display the progress of technology over half a century in a consistent style.`;

    const creditsHr = `Dizajn: Davor Rukovanjski, Aleksandar Kovač
Ilustracije: Davor Rukovanjski
Tisak: Kerschoset d.o.o.`;

    const creditsEn = `Design: Davor Rukovanjski, Aleksandar Kovač
Illustrations: Davor Rukovanjski
Print: Kerschoset d.o.o`;

    // Content blocks in order from PDF (matching the visual layout shown)
    const contentBlocks = [
      { id: `block-1-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_01.jpg' },
      { id: `block-2-${Date.now()}`, type: 'text', content: mainTextEn, contentHr: mainTextHr },
      { id: `block-3-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_02.jpg' },
      { id: `block-4-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_03.jpg' },
      { id: `block-5-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_04.jpg' },
      { id: `block-6-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_05.jpg' },
      { id: `block-7-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_06.jpg' },
      { id: `block-8-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_07.jpg' },
      { id: `block-9-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_08.jpg' },
      { id: `block-10-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_09.jpg' },
      { id: `block-11-${Date.now()}`, type: 'image', content: '/projects/srce/slike/srce_viz_10.jpg' },
      { id: `block-12-${Date.now()}`, type: 'text', content: creditsEn, contentHr: creditsHr },
    ];

    const mediaImages = contentBlocks
      .filter(block => block.type === 'image')
      .map(block => block.content);

    // Delete old one if exists
    await supabaseAdmin
      .from('Project')
      .delete()
      .eq('slug', 'srce-monografija');

    // Create new
    const { data, error } = await supabaseAdmin
      .from('Project')
      .insert([{
        title: 'Srce. A Brief Timeline of Achievements (1971–2023)',
        titleHr: 'Srce. Kratka kronologija postignuća (1971.–2023.)',
        slug: 'srce-monografija',
        coverImage: '/projects/srce/slike/srce_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Book/Publication Design',
        year: '2023',
        client: 'Sveučilište u Zagrebu, Sveučilišni računski centar',
        featured: true,
        archived: false,
        order: 2,
      }])
      .select()
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ SRCE project created successfully via Supabase!');
    console.log('Project ID:', data.id);
    console.log('Slug:', data.slug);
    console.log('Content blocks:', contentBlocks.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/srce-monografija');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createSrceProject();
