import fs from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';
if (!fs.readFileSync('components/LessonView.tsx', 'utf8').includes('Top Navigation Bar'))
  throw new Error(
    'Run this historical comparison at classroom-before-phase-3b. See docs/PHASE-3B-EXPLORATION.md.'
  );
const read = (f) => fs.readFileSync(f, 'utf8');
const home = 'scripts/folio/';
process.env.CLASSROOM_FONTS = path.resolve(home);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'folio-'));
fs.symlinkSync(path.resolve('node_modules'), tmp + '/node_modules');
const runner = read('scripts/classroom-browser.mjs');
const reader = read('scripts/reader-browser.mjs');
const file = tmp + '/review.mjs';
fs.writeFileSync(
  file,
  runner
    .slice(0, runner.indexOf('const b = await chromium.launch'))
    .replace(
      'load(id) {',
      "resolveId(source){if(source.endsWith('/folio/extra.jsx'))return path.resolve('scripts/folio/extra.jsx')},load(id) { if(id.endsWith('/folio/extra.jsx'))return fs.readFileSync(id+'.txt','utf8');"
    )
    .replace("process.argv.includes('--reader')", 'true')
    .replace(
      'return fixtures[relative];',
      'return (' + adapt.toString() + ')(relative,id,fs) ?? fixtures[relative];'
    ) +
    '\nexport {dist,chromium,corpus,setup,geometry,interactions};\n' +
    reader.slice(reader.indexOf('import { createServer'), reader.indexOf('import fs')) +
    reader.slice(reader.indexOf('async function corpus'))
);
const env = await import(pathToFileURL(file));
const { dist } = env;
for (const name of ['source-serif-4', 'literata'])
  fs.copyFileSync(home + name + '.woff2', dist + '/' + name + '.woff2');
if (process.argv.includes('--test')) await (await import('./test.mjs')).default(env);
else
  createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') {
      res.setHeader('Content-Type', 'text/html;charset=utf-8');
      res.end(read(home + 'compare.txt'));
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
  }).listen(4317, '127.0.0.1', () => console.log('http://127.0.0.1:4317/'));

function adapt(relative, id, fs) {
  if (relative === 'components/LessonView.tsx')
    return (
      fs.readFileSync('scripts/folio/view.txt', 'utf8') +
      '\n' +
      fs
        .readFileSync(id, 'utf8')
        .replace(
          '        <nav\n          aria-label="Navegación',
          '        {edition ? <Folio {...{lesson,id,lessonPosition,isCompleted,elective,outlineItems,readingSection,isFocusMode,toggleFocusMode}} level={LEVEL_TITLES[lessonLevel]} module={summary.level(lessonLevel).modules.find(m=>m.lessons.some(l=>l.id===id))?.title} back={()=>navigate(mapPath+"#leccion-"+id)}/> : <> <nav aria-label="Navegación'
        )
        .replace('        {elective && (', '        </>} {elective && (')
        .replace(
          '!isFocusMode && (\n          <section',
          '!edition && !isFocusMode && (\n          <section'
        )
        .replace('!isFocusMode && outlineItems', '!edition && !isFocusMode && outlineItems')
        .replace('!isFocusMode && <p', '(edition || !isFocusMode) && <p')
        .replace(
          '!isFocusMode && lesson.referrals',
          '(edition || !isFocusMode) && lesson.referrals'
        )
        .replace(
          'isFocusMode\n                      ? undefined',
          '!edition && isFocusMode\n                      ? undefined'
        )
    );
  if (relative === 'components/lesson/SectionRenderer.tsx') {
    let s = fs.readFileSync(id, 'utf8'),
      start = s.indexOf('{onAskSection &&'),
      end = s.indexOf('{/* Intro Content');
    return (
      'import {Exchange,edition,Margin} from "../../scripts/folio/extra.jsx";' +
      s.slice(0, start) +
      '{!edition && <>' +
      s.slice(start, end) +
      '</>}' +
      s
        .slice(end)
        .replace('{/* Section Image */}', '{edition && lessonId===1 && index===0 && <Exchange/>}')
        .replace(
          '{infographicNode &&',
          '{edition==="C" && lessonId===1 && ig?.kind==="component" && <aside className="trial">Ensayo · Si solo cambia el tiempo, ¿qué esperas que pase?</aside>}{infographicNode &&'
        )
        .replace(
          '      </div>\n\n      {/* Checkpoint',
          '      {edition==="C" && lessonId===1 && <Margin index={index} />}{edition && <footer className="tools"><button aria-haspopup="dialog" onClick={()=>document.getElementById("indice").showModal()}>Índice · {index+1}</button>' +
            s.slice(start, end) +
            '</footer>}</div> {/* Checkpoint'
        )
    );
  }
}
