import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Check, ChevronDown, LockKeyhole, Play } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';
import { useAuth } from '../contexts/AuthContext';
import { useEntitlements } from '../contexts/EntitlementsContext';
import { useContinuation } from '../hooks/useContinuation';
import type { LevelData } from '../data/courseData';
import {
  courseProgress,
  getSequentialPredecessor,
  getFirstIncompletePrerequisite,
  getAllLessonsOrdered,
  type CourseLevelId,
} from '../utils/courseUtils';
import { canAccessLevel } from '../services/paymentService';
import UpgradePaywall from './ui/UpgradePaywall';
import AccessUnconfirmed from './ui/AccessUnconfirmed';
import EducationNavbar from './EducationNavbar';
import LessonSearch from './LessonSearch';
import Certificate from './ui/Certificate';
import ProgressSheet from './ui/ProgressSheet';
import LevelPlate from './education/LevelPlate';
import { chapters } from './education/chapters';
import './education/learningDesk.css';
import './education/curriculum.css';

export default function LevelDetail({ levelData }: { levelData: LevelData }) {
  const id = levelData.id as CourseLevelId;
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { status, stale, reload, isLessonCompleted: done } = useProgress();
  const { entitlements, status: access, refresh } = useEntitlements();
  const [showSearch, setShowSearch] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [certificate, setCertificate] = useState(false);
  const known = status === 'ready';
  const course = courseProgress(known ? done : null);
  const level = course.level(id);
  const index = course.levels.indexOf(level);
  const next = course.levels[index + 1];
  const previous = course.levels[index - 1];
  const { main, optional, eligible, modules } = level;
  const chapter = chapters[id];
  const allowed = (levelId: CourseLevelId) =>
    levelId === 'beginner' || (access === 'ready' && canAccessLevel(entitlements, levelId));
  const resume = useContinuation(user?.id, known && allowed(id), done, allowed);
  const lessons = modules.flatMap((m) => m.lessons);
  const current = lessons.find((l) => l.id === resume.target?.id);
  const first = modules
    .filter((m) => !m.optional)
    .flatMap((m) => m.lessons)
    .find((l) => !done(l.id));
  const blocker = known && first ? getFirstIncompletePrerequisite(first.id, done) : null;
  const active = current ?? (!blocker ? first : undefined);
  const focusId = Number(location.hash.match(/^#leccion-(\d+)$/)?.[1]);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const title = levelData.title.replace('Nivel ', '');
  const visible = allowed(id);
  useEffect(() => {
    if (!visible || !known) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'center' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash, visible, known]);
  const catalog = getAllLessonsOrdered();
  const route = (lessonId: number) =>
    lessonId === current?.id ? resume.path : '/education/lesson/' + lessonId;
  const remember = (event: React.MouseEvent, lessonId: number) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0)
      return;
    // Keep the origin in this history entry for browser Back, including elective rows.
    try {
      window.history.replaceState(window.history.state, '', '#leccion-' + lessonId);
    } catch {
      // Browsers may limit history updates. The explicit reader return still works.
    }
  };
  const group = (elective: boolean) =>
    modules.map((m, i) => {
      if (!!m.optional !== elective) return null;
      const selected = m.lessons.some((l) => l.id === active?.id);
      const open =
        expanded[m.id] ??
        (m.lessons.some((l) => l.id === focusId) || (!focusId && known && selected));
      const lockedBy = (lessonId: number) => {
        const prev = getSequentialPredecessor(lessonId);
        return known && !done(lessonId) && prev !== null && !done(prev) ? prev : null;
      };
      const firstLocked = m.lessons.find((l) => lockedBy(l.id) !== null);
      const label = m.title.replace(/ \(opcional\)$/i, '');
      return (
        <section className="syllabus-module" key={m.id}>
          <h3>
            <button
              aria-expanded={open}
              aria-controls={'modulo-' + m.id}
              onClick={() => setExpanded({ ...expanded, [m.id]: !open })}
            >
              <span className={'module-index ' + (m.progress.complete ? 'finished' : '')}>
                {m.progress.complete ? (
                  <Check aria-label="Completado" size={20} />
                ) : (
                  String(i + 1).padStart(2, '0')
                )}
              </span>
              <span className="module-copy">
                {label}
                <small>{chapter.modules[i] ?? m.description}</small>
              </span>
              <span className="module-meta">
                {known
                  ? m.progress.done + ' de ' + m.progress.total
                  : m.progress.total + (m.progress.total === 1 ? ' lección' : ' lecciones')}{' '}
                · {m.minutes >= 60 ? Math.floor(m.minutes / 60) + ' h ' : ''}
                {m.minutes % 60 > 0 ? (m.minutes % 60) + ' min' : ''}
              </span>
              <ChevronDown size={20} aria-hidden />
            </button>
          </h3>
          <ol id={'modulo-' + m.id} hidden={!open}>
            {m.lessons.map((l) => {
              const complete = known && done(l.id);
              const prev = lockedBy(l.id);
              const locked = prev !== null;
              const action = l === firstLocked ? getFirstIncompletePrerequisite(l.id, done) : null;
              const selected = known && active?.id === l.id;
              const state = complete
                ? 'Completada'
                : locked
                  ? 'Bloqueada'
                  : selected
                    ? current && resume.quiz
                      ? 'Quiz en curso'
                      : current && resume.target?.resuming
                        ? 'En curso'
                        : 'Siguiente'
                    : 'Disponible';
              const Icon = complete ? Check : locked ? LockKeyhole : Play;
              const row = (
                <>
                  <span className="lesson-symbol">{known && <Icon size={15} aria-hidden />}</span>
                  <span>
                    <strong>{l.title}</strong>
                    <small>
                      {l.duration}
                      {known && ' · ' + state}
                      {elective && ' · Opcional'}
                    </small>
                    {selected && <span className="row-outcome">{l.description}</span>}
                    {locked && !action && (
                      <small>
                        Primero completa «{catalog.find((item) => item.id === prev)?.title}».
                      </small>
                    )}
                  </span>
                </>
              );
              return (
                <li
                  key={l.id}
                  data-state={complete ? 'done' : selected ? 'current' : locked ? 'locked' : ''}
                >
                  {!known || locked ? (
                    <div id={'leccion-' + l.id} tabIndex={-1}>
                      {row}
                    </div>
                  ) : (
                    <Link
                      id={'leccion-' + l.id}
                      to={route(l.id)}
                      onClick={(event) => remember(event, l.id)}
                      aria-current={selected ? 'step' : undefined}
                    >
                      {row}
                      <ArrowRight size={18} aria-hidden />
                    </Link>
                  )}
                  {action && (
                    <Link className="blocker-link" to={'/education/lesson/' + action.id}>
                      Primero completa «{action.title}»
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      );
    });
  return (
    <div className="classroom">
      <EducationNavbar
        globalProgress={course.main.percent ?? 0}
        currentView={`level-${id}`}
        onOpenProgress={() => setShowProgress(true)}
        onOpenSearch={() => setShowSearch(true)}
      />
      <LessonSearch isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <ProgressSheet
        isOpen={showProgress}
        onClose={() => setShowProgress(false)}
        isLessonCompleted={done}
      />
      {!visible ? (
        access === 'loading' ? (
          <main id="contenido" role="status" className="p-8">
            Verificando tu acceso…
          </main>
        ) : access === 'unknown' ? (
          <AccessUnconfirmed onRetry={() => void refresh()} />
        ) : (
          <UpgradePaywall
            levelTitle={levelData.title}
            teaser={modules.map((m) => m.title)}
            completedContext={
              previous?.eligible
                ? {
                    completedLevelTitle: previous.data.title,
                    lessonsCompleted: previous.main.total,
                  }
                : undefined
            }
            onUpgrade={() => navigate('/education?upgrade=inversor')}
            onBack={() => navigate('/education')}
          />
        )
      ) : (
        <main id="contenido" tabIndex={-1} className="course-map">
          {certificate && eligible && (
            <Certificate
              studentName={
                user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Estudiante'
              }
              courseName="Curso de Criptomonedas"
              level={levelData.title}
              variant={id}
              date={new Date().toLocaleDateString('es-CO')}
              onClose={() => setCertificate(false)}
            />
          )}
          <Link className="map-back" to="/education#niveles">
            <ArrowLeft size={17} aria-hidden /> Mi aula
          </Link>
          <header className="chapter-cover">
            <LevelPlate id={id} />
            <div className="chapter-heading">
              <p className="desk-eyebrow">Nivel {String(index + 1).padStart(2, '0')}</p>
              <h1>{title}</h1>
            </div>
            <div className="chapter-summary">
              <p className="chapter-question">{chapter.question}</p>
              <p>{chapter.outcome}</p>
              {stale && (
                <p>
                  Último avance confirmado ·{' '}
                  <button className="underline min-h-11" onClick={reload}>
                    Actualizar
                  </button>
                </p>
              )}
              {known ? (
                <>
                  <div className="route-count">
                    {eligible && <Check size={18} aria-hidden />}Ruta principal
                    {eligible ? ' completada' : ''} · {main.done} de {main.total}
                  </div>
                  <div className="chapter-track">
                    <div style={{ width: main.percent + '%' }} />
                  </div>
                  <div className="map-actions">
                    {eligible ? (
                      <>
                        <button
                          id="certificado"
                          className="desk-start"
                          onClick={() => setCertificate(true)}
                        >
                          <Award size={19} aria-hidden /> Ver certificado
                        </button>
                        {next && allowed(next.id) && (
                          <Link to={'/education/' + next.id}>
                            Ir a {next.data.title.replace('Nivel ', '')}{' '}
                            <ArrowRight size={17} aria-hidden />
                          </Link>
                        )}
                      </>
                    ) : blocker ? (
                      <Link className="desk-start" to={'/education/lesson/' + blocker.id}>
                        Primero completa {blocker.title}
                      </Link>
                    ) : (
                      first && (
                        <Link
                          className="desk-start"
                          to={route(first.id)}
                          onClick={(event) => remember(event, first.id)}
                        >
                          {first.id === current?.id && resume.quiz
                            ? 'Retomar el quiz'
                            : main.done || (first.id === current?.id && resume.target?.resuming)
                              ? 'Continuar la ruta'
                              : 'Empezar la ruta'}{' '}
                          <ArrowRight size={17} aria-hidden />
                        </Link>
                      )
                    )}
                    {known && active && (
                      <a
                        href={'#leccion-' + active.id}
                        onClick={() => {
                          const m = modules.find((m) => m.lessons.some((l) => l.id === active.id))!;
                          setExpanded({ ...expanded, [m.id]: true });
                        }}
                      >
                        {current && modules.some((m) => m.optional && m.lessons.includes(current))
                          ? 'Ver actividad opcional'
                          : 'Ver mi lugar'}
                      </a>
                    )}
                  </div>
                  {!!optional.total && (
                    <a className="optional-jump" href="#opcional">
                      Contenido opcional · {optional.done} de {optional.total}{' '}
                      <ChevronDown size={16} aria-hidden />
                    </a>
                  )}
                </>
              ) : (
                <p role="status" className="mt-4">
                  {status === 'loading' ? (
                    'Consultando tu avance…'
                  ) : (
                    <>
                      No pudimos cargar tu avance.{' '}
                      <button className="underline min-h-11" onClick={reload}>
                        Reintentar
                      </button>
                    </>
                  )}
                </p>
              )}
            </div>
          </header>
          <section className="map-group">
            <h2>Ruta principal</h2>
            <p>
              Completa estas {main.total} lecciones para obtener el certificado de {title}.
            </p>
            {group(false)}
          </section>
          {!!optional.total && (
            <section id="opcional" className="map-group" tabIndex={-1}>
              <h2>Contenido opcional</h2>
              <p>
                Elige un módulo y sigue el orden de sus lecciones. No cuentan para el certificado ni
                bloquean la ruta principal.
              </p>
              {group(true)}
            </section>
          )}
        </main>
      )}
    </div>
  );
}
