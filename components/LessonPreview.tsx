import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { introQuestion as question } from '../data/introQuestion';
import { trackEvent } from '../utils/analytics';
import type { LessonData } from '../services/lessonService';

type Reader = {
  lesson: LessonData;
  Section: typeof import('./lesson/SectionRenderer').default;
};

export default function LessonPreview({
  onContinue,
  onFinishReading,
  signedIn,
}: {
  onContinue: () => void;
  onFinishReading: () => void;
  signedIn: boolean;
}) {
  const [reader, setReader] = useState<Reader>();
  const [status, setStatus] = useState<'closed' | 'loading' | 'open' | 'error'>('closed');
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const correct = answer === question.correctAnswer;

  useEffect(() => {
    if (status !== 'open') return;
    const reader = document.getElementById('reader');
    reader?.focus({ preventScroll: true });
    reader?.scrollIntoView({ block: 'start' });
  }, [status]);

  async function toggleLesson() {
    if (status === 'open') return setStatus('closed');
    if (status === 'loading') return;
    setStatus('loading');
    try {
      if (!reader) {
        const [{ fetchLessonById }, { default: Section }] = await Promise.all([
          import('../services/lessonService'),
          import('./lesson/SectionRenderer'),
        ]);
        const lesson = await fetchLessonById(1);
        if (!lesson) throw new Error('Missing first lesson');
        setReader({ lesson, Section });
        trackEvent('landing_lesson_open');
      }
      setStatus('open');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="preview" tabIndex={-1} className="lp-wrap lp-block">
      <div className="lp-preview">
        <div>
          <p className="lp-kicker">Lección 01 · Principiante</p>
          <h2>¿Por qué inventamos el dinero?</h2>
          <p>
            Imagina que tienes pescado fresco y necesitas sandalias. El zapatero solo acepta trigo.
            Para hacer un trueque, ambos tendrían que querer justo lo que ofrece el otro.
          </p>
          <p>
            Los economistas llaman a esto la <strong>doble coincidencia de deseos</strong>. Con
            dinero puedes venderle el pescado a otra persona y pagarle al zapatero después.
          </p>
          <button
            className="lp-link"
            onClick={toggleLesson}
            aria-expanded={status === 'open'}
            aria-controls="reader"
          >
            <BookOpen size={18} />
            {status === 'loading'
              ? 'Cargando…'
              : status === 'open'
                ? 'Cerrar lectura'
                : 'Leer la lección completa · 18 min'}
          </button>
          {status === 'error' && <p role="alert">No pudimos abrir la lectura. Intenta de nuevo.</p>}
        </div>
        <form
          className="lp-quiz"
          onSubmit={(e) => {
            e.preventDefault();
            setChecked(true);
            trackEvent('landing_quiz_answer', { correct });
          }}
        >
          <fieldset>
            <legend>{question.question}</legend>
            {question.options.map((option) => (
              <label key={option.id}>
                <input
                  type="radio"
                  name="barter"
                  required
                  checked={answer === option.id}
                  onChange={() => {
                    setAnswer(option.id);
                    setChecked(false);
                  }}
                />
                {option.text}
              </label>
            ))}
          </fieldset>
          <div aria-live="polite">
            {checked && (
              <p>
                <strong>{correct ? '¡Correcto!' : 'Repasemos la idea.'}</strong>{' '}
                {question.explanation}
              </p>
            )}
          </div>
          {checked ? (
            <button type="button" className="lp-btn" onClick={onContinue}>
              {signedIn ? 'Continuar la lección' : 'Crear cuenta gratis'} <ArrowRight size={17} />
            </button>
          ) : (
            <button className="lp-btn" disabled={!answer}>
              Comprobar respuesta
            </button>
          )}
          {checked && !signedIn && (
            <p className="lp-note">Continúa en la lección 1 y guarda tu progreso en el curso.</p>
          )}
        </form>
      </div>
      <div id="reader" tabIndex={-1}>
        {reader && status === 'open' && (
          <article className="prose prose-invert md:prose-lg max-w-[70ch] mx-auto pt-10 break-words">
            <button
              className="lp-link"
              onClick={() => {
                setStatus('closed');
                document.querySelector<HTMLButtonElement>('[aria-controls=reader]')?.focus();
              }}
            >
              Volver al ejercicio ↑
            </button>
            <h2>{reader.lesson.title}</h2>
            {reader.lesson.sections.map((section, index) => (
              <reader.Section
                key={index}
                section={section}
                index={index}
                onImageClick={(src) => window.open(src, '_blank', 'noopener,noreferrer')}
              />
            ))}
            <div className="lp-actions not-prose">
              <button className="lp-btn" onClick={onFinishReading}>
                {signedIn ? 'Ir al quiz completo' : 'Crear cuenta y pasar al quiz'}
              </button>
              <button
                className="lp-link"
                onClick={() => {
                  setStatus('closed');
                  document.querySelector<HTMLButtonElement>('[aria-controls=reader]')?.focus();
                }}
              >
                Cerrar lectura <ChevronDown className="rotate-180" />
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
