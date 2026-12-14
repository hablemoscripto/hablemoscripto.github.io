import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_CORE || 'playwright-core'
);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/sbin/chromium',
});
const refined = process.argv.includes('refine');
const folder = 'docs/phase-3c2/' + (refined ? 'refined/' : 'images/');
const log = [],
  breakdown = [];
async function run(width, dir, tone, face, stress = '', surface = 'adaptive', ids = [1, 2, 4, 5]) {
  const ctx = await browser.newContext({
    viewport: { width, height: width === 844 ? 390 : width < 500 ? 844 : 960 },
    hasTouch: width < 900,
    reducedMotion: 'reduce',
    forcedColors: stress === 'forced' ? 'active' : 'none',
  });
  try {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => console.error(e.message));
    const max = stress === 'max';
    for (const id of ids) {
      const url =
        'http://127.0.0.1:4392/education/lesson/' +
        id +
        '?n=' +
        (id - 1) +
        '&dir=' +
        dir +
        '&surface=' +
        surface +
        '&tone=' +
        tone +
        '&face=' +
        face +
        '&max=' +
        Number(max) +
        '&caption=' +
        surface;
      await p.goto(url);
      await p.waitForSelector('[data-slot]', { timeout: 6000 });
      if (stress === 'double') await p.addStyleTag({ content: 'html{font-size:200%!important}' });
      if (stress === 'spacing')
        await p.addStyleTag({
          content:
            '.reader *{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}.reader p{margin-bottom:2em!important}',
        });
      await p.waitForTimeout(540);
      await p.evaluate(() => document.fonts.ready);
      const state = await p.evaluate(() => {
        const r = document.querySelector('.reader'),
          s = getComputedStyle(r),
          c = getComputedStyle(r.querySelector('.reader-copy'));
        return [
          r.dataset.tone,
          c.fontFamily,
          c.fontSize,
          c.lineHeight,
          s.getPropertyValue('--leading'),
          s.getPropertyValue('--reading-size'),
          [...r.querySelectorAll('[data-slot]')].map((x) => x.dataset.slot),
          s.backgroundColor,
        ];
      });
      {
        assert.equal(state[0], tone);
        assert.ok(
          state[1].includes(face === 'serif' ? 'Source Serif' : 'Inter'),
          JSON.stringify(state)
        );
        assert.equal(state[2], (max ? 27 : stress === 'double' ? 36 : 18) + 'px');
        assert.equal(state[4], max ? '2' : '1.7');
        if (stress !== 'forced')
          assert.equal(
            state[7],
            { night: 'rgb(8, 15, 29)', paper: 'rgb(247, 238, 220)', day: 'rgb(245, 248, 252)' }[
              tone
            ]
          );
      }
      if (!stress) {
        const actual = await p.evaluate(() => {
          const css = (q) => getComputedStyle(document.querySelector(q));
          const prose = css('.reader-copy p');
          const fonts = [...document.fonts]
            .filter((f) => f.status === 'loaded')
            .map((f) => f.family.replaceAll('"', ''));
          return [
            css('html').fontSize,
            css('body').fontSize,
            prose.fontFamily.split(',')[0].replaceAll('"', ''),
            prose.fontSize,
            prose.lineHeight,
            prose.fontWeight,
            prose.letterSpacing,
            prose.wordSpacing,
            prose.marginBottom,
            !!document.querySelector('.type-panel[open]'),
            ...['Inter', 'Outfit', 'Source Serif 4'].map((f) => fonts.includes(f)),
            ...[...document.querySelectorAll('.type-panel input:checked')].map((e) => e.value),
          ];
        });
        assert.deepEqual(actual, [
          '16px',
          '16px',
          face === 'serif' ? 'Source Serif 4' : 'Inter',
          '18px',
          '30.6px',
          '400',
          'normal',
          '0px',
          '18.9px',
          false,
          true,
          true,
          face === 'serif',
          tone,
          face,
          '100',
          'normal',
        ]);
      }
      for (const slot of { 1: ['1.2', '1.3'], 2: ['2.1', '2.6'], 4: ['4.4'], 5: ['5.9'] }[id]) {
        if (dir === 'F' && slot !== '2.1') continue;
        if (['C', 'L'].includes(dir) && !['1.3', '2.1'].includes(slot)) continue;
        const el = p.locator('[data-slot="' + slot + '"]');
        assert.equal(await el.count(), 1);
        const target =
          dir === 'F'
            ? el.locator('.sample')
            : ['C', 'L'].includes(dir)
              ? el.locator('.hc-lab')
              : el;
        if (dir !== 'O') {
          assert.equal(await el.locator('.plate').count(), 1);
          if (!stress) {
            const expectedNavy = surface === 'navy' || (surface === 'hybrid' && slot === '1.2');
            const [size, family, deep] = await el
              .locator('.plate')
              .evaluate((e) => [
                getComputedStyle(e).fontSize,
                getComputedStyle(e).fontFamily,
                e.classList.contains('deep'),
              ]);
            assert.equal(size, '18px');
            assert.equal(family, state[1]);
            assert.equal(deep, expectedNavy);
          }
        }
        await target.evaluate((e) =>
          scrollBy({ top: e.getBoundingClientRect().top - 118, behavior: 'instant' })
        );
        await p.waitForTimeout(95);
        if (refined && slot === '4.4' && dir === 'R') {
          assert.deepEqual(
            await target.locator('.rate i').evaluateAll((nodes) => nodes.map((e) => e.style.width)),
            ['100%', '50%', '25%', '12.5%', '6.25%']
          );
          assert.deepEqual(
            await p.evaluate(() => [25, 50, 0, 9, 3.125].map((n) => window.measure(n, 50))),
            [50, 100, 0, 18, 6.25]
          );
        }
        const stats = await target.evaluate((e) => [
          Math.round(e.getBoundingClientRect().height),
          [e, ...e.querySelectorAll('*')]
            .filter(
              (x) => !x.closest('.sr-only') && x.clientWidth && x.scrollWidth > x.clientWidth + 2
            )
            .map((x) => x.tagName + '.' + x.className)
            .slice(0, 4),
          document.documentElement.scrollWidth - innerWidth,
        ]);
        log.push([slot, width, dir, tone, face, stress, surface, ...stats]);
        assert.deepEqual(stats.slice(1), [[], 0], JSON.stringify(log.at(-1)));
        if (refined && !stress && ['A', 'B'].includes(dir)) {
          // Diagnostic only. Remove in order to avoid counting collapsed margins twice.
          const delta = await el.evaluate((node) => {
            const fig = node.querySelector('.plate');
            const before = node.offsetHeight;
            fig.querySelector('figcaption').style.display = 'none';
            const plain = node.offsetHeight;
            fig.style.marginBlock = '0';
            fig.style.paddingBlock = '.45em';
            const edge = node.offsetHeight;
            for (const part of fig.querySelectorAll('.pair,.case,.quote'))
              part.style.paddingBlock = '.32em';
            return [before, plain, edge, node.offsetHeight];
          });
          breakdown.push([slot, ...delta]);
        }
        if (dir === 'F') {
          assert.deepEqual(
            await target
              .locator('.run i')
              .evaluateAll((nodes) => nodes.map((e) => Math.round(parseFloat(e.style.width) * 3))),
            [200, 200, 100]
          );
          assert.match(await target.innerText(), /60 ÷ 120 = \+50 %/);
        }
        const name = [slot, dir, width, tone, surface].join('-');
        if (['C', 'L'].includes(dir)) {
          const steps = id === 1;
          const button = steps ? target.locator('input').nth(1) : target.locator('[data-reverse]');
          const status = target.locator('[role=status]');
          const initial = await status.innerText();
          if (!stress)
            await target.screenshot({
              path: folder + 'initial-' + name + '.png',
              animations: 'disabled',
              style:
                '.reader-bar{position:relative!important}[role=progressbar]{visibility:hidden!important}',
            });
          await button.focus();
          await p.keyboard.press('Space');
          assert.match(await status.innerText(), steps ? /Hay trueque/ : /−20/);
          assert.equal(await button.evaluate((e) => getComputedStyle(e).outlineStyle), 'solid');
          if (!stress)
            await target.screenshot({
              path: folder + 'change-' + name + '.png',
              animations: 'disabled',
              style:
                '.reader-bar{position:relative!important}[role=progressbar]{visibility:hidden!important}',
            });
          if (dir === 'L' && steps) {
            assert.equal(await target.locator('.together').count(), 1);
            await target.locator('input').first().uncheck();
            assert.match(await status.innerText(), /Falta que Ana/);
            await button.uncheck();
            assert.match(await status.innerText(), /Ninguno/);
            assert.equal(await target.locator('.together').count(), 0);
          }
          if (dir === 'L' && !steps)
            assert.match(await target.locator('.hc-math strong').innerText(), /15.*000 COP/);
          const reset = target.locator('[data-reset]');
          if (width < 900) await reset.tap();
          else {
            await reset.focus();
            await p.keyboard.press('Enter');
          }
          assert.ok((await status.innerText()).includes(steps ? 'Luis' : '+25'), initial);
          await target.locator('summary').focus();
          await p.keyboard.press('Enter');
          assert.ok(await target.locator('details').evaluate((e) => e.open));
          await p.keyboard.press('Enter');
        }
        if (!stress && !['C', 'L'].includes(dir) && (!refined || ['R', 'F'].includes(dir))) {
          if (slot === '4.4' || (width === 390 && dir === 'B' && id === 1 && slot === '1.2')) {
            await target.evaluate((e) =>
              scrollBy({ top: e.getBoundingClientRect().top - 280, behavior: 'instant' })
            );
            await p.waitForTimeout(160);
            await p.screenshot({ path: folder + 'reader-' + name + '.png' });
          }
          if (refined && slot === '1.2' && width === 390) {
            const first = p.locator('[data-reader-section="seccion-1"]'),
              last = p.locator('[data-reader-section="seccion-2"]');
            await first.evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
            const a = await first.boundingBox(),
              z = await last.boundingBox();
            await p.screenshot({
              path: folder + 'sequence-' + surface + '.png',
              fullPage: true,
              clip: {
                x: 0,
                y: a.y + (await p.evaluate(() => scrollY)),
                width,
                height: z.y + z.height - a.y,
              },
              style:
                '.reader-bar{position:relative!important}[role=progressbar]{visibility:hidden!important}',
            });
          }
          const mask = await p.addStyleTag({
            content:
              '.reader-bar{position:relative!important}[role=progressbar]{visibility:hidden!important}',
          });
          await target.screenshot({ path: folder + name + '.png', animations: 'disabled' });
          await mask.evaluate((e) => e.remove());
        }
      }
    }
  } finally {
    await ctx.close();
  }
}
try {
  if (process.argv.includes('archive')) await archive();
  else if (process.argv.includes('zoom')) await zoom();
  else {
    const jobs = [];
    if (refined) {
      const stress = process.argv.includes('stress');
      const setups = stress
        ? [
            [320, 'day', 'inter', 'double'],
            [320, 'paper', 'serif', 'max'],
            [390, 'night', 'inter', 'forced'],
            [390, 'day', 'serif', 'spacing'],
            [844, 'night', 'inter', 'landscape'],
          ]
        : [
            [390, 'paper', 'serif', ''],
            [320, 'day', 'inter', ''],
            [768, 'night', 'serif', ''],
            [1440, 'paper', 'serif', ''],
          ];
      for (const [w, t, f, s] of setups)
        for (const d of ['R', 'L', 'F'])
          jobs.push(() =>
            run(w, d, t, f, s, 'adaptive', d === 'F' ? [2] : d === 'L' ? [1, 2] : undefined)
          );
      if (!stress) {
        for (const d of ['O', 'A', 'B'])
          jobs.push(() =>
            run(
              390,
              d,
              'paper',
              'serif',
              '',
              'adaptive',
              d === 'B' ? [4, 5] : d === 'A' ? [1, 2] : undefined
            )
          );
        for (const caption of ['number', 'title'])
          jobs.push(() => run(390, 'R', 'paper', 'serif', '', caption, [1]));
      }
    } else if (process.argv.includes('stress')) {
      for (const [w, t, f, s] of [
        [320, 'day', 'inter', 'basic'],
        [768, 'night', 'serif', 'max'],
        [1920, 'paper', 'inter', 'basic'],
        [844, 'night', 'inter', 'basic'],
        [320, 'paper', 'serif', 'double'],
        [390, 'day', 'serif', 'spacing'],
        [390, 'night', 'inter', 'forced'],
        [320, 'paper', 'serif', 'max'],
      ]) {
        for (const d of ['O', 'A', 'B', 'C'])
          jobs.push(() => run(w, d, t, f, s, 'adaptive', d === 'C' ? [1, 2] : undefined));
      }
    } else {
      for (const w of [390, 1440])
        for (const d of ['O', 'A', 'B', 'C'])
          jobs.push(() =>
            run(w, d, 'paper', 'serif', '', 'adaptive', d === 'C' ? [1, 2] : undefined)
          );
      jobs.push(() => run(390, 'O', 'night', 'inter'));
      jobs.push(() => run(390, 'B', 'night', 'inter'));
      for (const tone of ['paper', 'day'])
        for (const s of tone === 'day' ? ['adaptive', 'navy', 'hybrid'] : ['navy', 'hybrid'])
          jobs.push(() => run(390, 'B', tone, 'serif', '', s, [1]));
    }
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (jobs.length) await jobs.shift()();
      })
    );
  }
} finally {
  if (breakdown.length) console.log(breakdown.sort());
  await browser.close();
  fs.writeFileSync('/tmp/plates' + process.argv.slice(2).join('') + '.json', JSON.stringify(log));
}
async function zoom() {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  if (refined) {
    await p.goto('http://127.0.0.1:4392/review.html?slot=1.2&mode=three');
    await p.frameLocator('iframe').nth(2).locator('.refined').first().waitFor();
    assert.equal(await p.locator('iframe').count(), 3);
    await p.goto('http://127.0.0.1:4392/review.html?slot=2.1&dir=F');
    await p.frameLocator('iframe').first().locator('.sample').waitFor();
  }
  await p.goto('http://127.0.0.1:4392/review.html?mode=pair');
  await p.waitForSelector('iframe');
  await Promise.all(
    p
      .frames()
      .slice(1)
      .map((f) => f.waitForSelector('[data-slot="4.4"]'))
  );
  await p.selectOption('[name=slot]', '1.3');
  await p.selectOption('[name=dir]', refined ? 'L' : 'C');
  await p.frameLocator('iframe').last().locator('.hc-lab').waitFor();
  await p.waitForTimeout(600);
  console.log(
    'gallery',
    await Promise.all(
      p
        .frames()
        .slice(1)
        .map((f) =>
          f.evaluate(() => [
            location.hash,
            document.querySelector('#seccion-2').getBoundingClientRect().top,
          ])
        )
    )
  );
  const dir = fs.mkdtempSync('/tmp/zoom-extension-');
  fs.writeFileSync(
    dir + '/manifest.json',
    JSON.stringify({
      manifest_version: 3,
      name: 'Local zoom',
      version: '1.0',
      background: { service_worker: 'zoom.js' },
    })
  );
  fs.writeFileSync(dir + '/zoom.js', 'chrome.runtime.onInstalled.addListener(()=>{})');
  const ctx = await chromium.launchPersistentContext('', {
    executablePath: process.env.CHROMIUM || '/usr/sbin/chromium',
    viewport: null,
    args: [
      '--window-size=1440,960',
      '--disable-extensions-except=' + dir,
      '--load-extension=' + dir,
    ],
  });
  try {
    const worker =
      ctx.serviceWorkers()[0] || (await ctx.waitForEvent('serviceworker', { timeout: 5000 }));
    const page = ctx.pages()[0];
    for (const [id, slot, d] of [
      [1, '1.3', 'C'],
      [2, '2.1', 'C'],
      [4, '4.4', 'B'],
      [5, '5.9', 'B'],
    ]) {
      await page.goto(
        'http://127.0.0.1:4392/education/lesson/' +
          id +
          '?n=' +
          (id - 1) +
          '&dir=' +
          (refined ? (d === 'C' ? 'L' : 'R') : d) +
          '&tone=day&face=inter&surface=adaptive'
      );
      await page.waitForSelector(`[data-slot="${slot}"] .plate`);
      console.log(
        await worker.evaluate(async () => {
          const [t] = await globalThis.chrome.tabs.query({ active: true });
          await globalThis.chrome.tabs.setZoom(t.id, 4);
          return globalThis.chrome.tabs.getZoom(t.id);
        })
      );
      await page.waitForTimeout(450);
      console.log(
        await page.evaluate(() => [
          innerWidth,
          innerHeight,
          devicePixelRatio,
          document.documentElement.scrollWidth,
          ...Array.from(
            document.querySelectorAll('.sheet,.hc-lab'),
            (e) => e.scrollWidth - e.clientWidth
          ),
        ])
      );
    }
  } finally {
    await ctx.close();
  }
}

async function archive() {
  const page = await browser.newPage({ viewport: { width: 320, height: 750 } });
  await page.goto(new URL('../../docs/phase-3c2/index.html', import.meta.url).href);
  const counts = await page.evaluate(async () => {
    const study = document.querySelector('#study'),
      slot = document.querySelector('#slot'),
      width = document.querySelector('#width');
    let frames = 0;
    for (const mode of study.options) {
      study.value = mode.value;
      study.onchange();
      for (const k of slot.options)
        for (const w of width.options) {
          if (width.disabled && w.value !== '390') continue;
          width.value = w.value;
          slot.value = k.value;
          slot.onchange();
          await Promise.all([...document.images].map((i) => i.decode()));
          if (document.documentElement.scrollWidth > innerWidth) throw new Error(mode.value);
          frames += document.images.length;
        }
    }
    return frames;
  });
  console.log('Archive views decoded', counts);
}
