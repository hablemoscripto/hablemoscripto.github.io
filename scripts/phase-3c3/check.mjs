import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const executablePath = process.env.CHROMIUM || '/usr/sbin/chromium';
const browser = await chromium.launch({ executablePath });
const v1 = process.argv.includes('v1');
const folder = v1 ? 'docs/phase-3c3/v1/' : 'docs/phase-3c3/',
  rows = [],
  errors = [],
  names = ['', 'A', 'B', 'C', 'bars', 'objects'];
const base = (n) => 'http://127.0.0.1:440' + (v1 && [2, 3].includes(n) ? n + 6 : n);
const route = (n) => base(n) + '/education/lesson/1#seccion-4';
const target = '[data-reader-section="seccion-4"] figure';
const pause = (p) => p.waitForTimeout(620);
async function settled(p) {
  await p.waitForSelector(target, { timeout: 6500 });
  await pause(p);
  await p.evaluate(() => document.fonts.ready);
}
async function read(
  n,
  width,
  stress = '',
  size = 100,
  tone = 'paper',
  face = 'serif',
  rhythm = 'normal'
) {
  const p = await browser.newPage({
    viewport: { width, height: width === 844 ? 390 : width < 500 ? 844 : 960 },
    hasTouch: width < 900,
    reducedMotion: 'reduce',
    forcedColors: stress === 'forced' ? 'active' : 'none',
  });
  p.setDefaultTimeout(5000);
  p.on('pageerror', (e) => errors.push(e.message));
  await p.addInitScript(
    (pref) => {
      localStorage.hc_reading_preferences = JSON.stringify(pref);
    },
    { version: 1, tone, face, size, rhythm }
  );
  await p.goto(route(n));
  await settled(p);
  if (stress === 'double') await p.addStyleTag({ content: 'html{font-size:200%!important}' });
  if (stress === 'spacing')
    await p.addStyleTag({
      content:
        '.reader *{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}.reader p{margin-bottom:2em!important}',
    });
  const f = p.locator(target);
  if (stress) await p.waitForTimeout(500);
  const state = await p.evaluate(() => {
    const r = document.querySelector('.reader'),
      s = getComputedStyle(r),
      c = getComputedStyle(r.querySelector('.reader-copy'));
    return [
      r.dataset.tone,
      c.fontFamily,
      c.fontSize,
      c.lineHeight,
      s.backgroundColor,
      ...Array.from(document.querySelectorAll('.type-panel input:checked'), (x) => x.value),
    ];
  });
  assert.equal(state[0], tone);
  assert(state[1].includes(face === 'serif' ? 'Source Serif' : 'Inter'));
  const px = size * 0.18 * (stress === 'double' ? 2 : 1);
  assert(Math.abs(parseFloat(state[2]) - px) < 0.01, JSON.stringify(state));
  assert(
    Math.abs(
      parseFloat(state[3]) -
        px *
          (stress === 'spacing'
            ? 1.5
            : rhythm === 'wide'
              ? 2
              : rhythm === 'comfortable'
                ? 1.85
                : 1.7)
    ) < 0.01
  );
  if (stress !== 'forced')
    assert.equal(
      state[4],
      { night: 'rgb(8, 15, 29)', paper: 'rgb(247, 238, 220)', day: 'rgb(245, 248, 252)' }[tone]
    );
  assert.deepEqual(state.slice(5), [tone, face, String(size), rhythm]);
  if (n === 1) {
    assert.deepEqual(
      await f.locator('input').evaluateAll((es) => es.map((e) => [e.value, e.min, e.max, e.step])),
      [
        ['1000000', '100000', '50000000', '100000'],
        ['6', '1', '150', '1'],
        ['10', '1', '40', '1'],
      ]
    );
    assert.equal(await f.locator('button').count(), 3);
    assert((await f.innerText()).includes('Por esto existe este curso.'));
  } else {
    assert.equal(await f.locator('input').count(), n === 3 ? 2 : 0);
    assert(
      await f.evaluate(
        (e, t) => e.classList.contains(t),
        n === 4 ? 'bars' : n === 5 ? 'objects' : 'units'
      )
    );
    assert.equal(await f.evaluate((e) => getComputedStyle(e).fontFamily), state[1]);
    assert.equal(await f.evaluate((e) => getComputedStyle(e).fontSize), state[2]);
    assert.equal(await f.locator('.worked').count(), 2);
  }
  const inspect = async (rate) => {
    if (n === 2 || n === 3) {
      const words = (await f.textContent()).replaceAll('\u00a0', ' ');
      for (const phrase of [
        'Ejemplo ficticio en pesos colombianos. Los cambios de precio son supuestos, sin valor de pronóstico ni de recomendación financiera.',
        'Antes de mirar el segundo caso, ¿qué pasará con el saldo y con lo que puedes comprar?',
        'El saldo no cambió. Divide el saldo por el nuevo precio. Estas tasas son supuestos.',
        'seis canastas completas y dos tercios de otra',
        '8 × 125 000 COP = 1 000 000 COP',
        '6⅔ × 150 000 COP = 1 000 000 COP',
        'aproximadamente 666 667 COP',
        '800 000 COP',
      ])
        assert(words.includes(phrase), phrase);
      assert(words.indexOf('Antes de mirar') < words.indexOf('Si el precio sube un 50'));
    }
    if (n === 3) assert.equal(await f.locator('input:checked').inputValue(), String(rate));
    const stats = await f.evaluate((e) => {
      const rect = (x) => x.getBoundingClientRect(),
        y = rect(e).top;
      const dist = (s, end = false) => {
        const x = e.querySelector(s);
        return x ? Math.round(rect(x)[end ? 'bottom' : 'top'] - y) : null;
      };
      return {
        height: Math.round(rect(e).height),
        reason: dist('.reading,[aria-live]'),
        pairEnd: dist('.worked:last-of-type', true),
        result: dist('.period:nth-last-of-type(2),[aria-live]'),
        overflow: [e, ...e.querySelectorAll('*')]
          .filter(
            (x) => !x.closest('.sr-only') && x.clientWidth && x.scrollWidth > x.clientWidth + 2
          )
          .map((x) => x.tagName + '.' + x.className)
          .slice(0, 6)
          .join('|'),
        pageExcess: document.documentElement.scrollWidth - innerWidth,
        proportions: [...e.querySelectorAll('.capacity i')].map(
          (x) => rect(x).width / rect(x.parentElement).width
        ),
      };
    });
    if (n === 2 || n === 3 || n === 4) {
      assert.equal(stats.proportions.length, 2);
      assert(Math.abs(stats.proportions[1] - (rate === 50 ? 2 / 3 : 0.8)) < 0.001);
      assert.equal(stats.proportions[0], 1);
    }
    delete stats.proportions;
    const row = {
      version: names[n],
      width,
      stress,
      size,
      tone,
      face,
      rhythm,
      rate: n === 1 ? 6 : rate,
      ...stats,
    };
    assert(!row.overflow && !row.pageExcess, JSON.stringify(row));
    rows.push(row);
    if (!stress) {
      const file = folder + names[n] + width + (rate === 50 ? '-50' : '');
      await f.evaluate((e) =>
        scrollBy({ top: e.getBoundingClientRect().top - 110, behavior: 'instant' })
      );
      await p.waitForTimeout(150);
      assert(
        await p.evaluate(
          () =>
            !document.querySelector('.type-panel[open]') &&
            ['Inter', 'Outfit', 'Source Serif 4'].every((k) =>
              [...document.fonts].some(
                (f) => f.family.replaceAll('"', '') === k && f.status === 'loaded'
              )
            )
        )
      );
      if (n < 4) await p.screenshot({ path: file + '-reader.png' });
      if (n < 4) {
        await f
          .locator(n === 1 ? '[aria-live]' : '.lens')
          .evaluate((e) =>
            scrollBy({ top: e.getBoundingClientRect().top - 110, behavior: 'instant' })
          );
        await p.waitForTimeout(150);
        await p.screenshot({ path: file + '-result.png' });
      }
      await f.screenshot({
        path: file + '.png',
        style: '.reader-bar{visibility:hidden!important}',
      });
    }
    return stats;
  };
  const first = await inspect(25);
  const content = () =>
    f.evaluate((e) => {
      const clone = e.cloneNode(true);
      clone.querySelector('.lens')?.remove();
      return [...clone.children].map((x) => x.outerHTML.replace(/id="[^"]+"/g, ''));
    });
  const shared = await content();
  const context = await p.evaluate(() =>
    [...document.querySelectorAll('[data-reader-section]')].map((x) => {
      let c = x.cloneNode(true);
      if (x.dataset.readerSection === 'seccion-4') c.querySelector('figure').remove();
      return c.textContent;
    })
  );
  const visual = await f.locator('.period').allTextContents();
  if (n > 1) {
    assert.equal(
      await f
        .locator('.lens')
        .getByText(/150.000|6⅔/)
        .count(),
      0
    );
    assert.equal(await f.locator('.key').count(), 1);
    visual.push(await f.locator('.key').innerText());
  }
  if (n === 3) {
    const labels = f.locator('label');
    if (width < 900) await labels.last().tap();
    else await f.locator('input').first().press('ArrowRight');
    const second = await inspect(50);
    assert.match(
      (await f.locator('.period').last().textContent()).replaceAll('\u00a0', ' '),
      /1 000 000 COP.*150 000 COP.*6⅔ canastas/
    );
    assert(await labels.last().evaluate((e) => e.offsetHeight >= 44 && e.offsetWidth >= 44));
    assert.equal(first.height, second.height, JSON.stringify({ width, stress, first, second }));
    assert.equal(first.result, second.result);
    assert((await f.getByRole('status').innerText()).includes('seis y dos tercios'));
    assert.deepEqual(shared, await content());
    await f.locator('input').last().press('ArrowLeft');
    assert.deepEqual(visual.slice(0, 2), await f.locator('.period').allTextContents());
  }
  await p.close();
  return { context, shared, visual };
}
try {
  for (const width of [390, 1440]) {
    const [a, b, c] = await Promise.all([1, 2, 3].map((n) => read(n, width)));
    assert.deepEqual(a.context, b.context);
    assert.deepEqual(b, c);
    console.log('Matched', width);
  }
  if (!v1) await Promise.all([4, 5].map((n) => read(n, 390)));
  for (const args of [
    [320, 'small', 100, 'day', 'inter'],
    [768, 'tablet', 112, 'night', 'serif', 'comfortable'],
    [1920, 'large', 125, 'day', 'serif'],
    [844, 'landscape', 100, 'night', 'inter'],
    [320, 'max', 150, 'paper', 'inter', 'wide'],
    [320, 'double'],
    [320, 'spacing'],
    [390, 'forced'],
  ]) {
    await Promise.all([1, 2, 3].map((n) => read(n, ...args)));
    console.log('Checked', args[1]);
  }
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    folder + 'layout.csv',
    [Object.keys(rows[0]), ...rows.map(Object.values)].map((r) => r.join(',')).join('\n') + '\n'
  );
  await behavior();
  await zoom();
} finally {
  await browser.close();
}
async function behavior() {
  const results = { version: browser.version(), anchor: [], assets: [], gallery: [] };
  for (const n of [3, 2, 1]) {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    p.setDefaultTimeout(6000);
    await p.goto(route(n));
    await settled(p);
    const focused = (id) => p.waitForFunction((id) => document.activeElement.id === id, id);
    await focused('seccion-4');
    results.assets.push([
      names[n],
      await p.evaluate(() =>
        performance
          .getEntriesByType('resource')
          .filter((e) => e.name.startsWith(location.origin))
          .map((e) => [new URL(e.name).pathname, e.decodedBodySize])
      ),
    ]);
    if (n === 3) {
      const radio = p.locator('.basket input');
      await radio.first().focus();
      await pause(p);
      const snap = () =>
        p.evaluate(() =>
          JSON.stringify([
            localStorage,
            sessionStorage,
            scrollY,
            document.querySelector('#reader-location').textContent,
          ])
        );
      const before = await snap();
      const times = await p.evaluate(async () => {
        const times = [];
        for (let i = 0; i < 20; i++) {
          const t = performance.now();
          document.querySelectorAll('.basket input')[1 - (i % 2)].click();
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          times.push(+(performance.now() - t).toFixed(1));
          if (
            !document
              .querySelectorAll('.period')[1]
              .textContent.includes(i % 2 ? '8 canastas' : '6⅔ canastas')
          )
            throw Error('mismatch');
        }
        return times;
      });
      assert.equal(await snap(), before);
      results.twoFrames = times;
      await p.keyboard.press('ArrowRight');
      assert(await radio.last().isChecked());
      assert(await radio.last().evaluate((e) => document.activeElement === e));
      const node = await radio.last().elementHandle();
      const point = p.locator('.reading>p').first();
      await point.evaluate((e) =>
        scrollBy({ top: e.getBoundingClientRect().top - innerHeight * 0.3, behavior: 'instant' })
      );
      await pause(p);
      const top = () => point.evaluate((e) => Math.round(e.getBoundingClientRect().top));
      for (const value of ['paper', 'serif', '112', '125', '150', 'wide', 'reset']) {
        const start = await top();
        await p.locator('#type-open').click();
        await p
          .locator(
            value === 'reset'
              ? '#type-reset'
              : '.type-panel label:has(input[value="' + value + '"])'
          )
          .click();
        await p.keyboard.press('Escape');
        await pause(p);
        assert(await node.evaluate((e) => e.isConnected && e.checked));
        await focused('type-open');
        results.anchor.push([value, start, await top()]);
      }
      await p.getByLabel('Activar modo enfoque').click();
      await pause(p);
      assert(await node.evaluate((e) => e.isConnected && e.checked));
      await p.getByLabel('Salir del modo enfoque').click();
      await pause(p);
      await p.getByLabel('Abrir asistente IA').click();
      await p.getByLabel('Escribe tu pregunta sobre criptomonedas').waitFor();
      await p.keyboard.press('Escape');
      await pause(p);
      assert(await node.evaluate((e) => e.isConnected && e.checked));
      await p.reload();
      await settled(p);
      assert(await radio.first().isChecked());
    }
    if (n === 1) {
      await p
        .locator(target + ' button')
        .last()
        .click();
      assert.equal(await p.locator('#ig-rate').inputValue(), '33');
      await p.locator('#ig-years').press('ArrowRight');
      assert.equal(await p.locator('#ig-years').inputValue(), '11');
    }
    await p.locator('#seccion-5').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await pause(p);
    assert.equal(
      await p.evaluate(() => JSON.parse(localStorage['hc_lesson_place:sample']).sectionId),
      'seccion-5'
    );
    await p.goto(base(n) + '/education/lesson/1');
    await focused('seccion-5');
    const click = (t) => p.getByText(t, { exact: true }).last().click();
    await click('Comenzar Quiz');
    await focused('quiz');
    await p.locator('#quiz [role=radio]').first().click();
    await click('Siguiente');
    await p.reload();
    await p.getByText('Pregunta 2 de 9', { exact: false }).first().waitFor();
    await click('Volver a la lectura');
    await focused('seccion-5');
    await p.goto(base(n) + '/education/lesson/2?n=1');
    await p.locator('.prose [role=radio]').first().press('Space');
    await p.locator('.prose [aria-checked=true]').waitFor();
    await p.reload();
    await p.locator('.prose [aria-checked=true]').waitFor();
    await p.close();
    console.log('Recovery', n);
  }
  const g = await browser.newPage({ viewport: { width: 1440, height: 980 } });
  for (const views of v1 ? ['189', '89', '9'] : ['123', '452', '3']) {
    await g.goto(base(0) + '/?views=' + views + '&width=390&price=50&at=lens');
    await g.waitForTimeout(2400);
    assert.equal(g.frames().length, views.length + 1);
    for (const f of g.frames().slice(1)) {
      await f.waitForSelector(target, { timeout: 5000 });
      const stat = await f.evaluate(() => [
        innerWidth,
        document.querySelector('.reader').dataset.tone,
        document.querySelector('.basket input:checked')?.value,
        Math.round(
          document
            .querySelector('.lens,[data-reader-section="seccion-4"] [aria-live]')
            .getBoundingClientRect().top
        ),
      ]);
      assert.deepEqual(stat.slice(0, 2), [390, 'paper']);
      if (f.url().startsWith(base(3))) assert.equal(stat[2], '50');
      assert(Math.abs(stat[3] - 108) < 2);
      results.gallery.push(stat);
    }
  }
  await g.close();
  fs.writeFileSync(folder + 'checks.json', JSON.stringify(results, null, 2) + '\n');
  console.log(results.anchor, results.gallery);
}
async function zoom() {
  const records = [];
  for (const n of [1, 2, 3]) {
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
        '--window-size=1280,960',
        '--disable-extensions-except=' + dir,
        '--load-extension=' + dir,
      ],
    });
    try {
      const worker =
        ctx.serviceWorkers()[0] || (await ctx.waitForEvent('serviceworker', { timeout: 5000 }));
      const p = ctx.pages()[0];
      await p.goto(route(n));
      await settled(p);
      assert.equal(
        await worker.evaluate(async () => {
          const [t] = await globalThis.chrome.tabs.query({ active: true });
          await globalThis.chrome.tabs.setZoom(t.id, 4);
          return Math.round(1000 * (await globalThis.chrome.tabs.getZoom(t.id))) / 1000;
        }),
        4
      );
      await pause(p);
      if (n === 3) await p.locator('.basket input').first().press('ArrowRight');
      const row = await p
        .locator(target)
        .evaluate((e) => [
          innerWidth,
          innerHeight,
          devicePixelRatio,
          document.documentElement.scrollWidth - innerWidth,
          e.scrollWidth - e.clientWidth,
        ]);
      console.log('Zoom', n, row);
      records.push([names[n], ...row]);
      assert.deepEqual(row.slice(-2), [0, 0]);
    } finally {
      await ctx.close();
    }
  }
  fs.writeFileSync(folder + 'zoom.json', JSON.stringify(records) + '\n');
}
