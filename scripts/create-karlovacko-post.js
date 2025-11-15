const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createKarlovackoProject() {
  try {
    // Text content - Croatian
    const introTextHr = `Karlovačko Radler brend koji je konstantno prisutan na hrvatskom tržištu, poznat je po svojoj svježini i laganoj pitkosti. Kombinacija piva i prirodnih voćnih sokova čini ga idealnim osvježavajućim pićem za svaku priliku. U sklopu kontinuiranog unapređenja brenda, razvijen je novi vizualni identitet koji naglašava dinamičnost, svježinu i modernost proizvoda.`;

    const introTextEn = `Karlovačko Radler, a brand with a constant presence in the Croatian market, is known for its freshness and easy drinkability. The combination of beer and natural fruit juices makes it an ideal refreshing beverage for any occasion. As part of the brand's continuous improvement, a new visual identity has been developed that emphasizes the product's dynamism, freshness, and modernity.`;

    const designTextHr = `Novi dizajn Karlovačko Radlera temelji se na čistim linijama, živahnim bojama i dinamičnim elementima koji odražavaju energiju i svježinu proizvoda. Vizualni identitet je osmišljen tako da bude odmah prepoznatljiv na policama i privlačan mlađoj ciljnoj skupini koja cijeni kvalitetu i stil.

Tipografija je moderna i čitka, a paleta boja odabrana je prema različitim okusima Radlera – citrus, grejp i limun. Svaka varijanta proizvoda ima svoju prepoznatljiv boju koja olakšava identifikaciju i stvara vizualnu hijerarhiju unutar linije proizvoda.`;

    const designTextEn = `The new design of Karlovačko Radler is based on clean lines, vibrant colors, and dynamic elements that reflect the energy and freshness of the product. The visual identity is designed to be immediately recognizable on shelves and appealing to a younger target audience that values quality and style.

The typography is modern and legible, and the color palette is selected according to different Radler flavors – citrus, grapefruit, and lemon. Each product variant has its own recognizable color that facilitates identification and creates a visual hierarchy within the product line.`;

    const applicationTextHr = `Vizualni identitet primijenjen je na svim točkama kontakta s potrošačima – od ambalaže proizvoda, preko promotivnih materijala, do digitalne komunikacije na društvenim mrežama i web stranici. Konzistentnost u primjeni elemenata identiteta osigurava snažnu prisutnost brenda i prepoznatljivost na tržištu.`;

    const applicationTextEn = `The visual identity has been applied at all consumer touchpoints – from product packaging, through promotional materials, to digital communication on social networks and the website. Consistency in applying identity elements ensures a strong brand presence and market recognition.`;

    // Content blocks in order
    const contentBlocks = [
      // Intro text
      { id: `block-1-${Date.now()}`, type: 'text', content: introTextEn, contentHr: introTextHr },

      // Main image
      { id: `block-2-${Date.now()}`, type: 'image', content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_01.jpg' },

      // Design text
      { id: `block-3-${Date.now()}`, type: 'text', content: designTextEn, contentHr: designTextHr },

      // Product variants
      { id: `block-4-${Date.now()}`, type: 'image', content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_02.jpg' },
      { id: `block-5-${Date.now()}`, type: 'image', content: '/projects/karlovacko/slike/Karlovacko_Radler_viz_03.jpg' },

      // Application text
      { id: `block-6-${Date.now()}`, type: 'text', content: applicationTextEn, contentHr: applicationTextHr },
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
        title: 'Karlovačko Radler',
        titleHr: 'Karlovačko Radler',
        slug: 'karlovacko-radler',
        coverImage: '/projects/karlovacko/slike/Karlovacko_Radler_viz_01.jpg',
        media: mediaImages,
        contentBlocks: contentBlocks,
        category: 'Branding',
        year: '2024',
        client: 'Karlovačko Brewery',
        featured: false,
        archived: false,
        order: nextOrder,
      },
    });

    console.log('✅ Karlovačko Radler project created successfully!');
    console.log('Project ID:', project.id);
    console.log('Slug:', project.slug);
    console.log('Content blocks:', contentBlocks.length);
    console.log('Images:', mediaImages.length);
    console.log('\n🔗 View at: http://localhost:3000/projects/karlovacko-radler');

  } catch (error) {
    console.error('❌ Error creating Karlovačko Radler project:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

createKarlovackoProject();
