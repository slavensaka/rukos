const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';

async function checkStorageForOrganik() {
  console.log('=== Checking Supabase Storage for organik/ ===\n');

  // Check organik/ root
  console.log('1. Checking organik/ root:');
  const { data: rootFiles, error: rootError } = await supabase.storage
    .from(BUCKET_NAME)
    .list('organik', {
      limit: 100,
      offset: 0,
    });

  if (rootError) {
    console.error('Error:', rootError);
  } else {
    console.log(`   Found ${rootFiles.length} items`);
    rootFiles.forEach(f => console.log(`   - ${f.name} (${f.id ? 'file' : 'folder'})`));
  }

  // Check organik/slike/
  console.log('\n2. Checking organik/slike/:');
  const { data: slikeFiles, error: slikeError } = await supabase.storage
    .from(BUCKET_NAME)
    .list('organik/slike', {
      limit: 100,
      offset: 0,
    });

  if (slikeError) {
    console.error('Error:', slikeError);
  } else if (slikeFiles.length === 0) {
    console.log('   ❌ Empty folder - no images uploaded yet!');
  } else {
    console.log(`   ✓ Found ${slikeFiles.length} files:\n`);
    slikeFiles.forEach(file => {
      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(`organik/slike/${file.name}`);
      console.log(`   - ${file.name}`);
      console.log(`     ${urlData.publicUrl}`);
    });
  }
}

checkStorageForOrganik().catch(console.error);
