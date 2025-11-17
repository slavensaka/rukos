const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = path.join(__dirname, '..', 'public', 'projects');
const QUALITY = 80; // JPEG quality (0-100)
const MAX_WIDTH = 1920; // Maximum width in pixels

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

    // Read and process image
    const image = sharp(imagePath);
    const metadata = await image.metadata();

    // Skip if image is already small enough
    if (originalSize < 0.1) {
      console.log(`  ⏭️  Skipped (already small): ${path.basename(imagePath)} (${originalSize.toFixed(2)} MB)`);
      totalCompressedSize += originalSize;
      return;
    }

    let pipeline = image;

    // Resize if too large
    if (metadata.width > MAX_WIDTH) {
      pipeline = pipeline.resize(MAX_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    // Compress based on format
    if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({
        quality: QUALITY,
        progressive: true,
        mozjpeg: true
      });
    } else if (ext === '.png') {
      pipeline = pipeline.png({
        quality: QUALITY,
        compressionLevel: 9,
        progressive: true
      });
    } else if (ext === '.webp') {
      pipeline = pipeline.webp({
        quality: QUALITY
      });
    }

    // Save to temp file
    await pipeline.toFile(tempPath);

    const compressedSize = await getFileSizeInMB(tempPath);
    totalCompressedSize += compressedSize;

    const savings = ((originalSize - compressedSize) / originalSize * 100);

    if (compressedSize < originalSize) {
      // Replace original with compressed
      fs.unlinkSync(imagePath);
      fs.renameSync(tempPath, imagePath);
      console.log(`  ✓ ${path.basename(imagePath)}: ${originalSize.toFixed(2)} MB → ${compressedSize.toFixed(2)} MB (${savings.toFixed(1)}% smaller)`);
    } else {
      // Keep original
      fs.unlinkSync(tempPath);
      console.log(`  ⏭️  Kept original: ${path.basename(imagePath)} (compressed would be larger)`);
    }

    totalFiles++;

  } catch (error) {
    console.error(`  ❌ Error compressing ${imagePath}:`, error.message);
  }
}

async function compressFolder(folderPath, folderName) {
  console.log(`\n📁 Processing ${folderName}...`);

  if (!fs.existsSync(folderPath)) {
    console.log(`  ⚠️  Folder not found, skipping`);
    return;
  }

  const files = fs.readdirSync(folderPath);
  const imageFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  });

  if (imageFiles.length === 0) {
    console.log(`  ℹ️  No images found`);
    return;
  }

  for (const file of imageFiles) {
    const filePath = path.join(folderPath, file);
    await compressImage(filePath);
  }
}

async function main() {
  console.log('🖼️  Image Compression Tool');
  console.log('========================\n');
  console.log(`Quality: ${QUALITY}%`);
  console.log(`Max width: ${MAX_WIDTH}px`);
  console.log(`Target directory: ${PROJECTS_DIR}\n`);

  const projectFolders = [
    'zpk/slike',
    'medvedgrad/slike',
    'srce/slike',
    'markice/slike',
    'unrestricted/slike',
    'karlovacko/slike'
  ];

  for (const folder of projectFolders) {
    const folderPath = path.join(PROJECTS_DIR, folder);
    await compressFolder(folderPath, folder);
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
