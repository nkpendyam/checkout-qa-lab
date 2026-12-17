const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const routes = new Map([['/', ['index.html', 'text/html']], ['/app.js', ['app.js', 'text/javascript']], ['/style.css', ['style.css', 'text/css']]]);
const port = Number(process.env.PORT || 4173);
const server = http.createServer((req, res) => {
  const route = routes.get(new URL(req.url, 'http://127.0.0.1').pathname);
  if (!route) { res.writeHead(404).end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': route[1] + '; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(__dirname, 'app', route[0])).pipe(res);
});
server.listen(port, '127.0.0.1', () => console.log('Checkout lab: http://127.0.0.1:' + port));

