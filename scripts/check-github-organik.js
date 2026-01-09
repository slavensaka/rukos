const https = require('https');

const options = {
  hostname: 'api.github.com',
  path: '/repos/slavensaka/rukos/contents/public/projects/organik',
  method: 'GET',
  headers: {
    'User-Agent': 'Node.js'
  }
};

https.get(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const files = JSON.parse(data);

      if (Array.isArray(files)) {
        console.log('✅ Files found on GitHub:');
        files.forEach(f => {
          console.log(`  - ${f.name} (${(f.size / 1024).toFixed(2)} KB)`);
        });
      } else {
        console.log('❌ Unexpected response:');
        console.log(data.substring(0, 200));
      }
    } catch (error) {
      console.error('Error parsing JSON:', error.message);
      console.log('Response:', data.substring(0, 500));
    }
  });
}).on('error', (err) => {
  console.error('Error:', err.message);
});
