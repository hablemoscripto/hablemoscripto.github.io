#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
export CLASSROOM_FONTS="$PWD/scripts/folio"
if [[ ! ${PLAYWRIGHT_CORE:-} ]]; then
 for p in node_modules/playwright-core ~/.npm/_npx/*/node_modules/playwright-core; do
  if [[ -f $p/package.json ]]; then export PLAYWRIGHT_CORE=$(realpath "$p"); break; fi
 done
fi
# Reuse the approved Vite mocks and offline server, only in memory.
{
 sed '/^await build(/,$d' scripts/classroom-browser.mjs
 cat <<'JS'
const source='components/lesson/SectionRenderer.tsx'
fixtures[source]=fs.readFileSync(source,'utf8').replace(
 '<div className="reader-inset my-6 not-prose">{infographicNode}</div>',
 '<div data-slot={lessonId+"."+ (index+1)} data-spec={JSON.stringify(ig)} className="reader-inset my-6 not-prose">{infographicNode}</div>')
JS
 sed -n '/^await build(/,/^if (process.argv.includes(.--preview-reader.))/p' scripts/classroom-browser.mjs | sed '$d'
 cat <<'JS'
const folder='scripts/phase-3c2/'
for(const file of ['review.html','plates.css','plates.js','lab.css','lab.js'])
 fs.symlinkSync(path.resolve(folder,file.endsWith('.js')?file+'.txt':file),path.join(dist,file))
const page=path.join(dist,'index.html')
fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace('</head>',`
<link rel="stylesheet" href="/plates.css"><link rel="stylesheet" href="/lab.css">
<script src="/lab.js"></script><script src="/plates.js"></script></head>`))
const {serveReader}=await import('./scripts/reader-preview.mjs')
serveReader(dist,4392)
console.log("Gallery http://127.0.0.1:4392/review.html")
JS
} | node --input-type=module - --reader
