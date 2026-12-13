import fs from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';
const read = (f) => fs.readFileSync(f, 'utf8');
const home = 'scripts/folio/';
process.env.CLASSROOM_FONTS = path.resolve(home);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lectura-'));
fs.symlinkSync(path.resolve('node_modules'), tmp + '/node_modules');
const runner = read('scripts/classroom-browser.mjs');
const reader = read('scripts/reader-browser.mjs');
const file = tmp + '/review.mjs';
fs.writeFileSync(
  file,
  runner.slice(0, runner.indexOf('const b = await chromium.launch')).replace(
    'return fixtures[relative];',
    `if(relative==='components/LessonView.tsx'){
      const source=fs.readFileSync(id,'utf8');
      const marker='if (!node?.id || recordedSectionId';
      assert(source.includes(marker));
      return source.replace(marker,'if(window.holdPlace)return; '+marker)
    }return fixtures[relative];`
  ) +
    '\nexport {dist,chromium,setup,geometry,output};\n' +
    reader.slice(reader.indexOf('import { createServer'), reader.indexOf('import fs')) +
    reader.slice(
      reader.indexOf('async function setup'),
      reader.indexOf('async function interactions')
    ) +
    reader.slice(reader.indexOf('function geometry('), reader.indexOf('async function scan('))
);
const env = await import(pathToFileURL(file));
const { dist } = env;
for (const name of ['source-serif-4'])
  fs.copyFileSync(home + name + '.woff2', dist + '/' + name + '.woff2');
for (const file of ['lab.js', 'lab.css', 'italic.woff2'])
  fs.copyFileSync('scripts/lectura/' + file, dist + '/' + file);
const html = dist + '/index.html';
fs.writeFileSync(html, read(html).replace('</head>', '<script src="/lab.js"></script></head>'));
if (process.argv.includes('--test')) await (await import('./test.mjs')).default(env);
else
  createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') {
      res.setHeader('Content-Type', 'text/html;charset=utf-8');
      res.end(read('scripts/lectura/menu.txt'));
      return;
    }
    const f = path.resolve(
      dist,
      '.' + (url.pathname.startsWith('/education') ? '/index.html' : url.pathname)
    );
    if (!f.startsWith(dist + '/') || !fs.existsSync(f) || !fs.statSync(f).isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src data: 'self'; connect-src 'self'"
    );
    res.setHeader(
      'Content-Type',
      {
        '.js': 'text/javascript',
        '.html': 'text/html',
        '.css': 'text/css',
        '.svg': 'image/svg+xml',
        '.woff2': 'font/woff2',
      }[path.extname(f)] || 'application/octet-stream'
    );
    fs.createReadStream(f).pipe(res);
  }).listen(4381, '127.0.0.1', () => console.log('http://127.0.0.1:4381/'));
