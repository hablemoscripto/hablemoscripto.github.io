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
  const focus = async (id) => p.waitForFunction((id) => document.activeElement.id === id, id);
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

export async function reviewReader({ b, dist }) {
  const { paid } = await corpus();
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
      await p.close();
    })
  );
}
