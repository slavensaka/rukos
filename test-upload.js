const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const sharp = require('sharp');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'project-images';

async function testUpload() {
  console.log('=== Testing Supabase Storage Upload ===\n');

  // 1. Check bucket exists and permissions
  console.log('1. Checking bucket permissions...');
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

  console.log(`✓ Bucket found: ${BUCKET_NAME}`);
  console.log(`  - Public: ${bucket.public}`);
  console.log(`  - File size limit: ${bucket.file_size_limit / 1024 / 1024}MB`);
  console.log(`  - Allowed MIME types: ${bucket.allowed_mime_types?.join(', ') || 'all'}\n`);

  // 2. Create a test image
  console.log('2. Creating test image...');
  const testImagePath = './test-image.jpg';

  await sharp({
    create: {
      width: 500,
      height: 500,
      channels: 3,
      background: { r: 255, g: 0, b: 0 }
    }
  })
  .jpeg()
  .toFile(testImagePath);

  console.log('✓ Test image created\n');

  // 3. Convert and optimize like the upload API does
  console.log('3. Optimizing image...');
  const imageBuffer = fs.readFileSync(testImagePath);

  const optimizedBuffer = await sharp(imageBuffer)
    .resize(2400, 2400, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({
      quality: 85,
      effort: 6,
    })
    .toBuffer();

  console.log(`✓ Image optimized (${(optimizedBuffer.length / 1024).toFixed(2)}KB)\n`);

  // 4. Upload to Supabase Storage
  console.log('4. Uploading to Supabase Storage...');
  const timestamp = Date.now();
  const storagePath = `test/slike/test-upload-${timestamp}.webp`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, optimizedBuffer, {
      contentType: 'image/webp',
      upsert: false,
      cacheControl: '31536000',
    });

  if (error) {
    console.error('✗ Upload failed:', error);
    console.error('   Message:', error.message);
    console.error('   Status:', error.statusCode);
    return;
  }

  console.log('✓ Upload successful!');
  console.log(`  - Path: ${data.path}\n`);

  // 5. Get public URL
  console.log('5. Getting public URL...');
  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(storagePath);

  console.log(`✓ Public URL: ${urlData.publicUrl}\n`);

  // 6. Test if URL is accessible
  console.log('6. Testing URL accessibility...');
  const response = await fetch(urlData.publicUrl);

  if (response.ok) {
    console.log(`✓ Image is accessible (${response.status} ${response.statusText})`);
    console.log(`  - Size: ${(parseInt(response.headers.get('content-length')) / 1024).toFixed(2)}KB`);
    console.log(`  - Type: ${response.headers.get('content-type')}`);
  } else {
    console.error(`✗ Image not accessible (${response.status} ${response.statusText})`);
  }

  // 7. Cleanup
  console.log('\n7. Cleaning up...');
  fs.unlinkSync(testImagePath);

  const { error: deleteError } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([storagePath]);

  if (deleteError) {
    console.warn(`⚠ Failed to delete test image: ${deleteError.message}`);
  } else {
    console.log('✓ Test image deleted');
  }

  console.log('\n=== Test Complete ===');
}

testUpload().catch(console.error);
