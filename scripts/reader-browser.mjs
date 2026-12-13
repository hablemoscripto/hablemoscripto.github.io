// Run via scripts/classroom-browser.mjs --reader. Only the runner loads the
// local corpus. Never print text, write paid screenshots or emit a paid asset.
import { createServer } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

async function corpus() {
  const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, ws: false, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { PAID_LESSONS: paid } = await vite.ssrLoadModule('/data/paidContent.ts');
    const { LESSONS_DATA: free } = await vite.ssrLoadModule('/data/courseData.ts');
    const ids = Object.keys({ ...free, ...paid }).map(Number);
    assert.equal(ids.length, 45);
    for (const l of Object.values(paid))
      for (const s of l.sections)
        for (const f of s.features || [])
          if (typeof f.icon !== 'string') f.icon = f.icon?.displayName || null;
    return { ids, paid };
  } finally {
    await vite.close();
  }
}

async function setup(p, dist, paid) {
  const errors = [];
  p.on('pageerror', () => errors.push('page error'));
  p.setDefaultTimeout(6500);
  await p.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.hostname !== 'classroom.invalid') return r.abort();
    if (u.pathname.startsWith('/local/'))
      return r.fulfill({ json: paid[u.pathname.split('/').pop()] });
    const f = path.join(dist, u.pathname.startsWith('/education') ? 'index.html' : u.pathname);
    return fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort();
  });
  const ready = async () => {
    await p.locator('main .prose').waitFor();
    await p.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    });
    assert.equal(errors.length, 0);
  };
  const go = async (route) => {
    await p.goto('https://classroom.invalid/education/lesson/' + route);
    await ready();
  };
  return { go, ready };
}

async function interactions(p, go, ready, width) {
  const place = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem('hc_lesson_place:sample'))?.sectionId);
  const focus = async (id) => {
    // Native anchor focus can precede the route effect. Verify the destination
    // reaches its reading line before starting a second, independent scroll.
    await p.waitForFunction((id) => document.activeElement.id === id, id);
    if (id.startsWith('seccion-')) {
      await p.waitForFunction((id) => {
        const el = document.getElementById(id);
        return (
          Math.abs(
            el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop)
          ) < 2
        );
      }, id);
      await p.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      );
    }
  };
  const click = (t) => p.getByText(t, { exact: true }).last().click();
  const radio = p.locator('.prose [role=radio]').first();
  const checked = p.locator('.prose [aria-checked=true]');
  await go('2?n=1');
  await radio.press('Space');
  await checked.waitFor();
  await p.reload();
  await ready();
  await checked.waitFor();
  for (const [id, count] of [
    ['other', 0],
    ['sample', 1],
  ]) {
    await p.evaluate((id) => window.switchReader(id), id);
    await p.waitForTimeout(400);
    await ready();
    assert.equal(await checked.count(), count);
  }
  await go('1#seccion-4');
  await focus('seccion-4');
  await click('Comenzar Quiz');
  await focus('quiz');
  assert.equal(await place(), 'seccion-4');
  await click('Volver a la lectura');
  await focus('seccion-4');
  await p.locator('#seccion-2').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
  await p.waitForTimeout(200);
  assert.equal(await place(), 'seccion-2');
  await go('1');
  await focus('seccion-2');
  await go('1#quiz');
  await focus('quiz');
  await click('La doble coincidencia de deseos');
  await click('Siguiente');
  await click('Volver a la lectura');
  await focus('seccion-2');
  await p.locator('#seccion-3').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
  await p.waitForTimeout(200);
  assert.equal(await place(), 'seccion-3');
  await p.goBack();
  await focus('quiz');
  await p.reload();
  await ready();
  await focus('quiz');
  await go('1');
  await focus('quiz');
  await p.getByText('Pregunta 2 de 9', { exact: false }).first().waitFor();
  await click('Volver a la lectura');
  await focus('seccion-3');
  await go('1#seccion-0');
  await focus('seccion-0');
  await go('24?paid&n=26&synthetic&pending&saveerror#quiz');
  await click('Opción correcta');
  await click('Siguiente');
  await click('Opción correcta');
  await click('Enviar Quiz');
  await p.waitForFunction(() => sessionStorage.pending === 'yes');
  await p.reload();
  await ready();
  await focus('quiz');
  await click('Enviar Quiz');
  await click('Reintentar guardado');
  await p.getByRole('button', { name: 'Ver mi certificado' }).waitFor();
  console.log('Recovery PASS', width);
}

export async function reviewReader({ b, dist, chromium, output }) {
  if (process.argv.includes('--smoke')) return (await import('./reader-smoke.mjs')).smoke(b, dist);
  if (process.argv.includes('--intent'))
    return (await import('./reader-intent.mjs')).intent(b, dist, setup);
  if (process.argv.includes('--preferences'))
    return (await import('./preferences-browser.mjs')).default({
      chromium,
      dist,
      setup,
      geometry,
      output,
    });
  if (process.argv.includes('--editorial')) {
    const { review, benchmark } = await import('./editorial-browser.mjs');
    const baseline = process.env.READER_BASELINE;
    if (process.argv.includes('--benchmark')) {
      assert(baseline, 'Supply a private baseline classroom fixture directory');
      return benchmark(b, dist, setup, baseline);
    }
    return review(
      b,
      (process.argv.includes('--before') && baseline) || dist,
      setup,
      geometry,
      output
    );
  }
  const { ids, paid } = await corpus();
  if (process.argv.includes('--themes')) {
    // Paid responses stay in memory. Return only lesson IDs and geometry failures.
    await Promise.all(
      [
        ['day', 'inter', 100, 'normal', 390],
        ['paper', 'serif', 150, 'wide', 320],
        ['night', 'serif', 150, 'wide', 1440],
      ].map(async ([tone, face, size, rhythm, width]) => {
        const p = await b.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
        const { go } = await setup(p, dist, paid);
        await p.addInitScript(
          (value) => localStorage.setItem('hc_reading_preferences', JSON.stringify(value)),
          { version: 1, tone, face, size, rhythm }
        );
        const failed = [];
        for (const id of ids) {
          await go(id + '?expert&n=45');
          await p.waitForSelector(
            'main[data-tone=' + tone + ']' + (face === 'serif' ? '[data-serif]' : '')
          );
          const { issues } = await p.evaluate(geometry);
          if (issues.length) failed.push([id, issues]);
        }
        console.log('Theme', tone, width, ids.length, JSON.stringify(failed));
        assert.equal(failed.length, 0);
        await p.close();
      })
    );
    return;
  }
  if (process.argv.includes('--zoom')) return zoom(chromium, output, dist, paid, ids);
  if (process.argv.includes('--scan')) return scan(b, dist, paid, ids);
  await Promise.all(
    [390, 1440, 320].map(async (width) => {
      const p = await b.newPage({
        viewport: { width, height: 844 },
        serviceWorkers: 'block',
        reducedMotion: 'reduce',
        hasTouch: width < 768,
      });
      const { go, ready } = await setup(p, dist, paid);
      await interactions(p, go, ready, width);
      await p.evaluate(() => {
        sessionStorage.clear();
        localStorage.clear();
      });
      await assistance(p, go, width, output);
      await p.close();
    })
  );
}

// Measure ranges even when an ancestor hides overflow and the document fits.
// Decorative backgrounds can inflate scrollWidth without hiding any text.
function geometry() {
  const main = document.querySelector('main');
  const article = main.querySelector('.prose');
  const range = new Range(),
    walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const issues = new Set();
  const excess = new Set();
  function inspect(el, box) {
    if (!box.width || !box.height) return;
    const name = el.tagName + '.' + [...el.classList].slice(0, 2).join('.');
    if (box.left < -1 || box.right > innerWidth + 1) issues.add('viewport ' + name);
    for (let a = el; a && a !== main; a = a.parentElement) {
      const style = getComputedStyle(a);
      if (
        style.display === 'inline' ||
        (style.overflowX === 'visible' && !a.matches('.prose,figure'))
      )
        continue;
      const r = a.getBoundingClientRect();
      if (box.left < r.left - 1 || box.right > r.right + 1) {
        issues.add(
          'nested ' + name + ' in ' + a.tagName + '.' + [...a.classList].slice(0, 2).join('.')
        );
        break;
      }
    }
  }
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (
      !n.data.trim() ||
      n.parentElement.closest('.sr-only,details:not([open]) nav') ||
      (!article.contains(n) && n.parentElement.closest('.truncate,.line-clamp-2'))
    )
      continue;
    range.selectNodeContents(n);
    inspect(n.parentElement, range.getBoundingClientRect());
  }
  for (const el of article.querySelectorAll('*')) {
    if (el.clientWidth && el.scrollWidth > el.clientWidth + 3)
      excess.add(el.tagName + '.' + [...el.classList].slice(0, 2).join('.'));
    if (el.matches('button,input,svg[role=img]')) inspect(el, el.getBoundingClientRect());
  }
  for (const control of document.querySelectorAll('nav button, main button, main summary')) {
    if (!article.contains(control)) inspect(control, control.getBoundingClientRect());
  }
  if (document.documentElement.scrollWidth > innerWidth) issues.add('document');
  return { issues: [...issues], excess: [...excess] };
}

async function scan(b, dist, paid, ids) {
  const failures = new Map(),
    nested = new Map();
  let checks = 0,
    overflow = 0;
  const measure = async (p, id, label) => {
    const { issues, excess } = await p.evaluate(geometry);
    checks++;
    if (excess.length) overflow++;
    for (const type of excess) {
      if (!nested.has(type)) nested.set(type, new Set());
      nested.get(type).add(id);
    }
    for (const problem of issues) {
      const key = label + ' ' + problem;
      if (!failures.has(key)) failures.set(key, []);
      failures.get(key).push(id);
    }
  };
  await Promise.all(
    [0, 1, 2].map(async (part) => {
      const p = await b.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' });
      const { go } = await setup(p, dist, paid);
      for (const id of ids.filter((_, i) => i % 3 === part)) {
        await go(id + '?expert&n=45');
        await p.addStyleTag({
          content: '*,*::before,*::after{transition:none!important;animation:none!important}',
        });
        for (const width of [320, 390, 768, 1440, 1920]) {
          await p.setViewportSize({ width, height: 900 });
          for (const size of [100, 200]) {
            await p.evaluate(async (size) => {
              document.documentElement.style.fontSize = size + '%';
              document.body.getBoundingClientRect();
              await document.fonts.ready;
            }, size);
            await measure(p, id, width + '/' + size);
          }
        }
      }
      await p.close();
    })
  );
  console.log('Geometry', checks, 'layouts;', overflow, 'with nested scroll excess');
  for (const [type, items] of nested) console.log('Inspect excess', type, [...items].join(','));
  for (const [key, items] of failures) console.log(key, items.join(','));
  assert.equal(failures.size, 0);
}

// Use the browser's own page zoom in an ephemeral profile, not CSS scale.
async function zoom(chromium, output, dist, paid, ids) {
  const dir = path.join(output, 'zoom');
  fs.mkdirSync(dir);
  fs.writeFileSync(
    path.join(dir, 'manifest.json'),
    JSON.stringify({
      manifest_version: 3,
      name: 'Reader zoom test',
      version: '1.0',
      background: { service_worker: 'worker.js' },
    })
  );
  fs.writeFileSync(path.join(dir, 'worker.js'), 'chrome.runtime.onInstalled.addListener(()=>{})');
  const context = await chromium.launchPersistentContext('', {
    executablePath: process.env.CHROMIUM,
    args: ['--disable-extensions-except=' + dir, '--load-extension=' + dir],
    viewport: { width: 1280, height: 900 },
  });
  try {
    const p = context.pages()[0];
    const { go } = await setup(p, dist, paid);
    await go('1?expert&n=45');
    const worker = context.serviceWorkers()[0] || (await context.waitForEvent('serviceworker'));
    await worker.evaluate(async () => {
      const [tab] = await globalThis.chrome.tabs.query({ active: true });
      await globalThis.chrome.tabs.setZoom(tab.id, 4);
    });
    for (const id of ids) {
      await go(id + '?expert&n=45');
      await p.addStyleTag({
        content: '*,*::before,*::after{transition:none!important;animation:none!important}',
      });
      await p.waitForFunction(() => innerWidth === 320 && devicePixelRatio === 4);
      const { issues } = await p.evaluate(geometry);
      assert.deepEqual(issues, [], '400% zoom ID ' + id + ' ' + issues.join(','));
    }
    console.log('400% zoom PASS', ids.length);
  } finally {
    await context.close();
  }
}

async function assistance(p, go, width, output) {
  const act = async (locator) => (width < 768 ? locator.tap() : locator.press('Enter'));
  const focused = (locator) => locator.evaluate((el) => document.activeElement === el);
  const scroll = () => p.evaluate(() => scrollY);
  const input = p.getByLabel('Escribe tu pregunta sobre criptomonedas');
  const close = p.locator('section [aria-label="Cerrar asistente IA"]');
  const open = p.getByLabel('Abrir asistente IA');
  const section = p.getByText('No entendí esto', { exact: true }).first();
  const paragraph = p.locator('main .prose p').first();
  await go('1');
  await open.waitFor();
  assert(
    await open.evaluate((el) => !!el.closest('nav') && getComputedStyle(el).position !== 'fixed')
  );
  if (width === 390) await p.screenshot({ path: path.join(output, 'reader390.png') });
  await act(open);
  await p.keyboard.press('Escape');
  await input.waitFor({ state: 'hidden' });
  assert(await focused(open));
  await section.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await p.waitForTimeout(150);
  const y = await scroll();
  await act(section);
  await input.waitFor();
  assert(await focused(input));
  await act(close);
  await input.waitFor({ state: 'hidden' });
  assert(await focused(section));
  assert.equal(await scroll(), y);
  await p.getByLabel('Activar modo enfoque').click();
  await p.waitForTimeout(550);
  await paragraph.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await p.waitForTimeout(200);
  const before = await scroll();
  const selection = async () => {
    await paragraph.evaluate((el) => {
      const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode();
      window.getSelection().setBaseAndExtent(text, 0, text, 12);
    });
    await p.getByText('Explicar con CBas').waitFor();
    assert.equal(await p.evaluate(() => window.getSelection().toString().length), 12);
  };
  await selection();
  await act(p.getByText('Explicar con CBas'));
  await input.waitFor();
  assert(await focused(input));
  await p.keyboard.press('Escape');
  await input.waitFor({ state: 'hidden' });
  assert(await focused(paragraph));
  assert.equal(await scroll(), before);
  await p.getByLabel('Salir del modo enfoque').click();
  await p.waitForTimeout(550);
  await go('1#quiz');
  await p.getByText('Volver a la lectura').click();
  await p.waitForTimeout(400);
  await act(section);
  await input.waitFor();
  await p.keyboard.press('Escape');
  assert(await focused(section));
  console.log('Assistance PASS', width);
}
