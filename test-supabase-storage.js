const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';

async function test() {
  console.log('=== Supabase Storage Test ===\n');

  // 1. Check bucket exists
  console.log('1. Checking bucket...');
  const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();

  if (bucketError) {
    console.error('✗ Error listing buckets:', bucketError);
    return;
  }

  const bucket = buckets.find(b => b.name === BUCKET_NAME);
  if (!bucket) {
    console.error(`✗ Bucket "${BUCKET_NAME}" not found`);
    return;
  }

  console.log(`✓ Bucket "${BUCKET_NAME}" found`);
  console.log(`  - Public: ${bucket.public}`);
  console.log(`  - Created: ${bucket.created_at}\n`);

  // 2. List files in bucket
  console.log('2. Listing files in bucket...');
  const { data: files, error: filesError } = await supabase.storage
    .from(BUCKET_NAME)
    .list('', { limit: 5 });

  if (filesError) {
    console.error('✗ Error listing files:', filesError);
    return;
  }

  console.log(`✓ Found ${files.length} directories/files (showing first 5):`);
  files.forEach(file => {
    console.log(`  - ${file.name}`);
  });
  console.log();

  // 3. Check database URLs
  console.log('3. Checking database project URLs...');
  const { data: projects, error: dbError } = await supabase
    .from('Project')
    .select('slug, coverImage, media')
    .limit(5);

  if (dbError) {
    console.error('✗ Error fetching projects:', dbError);
    return;
  }

  console.log(`✓ Checking ${projects.length} projects:\n`);

  let supabaseCount = 0;
  let legacyCount = 0;

  projects.forEach(project => {
    const isSupabaseCover = project.coverImage?.includes('supabase.co/storage');
    const hasSupabaseMedia = project.media?.some(url => url.includes('supabase.co/storage'));

    if (isSupabaseCover) supabaseCount++;
    else if (project.coverImage) legacyCount++;

    console.log(`Project: ${project.slug}`);
    console.log(`  Cover: ${isSupabaseCover ? '✓ Supabase Storage' : (project.coverImage ? '⚠ Legacy path' : '- None')}`);

    if (project.media && project.media.length > 0) {
      console.log(`  Media: ${hasSupabaseMedia ? '✓ Supabase Storage' : '⚠ Legacy path'} (${project.media.length} files)`);
    }
    console.log();
  });

  console.log('Summary:');
  console.log(`  Supabase Storage: ${supabaseCount} projects`);
  console.log(`  Legacy paths: ${legacyCount} projects\n`);

  // 4. Test public URL
  if (files.length > 0 && files[0].id) {
    console.log('4. Testing public URL access...');
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl('ledo/slike/Ledo_sladoledi_viz_01.jpg');

    console.log(`✓ Sample public URL:`);
    console.log(`  ${urlData.publicUrl}\n`);
  }

  console.log('=== Test Complete ===');
}

test();
