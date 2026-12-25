const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.production' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const BUCKET = 'project-images';
const STORAGE_BASE = `${supabaseUrl}/storage/v1/object/public/${BUCKET}`;

const LOCAL_DIR = path.join(__dirname, '..', 'public', 'projects', 'home_power', 'slike');
const STORAGE_PREFIX = 'home_power/slike';

const IMAGES = [
  'Home_Power_viz_01.jpg',
  'Home_Power_viz_02.jpg',
  'Home_Power_viz_03.jpg',
  'Home_Power_viz_04.jpg',
  'Home_Power_viz_05.jpg',
];

async function uploadImage(filename) {
  const localPath = path.join(LOCAL_DIR, filename);
  const storagePath = `${STORAGE_PREFIX}/${filename}`;

  if (!fs.existsSync(localPath)) {
    console.log(`  ⚠️  File not found: ${localPath}`);
    return null;
  }

  const fileBuffer = fs.readFileSync(localPath);
  const contentType = filename.endsWith('.jpg') ? 'image/jpeg' : 'image/webp';

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, fileBuffer, {
      contentType,
      upsert: true,
      cacheControl: '31536000',
    });

  if (error) {
    console.log(`  ❌ Error uploading ${filename}: ${error.message}`);
    return null;
  }

  const url = `${STORAGE_BASE}/${storagePath}`;
  console.log(`  ✓ Uploaded: ${filename}`);
  return url;
}

async function run() {
  console.log('Uploading Home Power images to Supabase Storage...\n');

  const uploadedUrls = {};
  for (const img of IMAGES) {
    const url = await uploadImage(img);
    if (url) uploadedUrls[img] = url;
  }

  console.log('\nUploaded URLs:');
  Object.entries(uploadedUrls).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

  const coverImage = uploadedUrls['Home_Power_viz_01.jpg'];
  if (!coverImage) {
    console.error('\n❌ Cover image not uploaded, aborting database update.');
    process.exit(1);
  }

  const projectData = {
    title: 'Home Power Batteries',
    titleHr: 'Home Power baterije',
    slug: 'home_power',
    description: 'Battery Packaging Design',
    descriptionHr: 'Dizajn ambalaže za baterije',
    year: '2024',
    client: 'Konzum',
    category: 'Packaging Design',
    coverImage,
    featured: false,
    archived: false,
    order: 16,
    contentBlocks: [
      {
        id: 'hp-text-1',
        type: 'text',
        content: '<p>The redesign of the Home battery packaging for Konzum introduces a clear modernization through a refined, typography-driven, and systematically organized visual identity aligned with contemporary category standards.</p><p>The new Power logotype, derived from the Changa typeface used as the primary typography across the Home product line, ensures brand consistency while creating a distinctive and energetic shelf presence. A color-coding system based on battery types (AA, AAA, CR series) improves range navigation and enables quicker consumer orientation in the retail environment. A benefit icon system and clearly structured information hierarchy elevate perceived product quality and align the visual language with leading brands in the category. Functional improvements, such as barcodes placed on both sides of the packaging, demonstrate that the design addresses not only aesthetics but also operational efficiency at the point of sale.</p>',
        contentHr: '<p>Redizajn ambalaže za Konzumovu liniju Home baterija donosi jasno vidljivu modernizaciju kroz pročišćen, tipografski snažan i sustavno organiziran vizualni identitet usklađen sa suvremenim kategorijskim standardima.</p><p>Novi Power logotip, izveden iz tipografije Changa koja nosi cjelokupni vizualni sustav Home linije, stvara dosljednost brenda i prepoznatljiv, energičan karakter na polici. Uvedeni kolor-kod prema tipovima baterija (AA, AAA, CR serije) poboljšava navigaciju unutar asortimana i olakšava brzu orijentaciju potrošača u maloprodajnom okruženju. Sustav ikona s istaknutim benefitima te jasno strukturirana hijerarhija informacija podižu percepciju kvalitete i približavaju proizvod vizualnom jeziku vodećih brendova u kategoriji. Funkcionalna poboljšanja, poput barkoda s obje strane ambalaže (koji ubrzava proces očitanja artikla na blagajni) pokazuju da dizajn ne rješava samo estetiku nego i optimizira operativnu učinkovitost na prodajnom mjestu.</p>'
      },
      {
        id: 'hp-img-1',
        type: 'image',
        content: uploadedUrls['Home_Power_viz_01.jpg'] || '',
        caption: 'AAA battery packaging. In addition to the packaging, the battery sleeve design for AAA and AA batteries was also developed.',
        captionHr: 'Prikaz ambalaže AAA baterija. Uz ambalažu, dizajniran je i plašt AAA i AA baterija.'
      },
      {
        id: 'hp-img-2',
        type: 'image',
        content: uploadedUrls['Home_Power_viz_02.jpg'] || '',
        caption: 'AA battery packaging.',
        captionHr: 'Prikaz ambalaže AA baterija.'
      },
      {
        id: 'hp-img-3',
        type: 'image',
        content: uploadedUrls['Home_Power_viz_03.jpg'] || '',
        caption: 'CR-type battery packaging.',
        captionHr: 'Prikaz CR-tipa baterija.'
      },
      {
        id: 'hp-img-4',
        type: 'image',
        content: uploadedUrls['Home_Power_viz_04.jpg'] || '',
        caption: 'Comparison with the previous Home battery packaging design. The lightning element was retained and reinterpreted within the Power logotype.',
        captionHr: 'Usporedba s prethodnim dizajnom ambalaže Home baterija. Element munje zadržan je i reinterpretiran unutar Power logotipa.'
      },
      {
        id: 'hp-img-5',
        type: 'image',
        content: uploadedUrls['Home_Power_viz_05.jpg'] || '',
        caption: '',
        captionHr: ''
      },
    ].filter(b => b.type !== 'image' || b.content),
  };

  console.log('\nAdding/updating project in Supabase database...');

  const { data: existing } = await supabase
    .from('Project')
    .select('id')
    .eq('slug', 'home_power')
    .maybeSingle();

  let result;
  if (existing) {
    console.log('  Project exists — updating...');
    result = await supabase
      .from('Project')
      .update(projectData)
      .eq('slug', 'home_power')
      .select()
      .single();
  } else {
    console.log('  Project does not exist — inserting...');
    result = await supabase
      .from('Project')
      .insert([projectData])
      .select()
      .single();
  }

  if (result.error) {
    console.error('  ❌ Database error:', result.error.message);
    process.exit(1);
  }

  console.log('  ✓ Project saved successfully!');
  console.log(`\nDone! Visit: https://rukos.vercel.app/projects/home_power`);
}

run();
