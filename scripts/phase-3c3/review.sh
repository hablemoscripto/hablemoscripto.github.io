#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
export CLASSROOM_FONTS="$PWD/scripts/folio"
for p in node_modules/playwright-core ~/.npm/_npx/*/node_modules/playwright-core; do
 if [[ -f $p/package.json ]]; then export PLAYWRIGHT_CORE=${PLAYWRIGHT_CORE:-$(realpath "$p")}; break; fi
done
lab=scripts/phase-3c3
node "$lab/math.mjs"
if [[ ${1:-} == v1 ]]; then
 node "$lab/check.mjs" v1
 node "$lab/order.mjs" v1
 exit
fi
if [[ ${1:-} == order ]]; then
 node "$lab/order.mjs"
 # Run the original native zoom probe against the two alternative builds.
 {
   sed '/^async function read(/,$d' "$lab/check.mjs" | sed -e "s|docs/phase-3c3/|docs/phase-3c3/order/|" -e 's/base(n) +/base(n + 4) +/'
   sed -n '/^async function zoom()/,$p' "$lab/check.mjs" | sed 's/\[1, 2, 3\]/[2, 3]/'
   echo 'try { await zoom() } finally { await browser.close() }'
 } | node --input-type=module -
 exit
fi
if [[ ${1:-} == timings ]];then node "$lab/timings.mjs";exit;fi
if [[ ${1:-} == test ]];then node "$lab/check.mjs";exit;fi
export LAB_DIR=$(mktemp -d /tmp/baskets.XXXXXX)
echo "$LAB_DIR"
jobs=()
for n in 1 2 3 4 5 6 7 8 9; do
 {
 sed '/^await build(/,$d' scripts/classroom-browser.mjs
 cat <<'JS'
const n=Number(process.env.SLOT)
if(n!==1){
 const renderer='components/lesson/SectionRenderer.tsx'
 const original=fs.readFileSync(renderer,'utf8')
 const target='<div className="reader-inset my-6 not-prose">{infographicNode}</div>'
 assert(original.includes(target))
 fixtures[renderer]=original.replace(target,'<div className={ig?.kind==="component" && ig.key==="inflation-calculator" ? "my-6 not-prose" : "reader-inset my-6 not-prose"}>{infographicNode}</div>')
 fixtures['components/lesson/infographics/InflationCalculator.tsx']=fs.readFileSync('scripts/phase-3c3/figure.tsx.txt','utf8')
 .replace('__STYLE__',n===4?'bars':n===5?'objects':'units').replace('__CHOICE__',String(n===3||n===7||n===9))
 // The authored JSX is v1. Only archive builds undo the clarification and/or move the visual.
 if(n<8){
   const key='components/lesson/infographics/InflationCalculator.tsx'
   const source=fixtures[key]
   const reading=source.indexOf('<div className="reading">')
   const context=source.indexOf('<p className="scenario">')
   const prompt=source.indexOf('<p className="invitation">')
   const visual=source.indexOf('<div className="lens">')
   const second=source.indexOf('<Record rate={50} />')
   assert(reading>0 && reading<context && context<prompt && prompt<visual && visual<second)
   const prose=source.slice(reading,context)+source.slice(prompt,visual)
   const chart=source.slice(visual,second)
   fixtures[key]=source.slice(0,reading)+(n<6?chart+prose:prose+chart)+source.slice(second)
 }
}
JS
 sed -n '/^await build(/,/^if (process.argv.includes(.--preview-reader.))/p' scripts/classroom-browser.mjs | sed '$d;s/configFile: false,/configFile: false, envDir:false,/'
 echo 'fs.symlinkSync(dist,process.env.LAB_DIR+"/"+n)'
 } | SLOT=$n node --input-type=module - --reader &
 jobs+=("$!")
 if (( n % 3 == 0 )); then
   for pid in "${jobs[@]}"; do wait "$pid"; done
   jobs=()
 fi
done
if [[ ${1:-} != build ]]; then node "$lab/server.mjs"; fi
