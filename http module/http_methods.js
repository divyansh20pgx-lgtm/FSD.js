const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  console.log('server is created');

  res.writeHead(200, { 'Content-Type': 'text/plain' });

  if (req.url === '/config') {
    fs.readFile('data.txt', 'utf-8', (err, data) => {
      if (err) {
        console.log(err);
        res.end('Error reading file');
        return;
      }

      console.log(data);
      res.end(data);
    });
    return;
  }

  res.end('Hello from Home Page');
});

server.listen(3000, '127.0.0.1', () => {
  console.log('server is running on http://127.0.0.1:3000/');
});



