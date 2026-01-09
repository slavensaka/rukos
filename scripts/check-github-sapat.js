const https = require('https');

const options = {
  hostname: 'api.github.com',
  path: '/repos/slavensaka/rukos/commits/main',
  headers: {
    'User-Agent': 'Node.js'
  }
};

https.get(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const commit = JSON.parse(data);
    console.log('Latest GitHub commit:');
    console.log('SHA:', commit.sha.substring(0, 7));
    console.log('Message:', commit.commit.message.split('\n')[0]);
    console.log('Date:', commit.commit.author.date);
  });
}).on('error', err => {
  console.error('Error:', err.message);
});
