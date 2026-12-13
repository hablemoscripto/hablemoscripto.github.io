import assert from 'node:assert/strict';
import fs from 'node:fs';
const key = 'hc_reading_preferences';
const path = 'docs/phase-3b1-reader/';
export default async function ({ chromium, dist, setup, geometry, output }) {
  const executablePath = process.env.CHROMIUM;
  const b = await chromium.launch({ executablePath });
  fs.mkdirSync(path, { recursive: true });
  const results = [];
  const page = async (width, extra = {}, existing) => {
    const p =
      existing ||
      (await b.newPage({
        viewport: { width, height: width === 844 ? 390 : width < 500 ? 844 : 900 },
        reducedMotion: 'reduce',
        hasTouch: width < 900,
        ...extra,
      }));
    await p.addInitScript(() => (Math.random = () => 0.32));
    const { go, ready } = await setup(p, dist, {});
    const pause = (t = 170) => p.waitForTimeout(t);
    const align = async (s, y = 94) => {
      await p
        .locator(s)
        .first()
        .evaluate(
          (e, y) => scrollBy({ top: e.getBoundingClientRect().top - y, behavior: 'instant' }),
          y
        );
      await pause();
    };
    const open = () => p.click('#type-open');
    const set = async (k, v) => {
      await p.click('#set-' + k + ' label:nth-child(' + (v + 1) + ')');
      await pause(80);
    };
    const close = async () => {
      await p.keyboard.press('Escape');
      await pause();
      assert(await p.evaluate(() => document.activeElement.id === 'type-open'));
    };
    const layout = async (name) => {
      const { issues, excess } = await p.evaluate(geometry);
      assert.deepEqual([...issues, ...excess], [], name + width);
      results.push({ name, width, issues, excess });
    };
    const shot = async (name, tone = 0, serif = false, size = 18, line = 1.7, panel = false) => {
      await pause();
      const state = await p.evaluate(async () => {
        await document.fonts.ready;
        const css = (e) => getComputedStyle(document.querySelector(e)),
          s = css('.reader-copy p');
        const fonts = [...document.fonts]
          .filter((f) => f.status === 'loaded')
          .map((f) => f.family.replaceAll('"', ''));
        return [
          css('html').fontSize,
          css('body').fontSize,
          s.fontFamily.split(',')[0].replaceAll('"', ''),
          s.fontSize,
          Number.parseFloat(s.lineHeight),
          s.fontWeight,
          s.letterSpacing,
          s.wordSpacing,
          s.marginBottom,
          css('main.reader').backgroundColor,
          !!document.querySelector('.type-panel[open]'),
          fonts.includes('Inter'),
          fonts.includes('Outfit'),
          fonts.includes('Source Serif 4'),
        ];
      });
      assert.deepEqual(
        state,
        [
          size === 54 ? '32px' : '16px',
          size === 54 ? '32px' : '16px',
          serif ? 'Source Serif 4' : 'Inter',
          size + 'px',
          Number((size * line).toFixed(4)),
          '400',
          'normal',
          '0px',
          Number((size * 1.05).toFixed(4)) + 'px',
          ['rgb(8, 15, 29)', 'rgb(245, 248, 252)', 'rgb(247, 238, 220)'][tone],
          panel,
          true,
          true,
          serif || name === 'reset',
        ],
        name + JSON.stringify(state)
      );
      assert.deepEqual(
        await p.evaluate(() =>
          [...document.querySelectorAll('.type-panel input:checked')].map((e) => e.value)
        ),
        [
          ['night', 'day', 'paper'][tone],
          serif ? 'serif' : 'inter',
          String(size === 54 ? 150 : Math.round((size / 18) * 100)),
          line === 2 ? 'wide' : line === 1.85 ? 'comfortable' : 'normal',
        ]
      );
      await p.screenshot({ path: path + name + width + '.jpg', quality: 89 });
    };
    return { p, go, ready, pause, open, set, close, shot, align, layout };
  };
  try {
    for (const width of [390, 1440]) {
      const { p, go, open, set, close, align, layout, shot, pause } = await page(width);
      await go('2?n=1');
      await open();
      await set('tone', 1);
      await close();
      await p.locator('.prose [role=radio]').nth(1).press('Space');
      await align('.prose [role=radio]', 215);
      assert(await p.locator('.prose [role=radio].text-red-400').count());
      await layout('error');
      await shot('error', 1);
      await go('1#quiz');
      await open();
      await set('tone', 2);
      await close();
      await p.evaluate(() => {
        Storage.prototype.setItem = () => {
          throw new Error('unavailable');
        };
      });
      await p.getByText('La doble coincidencia de deseos', { exact: true }).last().click();
      await pause(400);
      assert((await p.innerText('body')).includes('No pudimos guardar tus respuestas'));
      await align('#quiz', 78);
      await layout('warning');
      await shot('warning', 2);
      await p.close();
    }
    if (process.argv.includes('--feedback')) return;
    await Promise.all(
      [390, 1440].map(async (width) => {
        const { p, go, ready, pause, open, set, close, shot, align, layout } = await page(width);
        await go('1');
        await shot('night');
        assert.deepEqual(
          await p.evaluate(() => [
            document.querySelector('.reader-bar').offsetHeight,
            document.querySelector('.reader-copy').offsetWidth,
          ]),
          [53, width === 390 ? 351 : 642]
        );
        await open();
        await shot('sheet', 0, false, 18, 1.7, true);
        await set('tone', 1);
        await close();
        await shot('day', 1);
        await open();
        await shot('daypanel', 1, false, 18, 1.7, true);
        await close();
        await open();
        await set('tone', 2);
        await close();
        await shot('paper', 2);
        await open();
        await set('face', 1);
        await shot('preview', 2, true, 18, 1.7, true);
        assert.deepEqual(
          await p.evaluate(() =>
            [...document.querySelectorAll('#set-tone i')].map(
              (e) => getComputedStyle(e).backgroundColor
            )
          ),
          ['rgb(8, 15, 29)', 'rgb(245, 248, 252)', 'rgb(247, 238, 220)']
        );
        await close();
        await shot('serif', 2, true);
        await align('.reader-plate');
        await shot('plate', 2, true);
        await align('figure:has(#ig-monto)');
        await shot('calculator', 2, true);
        await align('.prose figure:has-text("Antes de 1971")');
        await shot('table', 2, true);
        await align('#seccion-7');
        await shot('opposition', 2, true);
        await align('#quiz', 300);
        await shot('invite', 2, true);
        await p.reload();
        await ready();
        await layout('restore');
        await go('2?n=1');
        await align('.prose figure:has-text("Guarda (10%)")');
        await shot('diagram', 2, true);
        await p.locator('.prose [role=radio]').first().press('Space');
        await align('.prose [role=radio]', 210);
        await shot('checkpoint', 2, true);
        await open();
        await set('tone', 1);
        await close();
        assert(await p.locator('.prose [aria-checked=true]').count());
        await go('5?n=4');
        await align('dl', 170);
        await shot('glossary', 1, true);
        await go('1#quiz');
        await p.getByText('La doble coincidencia de deseos', { exact: true }).last().click();
        await p.getByText('Siguiente', { exact: true }).last().click();
        await pause(400);
        await open();
        await set('size', 3);
        await close();
        await p.reload();
        await ready();
        await pause(400);
        assert((await p.innerText('body')).includes('Pregunta 2 de 9'));
        await shot('draft', 1, true, 27);
        await go('1#seccion-2');
        await p.getByLabel('Activar modo enfoque').click();
        await shot('focus', 1, true, 27);
        await open();
        await p.click('#type-reset');
        await p.click('#type-reset');
        await close();
        assert(await p.getByLabel('Salir del modo enfoque').isVisible());
        await shot('reset');
        assert.equal(await p.evaluate(() => localStorage.hc_focus_mode), '1');
        await p.getByLabel('Salir del modo enfoque').click();
        await p.close();
      })
    );
    for (const width of [320, 390, 1440]) {
      const { p, go, open, set, close, shot, layout } = await page(width);
      await go('1');
      await shot('base');
      assert.equal(
        await p.evaluate(
          () => getComputedStyle(document.querySelector('#reader-location')).display === 'none'
        ),
        false
      );
      await open();
      await layout('controls');
      if (width === 320) await shot('narrow', 0, false, 18, 1.7, true);
      for (const [i, size] of [
        [1, 20.16],
        [2, 22.5],
        [3, 27],
      ]) {
        await set('size', i);
        await close();
        await shot('size' + i, 0, false, size);
        await open();
      }
      await set('size', 0);
      for (const [i, line] of [
        [1, 1.85],
        [2, 2],
      ]) {
        await set('rhythm', i);
        await close();
        await shot('spacing' + i, 0, false, 18, line);
        await open();
      }
      await p.click('#type-reset');
      await close();
      await shot('restored');
      await p.close();
    }
    // A delayed first fetch and in-place changes over controls.
    {
      const { p, go, open, set, close, align, pause } = await page(390);
      let requests = 0;
      await p.route('**/source-serif-4-upright*.woff2', async (r) => {
        requests++;
        await pause(420);
        await r.fallback();
      });
      await go('1');
      assert.equal(requests, 0);
      const loc = async (s) =>
        p
          .locator(s)
          .first()
          .evaluate((e) => e.getBoundingClientRect().top);
      const records = () =>
        p.evaluate(() => [
          localStorage.getItem('hc_lesson_place:sample'),
          JSON.stringify(sessionStorage),
        ]);
      await p.locator('#ig-monto').press('End');
      const slider = await p.locator('#ig-monto').elementHandle();
      const amount = await slider.inputValue();
      await align('figure:has(#ig-monto)');
      const top = await loc('#ig-monto');
      const before = await records();
      await open();
      await set('face', 1);
      assert.equal(requests, 1);
      await p.waitForSelector('[data-serif]');
      await set('size', 3);
      await set('rhythm', 2);
      await set('tone', 1);
      await close();
      await pause(520);
      assert.deepEqual(await records(), before);
      assert.equal(await p.locator('#ig-monto').inputValue(), amount);
      assert(await slider.evaluate((e) => e.isConnected));
      assert(Math.abs((await loc('#ig-monto')) - top) < 3);
      console.log('cold calculator drift', (await loc('#ig-monto')) - top);
      console.log(
        'italic',
        await p.evaluate(async () => {
          const faces = await document.fonts.load(
            'italic 650 18px "Source Serif 4"',
            '¡Qué año! ¿Crédito? 1.000,50'
          );
          return faces.map((f) => f.status);
        })
      );
      await go('2?n=1');
      await p.locator('.prose [role=radio]').first().press('Space');
      await align('.prose [role=radio]', 165);
      await pause(600);
      const r = await records(),
        c = await loc('.prose [role=radio]');
      await open();
      await p.click('#type-reset');
      await close();
      await pause(520);
      assert(Math.abs((await loc('.prose [role=radio]')) - c) < 3);
      console.log('checkpoint drift', (await loc('.prose [role=radio]')) - c);
      assert.deepEqual(await records(), r);
      assert(await p.locator('.prose [aria-checked=true]').count());
      await p.reload();
      await p.waitForSelector('.prose [aria-checked=true]');
      await p.evaluate(
        (k) => localStorage.setItem(k, '{"version":1,"size":42,"tone":"dark","face":-1}'),
        key
      );
      await go('1');
      assert.equal(await p.getAttribute('main.reader', 'data-tone'), 'night');
      await p.evaluate(() => {
        Storage.prototype.setItem = () => {
          throw new Error('blocked');
        };
      });
      await open();
      await set('tone', 2);
      assert.match(await p.innerText('.type-panel small'), /guardar/);
      await close();
      await p.close();
    }
    // Separate pages for geometry, recovery, overrides and browser zoom.
    const stress = async (width, kind, existing) => {
      const { p, go, open, set, close, pause, layout, shot, align } = await page(
        width,
        kind === 'forced' ? { forcedColors: 'active' } : {},
        existing
      );
      await go('1');
      await open();
      await set('face', 1);
      await set('tone', 2);
      await set('size', 3);
      await set('rhythm', 2);
      await close();
      for (const id of [1, 2, 5, 7]) {
        await go(id + '?n=' + (id - 1));
        if (kind === 'large')
          await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
        if (kind === 'spacing')
          await p.addStyleTag({
            content:
              '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}',
          });
        await pause();
        if (kind === 'zoom')
          assert(await p.evaluate(() => innerWidth === 320 && devicePixelRatio === 4));
        await layout(kind + id);
        if (id === 1) {
          await open();
          await layout(kind + 'Panel');
          if (kind === 'large') await shot('largepanel', 2, true, 54, 2, true);
          if (kind === 'zoom' || kind === 'landscape') await shot(kind, 2, true, 27, 2, true);
          await p.keyboard.press('Tab');
          await p.keyboard.press('ArrowLeft');
          assert(await p.isChecked('#set-tone label:nth-child(2) input'));
          for (let step = 0; step < 4; step++) {
            await p.keyboard.press('Tab');
            await pause(70);
            const visible = await p.evaluate(() => {
              const panel = document.querySelector('.type-panel').getBoundingClientRect();
              const focus = document.activeElement;
              const r = (focus.closest('label') ?? focus).getBoundingClientRect();
              const header = document.querySelector('.type-panel header');
              return (
                r.top >= Math.max(panel.top, header.getBoundingClientRect().bottom) - 1 &&
                r.bottom <= panel.bottom + 1
              );
            });
            assert(visible, kind + ' focus ' + step);
          }
          await set('tone', 2);
          await close();
          await p.locator('#ig-monto').press('End');
          await align('[aria-live=polite] p.font-heading', 164);
          if (kind === 'large') await shot('large', 2, true, 54, 2);
        }
      }
      if (!existing) await p.close();
    };
    const measure = async (width) => {
      const { p, go, open, set, close, pause, layout } = await page(width);
      await go('1');
      await go('7?n=6');
      await p.evaluate(() => {
        const el = [...document.querySelectorAll('.reader-copy p')].sort(
          (a, b) => b.innerText.length - a.innerText.length
        )[0];
        const r = el.getBoundingClientRect();
        scrollBy({ top: r.top + r.height / 2 - 135, behavior: 'instant' });
      });
      await pause(550);
      await p.evaluate(() => {
        const box = document.querySelector('article').getBoundingClientRect();
        const r = document.caretRangeFromPoint(box.left + box.width * 0.42, 135);
        r.setEnd(r.startContainer, Math.min(r.startContainer.length, r.startOffset + 1));
        window.probe = r;
      });
      const pos = () => p.evaluate(() => window.probe.getBoundingClientRect().top);
      const storage = () =>
        p.evaluate(() => [
          localStorage.getItem('hc_lesson_place:sample'),
          JSON.stringify(sessionStorage),
        ]);
      const old = await storage(),
        y = await pos(),
        moves = {};
      await p.evaluate(() => {
        window.latencies = [];
        document.addEventListener(
          'change',
          () => {
            const t = performance.now();
            requestAnimationFrame(() => {
              document.querySelector('.reader-copy').getBoundingClientRect();
              window.latencies.push(performance.now() - t);
            });
          },
          true
        );
      });
      await open();
      moves.open = (await pos()) - y;
      for (const [k, v] of [
        ['size', 1],
        ['size', 2],
        ['size', 3],
        ['tone', 2],
        ['rhythm', 1],
        ['rhythm', 2],
        ['face', 1],
      ]) {
        await set(k, v);
        moves[k + v] = (await pos()) - y;
      }
      await close();
      moves.close = (await pos()) - y;
      console.log('frame', width, await p.evaluate(() => Math.max(...window.latencies)));
      assert(
        await p.evaluate(() => {
          const links = [...document.querySelectorAll('.reader-outline a[aria-current]')];
          return (
            links.length === 2 &&
            links[0].hash === links[1].hash &&
            links[0].textContent
              .trim()
              .startsWith(
                document
                  .querySelector('#reader-location')
                  .textContent.split(' /')[0]
                  .padStart(2, '0')
              )
          );
        })
      );

      for (const state of [true, false]) {
        await p.click('.reader-bar [aria-pressed]');
        await pause();
        moves['focus' + state] = (await pos()) - y;
      }
      await open();
      await p.click('#type-reset');
      await close();
      moves.reset = (await pos()) - y;
      assert.equal(await p.evaluate((k) => localStorage.getItem(k), key), null);
      await pause(600);
      assert.deepEqual(await storage(), old);
      if (width === 390) {
        await p.setViewportSize({ width: 844, height: 390 });
        await pause(600);
        moves.rotate = (await pos()) - y;
      }
      console.log('delta', width, JSON.stringify(moves));
      assert(Math.max(...Object.values(moves).map(Math.abs)) <= 3);
      await layout('long');
      await p.close();
    };
    await Promise.all([320, 390, 768, 844, 1440, 1920].map(measure));
    await Promise.all(
      [
        [320, 'large'],
        [320, 'spacing'],
        [844, 'landscape'],
        [768, 'forced'],
      ].map((args) => stress(...args))
    );
    const dir = output + '/zoom';
    fs.mkdirSync(dir);
    fs.writeFileSync(
      dir + '/manifest.json',
      JSON.stringify({
        manifest_version: 3,
        name: 'Lectura zoom',
        version: '1.0',
        background: { service_worker: 'worker.js' },
      })
    );
    fs.writeFileSync(dir + '/worker.js', 'chrome.runtime.onInstalled.addListener(()=>{})');
    const context = await chromium.launchPersistentContext('', {
      executablePath,
      args: ['--disable-extensions-except=' + dir, '--load-extension=' + dir],
      viewport: { width: 1280, height: 900 },
    });
    try {
      const p = context.pages()[0];
      await p.route('https://classroom.invalid/start', (r) => r.fulfill({ body: 'zoom' }));
      await p.goto('https://classroom.invalid/start');
      const worker = context.serviceWorkers()[0] || (await context.waitForEvent('serviceworker'));
      await worker.evaluate(async () => {
        const [tab] = await globalThis.chrome.tabs.query({ active: true });
        await globalThis.chrome.tabs.setZoom(tab.id, 4);
      });
      await stress(320, 'zoom', p);
    } finally {
      await context.close();
    }
    console.log('layouts', results.length);
  } finally {
    await b.close();
  }
}
