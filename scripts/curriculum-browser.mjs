import assert from 'node:assert/strict';

export async function checkCurriculum({ p, width, go, shot, body, click, output }) {
  const button = (name) => p.getByRole('button', { name }).first();
  const press = async (locator) => {
    if (width < 1000) await locator.tap();
    else await locator.press('Enter');
  };
  const snap = async (name) => {
    await p.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    await shot(name);
    assert.deepEqual(
      await p.evaluate(() =>
        [
          ...document.querySelectorAll(
            '.course-map,.chapter-cover,.syllabus-module button,.chapter-row,[role=option], [role=dialog]'
          ),
        ]
          .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.className)
      ),
      [],
      name + ' ' + width
    );
  };
  const sheet = async () => {
    await press(button('Mi progreso'));
    await p
      .getByRole('dialog')
      .getByText('Progreso del catálogo', { exact: false })
      .or(p.getByRole('dialog').getByText('Catálogo completo', { exact: false }))
      .first()
      .waitFor();
  };
  const escape = () => p.keyboard.press('Escape');
  const box = p.locator('input[aria-label="Buscar lecciones"]');
  const search = async (term) => {
    await p.keyboard.press('Control+k');
    await box.fill(term);
  };
  const focus = async (id) => p.waitForFunction((id) => document.activeElement?.id === id, id);
  await go('?n=10');
  // Intentionally avoid actionability waits between Escape and the next key.
  for (const motion of ['reduce', 'no-preference']) {
    await p.emulateMedia({ reducedMotion: motion });
    for (let i = 0; i < 3; i++) {
      await p.keyboard.press('Control+k');
      assert(
        await p.evaluate(() =>
          document.activeElement?.matches('input[aria-label="Buscar lecciones"]')
        )
      );
      await escape();
      assert.equal(await p.getByRole('dialog').count(), 0);
      assert(
        await p.evaluate(() => {
          const b = [...document.querySelectorAll('nav button')].find(
            (b) =>
              b.offsetWidth &&
              (b.getAttribute('aria-label') === 'Mi progreso' || b.innerText === 'Mi progreso')
          );
          const r = b.getBoundingClientRect();
          return b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        })
      );
    }
    await press(button('Mi progreso'));
    await p.getByRole('dialog').waitFor();
    await escape();
    await p.getByRole('dialog').waitFor({ state: 'detached' });
  }
  await p.emulateMedia({ reducedMotion: 'reduce' });
  if (width < 1000) {
    const menu = button('Abrir menú');
    await menu.tap();
    await button('Buscar Lecciones').tap();
    await p.waitForFunction(() =>
      document.activeElement?.matches('input[aria-label="Buscar lecciones"]')
    );
    await escape();
    assert.equal(await menu.evaluate((el) => el === document.activeElement), true);
  }
  await search('bitcoin');
  await p.keyboard.press('ArrowDown');
  await snap('find');
  assert.match(await p.locator('#search-results').innerText(), /Completada/);
  await p.keyboard.press('Enter');
  await focus('search-detail');
  await snap('blocked');
  await click('Volver a los resultados');
  assert.equal(await box.inputValue(), 'bitcoin');
  await p.keyboard.press('Enter');
  await click('Ir al requisito');
  await p.waitForURL('**/lesson/38');
  await go('?n=10');
  await search('bitcoin');
  await p.keyboard.press('Enter');
  await p.waitForURL('**/lesson/4');
  for (const route of [
    '?unknown&upgrade=inversor',
    '?paid&upgrade=inversor',
    '?expert&upgrade=experto',
  ]) {
    await go(route);
    assert.equal(await button('Confirmar simulación').count(), 0);
  }
  await go('?n=20&upgrade=inversor');
  await click('Confirmar simulación');
  await p.getByText(/REFERENCIA-LOCAL/).waitFor();
  assert.doesNotMatch(await body(), /Ver plan de pago|Comprar ahora/);
  await p.evaluate(() => scrollTo(0, 0));
  await snap('hold');
  await go('?n=20');
  await search('tokenomics');
  await p.keyboard.press('Enter');
  await click('Ver opciones');
  await p.waitForURL('**/intermediate');
  await p.getByText('Nivel completado', { exact: true }).first().waitFor();
  await snap('free');
  for (const [name, url] of Object.entries({
    beginnerDone: '/beginner?n=20',
    oneLeft: '/intermediate?paid&n=26',
    mid: '/beginner?n=10',
    start: '/intermediate?paid&n=20',
    seven: '/intermediate?paid&n=27',
    partial: '/intermediate?paid&n=29',
    advanced: '/advanced?expert&n=27',
    failed: '/beginner?error',
    loading: '/beginner?slow',
    access: '/intermediate?unknown&n=20',
    checking: '/intermediate?checking&n=20',
    early: '/intermediate?paid&n=10',
    expertPartial: '/advanced?core&expert&n=45',
    optionalAdvanced: '/advanced?expert&n=43',
    staleLevel: '/intermediate?paid&n=27&stale',
  })) {
    await go(url);
    await snap(name);
    const description = p.locator('.map-group > p').first();
    if (['beginnerDone', 'seven', 'expertPartial', 'partial'].includes(name)) {
      const title = await p.locator('h1').innerText();
      assert.equal(
        await description.innerText(),
        `Has completado la ruta principal de ${title}. Tu certificado está disponible.`
      );
      await button('Ver certificado').waitFor();
    }
    if (name === 'mid') assert.match(await description.innerText(), /Te faltan 10 lecciones/);
    if (name === 'oneLeft') assert.match(await description.innerText(), /Te falta 1 lección /);
    if (name === 'start') assert.match(await description.innerText(), /Completa estas 7 lecciones/);
    if (name === 'staleLevel') assert.doesNotMatch(await description.innerText(), /disponible/);
    if (name === 'failed' || name === 'loading')
      assert.equal(
        await description.innerText(),
        'Estas 20 lecciones forman la ruta principal de Principiante.'
      );
    if (['mid', 'start', 'advanced'].includes(name)) {
      const plate = p.locator('.level-art');
      await plate.screenshot({ path: output + '/art' + '/' + name + width + '.png' });
    }
    if (name === 'staleLevel') assert.match(await body(), /Último avance confirmado/);
    if (name === 'expertPartial')
      assert.match(await body(), /Ruta principal completada · 10 de 10/);
    if (name === 'checking') assert.doesNotMatch(await body(), /pago|certificado|Empezar/);
    if (name === 'early') assert.match(await body(), /Primero completa Evitar Estafas/);
    if (name === 'optionalAdvanced') {
      assert.match(await body(), /Contenido opcional · 1 de 3/);
      await press(button(/DeFi activo/));
      await p.locator('a#leccion-26').waitFor();
      assert.equal(await p.locator('#leccion-27').evaluate((el) => el.tagName), 'DIV');
    }
    if (name === 'mid') {
      await click('Ver mi lugar');
      await focus('leccion-38');
      await snap('current');
      await press(p.locator('#leccion-38'));
      await p.waitForURL('**/lesson/38');
      await p.goBack();
      await focus('leccion-38');
    }
    if (name === 'start') {
      assert.equal(await p.locator('[aria-current=step]').count(), 1);
      await button(/Gráficos/).press('Space');
      await p.locator('#leccion-13').waitFor();
      assert.equal(await p.locator('#leccion-14').evaluate((e) => e.tagName), 'DIV');
      await button(/Narrativas/).press('Enter');
      await p.locator('#leccion-20').waitFor();
      await button(/Gráficos/).press('Space');
      await p.locator('#leccion-13').waitFor({ state: 'hidden' });
    }
    if (name === 'seven' || name === 'partial') {
      assert.match(await body(), /Ruta principal completada · 7 de 7/);
      assert.match(
        await body(),
        name === 'seven' ? /Contenido opcional · 0 de 5/ : /Contenido opcional · 2 de 5/
      );
      const cert = button('Ver certificado');
      await cert.press('Enter');
      await p.getByRole('dialog').waitFor();
      await snap('cert' + name);
      await escape();
      await focus('certificado');
      await press(button(/Gráficos/));
      await p.locator('#leccion-13').waitFor();
      await button(/Gráficos/).evaluate((el) => el.scrollIntoView());
      await snap('open' + name);
      assert.equal(
        await p
          .locator(name === 'seven' ? '#leccion-13' : '#leccion-15')
          .evaluate((e) => e.tagName),
        'A'
      );
    }
    if (name === 'loading' || name === 'failed') {
      assert.doesNotMatch(await body(), /0 de 20|0%|Ver certificado|Empezar la ruta/);
      await search('bitcoin');
      await snap('find' + name);
      assert.doesNotMatch(await body(), /Bloqueada|Primero completa/);
    }
    if (name === 'access') {
      assert.doesNotMatch(await body(), /Comprar|Ver plan/);
      await search('bitcoin');
      await snap('findunknown');
      assert.match(await body(), /Acceso sin confirmar/);
    }
    if (['mid', 'advanced', 'seven'].includes(name)) {
      await p.evaluate(() => {
        scrollTo(0, 0);
        document.documentElement.style.fontSize = '200%';
      });
      await snap(name + 'large');
    }
  }
  for (const [name, url, main, total] of [
    ['desk7', '?paid&n=27', 27, 27],
    ['allcore', '?paid&core&n=45', 37, 37],
    ['full', '?paid&n=45', 37, 45],
  ]) {
    await go(url);
    await snap(name);
    if (name === 'desk7') {
      assert.equal(await p.locator('.desk-start').getAttribute('href'), '/education/lesson/34');
      await p.locator('#niveles').evaluate((e) => e.scrollIntoView());
      await snap('cards');
    }
    await sheet();
    const report = await p.getByRole('dialog').innerText();
    assert(report.includes(main + ' de 37') && report.includes(total + ' de 45'), report);
    await snap(name + 'sheet');
    if (name === 'full') {
      await escape();
      await search('arquitecturas');
      await snap('longTitle');
      await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await snap('longLarge');
      assert(
        await box.evaluate(
          (el) =>
            el.clientWidth -
              parseFloat(getComputedStyle(el).paddingLeft) -
              parseFloat(getComputedStyle(el).paddingRight) >
            100
        )
      );
      await box.fill('zzzzzzz');
      await p.getByText('No se encontraron lecciones').waitFor();
      await escape();
      await sheet();
      await snap('sheetLarge');
    }
    if (name === 'desk7') {
      await p.getByText('Ir al certificado').nth(1).click();
      await focus('certificado');
    }
  }
  await go('/beginner?account=other&n=10#leccion-38');
  await focus('leccion-38');
  await press(p.locator('#leccion-38'));
  await button('Volver').first().waitFor();
  await button(/^Volver a Nivel Principiante$/).click();
  await focus('leccion-38');
  await go('/lesson/14?paid&n=20');
  await button(/Abrir esa lección/).waitFor();
  await snap('optionalLock');
  await go('/lesson/13?unknown&n=20');
  assert.match(await body(), /confirmar tu acceso/);
  await go('/lesson/13?n=20');
  assert.doesNotMatch(await body(), /Actividad de prueba/);
  await go('?paid&n=27');
  await search('seguridad');
  await p
    .locator('#search-result-34')
    .getByText(/Siguiente/)
    .waitFor();
  await snap('searchNext');
  await box.fill('velas');
  assert.match(await p.locator('#search-result-13').innerText(), /Contenido opcional · Disponible/);
  await snap('optional');
  await p.keyboard.press('Enter');
  await p.waitForURL('**/lesson/13');
  await p.getByText('Volver a la ruta principal').first().waitFor();
  await snap('optionalReader');
  await click('Comenzar Quiz');
  await click('Opción correcta');
  await click('Siguiente');
  await go('?paid&n=27');
  await p.getByText('Retomar el quiz').first().waitFor();
  await snap('optionalDraft');
  await press(p.locator('.desk-start'));
  await p.getByText('Pregunta 2 de 2', { exact: false }).first().waitFor();
  await click('Opción correcta');
  await click('Enviar Quiz');
  await p.getByText('Lección opcional completada').waitFor();
  assert.equal(await button('Ver mi certificado').count(), 0);
  await go('/lesson/24?paid&n=26&saveerror#quiz');
  await click('Opción correcta');
  await click('Siguiente');
  await click('Opción correcta');
  await click('Enviar Quiz');
  await p.getByText('Reintentar guardado').waitFor();
  assert.equal(await button('Ver mi certificado').count(), 0);
  await click('Reintentar guardado');
  await button('Ver mi certificado').waitFor();
  await snap('savedMilestone');
  assert.doesNotMatch(await body(), /Terminaste todas las lecciones/);
  console.log('CURRICULUM PASS', width);
}
