// Free lessons only. Hold the font response across real keyboard and pointer actions.
import assert from 'node:assert/strict';
export async function intent(b, dist, setup) {
  const key = 'hc_reading_preferences';
  for (const action of ['scroll', 'switch', 'navigate', 'fail', 'quiz']) {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const { go } = await setup(p, dist, {});
    let release, started;
    const gate = new Promise((r) => (release = r)),
      request = new Promise((r) => (started = r));
    await p.route('**/source-serif-4-upright*.woff2', async (route) => {
      started();
      await gate;
      if (action === 'fail') await route.abort();
      else await route.fallback();
    });
    await go('1#seccion-2');
    const heading = (id) =>
      p.waitForFunction(
        (id) =>
          document.activeElement.id === id &&
          Math.abs(document.getElementById(id).getBoundingClientRect().top - 80) < 2,
        id
      );
    await heading('seccion-2');
    const button = p.getByRole('button', { name: /Preferencias de lectura/ });
    const saved = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('hc_lesson_place:sample')).sectionId);
    const radio = (k, v) => p.locator('#set-' + k + ' label').nth(v);
    await button.tap();
    assert(await p.getByRole('dialog', { name: 'Lectura' }).isVisible());
    assert(
      await p.evaluate(() => {
        document.querySelector('#type-open').focus();
        return !!document.activeElement.closest('dialog:modal');
      })
    );
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll('.type-panel label,.type-panel button,#type-open')].every(
          (e) => e.offsetWidth >= 44 && e.offsetHeight >= 44
        )
      )
    );
    await radio('face', 1).tap();
    await request;
    await radio('size', 3).tap();
    await radio('rhythm', 2).tap();
    await radio('tone', 1).tap();
    if (action === 'switch') await radio('face', 0).tap();
    await p.keyboard.press('Escape');
    assert.equal(await saved(), 'seccion-2');
    if (action === 'scroll') {
      await p.mouse.wheel(0, 540);
      await p.waitForTimeout(180);
      await p.evaluate(() => {
        const a = document.querySelector('article').getBoundingClientRect();
        window.line = document.caretRangeFromPoint(a.left + a.width * 0.42, 135);
        window.topBefore = window.line.getBoundingClientRect().top;
      });
    }
    if (action === 'navigate') {
      await p.getByRole('button', { name: 'Índice', exact: true }).tap();
      await p.locator('dialog a[href="#seccion-5"]').tap();
      await heading('seccion-5');
    }
    if (action === 'quiz') {
      await p.getByRole('button', { name: 'Índice', exact: true }).tap();
      await p.locator('dialog a[href="#quiz"]').tap();
      await p.getByText('La doble coincidencia de deseos', { exact: true }).last().tap();
    }
    release();
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(250);
    if (action === 'fail' || action === 'switch')
      assert.equal(await p.locator('[data-serif]').count(), 0);
    else assert(await p.locator('main[data-serif]').count());
    if (action === 'fail') {
      await button.tap();
      assert.match(await p.locator('.type-panel small').innerText(), /No se pudo cargar/);
      await p.mouse.click(12, 100);
      assert(await p.evaluate(() => document.activeElement.id === 'type-open'));
    }
    if (action === 'scroll') {
      const delta = await p.evaluate(() =>
        Math.abs(window.line.getBoundingClientRect().top - window.topBefore)
      );
      console.log('scroll pending font', delta);
      assert(delta < 3);
    }
    if (action === 'navigate') {
      assert.equal(await saved(), 'seccion-5');
      await heading('seccion-5');
      await p.goBack();
      await heading('seccion-2');
      assert.equal(await saved(), 'seccion-2');
    }
    if (action === 'quiz') {
      assert.equal(await p.locator('#quiz [aria-checked=true]').count(), 1);
      const draft = await p.evaluate(() => JSON.stringify(sessionStorage));
      await button.tap();
      await p.click('#type-reset');
      await p.keyboard.press('Escape');
      assert.equal(await p.evaluate(() => JSON.stringify(sessionStorage)), draft);
      assert.equal(await saved(), 'seccion-2');
    }
    console.log('intent PASS', action);
    await p.close();
  }
  const p = await b.newPage();
  const { go, ready } = await setup(p, dist, {});
  await go('2?n=1');
  await p.locator('.prose [role=radio]').first().press('Space');
  await p.click('#type-open');
  await p.click('#set-tone label:last-child');
  await p.keyboard.press('Escape');
  for (const [owner, count] of [
    ['other', 0],
    ['sample', 1],
  ]) {
    await p.evaluate((id) => window.switchReader(id), owner);
    await p.waitForTimeout(400);
    await ready();
    assert.equal(await p.getAttribute('main', 'data-tone'), 'paper');
    assert.equal(await p.locator('.prose [role=radio][aria-checked=true]').count(), count);
  }
  await p.evaluate((k) => localStorage.setItem(k, '{'), key);
  await p.reload();
  await ready();
  assert.equal(await p.getAttribute('main.reader', 'data-tone'), 'night');
  await p.addInitScript(() => {
    const read = Storage.prototype.getItem;
    Storage.prototype.getItem = function (k) {
      if (k === 'hc_reading_preferences') throw new Error('blocked');
      return read.call(this, k);
    };
  });
  await p.reload();
  await ready();
  assert.equal(await p.getAttribute('main.reader', 'data-tone'), 'night');
  await p.close();
  console.log('owners and storage PASS');
}
