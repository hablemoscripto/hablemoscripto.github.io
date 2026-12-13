import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { X } from 'lucide-react';
import {
  choices,
  defaults,
  readPreferences,
  savePreferences,
  type ReadingPreferences as Settings,
} from '../../utils/readingPreferences';
import { passageController, type PassageController } from './passage';
import './preferences.css';

const groups = {
  tone: ['Fondo', 'Noche', 'Día', 'Papel'],
  face: ['Tipografía', 'Moderna', 'Editorial'],
  size: ['Tamaño', '100 %', '112 %', '125 %', '150 %'],
  rhythm: ['Interlineado', 'Normal', 'Cómodo', 'Amplio'],
};
const leading = { normal: 1.7, comfortable: 1.85, wide: 2 };

export default function ReadingPreferences({
  passage,
}: {
  passage: RefObject<PassageController | null>;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const [settings, setSettings] = useState(readPreferences);
  const [notice, setNotice] = useState('');
  const [fontError, setFontError] = useState(false);
  const changed = useRef(false);

  useLayoutEffect(() => {
    const dialog = panel.current!;
    const root = dialog.closest<HTMLElement>('main.reader')!;
    const controller = passageController(root, dialog);
    passage.current = controller;
    return () => {
      controller.destroy();
      passage.current = null;
    };
  }, [passage]);

  useLayoutEffect(() => {
    const root = panel.current!.closest<HTMLElement>('main.reader')!;
    root.dataset.tone = settings.tone;
    root.dataset.adjust = String(
      Number(settings.face !== 'inter' || settings.size !== 100 || settings.rhythm !== 'normal')
    );
    root.style.setProperty('--reading-size', (1.125 * settings.size) / 100 + 'rem');
    root.style.setProperty('--leading', String(leading[settings.rhythm]));
    if (settings.face === 'inter') delete root.dataset.serif;
    if (changed.current) passage.current?.reflow();
    changed.current = false;
  }, [settings, passage]);

  useLayoutEffect(() => {
    if (settings.face !== 'serif') return;
    const root = panel.current!.closest<HTMLElement>('main.reader')!;
    let active = true;
    // Do not swap in a partial family. On late completion anchor the *current*
    // passage if the reader has moved since making the selection.
    async function load() {
      try {
        const faces = await Promise.all(
          ['', 'italic '].map((style) => document.fonts.load(style + '400 18px "Source Serif 4"'))
        );
        if (!active) return;
        if (faces.some((f) => !f.length)) throw new Error('missing font');
        passage.current?.remember();
        root.dataset.serif = 'true';
        passage.current?.reflow();
      } catch {
        if (active) setFontError(true);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [settings.face, passage]);
  function apply(next: Settings, reset = false) {
    changed.current = true;
    if (next.face !== settings.face) setFontError(false);
    setSettings(next);
    setNotice(
      savePreferences(next, reset)
        ? reset
          ? 'Preferencias restablecidas.'
          : ''
        : 'No se pudo guardar. Los cambios solo se aplican en esta pestaña.'
    );
  }
  function open() {
    const dialog = panel.current!;
    passage.current?.remember();
    dialog.style.setProperty(
      '--offset',
      button.current!.closest('nav')!.getBoundingClientRect().bottom + 6 + 'px'
    );
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  return (
    <>
      <button
        id="type-open"
        ref={button}
        aria-label="Aa · Preferencias de lectura"
        aria-haspopup="dialog"
        onClick={open}
      >
        Aa
      </button>
      <dialog
        className="type-panel"
        ref={panel}
        aria-labelledby="type-title"
        onClose={() => {
          // A route change can focus a new destination before close dispatches.
          if (document.activeElement === document.body)
            button.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            e.currentTarget.close();
        }}
      >
        <header>
          <h2 id="type-title">Lectura</h2>
          <button aria-label="Cerrar preferencias" onClick={() => panel.current?.close()}>
            <X aria-hidden="true" size={21} />
          </button>
        </header>
        {(Object.keys(groups) as (keyof Settings)[]).map((k) => (
          <fieldset key={k} id={'set-' + k}>
            <legend>{groups[k][0]}</legend>
            <div>
              {choices[k].map((value, i) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={k}
                    value={value}
                    checked={settings[k] === value}
                    onChange={() => apply({ ...settings, [k]: value })}
                  />
                  <span>
                    {k === 'tone' && <i aria-hidden="true" />}
                    {k === 'size' && <b aria-hidden="true">A</b>}
                    {groups[k][i + 1]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button id="type-reset" onClick={() => apply({ ...defaults }, true)}>
          Restablecer preferencias
        </button>
        <small role="status">
          {notice} {fontError ? 'No se pudo cargar la letra editorial. Se mantiene Moderna.' : ''}
        </small>
      </dialog>
    </>
  );
}
