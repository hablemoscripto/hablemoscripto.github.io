// Loaded only by the temporary classroom build.
(() => {
  const mode = new URLSearchParams(location.search).get('lab');
  if (!['1', '2'].includes(mode)) return;
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/lab.css';
  document.head.append(sheet);
  const key = 'hc_lab_reading_v1';
  const groups = {
    tone: ['Fondo', 'Noche', 'Día', 'Papel'],
    face: ['Tipografía', 'Inter', 'Source Serif 4'],
    size: ['Tamaño', '100 %', '112 %', '125 %', '150 %'],
    rhythm: ['Interlineado', 'Normal', 'Cómodo', 'Amplio'],
    measure: ['Columna', 'Normal', 'Estrecha', 'Ancha'],
  };
  const defaults = () => Object.fromEntries(Object.keys(groups).map((k) => [k, 0]));
  const prefs = defaults();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const k in prefs)
      if (Number.isInteger(saved?.[k]) && saved[k] >= 0 && saved[k] < groups[k].length - 1)
        prefs[k] = saved[k];
  } catch { /* Use defaults without storage. */ }
  const q = (s) => document.querySelector(s);
  let savedPoint, timer, current;
  // Track a text character, or the closest component landmark at the reading line.
  function remember() {
    if (!current?.isConnected || q('dialog[open]')) return;
    if (scrollY < 3) {
      savedPoint = null;
      return;
    }
    const box = q('.reader-layout article').getBoundingClientRect();
    const y = Math.min(135, innerHeight * 0.35);
    const range = document.caretRangeFromPoint?.(box.left + box.width * 0.42, y);
    const parent = range?.startContainer.parentElement;
    if (
      parent?.closest('.reader-copy,.reader-example,dd,li,h2') &&
      range.startContainer.nodeType === 3
    ) {
      range.setEnd(
        range.startContainer,
        Math.min(range.startContainer.length, range.startOffset + 1)
      );
      const top = range.getBoundingClientRect().top;
      if (Math.abs(top - y) < 65) {
        savedPoint = { node: range, top };
        return;
      }
    }
    const nodes = [
      ...current.querySelectorAll(
        'figure,input,[role=radio],#quiz,article h2,dt,.reader-copy p,article h3,article tr'
      ),
    ];
    const node = nodes
      .filter((n) => n.getClientRects().length)
      .sort(
        (a, b) =>
          Math.abs(a.getBoundingClientRect().top - y) - Math.abs(b.getBoundingClientRect().top - y)
      )[0];
    if (node) savedPoint = { node, top: node.getBoundingClientRect().top };
  }
  function restore(point = savedPoint) {
    if (point)
      scrollBy({ top: point.node.getBoundingClientRect().top - point.top, behavior: 'instant' });
  }
  function hold() {
    window.holdPlace = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      window.holdPlace = false;
      remember();
    }, 450);
  }
  // A deliberate reading gesture ends the temporary passive-write guard.
  for (const event of ['wheel', 'touchstart', 'keydown'])
    addEventListener(
      event,
      () => {
        if (!window.holdPlace || q('dialog[open]')) return;
        clearTimeout(timer);
        window.holdPlace = false;
      },
      { passive: true }
    );
  addEventListener(
    'scroll',
    () => {
      if (!window.holdPlace) remember();
    },
    { passive: true }
  );
  addEventListener('resize', () => {
    if (!current?.isConnected) return;
    hold();
    restore();
  });
  function mount(root) {
    current = root;
    savedPoint = null;
    const index = q('.reader-index'),
      bar = q('.reader-bar');
    const opener = document.createElement('button');
    opener.id = 'type-open';
    opener.setAttribute('aria-label', 'Aa · Preferencias de lectura');
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.innerHTML = mode === '1' ? 'Aa' : 'Aa · Preferencias de lectura';
    if (mode === '1') bar.lastElementChild.before(opener);
    else q('.reader-index-head').after(opener);
    const dialog = document.createElement('dialog');
    dialog.className = 'type-panel variant' + mode;
    dialog.setAttribute('aria-labelledby', 'type-title');
    dialog.innerHTML =
      '<header><h2 id="type-title">Lectura</h2><button aria-label="Cerrar preferencias" autofocus>×</button></header>' +
      Object.entries(groups)
        .map(
          ([k, [label, ...choices]]) =>
            `<fieldset id="set-${k}"><legend>${label}</legend><div>${choices.map((choice, i) => `<label><input type="radio" name="${k}" value="${i}"><span>${k === 'tone' ? '<i></i>' : ''}${choice}</span></label>`).join('')}</div></fieldset>`
        )
        .join('') +
      '<button id="type-reset">Restablecer preferencias</button><small role="status"></small>';
    root.append(dialog);
    let version = 0;
    function paint() {
      const run = ++version;
      for (const k in prefs)
        dialog.querySelector('[name=' + k + '][value="' + prefs[k] + '"]').checked = true;
      root.dataset.tone = prefs.tone;
      root.style.setProperty('--reading-size', [1.125, 1.26, 1.40625, 1.6875][prefs.size] + 'rem');
      root.style.setProperty('--leading', [1.7, 1.85, 2][prefs.rhythm]);
      root.dataset.measure = prefs.measure;
      root.dataset.adjust = Number(!!(prefs.face || prefs.size || prefs.rhythm));
      if (!prefs.face) root.removeAttribute('data-serif');
      else if (root.dataset.serif) return;
      else
        document.fonts
          .load('400 18px "Source Serif 4"')
          .then((f) => {
            if (version !== run || !root.isConnected || !f.length) return;
            if (!q('dialog[open]')) remember();
            hold();
            root.dataset.serif = 'yes';
            restore();
          })
          .catch(
            () =>
              (dialog.querySelector('small').textContent =
                'No se pudo cargar la fuente. Se mantiene Inter.')
          );
    }
    function change(reset) {
      hold();
      paint();
      restore();
      try {
        if (reset) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(prefs));
        dialog.querySelector('small').textContent = reset ? 'Preferencias restablecidas.' : '';
      } catch {
        dialog.querySelector('small').textContent = 'Solo en esta página. No se pudo guardar.';
      }
    }
    paint();
    bar.querySelector('[aria-pressed]').addEventListener('click', () => {
      remember();
      hold();
      requestAnimationFrame(() => restore());
    });
    opener.onclick = () => {
      if (mode === '2') index.close();
      remember();
      dialog.style.setProperty('--offset', bar.getBoundingClientRect().bottom + 6 + 'px');
      dialog.showModal();
      dialog.scrollTop = 0;
    };
    dialog.onchange = (e) => {
      prefs[e.target.name] = Number(e.target.value);
      change(false);
    };
    dialog.querySelector('#type-reset').onclick = () => {
      Object.assign(prefs, defaults());
      change(true);
    };
    dialog.querySelector('header button').onclick = () => dialog.close();
    dialog.onclick = (e) => {
      const r = dialog.getBoundingClientRect();
      if (
        e.target === dialog &&
        (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      )
        dialog.close();
    };
    dialog.onclose = () => {
      if (mode === '2') index.showModal();
      opener.focus({ preventScroll: true });
    };
  }
  new MutationObserver(() => {
    const root = q('main.reader');
    if (root && root !== current) mount(root);
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
