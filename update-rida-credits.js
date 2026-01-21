const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const updatedContentBlocks = [
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_01.jpg",
    caption: "Rida packaging. The design is multilingual, adapted for sales in the regional market.",
    captionHr: "Prikaz Rida ambalaže. Dizajn je višejezičan - prilagođen prodaji na regionalnom tržištu."
  },
  {
    type: "text",
    content: "<p>The Rida power tool packaging design strategically employs industrial visual language through a combination of turquoise with black panels that create strong contrast, while yellow accents (Li-Ion badge, logo) emphasize key technological advantages. The rough concrete pattern in the background communicates the context of use and industrial durability, positioning the product in the professional segment. The logo typography with angled, dynamic cuts suggests speed and precision, while sans-serif descriptions balance technological modernity with readability.</p><p>The composition follows category conventions – the dominant product photography showcases ergonomics, infographic icons communicate specifications, and clear information hierarchy guides consumers through technical features, ensuring the packaging both attracts and educates at the point of purchase.</p>",
    contentHr: "<p>Dizajn ambalaže Rida električnog alata koristi industrijski vizualni jezik kroz kombinaciju tirkizne boje s crnim plohama koje stvaraju snažan kontrast, dok žuti akcenti (Li-Ion badge, logotip) naglašavaju ključne tehnološke prednosti. Grubi betonski uzorak u pozadini komunicira kontekst upotrebe i industrijsku izdržljivost, pozicionirajući proizvod u profesionalni segment. Tipografija logotipa s kosim, dinamičnim rezovima sugerira brzinu i preciznost, dok sans-serif opisi balansiraju tehnološku modernost s čitljivošću.</p><p>Kompozicija prati konvencije kategorije – dominantna fotografija proizvoda prikazuje ergonomiju, infografske ikonice komuniciraju specifikacije, a jasna hijerarhija informacija vodi potrošača kroz tehnička svojstva, osiguravajući da ambalaža privlači i educira u trenutku kupnje.</p>"
  },
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_02.jpg",
    caption: "Rida packaging. The design is multilingual, adapted for sales in the regional market.",
    captionHr: "Rida električna stucilica. Dizajn je višejezičan - prilagođen prodaji na regionalnom tržištu."
  },
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_03.jpg",
    caption: "In addition to the power tool packaging, charger and battery packaging was also designed.",
    captionHr: "Uz ambalažu električnog alata, dizajnirana je i ambalaža za punjače i baterije."
  },
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_04.jpg",
    caption: "Rida tool line packaging.",
    captionHr: "Skupni prikaz ambalaže linije Rida alata."
  },
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_05.jpg",
    caption: "Packaging sleeve for the Rida screwdriver.",
    captionHr: "Plašt ambalaže Rida odvijača."
  },
  {
    type: "image",
    content: "/projects/rida/slike/Rida_vizual_06.jpg",
    caption: "Packaging sleeve for the battery charger and presentation of the products on a retail shelf.",
    captionHr: "Plašt ambalaže punjača baterije i prikaz artikala na polici trgovine."
  },
  {
    type: "text",
    content: "<p>Design: Davor Rukovanjski<br/>Client: Konzum plus d.o.o.</p>",
    contentHr: "<p>Dizajn: Davor Rukovanjski<br/>Klijent: Konzum plus d.o.o.</p>"
  }
];

async function updateProject() {
  console.log('Updating Rida project with credits...\n');

  try {
    const { data, error } = await supabase
      .from('Project')
      .update({ contentBlocks: updatedContentBlocks })
      .eq('slug', 'rida')
      .select();

    if (error) {
      console.error('Error updating project:', error);
      process.exit(1);
    }

    console.log('✓ Project updated successfully with credits!');
    console.log('Content blocks:', data[0].contentBlocks.length);
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

updateProject();
