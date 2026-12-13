// A live DOM Range follows a character through line wrapping. It never leaves this
// lesson. A component or its owning block remains usable if a text node changes.
type Anchor = { range?: Range; block: Element; top: number; blockTop: number };
function capture(root: HTMLElement): Anchor | null {
  const article = root.querySelector('article');
  if (!article || window.scrollY < 2) return null;
  const rect = article.getBoundingClientRect();
  const x = rect.left + rect.width * 0.42;
  const y = Math.min(135, innerHeight * 0.35);
  const hit = document.elementFromPoint(x, y);
  const block = hit?.closest('.reader-copy p,.reader-copy li,.reader-example p,h2,dd,dt');
  if (block && article.contains(block)) {
    const caret = document.caretPositionFromPoint?.(x, y);
    const range = caret ? document.createRange() : document.caretRangeFromPoint?.(x, y);
    if (caret) range?.setStart(caret.offsetNode, caret.offset);
    if (range && block.contains(range.startContainer) && range.startContainer instanceof Text) {
      range.setEnd(
        range.startContainer,
        Math.min(range.startContainer.length, range.startOffset + 1)
      );
      const top = range.getBoundingClientRect().top;
      if (Math.abs(top - y) < 65)
        return { range, block, top, blockTop: block.getBoundingClientRect().top };
    }
  }
  // In a figure prefer the control near the reading line over a distant caption.
  const region = hit?.closest('figure,#quiz,[data-reader-section]') ?? article;
  const candidates = region.querySelectorAll(
    'figure,input,[role=radio],h2,h3,dt,.reader-copy p,tr'
  );
  let best: Anchor | null = null;
  for (const el of [region, ...candidates]) {
    const box = el.getBoundingClientRect();
    if (!box.height || !article.contains(el)) continue;
    if (!best || Math.abs(box.top - y) < Math.abs(best.top - y))
      best = { block: el, top: box.top, blockTop: box.top };
  }
  return best;
}

export function passageController(root: HTMLElement, dialog: HTMLDialogElement) {
  let anchor: Anchor | null = null;
  let protectedY: number | undefined;
  let frame = 0;
  let observer: ResizeObserver | undefined;
  let viewportWidth = innerWidth;
  const events = new AbortController();
  const stop = () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    observer = undefined;
  };
  function cancel() {
    stop();
    anchor = null;
    protectedY = undefined;
  }
  function remember() {
    if (dialog.open) return;
    try {
      anchor = capture(root);
    } catch {
      anchor = null;
    }
  }
  function restore() {
    if (anchor?.block.isConnected) {
      const { block, top, blockTop, range } = anchor;
      const rect = range?.getBoundingClientRect();
      const dy = rect?.height ? rect.top - top : block.getBoundingClientRect().top - blockTop;
      if (Math.abs(dy) > 0.5) window.scrollBy({ top: dy, behavior: 'instant' });
    }
    protectedY = window.scrollY;
  }
  function reflow() {
    stop();
    restore();
    // Observe a bounded set of frames for secondary layout. Font readiness has
    // its own transaction, so a slow request never extends this observation.
    if (typeof ResizeObserver !== 'undefined' && anchor) {
      observer = new ResizeObserver(restore);
      observer.observe(root);
      let remaining = 8;
      function settle() {
        if (--remaining) frame = requestAnimationFrame(settle);
        else stop();
      }
      frame = requestAnimationFrame(settle);
    }
  }
  function intentional(e: Event) {
    if (e.target instanceof Node && dialog.contains(e.target)) return;
    if (
      e instanceof KeyboardEvent &&
      !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Enter', 'Tab'].includes(
        e.key
      )
    )
      return;
    cancel();
  }
  const options = { signal: events.signal, passive: true, capture: true };
  for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown', 'popstate', 'hashchange'])
    window.addEventListener(event, intentional, options);
  // Take one snapshot at rest for rotation, never measure on every scroll tick.
  if ('onscrollend' in document) {
    document.addEventListener('scrollend', remember, { signal: events.signal });
  } else {
    // Older engines have no scrollend. Coalesce snapshots only. This never
    // blocks a bookmark write or schedules a restoration.
    let idle: ReturnType<typeof setTimeout>;
    window.addEventListener(
      'scroll',
      () => {
        clearTimeout(idle);
        idle = setTimeout(remember, 120);
      },
      { signal: events.signal, passive: true }
    );
    events.signal.addEventListener('abort', () => clearTimeout(idle));
  }
  window.addEventListener(
    'resize',
    () => {
      if (viewportWidth === innerWidth) return;
      viewportWidth = innerWidth;
      if (anchor) reflow();
    },
    options
  );
  return {
    remember,
    reflow,
    cancel,
    protectsBookmark() {
      if (protectedY === undefined) return false;
      if (Math.abs(window.scrollY - protectedY) < 1) return true;
      cancel();
      return false;
    },
    destroy() {
      cancel();
      events.abort();
    },
  };
}
export type PassageController = ReturnType<typeof passageController>;
