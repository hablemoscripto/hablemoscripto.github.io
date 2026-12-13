import assert from 'node:assert/strict';
import path from 'node:path';

// Free fixtures only. Private catalog checks stay in reader-browser.
export async function review(b, dist, setup, geometry, output) {
  const baseline = process.argv.includes('--before');
  for (const width of [390, 1440, 320, 768, 844]) {
    const options = {
      viewport: { width, height: width === 844 ? 390 : width < 500 ? 844 : 900 },
      hasTouch: width < 900,
      reducedMotion: 'reduce',
    };
    const p = await b.newPage(options);
    // Match shuffled free exercises across builds, without touching the app.
    await p.addInitScript(() => (Math.random = () => 0.32));
    const { go, ready } = await setup(p, dist, {});
    const capture = async (name, selector, top = 76) => {
      if (selector)
        await p
          .locator(selector)
          .first()
          .evaluate(
            (e, t) => scrollBy({ top: e.getBoundingClientRect().top - t, behavior: 'instant' }),
            top
          );
      await p.waitForTimeout(180);
      await assertTypography(p, baseline, name === 'large', name + width);
      await p.screenshot({ path: path.join(output, name + width + '.jpg'), quality: 89 });
    };
    await go('1');
    await capture('open');

    const metrics = await p.evaluate(() => {
      const first = document.querySelector('.prose p'),
        lines = [];
      for (const el of document.querySelectorAll('.prose .leading-relaxed>p')) {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
          r = new Range(),
          counts = {};
        while (w.nextNode()) {
          const n = w.currentNode;
          for (let i = 0; i < n.length; i++) {
            r.setStart(n, i);
            r.setEnd(n, i + 1);
            const y = Math.round(r.getBoundingClientRect().top);
            counts[y] = (counts[y] || 0) + 1;
          }
        }
        lines.push(...Object.values(counts).slice(0, -1));
      }
      return [
        first.getBoundingClientRect().top,
        first.offsetWidth,
        lines.sort((a, b) => a - b)[lines.length >> 1],
        document.querySelector('#quiz').getBoundingClientRect().top,
      ];
    });
    console.log('geometry', width, metrics);
    if (width === 320) {
      await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await p.locator('#ig-monto').press('End');
      await capture('large', '[aria-live=polite] p.font-heading', 200);
    }
    if ([390, 1440].includes(width)) {
      await capture('story', '.prose p', -180);
      await capture('calculator', 'figure:has(#ig-monto)');
      await capture('opposition', '#seccion-7');
      await capture('close', '#quiz', 330);
      await go('1#seccion-3');
      await capture('return');
      await p.getByLabel('Activar modo enfoque').click();
      await p.waitForTimeout(550);
      await capture('focus', '#seccion-3');
      await p.getByLabel('Salir del modo enfoque').click();
      await go('1?n=1');
      await capture('completed', 'main', 65);
      await go('1#quiz');
      await p.getByText('La doble coincidencia de deseos', { exact: true }).last().click();
      await p.getByText('Siguiente', { exact: true }).last().click();
      await p.reload();
      await ready();
      await capture('draft');
      await go('2?n=1');
      await capture('diagram', '.prose figure');
      await capture('multiplier', '.prose figure:has-text("Guarda (10%)")');
      await p.locator('.prose [role=radio]').first().press('Space');
      await capture('checkpoint', '.prose [role=radio]', 220);
      await go('5?n=4');
      await capture('definition', 'dl', 170);
      await go('7?n=6');
      await p.locator('.prose p').evaluateAll((paragraphs) => {
        const longest = paragraphs.reduce((a, b) =>
          a.innerText.length > b.innerText.length ? a : b
        );
        scrollBy({ top: longest.getBoundingClientRect().top - 90, behavior: 'instant' });
      });
      await capture('long');
      await go('1#seccion-0');
      if (baseline) {
        if (width === 390) await p.locator('main summary').first().click();
      } else await p.getByRole('button', { name: 'Índice', exact: true }).first().click();
      await capture('outline');
    }
    await p.close();

    if (!baseline) {
      // Fragment navigation reuses the document. Never run spacing, enlargement
      // or recovery probes in a context used for visual comparisons.
      const probe = await b.newPage(options);
      try {
        const { go } = await setup(probe, dist, {});
        await verifyReader(probe, go, geometry, width);
        await verifyLocation(probe, go, width);
      } finally {
        await probe.close();
      }
    }
  }
}

async function assertTypography(p, baseline, enlarged, label) {
  const actual = await p.evaluate(async () => {
    await document.fonts.ready;
    const style = getComputedStyle(document.querySelector('.prose .leading-relaxed > p'));
    return {
      root: getComputedStyle(document.documentElement).fontSize,
      family: style.fontFamily.split(',')[0],
      loaded: [...document.fonts].some(
        (face) => face.family === 'Inter' && face.status === 'loaded'
      ),
      size: style.fontSize,
      weight: style.fontWeight,
      line: style.lineHeight,
      letter: style.letterSpacing,
      word: style.wordSpacing,
      top: Math.round(parseFloat(style.marginTop) * 10) / 10,
      bottom: Math.round(parseFloat(style.marginBottom) * 10) / 10,
    };
  });
  const scale = enlarged ? 2 : 1;
  assert.deepEqual(
    actual,
    {
      root: 16 * scale + 'px',
      family: 'Inter',
      loaded: true,
      size: 18 * scale + 'px',
      weight: baseline ? '500' : '400',
      line: (baseline ? 29.25 : 30.6) * scale + 'px',
      letter: 'normal',
      word: '0px',
      top: baseline ? 24 * scale : 0,
      bottom: (baseline ? 24 : 18.9) * scale,
    },
    label
  );
  console.log('Typography PASS', label, actual.root, actual.size, actual.line);
}

// Check the real index, focus toggles, last-section exception and spacing
// separately from the captures, with no assessment draft in this tab.
async function verifyReader(p, go, geometry, width) {
  await go('1#seccion-2');
  const heading = p.locator('#seccion-2');
  const top = () => heading.evaluate((el) => el.getBoundingClientRect().top);
  await p.waitForFunction(() => document.activeElement.id === 'seccion-2');
  await p.waitForTimeout(250);
  const y = await top();
  assert.equal(await p.locator('main h1').count(), 1);
  for (const label of ['Activar modo enfoque', 'Salir del modo enfoque']) {
    const button = p.getByLabel(label);
    if (width === 390) await button.tap();
    else await button.press('Enter');
    await p.waitForTimeout(150);
    console.log(width, label, y, await top());
    assert(Math.abs((await top()) - y) < 2, 'Focus shifted section at ' + width);
  }
  const index = p.getByRole('button', { name: 'Índice', exact: true });
  await index.press('Enter');
  await p.keyboard.press('Escape');
  assert(await index.evaluate((el) => document.activeElement === el));
  await index.press('Enter');
  await p.locator('dialog a[href="#seccion-4"]').press('Enter');
  await p.waitForFunction(() => document.activeElement.id === 'seccion-4');
  await p.goBack();
  // Native fragment focus precedes the reader's positioning effect on Back.
  // Require the destination AND its saved bookmark before the next scroll.
  await p.waitForFunction(() => {
    const target = document.getElementById('seccion-2');
    return (
      document.activeElement === target &&
      Math.abs(
        target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop)
      ) < 2 &&
      JSON.parse(localStorage.getItem('hc_lesson_place:sample'))?.sectionId === target.id
    );
  });
  await p.locator('#seccion-8').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await p.waitForTimeout(300);
  assert.equal(
    await p.evaluate(() => JSON.parse(localStorage.getItem('hc_lesson_place:sample')).sectionId),
    'seccion-8'
  );
  console.log(
    'Last passage',
    width,
    await p.locator('#quiz').evaluate((el) => el.getBoundingClientRect().top < innerHeight)
  );
  await go('1');
  await p.waitForFunction(() => document.activeElement.id === 'seccion-8');
  await p.addStyleTag({
    content:
      'main *{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}main p{margin-bottom:2em!important}',
  });
  await index.click();
  assert.deepEqual((await p.evaluate(geometry)).issues, []);
  await p.keyboard.press('Escape');
  await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  assert.deepEqual((await p.evaluate(geometry)).issues, []);
  console.log('Editorial PASS', width);
}

// Every check compares the visible toolbar and both outlines with the
// independent account-owned bookmark, including when the latter must not move.
async function verifyLocation(p, go, width) {
  const check = async (current, saved = current) => {
    await p.waitForTimeout(210);
    const state = await p.evaluate(() => ({
      label: document.querySelector('#reader-location').textContent,
      links: [...document.querySelectorAll('.reader-outline [aria-current="location"]')].map(
        (a) => a.hash
      ),
      saved: JSON.parse(localStorage.getItem('hc_lesson_place:sample'))?.sectionId,
    }));
    const hash = current === 'quiz' ? '#quiz' : '#seccion-' + current;
    assert.deepEqual(
      state,
      {
        label: current === 'quiz' ? 'Quiz' : current + 1 + ' / 9',
        links: [hash, hash],
        saved: 'seccion-' + saved,
      },
      'location at ' + width
    );
  };
  const jump = async (selector, top) =>
    p.locator(selector).evaluate((el, top) => {
      scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
    }, top);
  const reload = async () => {
    await p.reload();
    await p.locator('.prose p').first().waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  const click = async (name) => p.getByText(name, { exact: true }).last().click();
  // Start with a new document after the spacing stress test.
  await go('1?location#seccion-7');
  await check(7);
  await jump('#quiz', 330);
  await check(8, 7);
  await p.getByLabel('Activar modo enfoque').click();
  await check(8, 7);
  await p.getByLabel('Salir del modo enfoque').click();
  await check(8, 7);
  await reload();
  await check(7);
  await jump('#seccion-8', 150);
  for (const top of [120, 100, 90, 80]) {
    await jump('#seccion-8', top);
    await p.waitForTimeout(80);
  }
  await check(8);
  await jump('#quiz', 330);
  await check(8);
  await jump('#seccion-7', 75);
  await check(7);
  await go('1?location#seccion-8');
  await check(8);
  await reload();
  await check(8);
  await go('1?location#seccion-4');
  await check(4);
  await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  await jump('#seccion-4', 160);
  await check(4);
  await jump('#quiz', 300);
  await check(8, 4);
  await jump('#seccion-4', 160);
  await check(4);
  await reload();
  await check(4);
  await click('Comenzar Quiz');
  await check('quiz', 4);
  await click('La doble coincidencia de deseos');
  await click('Siguiente');
  await check('quiz', 4);
  await reload();
  await check('quiz', 4);
  await click('Volver a la lectura');
  await check(4);
  await p.goBack();
  await check('quiz', 4);
  await go('1?resume');
  await p.getByText('Pregunta 2 de 9', { exact: false }).first().waitFor();
  await check('quiz', 4);
  await go('1?resume#seccion-7');
  await check(7);
  await reload();
  await check(7);
  await go('1?resume#quiz');
  await check('quiz', 7);
  await click('Volver a la lectura');
  await check(7);
  console.log('Location PASS', width);
}

// Alternate cold, free-only builds. Measure DOM availability and two animation
// frames after each action, not network or human task completion.
export async function benchmark(b, dist, setup, baseline) {
  for (let trial = 0; trial < 6; trial++) {
    const builds = [baseline, dist];
    if (trial % 2) builds.reverse();
    for (const build of builds) {
      const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
      const { go } = await setup(p, build, {});
      await p.addInitScript(() => {
        window.shift = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) if (!e.hadRecentInput) window.shift += e.value;
        }).observe({ type: 'layout-shift', buffered: true });
        const observer = new MutationObserver(() => {
          if (document.querySelector('.prose p')) {
            window.first = performance.now();
            document.querySelector('.prose p').getBoundingClientRect();
            observer.disconnect();
            document.fonts.ready.then(() => {
              window.loaded = performance.now();
            });
          }
        });
        observer.observe(document, { subtree: true, childList: true });
      });
      if (trial === 5)
        await p.route('**/*.woff2', async (route) => {
          await new Promise((resolve) => setTimeout(resolve, 800));
          await route.fallback();
        });
      await go('1');
      await p.waitForTimeout(250);
      const numbers = await p.evaluate(async () => {
        const paint = () =>
          new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const loaded = performance.now();
        const input = document.querySelector('#ig-rate');
        input.scrollIntoView({ behavior: 'instant' });
        await paint();
        const t = performance.now();
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '7');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await paint();
        const slider = performance.now() - t;
        const start = performance.now();
        document.querySelector('.reader-bar button[aria-haspopup], main summary').click();
        await paint();
        return [
          window.first,
          window.loaded,
          loaded - 250,
          window.shift,
          slider,
          performance.now() - start,
        ].map((n) => +n.toFixed(3));
      });
      console.log(
        'timing',
        trial,
        build === baseline ? 'before' : 'after',
        JSON.stringify(numbers)
      );
      await p.close();
    }
  }
}
