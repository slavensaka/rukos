const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.production' });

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

// Local paths - will be converted to CDN URLs in production by lib/images.ts helper
const projectData = {
  slug: "home_power",
  title: "Home Power Batteries",
  titleHr: "Home Power baterije",
  description: "Battery Packaging Design",
  descriptionHr: "Dizajn ambalaže za baterije",
  year: "2024",
  client: "Konzum",
  category: "Packaging Design",
  coverImage: "/projects/home_power/slike/Home_Power_viz_01.jpg",
  featured: false,
  archived: false,
  order: 16,
  contentBlocks: [
    {
      type: "text",
      content: "<p>The redesign of the Home battery packaging for Konzum introduces a clear modernization through a refined, typography-driven, and systematically organized visual identity aligned with contemporary category standards.</p><p>The new Power logotype, derived from the Changa typeface used as the primary typography across the Home product line, ensures brand consistency while creating a distinctive and energetic shelf presence. A color-coding system based on battery types (AA, AAA, CR series) improves range navigation and enables quicker consumer orientation in the retail environment. A benefit icon system and clearly structured information hierarchy elevate perceived product quality and align the visual language with leading brands in the category. Functional improvements, such as barcodes placed on both sides of the packaging, demonstrate that the design addresses not only aesthetics but also operational efficiency at the point of sale.</p>",
      contentHr: "<p>Redizajn ambalaže za Konzumovu liniju Home baterija donosi jasno vidljivu modernizaciju kroz pročišćen, tipografski snažan i sustavno organiziran vizualni identitet usklađen sa suvremenim kategorijskim standardima.</p><p>Novi Power logotip, izveden iz tipografije Changa koja nosi cjelokupni vizualni sustav Home linije, stvara dosljednost brenda i prepoznatljiv, energičan karakter na polici. Uvedeni kolor-kod prema tipovima baterija (AA, AAA, CR serije) poboljšava navigaciju unutar asortimana i olakšava brzu orijentaciju potrošača u maloprodajnom okruženju. Sustav ikona s istaknutim benefitima te jasno strukturirana hijerarhija informacija podižu percepciju kvalitete i približavaju proizvod vizualnom jeziku vodećih brendova u kategoriji. Funkcionalna poboljšanja, poput barkoda s obje strane ambalaže (koji ubrzava proces očitanja artikla na blagajni) pokazuju da dizajn ne rješava samo estetiku nego i optimizira operativnu učinkovitost na prodajnom mjestu.</p>"
    },
    {
      type: "image",
      content: "/projects/home_power/slike/Home_Power_viz_01.jpg",
      caption: "AAA battery packaging. In addition to the packaging, the battery sleeve design for AAA and AA batteries was also developed.",
      captionHr: "Prikaz ambalaže AAA baterija. Uz ambalažu, dizajniran je i plašt AAA i AA baterija."
    },
    {
      type: "image",
      content: "/projects/home_power/slike/Home_Power_viz_02.jpg",
      caption: "AA battery packaging.",
      captionHr: "Prikaz ambalaže AA baterija."
    },
    {
      type: "image",
      content: "/projects/home_power/slike/Home_Power_viz_03.jpg",
      caption: "CR-type battery packaging.",
      captionHr: "Prikaz CR-tipa baterija."
    },
    {
      type: "image",
      content: "/projects/home_power/slike/Home_Power_viz_04.jpg",
      caption: "Comparison with the previous Home battery packaging design. The lightning element was retained and reinterpreted within the Power logotype.",
      captionHr: "Usporedba s prethodnim dizajnom ambalaže Home baterija. Element munje zadržan je i reinterpretiran unutar Power logotipa."
    }
  ]
};

async function addProject() {
  console.log('Adding Home Power project to PRODUCTION Supabase...\n');

  try {
    // Check if project already exists
    const { data: existing, error: fetchError } = await supabase
      .from('Project')
      .select('id')
      .eq('slug', 'home_power')
      .maybeSingle();

    if (fetchError) {
      console.error('Error checking existing project:', fetchError);
      process.exit(1);
    }

    if (existing) {
      console.log('Project "home_power" already exists on PRODUCTION. Updating...');
      const { data, error } = await supabase
        .from('Project')
        .update(projectData)
        .eq('slug', 'home_power')
        .select();

      if (error) {
        console.error('Error updating project:', error);
        process.exit(1);
      }

      console.log('✓ PRODUCTION Project updated successfully!');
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

      console.log('✓ PRODUCTION Project added successfully!');
      console.log(data);
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

addProject();
