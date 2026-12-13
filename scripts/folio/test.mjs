export default async function test({ dist, chromium, setup, corpus, geometry, interactions }) {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
  const { paid } = await corpus();
  const out = 'docs/phase-3b/';
  try {
    for (const v of ['O', 'A', 'B', 'C']) {
      const p = await b.newPage({ reducedMotion: 'reduce' });
      const { go, ready } = await setup(p, dist, paid);
      for (const width of [1440, 390, 320, 768, 1920, 844]) {
        await p.setViewportSize({ width, height: width === 844 ? 390 : width < 500 ? 844 : 900 });
        await p.evaluate(() => {
          try {
            localStorage.clear();
          } catch {
            /* initial blank page */
          }
        });
        await go('1?v=' + v);
        await p.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
        await p.evaluate(() => scrollTo(0, 0));
        await p.waitForTimeout(180);
        const m = await p.evaluate(() => {
          const first = document.querySelector('.prose p');
          const lines = [];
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
            Math.round(first.getBoundingClientRect().top),
            first.offsetWidth,
            lines.sort((a, b) => a - b)[lines.length >> 1],
            Math.floor(
              (innerHeight - first.getBoundingClientRect().top) /
                parseFloat(getComputedStyle(first).lineHeight)
            ),
            Math.round(document.querySelector('#quiz').getBoundingClientRect().top),
          ];
        });
        console.log(v, width, m, (await p.evaluate(geometry)).issues);
        if ([1440, 390].includes(width)) {
          for (const [label, selector] of Object.entries({
            start: null,
            middle: '#seccion-4',
            objections: '#seccion-7',
            figure: 'figure:has(#ig-monto)',
            end: '#quiz',
          })) {
            if (selector)
              await p
                .locator(selector)
                .evaluate(
                  (e, label) =>
                    window.scrollBy(
                      0,
                      e.getBoundingClientRect().top - (label === 'end' ? innerHeight * 0.44 : 60)
                    ),
                  label
                );
            await p.waitForTimeout(160);
            await p.screenshot({ path: out + v + width + label + '.jpg', quality: 89 });
          }
        }
        await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
        const issues = (await p.evaluate(geometry)).issues;
        if (issues.length) console.log('large', issues);
        if (width === 320) {
          await p.locator('#ig-monto').press('End');
          await p
            .locator('[aria-live=polite] p.font-heading')
            .evaluate((e) => scrollBy(0, e.getBoundingClientRect().top - 200));
          await p.waitForTimeout(200);
          await p.screenshot({ path: out + v + 'large.jpg', quality: 89 });
        }
      }
      if (v !== 'O') {
        await p.setViewportSize({ width: 390, height: 844 });
        await go('1?v=' + v + '#seccion-0');
        await p.getByText('Índice', { exact: true }).first().click();
        await p.locator('dialog a').nth(3).click();
        await p.waitForFunction(() => document.activeElement.id === 'seccion-3');
        await p.locator('.tools button').first().focus();
        await p.keyboard.press('Enter');
        await p.keyboard.press('Escape');
        await p.locator('.line button[aria-pressed]').click();
        console.log('focus', v, await p.evaluate(geometry));
        await p.locator('.line button[aria-pressed]').click();
        await interactions(
          p,
          (r) => go(r.replace(/^([0-9]+)([?]?)/, (_, n, q) => n + '?v=' + v + (q ? '&' : ''))),
          ready,
          390
        );
      }
      await p.close();
    }
    const p = await b.newPage({ reducedMotion: 'reduce' });
    const { go } = await setup(p, dist, paid);
    await go('1?v=B');
    await p.setViewportSize({ width: 660, height: 780 });
    await p.evaluate(async () => {
      const copy = document.querySelector('.prose p').innerHTML.split('Pasas')[0];
      document.body.innerHTML = ['Inter', 'Source', 'Literata']
        .map(
          (face) =>
            '<section style="margin:24px;line-height:1.6;color:#eee8db"><b style="color:#ffba55">' +
            face +
            '</b><p style="font:20px/1.6 ' +
            face +
            '">' +
            copy +
            ' ¿Qué cambió? · $ 27.919.739</p></section>'
        )
        .join('');
      document.body.style.background = '#131922';
      void document.body.offsetHeight;
      await document.fonts.ready;
    });
    await p.screenshot({ path: out + 'type.jpg', quality: 95, fullPage: true });
    for (const id of [2, 5, 13, 14, 32, 37, 45, 46, 47]) {
      await go(id + '?v=A&expert&n=45');
      for (const width of [320, 390, 768, 1440, 1920]) {
        await p.setViewportSize({ width, height: 900 });
        for (const size of [100, 200]) {
          await p.evaluate(async (size) => {
            document.documentElement.style.fontSize = size + '%';
            void document.body.offsetWidth;
            await document.fonts.ready;
          }, size);
          const issues = (await p.evaluate(geometry)).issues;
          if (issues.length) console.log('problem', id, width, size, issues);
          if (id === 2 && size === 100 && [390, 1440].includes(width)) {
            await p.locator('.prose [role=radio]').first().press('Space');
            await p
              .locator('.prose [role=radio]')
              .first()
              .evaluate((e) => scrollBy(0, e.getBoundingClientRect().top - 220));
            await p.waitForTimeout(300);
            await p.screenshot({ path: out + 'checkpoint' + width + '.jpg', quality: 89 });
          }
        }
      }
      console.log('checked', id);
    }
  } finally {
    await b.close();
  }
}
