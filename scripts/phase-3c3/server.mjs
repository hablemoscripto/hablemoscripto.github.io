import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const read = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const types = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
};
for (let n = 0; n <= 9; n++) {
  const root = process.env.LAB_DIR + '/' + n;
  if (n) fs.accessSync(root + '/index.html');
  createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (!n) {
      res.setHeader('Content-Type', types['.html']);
      res.end(read('gallery.html'));
      return;
    }
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src data: 'self'; connect-src 'self'"
    );
    const file = path.resolve(
      root,
      '.' +
        (url.pathname === '/' || url.pathname.startsWith('/education')
          ? '/index.html'
          : url.pathname)
    );
    if (!file.startsWith(root + '/') || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    if (file.endsWith('/index.html') && url.searchParams.has('frame')) {
      res.end(
        fs
          .readFileSync(file, 'utf8')
          .replace('</head>', () => '<script>' + read('frame.js.txt') + '</script></head>')
      );
      return;
    }
    fs.createReadStream(file).pipe(res);
  }).listen(4400 + n, '127.0.0.1');
}
console.log('Gallery http://127.0.0.1:4400');
