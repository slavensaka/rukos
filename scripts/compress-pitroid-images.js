const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PITROID_DIR = path.join(__dirname, '..', 'public', 'projects', 'insekticid', 'slike');
const QUALITY = 80;
const MAX_WIDTH = 1920;

let totalOriginalSize = 0;
let totalCompressedSize = 0;
let totalFiles = 0;

async function getFileSizeInMB(filePath) {
  const stats = fs.statSync(filePath);
  return stats.size / (1024 * 1024);
}

async function compressImage(imagePath) {
  try {
    const originalSize = await getFileSizeInMB(imagePath);
    totalOriginalSize += originalSize;

    const ext = path.extname(imagePath).toLowerCase();
    const tempPath = imagePath + '.tmp';

    const image = sharp(imagePath);
    const metadata = await image.metadata();

    if (originalSize < 0.1) {
      console.log(`  ⏭️  Skipped (already small): ${path.basename(imagePath)} (${originalSize.toFixed(2)} MB)`);
      totalCompressedSize += originalSize;
      return;
    }

    let pipeline = image;

    if (metadata.width > MAX_WIDTH) {
      pipeline = pipeline.resize(MAX_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({
        quality: QUALITY,
        progressive: true,
        mozjpeg: true
      });
    }

    await pipeline.toFile(tempPath);

    const compressedSize = await getFileSizeInMB(tempPath);
    totalCompressedSize += compressedSize;

    const savings = ((originalSize - compressedSize) / originalSize * 100);

    if (compressedSize < originalSize) {
      fs.unlinkSync(imagePath);
      fs.renameSync(tempPath, imagePath);
      console.log(`  ✓ ${path.basename(imagePath)}: ${originalSize.toFixed(2)} MB → ${compressedSize.toFixed(2)} MB (${savings.toFixed(1)}% smaller)`);
    } else {
      fs.unlinkSync(tempPath);
      console.log(`  ⏭️  Kept original: ${path.basename(imagePath)} (compressed would be larger)`);
    }

    totalFiles++;

  } catch (error) {
    console.error(`  ❌ Error compressing ${imagePath}:`, error.message);
  }
}

async function main() {
  console.log('🖼️  Compressing Pitroid Insekticid Images');
  console.log('==========================================\n');
  console.log(`Quality: ${QUALITY}%`);
  console.log(`Max width: ${MAX_WIDTH}px`);
  console.log(`Directory: ${PITROID_DIR}\n`);

  if (!fs.existsSync(PITROID_DIR)) {
    console.log('❌ Pitroid slike folder not found!');
    process.exit(1);
  }

  const files = fs.readdirSync(PITROID_DIR);
  const imageFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  });

  if (imageFiles.length === 0) {
    console.log('ℹ️  No images found');
    return;
  }

  console.log(`📁 Found ${imageFiles.length} images\n`);

  for (const file of imageFiles) {
    const filePath = path.join(PITROID_DIR, file);
    await compressImage(filePath);
  }

  console.log('\n' + '='.repeat(50));
  console.log('📊 Summary');
  console.log('='.repeat(50));
  console.log(`Total files processed: ${totalFiles}`);
  console.log(`Original total size: ${totalOriginalSize.toFixed(2)} MB`);
  console.log(`Compressed total size: ${totalCompressedSize.toFixed(2)} MB`);
  console.log(`Total savings: ${(totalOriginalSize - totalCompressedSize).toFixed(2)} MB (${((totalOriginalSize - totalCompressedSize) / totalOriginalSize * 100).toFixed(1)}%)`);
  console.log('\n✅ Compression complete!');
}

main().catch(console.error);
