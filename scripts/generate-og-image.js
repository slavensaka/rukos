const sharp = require('sharp');

const width = 1200;
const height = 630;

const svg = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#000"/>
  <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="72" fill="#fff" text-anchor="middle" dominant-baseline="middle" font-weight="400">
    Studio Rukovanjski
  </text>
  <text x="50%" y="58%" font-family="Arial, sans-serif" font-size="32" fill="#999" text-anchor="middle" dominant-baseline="middle" font-weight="300">
    Graphic Design Studio
  </text>
</svg>
`;

sharp(Buffer.from(svg))
  .png()
  .toFile('public/og-image.jpg')
  .then(() => console.log('✅ OG image generated: public/og-image.jpg'))
  .catch(err => console.error('❌ Error:', err));
