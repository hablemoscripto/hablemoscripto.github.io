import React, { useRef } from 'react';
import { ChevronLeft, Focus, List, X } from 'lucide-react';

import ReadingPreferences from './ReadingPreferences';
import type { PassageController } from './passage';

type Destination = { id: string; title: string };
type Contents = { items: Destination[]; current: string | null };

export function ReaderOutline({ items, current }: Contents) {
  return (
    <nav aria-label="En esta lección" className="reader-outline">
      {items.map(({ id, title }, i) => (
        <a
          key={id}
          href={'#' + id}
          aria-current={(current ?? items[0]?.id) === id ? 'location' : undefined}
        >
          <span>{String(i + 1).padStart(2, '0')}</span>
          {title}
        </a>
      ))}
      <a href="#quiz" aria-current={current === 'quiz' ? 'location' : undefined}>
        <span aria-hidden="true">→</span>Abrir el quiz
      </a>
    </nav>
  );
}

type Props = Contents & {
  passage: React.RefObject<PassageController | null>;
  level: string;
  moduleTitle?: string;
  description?: string;
  focus: boolean;
  toggle: () => void;
  back: () => void;
};
export default function ReaderNavigation({
  items,
  current,
  level,
  passage,
  moduleTitle,
  description,
  focus,
  toggle,
  back,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const position =
    Math.max(
      0,
      items.findIndex((item) => item.id === current)
    ) + 1;
  return (
    <>
      <nav className="reader-bar" aria-label="Navegación de la lección">
        <button onClick={back} aria-label={'Volver a ' + level}>
          <ChevronLeft size={18} aria-hidden="true" />
          <span>{level.replace(/^Nivel /, '')}</span>
        </button>
        <button
          onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog"
          aria-label="Índice"
          aria-describedby="reader-location"
        >
          <List size={18} aria-hidden="true" />
          Índice
          {items.length > 0 && (
            <span id="reader-location">
              {current === 'quiz' ? 'Quiz' : `${position} / ${items.length}`}
            </span>
          )}
        </button>
        <ReadingPreferences passage={passage} />
        <button
          onClick={toggle}
          aria-pressed={focus}
          aria-label={focus ? 'Salir del modo enfoque' : 'Activar modo enfoque'}
        >
          {focus ? <X size={18} aria-hidden="true" /> : <Focus size={18} aria-hidden="true" />}
          <span>{focus ? 'Salir' : 'Enfoque'}</span>
        </button>
      </nav>
      <dialog
        ref={dialog}
        className="reader-index"
        aria-labelledby="reader-index-title"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) dialog.current?.close();
        }}
      >
        <div className="reader-index-head">
          <h2 id="reader-index-title">En esta lección</h2>
          <button aria-label="Cerrar índice" onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {moduleTitle && <p>Módulo · {moduleTitle}</p>}
        <p>{description}</p>
        <ReaderOutline items={items} current={current} />
      </dialog>
    </>
  );
}
