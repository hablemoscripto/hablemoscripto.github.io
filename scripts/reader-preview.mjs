// Only the temporary classroom fixture build. No private corpus or external requests.
import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

export function serveReader(dist, port = 4382) {
  const menu = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lectura · 3B.1</title>
<style>
body{max-width:42rem;background:#080f1d;color:#e1e7ee;margin:8vh auto;padding:0 5%;font:1rem/1.6 system-ui}
b,a{color:#ffba55}a{display:block;padding:1rem 0;border-top:1px solid #425670}a:focus-visible{outline:3px solid #ffba55}
</style><b>HABLEMOS CRIPTO · 3B.1</b><h1>Preferencias de lectura</h1>
<p>Revisión local con progreso simulado. Usa Aa para ajustar la lectura. Las preferencias se comparten en este navegador.</p>
<a href="/education/lesson/1">01 · Ilustración, calculadora y comparación</a>
<a href="/education/lesson/2?n=1">02 · Diagrama y práctica</a>
<a href="/education/lesson/5?n=4">05 · Glosario</a>
<a href="/education/lesson/7?n=6">07 · Lectura extensa</a>
<a href="/education/lesson/1#quiz">Quiz de la primera lección</a></html>`;
  const mime = {
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.html': 'text/html;charset=utf-8',
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.webp': 'image/webp',
  };
  return createServer((req, res) => {
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src data: 'self'; connect-src 'self'"
    );
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') {
      res.setHeader('Content-Type', mime['.html']);
      res.end(menu);
      return;
    }
    const file = path.resolve(
      dist,
      '.' + (url.pathname.startsWith('/education') ? '/index.html' : url.pathname)
    );
    if (!file.startsWith(dist + '/') || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    if (file.endsWith('.woff2')) res.setHeader('Cache-Control', 'private, max-age=3600');
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  }).listen(port, '127.0.0.1', function () {
    console.log('http://127.0.0.1:' + this.address().port + '/');
  });
}
