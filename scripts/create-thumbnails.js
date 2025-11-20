const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = path.join(__dirname, '..', 'public', 'projects');
const THUMB_WIDTH = 800; // Optimal width for homepage grid (2 columns)
const QUALITY = 80;

async function createThumbnail(imagePath, projectFolder) {
  try {
    const filename = path.basename(imagePath);
    const thumbFilename = filename.replace(/\.(jpg|jpeg|png)$/i, '_thumb.$1');
    const thumbPath = path.join(PROJECTS_DIR, projectFolder, thumbFilename);

    // Skip if thumbnail already exists
    if (fs.existsSync(thumbPath)) {
      console.log(`  ⏭️  Thumbnail already exists: ${thumbFilename}`);
      return thumbPath;
    }

    const image = sharp(imagePath);
    const metadata = await image.metadata();

    await image
      .resize(THUMB_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true
      })
      .jpeg({
        quality: QUALITY,
        progressive: true,
        mozjpeg: true
      })
      .toFile(thumbPath);

    const originalSize = fs.statSync(imagePath).size / 1024;
    const thumbSize = fs.statSync(thumbPath).size / 1024;
    const savings = ((originalSize - thumbSize) / originalSize * 100);

    console.log(`  ✓ Created: ${thumbFilename} (${thumbSize.toFixed(1)}KB, ${savings.toFixed(1)}% smaller)`);
    return thumbPath;

  } catch (error) {
    console.error(`  ❌ Error creating thumbnail for ${imagePath}:`, error.message);
    return null;
  }
}

async function processProject(projectFolder, coverImage) {
  const imagePath = path.join(PROJECTS_DIR, projectFolder, path.basename(coverImage));

  if (!fs.existsSync(imagePath)) {
    console.log(`  ⚠️  Image not found: ${imagePath}`);
    return null;
  }

  return await createThumbnail(imagePath, projectFolder);
}

async function main() {
  console.log('🖼️  Creating Thumbnails for Homepage');
  console.log('=====================================\n');
  console.log(`Thumbnail width: ${THUMB_WIDTH}px`);
  console.log(`Quality: ${QUALITY}%\n`);

  // List of projects and their cover images
  const projects = [
    { folder: 'zpk/slike', cover: 'zpk_web_viz_01.jpg' },
    { folder: 'srce/slike', cover: 'srce_viz_01.jpg' },
    { folder: 'unrestricted/slike', cover: 'Unrectricted_Climb_viz_01.jpg' },
    { folder: 'markice/slike', cover: 'HP_marke_Osijek_viz_01.jpg' },
    { folder: 'medvedgrad/slike', cover: 'Medvedgrad_viz_01.jpg' },
    { folder: 'karlovacko/slike', cover: 'Karlovacko_Radler_viz_01.jpg' },
    { folder: 'organik', cover: 'Organic_viz_01.jpg' }
  ];

  let totalCreated = 0;

  for (const project of projects) {
    console.log(`📁 Processing ${project.folder}...`);
    const result = await processProject(project.folder, project.cover);
    if (result) totalCreated++;
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✅ Created ${totalCreated} thumbnails`);
  console.log('='.repeat(50));
}

main().catch(console.error);
