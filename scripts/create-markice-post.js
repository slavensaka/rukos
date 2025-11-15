const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createMarkiceProject() {
  try {
    // Text content - Croatian
    const introTextHr = `Hrvatski pošta – marke Osijek projekt je dizajniranja poštanskih maraka koje odražavaju bogatstvo kulturne i povijesne baštine grada Osijeka. Svaka marka u seriji predstavlja važan aspekt identiteta grada – od arhitektonskih znamenitosti, tradicije, do prirodnih ljepota. Cilj projekta bio je stvoriti vizualno atraktivne i kolekcionarski vrijedne markice koje će promovirati Osijek i njegovu kulturnu baštinu.`;

    const introTextEn = `Croatian Post – Osijek Stamps is a project for designing postage stamps that reflect the richness of the cultural and historical heritage of the city of Osijek. Each stamp in the series represents an important aspect of the city's identity – from architectural landmarks and traditions to natural beauty. The project's goal was to create visually attractive and collectible stamps that will promote Osijek and its cultural heritage.`;

    const designTextHr = `Dizajn maraka temelji se na detaljnoj ilustraciji i bogatoj kolornoj paleti koja odražava živopisnost Osijeka. Svaka marka pažljivo je komponirana kako bi istaknula specifični motiv – bilo da se radi o baranjskoj tradicijskoj nošnji, gradskoj arhitekturi ili prirodnim motivima poput rječnog krajolika.

Tipografija je klasična i elegantan, prilagođena tradicionalnom dizajnu poštanskih maraka, uz moderan pristup u obradi ilustracija. Svaka marka sadrži naziv "Hrvatska" i "Osijek", vrijednost markice te specifičan motiv koji je prepoznatljiv za grad.`;

    const designTextEn = `The stamp design is based on detailed illustration and a rich color palette that reflects the vibrancy of Osijek. Each stamp is carefully composed to highlight a specific motif – whether it's the Baranja traditional costume, city architecture, or natural motifs such as the river landscape.

The typography is classic and elegant, adapted to the traditional design of postage stamps, with a modern approach to illustration processing. Each stamp contains the name "Hrvatska" (Croatia) and "Osijek", the stamp value, and a specific motif recognizable for the city.`;

    const seriesTextHr = `Serija maraka obuhvaća različite aspekte Osijeka i Baranje, stvarajući kompletnu sliku regije. Od tvrđe, simbol grada, preko tradicijskih nošnji do prirodnih ljepota Drave i Dunava. Svaka marka je dio veće priče o identitetu istočne Slavonije.

Markice su dizajnirane za kolekcije i posebne prigode, s ciljem da postanu trajni ambasadori Osijeka u svijetu filatelije.`;

    const seriesTextEn = `The stamp series encompasses different aspects of Osijek and Baranja, creating a complete picture of the region. From the fortress, the city's symbol, through traditional costumes to the natural beauty of the Drava and Danube rivers. Each stamp is part of a larger story about the identity of eastern Slavonia.

The stamps are designed for collections and special occasions, with the goal of becoming permanent ambassadors of Osijek in the world of philately.`;

    const applicationTextHr = `Vizualni identitet maraka primjenjuje se na različitim formatima – od klasičnih perforiranih maraka, preko kolekcionarskih setova, do promotivnih materijala i digitalnih prezentacija. Svaki format osmišljen je kako bi zadržao vizualnu konzistentnost i kvalitetu koju zahtijeva ovaj specifičan medij.`;

    const applicationTextEn = `The visual identity of the stamps is applied in different formats – from classic perforated stamps, through collector's sets, to promotional materials and digital presentations. Each format is designed to maintain the visual consistency and quality required by this specific medium.`;

    // Content blocks in order
    const contentBlocks = [
      // Intro text
      { id: `block-1-${Date.now()}`, type: 'text', content: introTextEn, contentHr: introTextHr },

      // Main image
      { id: `block-2-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_01.jpg' },

      // Design text
      { id: `block-3-${Date.now()}`, type: 'text', content: designTextEn, contentHr: designTextHr },

      // Individual stamps and details
      { id: `block-4-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_02.jpg' },
      { id: `block-5-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_03.jpg' },

      // Series text
      { id: `block-6-${Date.now()}`, type: 'text', content: seriesTextEn, contentHr: seriesTextHr },

      { id: `block-7-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_04.jpg' },
      { id: `block-8-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_05.jpg' },

      // Application text
      { id: `block-9-${Date.now()}`, type: 'text', content: applicationTextEn, contentHr: applicationTextHr },

      // Final presentation
      { id: `block-10-${Date.now()}`, type: 'image', content: '/projects/markice/slike/HP_marke_Osijek_viz_06.jpg' },
    ];

    // Extract images for media array
    const mediaImages = contentBlocks
      .filter(block => block.type === 'image')
      .map(block => block.content);

    // Get current max order
    const maxOrderProject = await prisma.project.findFirst({
      orderBy: { order: 'desc' },
      select: { order: true }
    });
    const nextOrder = (maxOrderProject?.order || 0) + 1;

    // Create project
    const project = await prisma.project.create({
      data: {
        title: 'Croatian Post – Osijek Stamps',
        titleHr: 'Hrvatska Pošta – Marke Osijek',
        slug: 'hrvatska-posta-marke-osijek',
        coverImage: '/projects/markice/slike/HP_marke_Osijek_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Graphic Design',
        year: '2024',
        client: 'Hrvatska Pošta',
        featured: false,
        archived: false,
        order: nextOrder,
      },
    });

    console.log('✅ Hrvatska Pošta – Marke Osijek project created successfully!');
    console.log('Project ID:', project.id);
    console.log('Slug:', project.slug);
    console.log('Content blocks:', contentBlocks.length);
    console.log('Images:', mediaImages.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/hrvatska-posta-marke-osijek');

  } catch (error) {
    console.error('❌ Error creating Marke Osijek project:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

createMarkiceProject();
