const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Use Desktop path as source
const inputDir = 'C:/Users/slave/Desktop/projects/ledo/slike';
const outputDir = './public/projects/ledo/slike';

const files = [
  'Ledo_sladoledi_viz_01.jpg',
  'Ledo_sladoledi_viz_02.jpg',
  'Ledo_sladoledi_viz_03.jpg',
  'Ledo_sladoledi_viz_04.jpg',
  'Ledo_sladoledi_viz_05.jpg',
  'Ledo_sladoledi_viz_06.jpg',
  'Ledo_sladoledi_viz_07.jpg'
];

async function optimizeImages() {
  console.log('Starting image optimization for Ledo...\n');

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file);

    // Create backup in Desktop folder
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
  console.log(`\nOptimized images saved to: ${outputDir}`);
}

optimizeImages();
