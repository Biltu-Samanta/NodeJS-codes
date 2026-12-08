const http = require('http');

http.get('http://jsonplaceholder.typicode.com/posts/1', (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    const parsed = JSON.parse(data);
    console.log('Fetched post title:', parsed.title);
  });
}).on('error', (err) => {
  console.error('Error fetching data:', err.message);
});
