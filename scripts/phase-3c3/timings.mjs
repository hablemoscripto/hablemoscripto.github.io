import { createRequire } from 'node:module';
import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/sbin/chromium' });
const dir = 'docs/phase-3c3/';
const samples = ['round,version,visit,firstProse,readyFrames,shift'];
try {
  for (let i = 0; i < 10; i++)
    for (let k = 0; k < 3; k++) {
      const n = 1 + ((k + i) % 3);
      const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
      await p.addInitScript(() => {
        globalThis.shift = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) if (!e.hadRecentInput) globalThis.shift += e.value;
        }).observe({ type: 'layout-shift', buffered: true });
        const poll = () => {
          if (!document.querySelector('.reader-copy p')) return requestAnimationFrame(poll);
          globalThis.prose = performance.now();
          document.fonts.ready.then(() =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => {
                globalThis.ready = performance.now();
              })
            )
          );
        };
        requestAnimationFrame(poll);
      });
      for (const visit of ['fresh', 'repeat']) {
        if (visit === 'repeat') await p.reload();
        else await p.goto('http://127.0.0.1:440' + n + '/education/lesson/1#seccion-4');
        await p.waitForFunction(() => globalThis.ready > 0, null, { timeout: 5000 });
        await p.waitForTimeout(300);
        samples.push(
          [
            i + 1,
            'ABC'[n - 1],
            visit,
            ...(await p.evaluate(() =>
              [globalThis.prose, globalThis.ready, globalThis.shift].map((x) => x.toFixed(3))
            )),
          ].join(',')
        );
      }
      await p.close();
    }
  fs.writeFileSync(dir + 'timings.csv', samples.join('\n') + '\n');
  const costs = {};
  for (const [label, resources] of JSON.parse(fs.readFileSync(dir + 'checks.json')).assets) {
    const paths = [...new Set(resources.map((r) => r[0]).filter((t) => /\.(js|css)$/.test(t)))];
    let raw = 0,
      gzip = 0;
    for (const path of paths) {
      const response = await fetch('http://127.0.0.1:440' + ('ABC'.indexOf(label) + 1) + path);
      assert(response.ok);
      const bytes = Buffer.from(await response.arrayBuffer());
      raw += bytes.length;
      gzip += gzipSync(bytes).length;
    }
    costs[label] = { requests: paths.length, raw, gzip };
  }
  fs.writeFileSync(dir + 'cost.json', JSON.stringify(costs, null, 2) + '\n');
} finally {
  await b.close();
}
