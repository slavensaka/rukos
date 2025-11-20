const https = require('https');

https.get('https://rukos.vercel.app/api/projects', (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const projects = JSON.parse(data);
      console.log('Total projects from API:', projects.length);
      console.log('');

      const organik = projects.find(p => p.slug === 'organik');

      if (organik) {
        console.log('✅ Organik found in API!');
        console.log('');
        console.log('Title:', organik.title);
        console.log('Slug:', organik.slug);
        console.log('Cover:', organik.coverImage);
        console.log('Media count:', organik.media ? organik.media.length : 0);
        console.log('Content blocks:', organik.contentBlocks ? organik.contentBlocks.length : 0);
        console.log('Archived:', organik.archived);
        console.log('Order:', organik.order);
      } else {
        console.log('❌ Organik NOT found in API!');
        console.log('');
        console.log('Available slugs:');
        projects.forEach(p => console.log('  -', p.slug));
      }
    } catch (error) {
      console.error('Error parsing JSON:', error.message);
      console.log('Response:', data.substring(0, 500));
    }
  });
}).on('error', (err) => {
  console.error('Error fetching projects:', err.message);
});
