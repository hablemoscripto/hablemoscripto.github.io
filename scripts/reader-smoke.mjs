// Verify the actual loopback launcher and local gallery without request interception.
import { serveReader } from './reader-preview.mjs';
import assert from 'node:assert/strict';
import { once } from 'node:events';
export async function smoke(browser, dist) {
  const server = serveReader(dist, 0);
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    p.setDefaultTimeout(6000);
    await p.goto(origin);
    const links = await p.locator('a').evaluateAll((a) => a.map((e) => e.href));
    assert.equal(links.length, 5);
    const monitor = (preset) => {
      if (preset)
        localStorage.hc_reading_preferences = JSON.stringify({
          version: 1,
          tone: 'paper',
          face: 'serif',
        });
      new MutationObserver((_, obs) => {
        const article = document.querySelector('main.reader .reader-copy');
        if (!article) return;
        obs.disconnect();
        window.first = [performance.now(), document.querySelector('main.reader').dataset.tone];
        requestAnimationFrame(() => (window.firstFrame = getComputedStyle(article).fontFamily));
      }).observe(document, { childList: true, subtree: true });
    };
    await p.addInitScript(monitor, false);
    for (const url of links) {
      await p.goto(url);
      await p.waitForSelector('#type-open');
      assert.equal(await p.locator('.reader-bar>button').count(), 4);
    }
    await p.goto(links[0] + '#seccion-2');
    await p.waitForSelector('.reader-copy p');
    await p.click('#type-open');
    assert.equal(
      await p.evaluate(
        () =>
          performance.getEntriesByType('resource').filter((e) => e.name.includes('source-serif'))
            .length
      ),
      0
    );
    await p.click('#set-tone label:last-child');
    for (let i = 0; i < 2; i++) {
      const latency = await p.evaluate(async () => {
        const start = performance.now();
        await new Promise((resolve) => {
          const obs = new MutationObserver(() => {
            if (document.querySelector('main[data-serif]')) {
              obs.disconnect();
              resolve();
            }
          });
          obs.observe(document.querySelector('main'), { attributes: true });
          document.querySelector('#set-face label:last-child input').click();
        });
        return performance.now() - start;
      });
      console.log('serif click to applied', i, latency);
      if (!i) await p.click('#set-face label:first-child');
    }
    await p.keyboard.press('Escape');
    for (const kind of ['cold', 'warm']) {
      const tab =
        kind === 'warm' ? p : await browser.newPage({ viewport: { width: 390, height: 844 } });
      if (tab !== p) await tab.addInitScript(monitor, true);
      if (tab === p) await tab.reload();
      else await tab.goto(links[0] + '#seccion-2');
      await tab.waitForSelector('main[data-serif]');
      await tab.evaluate(() => document.fonts.ready);
      const result = await tab.evaluate(() => [
        window.first,
        window.firstFrame,
        performance
          .getEntriesByType('resource')
          .filter((e) => e.name.includes('source-serif'))
          .map((e) => [e.responseEnd, e.transferSize]),
      ]);
      assert.equal(result[0][1], 'paper');
      console.log(kind, JSON.stringify(result));
      if (tab !== p) await tab.close();
    }
    await p.goto(new URL('../docs/phase-3b1-reader/index.html', import.meta.url).href);
    const pairs = await p.locator('#pair option').count();
    for (const width of ['390', '1440']) {
      await p.selectOption('#pair', '0');
      await p.selectOption('#width', width);
      for (let i = 0; i < pairs; i++) {
        await p.selectOption('#pair', String(i));
        await p.evaluate(() => Promise.all([...document.images].map((e) => e.decode())));
      }
    }
    console.log('Verified links and gallery', links.length, pairs);
  } finally {
    await p.close();
    server.close();
  }
}
