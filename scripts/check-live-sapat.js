const https = require('https');

https.get('https://rukos.vercel.app/api/projects', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const projects = JSON.parse(data);
    const sapat = projects.find(p => p.slug === 'sapat-dunava');

    if (!sapat) {
      console.log('❌ Sapat Dunava not found in API!');
      return;
    }

    console.log('✅ Found Sapat Dunava in API');
    console.log('\nTitle:', sapat.title);
    console.log('Cover Image:', sapat.coverImage);
    console.log('\nContent Blocks:');
    sapat.contentBlocks.forEach((block, i) => {
      if (block.type === 'image') {
        console.log(`  ${i+1}. [IMAGE] ${block.content}`);
      } else if (block.type === 'text') {
        console.log(`  ${i+1}. [TEXT] ${block.content.substring(0, 50)}...`);
      } else if (block.type === 'pdf') {
        console.log(`  ${i+1}. [PDF] ${block.content}`);
      }
    });

    console.log('\nMedia files:');
    sapat.media.forEach((m, i) => {
      console.log(`  ${i+1}. ${m}`);
    });
  });
}).on('error', err => {
  console.error('❌ Error:', err.message);
});
