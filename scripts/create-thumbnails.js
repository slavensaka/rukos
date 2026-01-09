const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = path.join(__dirname, '..', 'public', 'projects');
const THUMB_WIDTH = 800; // Optimal width for homepage grid (2 columns)
const QUALITY_JPEG = 80;
const QUALITY_WEBP = 75; // WebP can use lower quality for same visual result

async function createThumbnail(imagePath, projectFolder) {
  try {
    const filename = path.basename(imagePath);
    const thumbFilename = filename.replace(/\.(jpg|jpeg|png)$/i, '_thumb.$1');
    const thumbPath = path.join(PROJECTS_DIR, projectFolder, thumbFilename);

    // WebP thumbnail filename
    const webpFilename = filename.replace(/\.(jpg|jpeg|png)$/i, '_thumb.webp');
    const webpPath = path.join(PROJECTS_DIR, projectFolder, webpFilename);

    const image = sharp(imagePath);
    const metadata = await image.metadata();

    let jpegCreated = false;
    let webpCreated = false;

    // Create JPEG thumbnail (fallback for older browsers)
    if (!fs.existsSync(thumbPath)) {
      await sharp(imagePath)
        .resize(THUMB_WIDTH, null, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .jpeg({
          quality: QUALITY_JPEG,
          progressive: true,
          mozjpeg: true
        })
        .toFile(thumbPath);

      const thumbSize = fs.statSync(thumbPath).size / 1024;
      console.log(`  ✓ Created JPEG: ${thumbFilename} (${thumbSize.toFixed(1)}KB)`);
      jpegCreated = true;
    } else {
      console.log(`  ⏭️  JPEG thumbnail exists: ${thumbFilename}`);
    }

    // Create WebP thumbnail (modern browsers)
    if (!fs.existsSync(webpPath)) {
      await sharp(imagePath)
        .resize(THUMB_WIDTH, null, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .webp({
          quality: QUALITY_WEBP,
          effort: 6 // Higher effort = better compression (0-6)
        })
        .toFile(webpPath);

      const webpSize = fs.statSync(webpPath).size / 1024;
      const jpegSize = fs.statSync(thumbPath).size / 1024;
      const savings = ((jpegSize - webpSize) / jpegSize * 100);
      console.log(`  ✓ Created WebP: ${webpFilename} (${webpSize.toFixed(1)}KB, ${savings.toFixed(1)}% smaller than JPEG)`);
      webpCreated = true;
    } else {
      console.log(`  ⏭️  WebP thumbnail exists: ${webpFilename}`);
    }

    return { jpegCreated, webpCreated };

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
  console.log('🖼️  Creating Thumbnails for Homepage (JPEG + WebP)');
  console.log('====================================================\n');
  console.log(`Thumbnail width: ${THUMB_WIDTH}px`);
  console.log(`JPEG Quality: ${QUALITY_JPEG}%`);
  console.log(`WebP Quality: ${QUALITY_WEBP}%\n`);

  // List of projects and their cover images
  const projects = [
    { folder: 'zpk/slike', cover: 'zpk_web_viz_01.jpg' },
    { folder: 'srce/slike', cover: 'srce_viz_01.jpg' },
    { folder: 'unrestricted/slike', cover: 'Unrectricted_Climb_viz_01.jpg' },
    { folder: 'markice/slike', cover: 'HP_marke_Osijek_viz_01.jpg' },
    { folder: 'medvedgrad/slike', cover: 'Medvedgrad_viz_01.jpg' },
    { folder: 'karlovacko/slike', cover: 'Karlovacko_Radler_viz_01.jpg' },
    { folder: 'organik', cover: 'Organic_viz_01.jpg' },
    { folder: 'sapat_dunava/slike', cover: 'Sapat_Dunava_viz_01.jpg' },
    { folder: 'sljeme_maraton/slike', cover: 'Sljemenski_maraton_2021_01.jpg' },
    { folder: 'union/slike', cover: 'Union_pivo_viz_01.jpg' },
    { folder: 'terra_vinea/slike', cover: 'Konzum_Terra_Vinea_viz_01.jpg' }
  ];

  let totalJpegCreated = 0;
  let totalWebpCreated = 0;

  for (const project of projects) {
    console.log(`📁 Processing ${project.folder}...`);
    const result = await processProject(project.folder, project.cover);
    if (result) {
      if (result.jpegCreated) totalJpegCreated++;
      if (result.webpCreated) totalWebpCreated++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✅ Created ${totalJpegCreated} JPEG thumbnails`);
  console.log(`✅ Created ${totalWebpCreated} WebP thumbnails`);
  console.log('='.repeat(50));
}

main().catch(console.error);
