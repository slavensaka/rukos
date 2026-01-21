const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/projects/rida/slike';
const outputDir = './public/projects/rida/slike';

const files = [
  'Rida_vizual_01.jpg',
  'Rida_vizual_01b.jpg',
  'Rida_vizual_02.jpg',
  'Rida_vizual_02b.jpg',
  'Rida_vizual_03.jpg',
  'Rida_vizual_03b.jpg',
  'Rida_vizual_04.jpg',
  'Rida_vizual_04b.jpg',
  'Rida_vizual_05.jpg',
  'Rida_vizual_06.jpg'
];

async function optimizeImages() {
  console.log('Starting image optimization...\n');

  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file);

    // Create backup
    const backupPath = path.join(inputDir, file + '.backup');
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(inputPath, backupPath);
      console.log(`Backed up: ${file}`);
    }

    try {
      const inputStats = fs.statSync(inputPath);
      const inputSizeMB = (inputStats.size / 1024 / 1024).toFixed(2);

      // Optimize image
      await sharp(inputPath)
        .jpeg({
          quality: 85,
          progressive: true,
          mozjpeg: true
        })
        .toFile(outputPath + '.tmp');

      // Replace original with optimized
      fs.renameSync(outputPath + '.tmp', outputPath);

      const outputStats = fs.statSync(outputPath);
      const outputSizeMB = (outputStats.size / 1024 / 1024).toFixed(2);
      const savings = ((1 - outputStats.size / inputStats.size) * 100).toFixed(1);

      console.log(`✓ ${file}: ${inputSizeMB}MB → ${outputSizeMB}MB (saved ${savings}%)`);
    } catch (error) {
      console.error(`✗ Error optimizing ${file}:`, error.message);
    }
  }

  console.log('\nOptimization complete!');
}

optimizeImages();
