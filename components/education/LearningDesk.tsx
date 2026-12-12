import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Clock3, LockKeyhole, ListTree } from 'lucide-react';

import { courseProgress, getLevelForLesson, isSequentiallyLocked } from '../../utils/courseUtils';
import type { useContinuation } from '../../hooks/useContinuation';
import LessonPlate from './LessonPlate';
import './learningDesk.css';

const prompts: Record<number, string> = {
  1: '¿Cómo comprarías unas sandalias si solo tuvieras pescado y el zapatero quisiera trigo?',
  2: 'Si tu sueldo aumenta, ¿cómo sabes si ahora puedes comprar más?',
  3: 'Cuando se crea dinero, ¿importa quién lo recibe primero?',
  4: '¿Qué problema intenta resolver Bitcoin y qué riesgos siguen existiendo?',
};
type Props = ReturnType<typeof useContinuation> & {
  completed: (id: number) => boolean;
  review: React.ReactNode;
};

export default function LearningDesk({
  target,
  lesson,
  quiz,
  place,
  path,
  completed,
  review,
}: Props) {
  if (!lesson || !target) return null;
  const {
    main,
    optional,
    data: level,
  } = courseProgress(completed).level(getLevelForLesson(lesson.id));

  const module = level.modules.find((m) => m.lessons.some((l) => l.id === lesson.id))!;
  const branch = level.modules
    .filter((m) => !!m.optional === !!module.optional)
    .flatMap((m) => m.lessons);
  const number = (id: number) => branch.findIndex((l) => l.id === id) + 1;

  const count = main.done ?? 0;
  const label = quiz
    ? 'Quiz en curso'
    : target.resuming
      ? 'Continúa tu lectura'
      : lesson.id === 1
        ? 'Tu primera lección'
        : 'Siguiente lección';
  const action = quiz
    ? 'Retomar el quiz'
    : target.resuming
      ? 'Continuar leyendo'
      : 'Empezar la lección';
  return (
    <div className="learning-desk">
      <section aria-labelledby="current-title" className="current-lesson">
        <LessonPlate id={lesson.id} icon={module.icon} />
        <div className="lesson-copy">
          <p className="desk-eyebrow">
            {label}
            {module.optional ? ' · Contenido opcional' : ''}
          </p>
          <h2 id="current-title">{lesson.id === 1 ? 'Breve historia del dinero' : lesson.title}</h2>
          {quiz ? (
            <div className="lesson-question">
              <strong>
                Pregunta {quiz.number} de {quiz.total}
              </strong>
              <p>
                {quiz.answered
                  ? quiz.answered +
                    (quiz.answered === 1 ? ' respuesta guardada' : ' respuestas guardadas') +
                    ' en esta pestaña.'
                  : 'Aún no has respondido.'}
              </p>
            </div>
          ) : (
            <>
              <p className="lesson-question">
                {place ? (
                  <>
                    Retomas en: <strong>{place.sectionTitle}</strong>
                  </>
                ) : (
                  prompts[lesson.id] || lesson.description
                )}
              </p>
              <p className="lesson-time">
                <Clock3 size={16} aria-hidden />
                {lesson.duration}
                {target.resuming ? ' en total' : ''}
                <span aria-hidden>·</span>
                <BookOpen size={16} aria-hidden />
                Lectura y quiz
              </p>
            </>
          )}
          <div className="desk-actions">
            <Link to={path} className="desk-start">
              {action}
              <ArrowRight size={19} aria-hidden />
            </Link>
            {quiz && (
              <Link
                className="desk-text"
                to={`/education/lesson/${lesson.id}#${place?.sectionId || 'seccion-0'}`}
              >
                Volver a la lectura
              </Link>
            )}
          </div>
        </div>
      </section>
      {review}
      <aside className="desk-outline" aria-label="Tu ruta">
        <div className="outline-heading">
          <h2>{level.title.replace('Nivel ', '')}</h2>
          <span>
            Ruta principal · {count} de {main.total}
          </span>
        </div>
        {count > 0 && (
          <div className="route-track">
            <div style={{ width: main.percent + '%' }} />
          </div>
        )}
        {optional.total > 0 && (
          <p className="text-sm text-navy-300 mt-2">
            Contenido opcional · {optional.done} de {optional.total}
          </p>
        )}
        <p className="module-name">{module.title}</p>
        <ol>
          {module.lessons.map((item) => {
            const active = item.id === lesson.id;
            const done = completed(item.id);
            const locked = isSequentiallyLocked(item.id, completed);
            const row = (
              <>
                <span className="step-marker">
                  {done ? <Check aria-label="Completada" size={15} /> : number(item.id)}
                </span>
                <span>{item.id === 1 ? 'Breve historia del dinero' : item.title}</span>
                {locked && <LockKeyhole aria-label="Bloqueada" size={14} />}
              </>
            );
            return (
              <li key={item.id} data-state={active ? 'current' : done ? 'done' : undefined}>
                {locked ? (
                  <div>{row}</div>
                ) : (
                  <Link
                    aria-current={active ? 'step' : undefined}
                    to={active ? path : '/education/lesson/' + item.id}
                  >
                    {row}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        <Link className="desk-text" to={'/education/' + level.id}>
          <ListTree size={18} aria-hidden />
          {module.optional ? 'Volver a la ruta principal' : 'Ver el temario completo'}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </aside>
    </div>
  );
}
