const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/projects/home_power/slike';
const outputDir = './public/projects/home_power/slike';

const files = [
  'Home_Power_viz_01.jpg',
  'Home_Power_viz_02.jpg',
  'Home_Power_viz_03.jpg',
  'Home_Power_viz_04.jpg',
  'Home_Power_viz_05.jpg'
];

async function optimizeImages() {
  console.log('Starting image optimization for Home Power...\n');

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
