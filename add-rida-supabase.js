const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const projectData = {
  slug: "rida",
  title: "Rida Power Tools",
  titleHr: "Rida električni alat",
  description: "Packaging Design for a Power Tool Line",
  descriptionHr: "Dizajn ambalaže linije električnog alata",
  year: "2022",
  client: "Konzum",
  category: "Packaging Design",
  coverImage: "/projects/rida/slike/Rida_vizual_01.jpg",
  featured: false,
  archived: false,
  order: 15,
  contentBlocks: [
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
    }
  ]
};

async function addProject() {
  console.log('Adding Rida project to Supabase...\n');

  try {
    // Check if project already exists
    const { data: existing, error: fetchError } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'rida')
      .maybeSingle();

    if (fetchError) {
      console.error('Error checking existing project:', fetchError);
      process.exit(1);
    }

    if (existing) {
      console.log('Project "rida" already exists. Updating...');
      const { data, error } = await supabase
        .from('Project')
        .update(projectData)
        .eq('slug', 'rida')
        .select();

      if (error) {
        console.error('Error updating project:', error);
        process.exit(1);
      }

      console.log('✓ Project updated successfully!');
      console.log(data);
    } else {
      const { data, error } = await supabase
        .from('Project')
        .insert([projectData])
        .select();

      if (error) {
        console.error('Error adding project:', error);
        process.exit(1);
      }

      console.log('✓ Project added successfully!');
      console.log(data);
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

addProject();
