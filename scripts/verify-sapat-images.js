const fs = require('fs');
const path = require('path');
const https = require('https');

const IMAGES = [
  'Sapat_Dunava_viz_01.jpg',
  'Sapat_Dunava_viz_02.jpg',
  'Sapat_Dunava_viz_03.jpg',
  'Sapat_Dunava_viz_04.jpg',
  'Sapat_Dunava_viz_05.jpg',
  'Sapat_Dunava_viz_06.jpg',
  'Sapat_Dunava_viz_07.jpg',
  'Sapat_Dunava_viz_08.jpg'
];

console.log('Checking Sapat Dunava images...\n');

// Check local files
console.log('📁 Local files:');
IMAGES.forEach(img => {
  const localPath = path.join(__dirname, '..', 'public', 'projects', 'sapat_dunava', img);
  const exists = fs.existsSync(localPath);
  const size = exists ? (fs.statSync(localPath).size / 1024).toFixed(1) + 'KB' : 'N/A';
  console.log(`  ${exists ? '✅' : '❌'} ${img} (${size})`);
});

// Check Vercel
console.log('\n🌐 Vercel (rukos.vercel.app):');
let checked = 0;

IMAGES.forEach(img => {
  const url = `https://rukos.vercel.app/projects/sapat_dunava/${img}`;

  https.get(url, (res) => {
    const status = res.statusCode;
    const symbol = status === 200 ? '✅' : '❌';
    console.log(`  ${symbol} ${img} - ${status}`);

    checked++;
    if (checked === IMAGES.length) {
      console.log('\n✨ Check complete!');
    }
  }).on('error', err => {
    console.log(`  ❌ ${img} - Error: ${err.message}`);
    checked++;
  });
});
