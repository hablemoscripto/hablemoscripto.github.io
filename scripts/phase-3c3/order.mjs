import { createRequire } from 'node:module';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/sbin/chromium',
});
const v1 = process.argv.includes('v1');
const folder = v1 ? 'docs/phase-3c3/v1/' : 'docs/phase-3c3/order/',
  rows = [],
  errors = [];
const origin = 'http://127.0.0.1:440';
async function measure(n, width, stress = false) {
  const height = width === 1440 ? 960 : 844,
    second = n > 5,
    live = n % 2 === 1;
  const id = (n >= 8 ? 'final' : second ? 'after' : 'before') + (live ? 'C' : 'B');
  const p = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    hasTouch: width < 500,
    forcedColors: stress ? 'active' : 'none',
  });
  p.setDefaultTimeout(7000);
  p.on('pageerror', (e) => errors.push(e.message));
  try {
    const pref = {
      version: 1,
      tone: stress ? 'night' : 'paper',
      face: stress ? 'inter' : 'serif',
      size: stress ? 150 : 100,
      rhythm: stress ? 'wide' : 'normal',
    };
    await p.addInitScript((v) => (localStorage.hc_reading_preferences = JSON.stringify(v)), pref);
    await p.goto(origin + n + '/education/lesson/1#seccion-4');
    const f = p.locator('[data-reader-section="seccion-4"] .basket');
    await f.waitFor();
    await p.waitForTimeout(800);
    await p.evaluate(() => document.fonts.ready);
    const setup = await f.evaluate((e) => {
      const s = getComputedStyle(e),
        r = e.closest('.reader');
      return [
        r.dataset.tone,
        s.fontFamily.split(',')[0].replaceAll('"', ''),
        s.fontSize,
        s.lineHeight,
        getComputedStyle(r).backgroundColor,
        Array.from(document.querySelectorAll('.type-panel input:checked'), (i) => i.value),
        !!document.querySelector('.type-panel[open]'),
        Array.from(document.fonts)
          .filter((f) => f.status === 'loaded')
          .map((f) => f.family.replaceAll('"', '')),
      ];
    });
    assert.deepEqual(setup.slice(0, 4), [
      pref.tone,
      stress ? 'Inter' : 'Source Serif 4',
      stress ? '27px' : '18px',
      stress ? '54px' : '30.6px',
    ]);
    if (!stress) assert.equal(setup[4], 'rgb(247, 238, 220)');
    assert.deepEqual(setup[5], [pref.tone, pref.face, String(pref.size), pref.rhythm]);
    assert(!setup[6]);
    for (const font of stress ? ['Inter', 'Outfit'] : ['Inter', 'Outfit', 'Source Serif 4'])
      assert(setup[7].includes(font));
    assert.equal(await f.locator('input').count(), live ? 2 : 0);
    if (live) assert.equal(await f.locator(':checked').inputValue(), '25');
    const snapshot = () =>
      f.evaluate((e) => {
        const copy = e.cloneNode(true),
          lens = copy.querySelector('.lens');
        lens.remove();
        copy.removeAttribute('aria-labelledby');
        copy.querySelector('figcaption').removeAttribute('id');
        return {
          body: copy.outerHTML,
          visual: [...lens.querySelectorAll('.period,.key')].map((x) => x.outerHTML),
          context: [...document.querySelectorAll('[data-reader-section]')].map((section) => {
            const a = section.cloneNode(true);
            a.querySelector('.basket')?.remove();
            return a.textContent;
          }),
        };
      });
    const common = await snapshot();
    let style;
    const words = (await f.innerText()).replaceAll('\u00a0', ' ');
    for (const str of [
      'Antes de mirar el segundo caso, ¿qué pasará con el saldo y con lo que puedes comprar?',
      'seis canastas completas y dos tercios de otra',
      '8 × 125 000 COP = 1 000 000 COP',
      '6⅔ × 150 000 COP = 1 000 000 COP',
      '800 000 COP',
      'aproximadamente 666 667 COP',
      'El saldo no cambió. Divide el saldo por el nuevo precio. Estas tasas son supuestos.',
    ])
      assert(words.replace(/\s+/g, ' ').includes(str), str);
    const stats = await f.evaluate((e) => {
      const q = (s) => e.querySelector(s),
        rect = (x) => x.getBoundingClientRect(),
        base = rect(e).top;
      const y = (x, edge = 'top') => Math.round(rect(x)[edge] - base);
      const [one, two] = e.querySelectorAll('.worked');
      function line(block, phrase) {
        const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode()); ) {
          const start = node.data.indexOf(phrase);
          if (start < 0) continue;
          const range = document.createRange();
          range.setStart(node, start);
          range.setEnd(node, start + phrase.length);
          return Math.round(range.getClientRects()[0].top - base);
        }
        throw Error(phrase);
      }
      const prompt = q('.invitation'),
        graphic = q('.lens'),
        answer = line(two, 'seis canastas'),
        first = line(one, 'ocho canastas');
      const mid = (y(prompt) + y(prompt, 'bottom')) / 2;
      return {
        height: Math.round(rect(e).height),
        definition: y(q('.reading>p')),
        first,
        firstEnd: y(one, 'bottom'),
        scenario: q('.scenario') ? y(q('.scenario')) : null,
        prompt: y(prompt),
        promptEnd: y(prompt, 'bottom'),
        graphic: y(graphic),
        visualCount: y(e.querySelectorAll('.period')[1].querySelector('strong:last-child')),
        second: y(two),
        answer,
        pairEnd: y(two, 'bottom'),
        gap: answer - y(prompt, 'bottom'),
        centerVisible: answer - mid < innerHeight / 2,
        topVisible: answer - y(prompt) + 108 < innerHeight,
        wide: Math.max(
          document.documentElement.scrollWidth - innerWidth,
          e.scrollWidth - e.clientWidth
        ),
      };
    });
    assert.equal(stats.wide, 0);
    assert(stats.firstEnd <= stats.prompt && stats.promptEnd <= stats.second);
    assert.equal(stats.promptEnd < stats.graphic, second);
    assert.equal(stats.graphic < stats.first, !second);
    assert.equal(
      await f
        .locator('.lens')
        .getByText(/150.000|6⅔/)
        .count(),
      0
    );
    const speak = await f.ariaSnapshot();
    assert(
      speak.indexOf('Antes de mirar') >= 0 &&
        speak.indexOf('seis canastas completas') > speak.indexOf('Antes de mirar')
    );
    assert.equal(
      speak.indexOf('Aumento del precio en un año') > speak.indexOf('Antes de mirar'),
      second
    );
    if (n >= 8) {
      const sentence = 'En el segundo caso, la misma canasta cuesta un 50 % más que al inicio.';
      const invitation =
        'Antes de mirar el segundo caso, ¿qué pasará con el saldo y con lo que puedes comprar?';
      assert.equal(await f.locator('.scenario + .invitation').textContent(), invitation);
      assert.equal(await f.locator('.scenario').textContent(), sentence);
      assert.equal(words.split(sentence).length, 2);
      assert(stats.firstEnd < stats.scenario && stats.scenario < stats.prompt);
      assert(speak.includes(sentence) && speak.indexOf(sentence) < speak.indexOf(invitation));
      assert(speak.indexOf(invitation) < speak.indexOf('Aumento del precio en un año'));
      assert.equal(await f.locator('.worked:visible').count(), 2);
      assert.match(await f.locator('.period').last().textContent(), /125.000 COP8 canastas/);
      assert(
        live
          ? await f.locator('input[value="25"]').isChecked()
          : (await f.locator('.base-rate').innerText()).includes('25 %')
      );
      style = await f.locator('.scenario').evaluate((e) => {
        const s = getComputedStyle(e);
        return [s.fontSize, s.color, s.fontFamily, s.fontWeight, s.lineHeight];
      });
    }
    if (!v1 || n >= 8) rows.push({ id, width, ...stats });
    async function capture(where, selector) {
      await f
        .locator(selector)
        .evaluate((e) =>
          scrollBy({ top: e.getBoundingClientRect().top - 108, behavior: 'instant' })
        );
      await p.waitForTimeout(160);
      assert(Math.abs((await f.locator(selector).boundingBox()).y - 108) < 2);
      await p.screenshot({ path: folder + id + width + '-' + where + '.png' });
    }
    if (!stress && (!v1 || n >= 8)) {
      await capture('start', 'figcaption');
      await capture('prompt', v1 ? '.scenario' : '.invitation');
      const prompt = f.locator('.invitation');
      await prompt.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await p.waitForTimeout(160);
      const box = await prompt.boundingBox();
      assert(Math.abs(box.y + box.height / 2 - height / 2) < 2);
      await p.screenshot({ path: folder + id + width + '-center.png' });
    }
    if (live) {
      const input = f.locator('input'),
        label = f.locator('label').last();
      if (width < 500) await label.tap();
      else await input.first().press('ArrowRight');
      assert.equal(await f.locator(':checked').inputValue(), '50');
      assert((await f.getByRole('status').textContent()).includes('seis y dos tercios'));
      assert.equal((await snapshot()).body, common.body);
      assert.equal(Math.round((await f.boundingBox()).height), stats.height);
      const ratio = await f
        .locator('.capacity i')
        .last()
        .evaluate(
          (e) => e.getBoundingClientRect().width / e.parentElement.getBoundingClientRect().width
        );
      assert(Math.abs(ratio - 2 / 3) < 0.001);
      if (second && !stress && (!v1 || n >= 8))
        await capture('chosen', v1 ? '.scenario' : '.invitation');
      await input.last().press('ArrowLeft');
      assert.deepEqual(await snapshot(), common);
    }
    return { ...common, style };
  } finally {
    await p.close();
  }
}
try {
  for (const w of [390, 1440, 320]) {
    const [b, c, bb, cc] = await Promise.all(
      (v1 ? [6, 7, 8, 9] : [2, 3, 6, 7]).map((n) => measure(n, w, w === 320))
    );
    assert.deepEqual(b, c);
    assert.deepEqual(bb, cc);
    if (v1) {
      const previous = bb.body.replace(
        '<p class="scenario">En el segundo caso, la misma canasta cuesta un 50 % más que al inicio.</p>',
        ''
      );
      assert.deepEqual(b, { ...bb, body: previous, style: undefined });
    } else assert.deepEqual(b, bb);
    console.log('Equivalent', w);
  }
  const g = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  for (const views of v1 ? ['89', '8', '9'] : ['26', '37', '67']) {
    await g.goto(origin + '0/?views=' + views + '&width=390&at=prompt');
    await g.waitForTimeout(2500);
    assert.equal(g.frames().length, views.length + 1);
    for (const [i, f] of g.frames().slice(1).entries()) {
      assert(f.url().startsWith(origin + views[i] + '/'));
      assert(
        Math.abs((await f.locator(v1 ? '.scenario' : '.invitation').boundingBox()).y - 108) < 2
      );
    }
  }
  await g.close();
  assert.deepEqual(errors, []);
  rows.sort((a, b) => a.width - b.width || a.id.localeCompare(b.id));
  fs.writeFileSync(
    folder + 'distance.csv',
    [Object.keys(rows[0]), ...rows.map(Object.values)].map((r) => r.join(',')).join('\n') + '\n'
  );
  console.log('Gallery passed', browser.version());
} finally {
  await browser.close();
}
