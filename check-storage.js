const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';

async function checkStorage(slug) {
  console.log(`\n=== Checking Storage for ${slug} ===\n`);

  // Check root folder
  const { data: rootFiles, error: rootError } = await supabase.storage
    .from(BUCKET_NAME)
    .list(slug, {
      limit: 100,
      offset: 0,
    });

  if (rootError) {
    console.error('Error:', rootError);
    return;
  }

  if (rootFiles.length === 0) {
    console.log(`❌ No folder found for ${slug}/`);
    return;
  }

  console.log(`Found ${rootFiles.length} items in ${slug}/:`);
  rootFiles.forEach(f => {
    console.log(`  - ${f.name} ${f.id ? '(file)' : '(folder)'}`);
  });

  // Check slike subfolder
  const { data: slikeFiles, error: slikeError } = await supabase.storage
    .from(BUCKET_NAME)
    .list(`${slug}/slike`, {
      limit: 100,
      offset: 0,
    });

  if (!slikeError && slikeFiles.length > 0) {
    console.log(`\nFound ${slikeFiles.length} files in ${slug}/slike/:`);
    slikeFiles.forEach(f => console.log(`  - ${f.name}`));
  }
}

async function main() {
  const slugs = process.argv.slice(2);

  if (slugs.length === 0) {
    console.log('Usage: node check-storage.js <slug1> [slug2] ...');
    return;
  }

  for (const slug of slugs) {
    await checkStorage(slug);
  }
}

main().catch(console.error);
