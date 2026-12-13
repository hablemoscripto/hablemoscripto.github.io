import { readDraft, quizKey, meaningful } from '../utils/quizDraft';
import { trackLessonStart } from '../utils/analytics';
import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  CheckCircle,
  BookOpen,
  MessageSquare,
  ThumbsUp,
  AlertCircle,
  Clock,
  Video,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Lock,
  Award,
  RefreshCw,
  Focus,
} from 'lucide-react';
import VideoPlayer from './ui/VideoPlayer';
import ImageLightbox from './lesson/ImageLightbox';
import SelectionTooltip from './lesson/SelectionTooltip';
import SectionRenderer, { sectionHeadingId } from './lesson/SectionRenderer';
import { useProgress } from '../contexts/ProgressContext';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Quiz from './education/Quiz';
import {
  getSequentialPredecessor,
  getFirstIncompletePrerequisite,
  getLevelForLesson,
  courseProgress,
  isOptionalLesson,
} from '../utils/courseUtils';
import ProgressSheet from './ui/ProgressSheet';
import { INTERMEDIATE_LEVEL, ADVANCED_LEVEL } from '../data/levels';
import { fetchLessonById, LessonData } from '../services/lessonService';
import { useEntitlements } from '../contexts/EntitlementsContext';
import { canAccessLevel, hasCommunityAccess } from '../services/paymentService';
import UpgradePaywall from './ui/UpgradePaywall';
import AccessUnconfirmed from './ui/AccessUnconfirmed';
import Certificate from './ui/Certificate';
import { useAuth } from '../contexts/AuthContext';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useLessonNavigation } from '../hooks/useLessonNavigation';
import EducationNavbar from './EducationNavbar';
import LessonSearch from './LessonSearch';
import {
  currentSectionIndex,
  readingLineFromInsets,
  readLessonPlace,
  writeLessonPlace,
} from '../utils/lessonPlace';

// Cripto Experto Discord invite. Keep in sync with EducationNavbar + the
// Experto welcome email (_shared/welcome-email.ts).
const COMMUNITY_INVITE_URL = 'https://discord.gg/CQYyvzQb65';

const REFERRAL_DISCLOSURE =
  'Enlaces de referido: si te registras o usas el servicio desde aquí, Hablemos Cripto puede recibir un beneficio. No cambia lo que enseñamos y puedes usar cualquier alternativa.';

const LESSON_DISCLAIMER =
  'Contenido educativo, no asesoría financiera. Precios, rendimientos y productos cambian: verifica la información actual antes de usar dinero real.';

declare global {
  interface Window {
    __currentLesson?: { title: string; level: string; id: number } | null;
  }
}

const LessonView: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    isLessonCompleted,
    markLessonComplete,
    getQuizScore,
    loading,
    status: progressStatus,
    reload: reloadProgress,
  } = useProgress();
  const {
    entitlements,
    loading: entitlementsLoading,
    status: entitlementsStatus,
    refresh: refreshEntitlements,
  } = useEntitlements();
  const { user } = useAuth();

  const id = lessonId ? parseInt(lessonId, 10) : NaN;
  const isValidId = !isNaN(id) && id > 0;
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [lessonLoading, setLessonLoading] = useState(true);
  // Distinguish a genuine not-found (null) from a transport failure so an
  // entitled buyer who hits a network blip gets a retry, not a dead-end.
  const [lessonError, setLessonError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [readingSection, setReadingSection] = useState<string | null>(null);
  const quizStorageKey = quizKey(user?.id, id);
  const { hash } = useLocation();
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const positioning = useRef(false);

  // Custom hooks
  const scrollProgress = useScrollProgress();
  const { prevLesson, nextLesson, canGoNext } = useLessonNavigation(
    id,
    isLessonCompleted(id),
    isLessonCompleted
  );

  const summary = courseProgress(progressStatus === 'ready' ? isLessonCompleted : null);
  const globalProgress = summary.main.percent ?? 0;
  const elective = isOptionalLesson(id);
  const [newMilestone, setNewMilestone] = useState(false);
  // Image lightbox state
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const [isFocusMode, setIsFocusMode] = useState(() => {
    try {
      return localStorage.getItem('hc_focus_mode') === '1';
    } catch {
      return false;
    }
  });

  const toggleFocusMode = () => {
    setIsFocusMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('hc_focus_mode', next ? '1' : '0');
      } catch {
        /* */
      }
      return next;
    });
  };

  // Load lesson data. Free lessons resolve from the bundle instantly; paid
  // lessons are fetched from the gated Edge Function (async). The cancelled
  // flag guards against a stale resolve when the route id changes mid-fetch.
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLessonLoading(true);
    setLessonError(false);
    fetchLessonById(id, user?.id)
      .then((lessonData) => {
        if (cancelled) return;
        setLesson(lessonData);
        setLessonLoading(false);
        if (lessonData) {
          window.__currentLesson = {
            title: lessonData.title,
            level: lessonData.level,
            id: lessonData.id,
          };
        } else {
          window.__currentLesson = null;
        }
      })
      .catch(() => {
        if (cancelled) return;
        // A real fetch failure (network/server), not a missing lesson.
        setLesson(null);
        setLessonError(true);
        setLessonLoading(false);
        window.__currentLesson = null;
      });
    return () => {
      cancelled = true;
      window.__currentLesson = null;
    };
  }, [id, reloadKey, user?.id]);

  // Access Control Logic
  useEffect(() => {
    // An unconfirmed progress read is not an empty history. Leave the lock
    // alone and show the retry panel instead of "Lección bloqueada".
    if (loading || progressStatus === 'error') return;

    const checkAccess = () => {
      const previousLessonId = getSequentialPredecessor(id);

      // If it's the first lesson, it's always unlocked
      if (previousLessonId === null) {
        setIsLocked(false);
        return;
      }

      // Check if previous lesson is completed OR if the current lesson is already completed
      const previousCompleted = isLessonCompleted(previousLessonId);
      const currentCompleted = isLessonCompleted(id);

      if (!previousCompleted && !currentCompleted) {
        setIsLocked(true);
      } else {
        setIsLocked(false);
      }
    };

    checkAccess();
  }, [id, loading, progressStatus, isLessonCompleted]);

  const trackedLesson = useRef<number | null>(null);
  // Only remember a lesson the learner can actually read. Stamping this on a
  // lock/paywall fetch made "Continuar" reopen the same wall.
  useEffect(() => {
    if (
      loading ||
      progressStatus === 'error' ||
      entitlementsLoading ||
      lessonLoading ||
      !lesson ||
      isLocked
    )
      return;
    if (lesson.id !== id || !canAccessLevel(entitlements, getLevelForLesson(id))) return;
    if (trackedLesson.current !== id) {
      trackedLesson.current = id;
      trackLessonStart(id);
    }
    try {
      if (user) localStorage.setItem('last_lesson_id:' + user.id, String(lesson.id));
    } catch {
      /* */
    }
  }, [
    loading,
    progressStatus,
    entitlementsLoading,
    lessonLoading,
    lesson,
    isLocked,
    entitlements,
    user,
    id,
  ]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReadingSection(null);
    setShowQuiz(false);
    setQuizPassed(false);
    setNewMilestone(false);
  }, [id, quizStorageKey]);

  useEffect(() => {
    if (
      !lesson ||
      lesson.id !== id ||
      isLocked ||
      lessonLoading ||
      loading ||
      entitlementsLoading ||
      progressStatus !== 'ready'
    )
      return;
    const place = readLessonPlace(user?.id);
    const requested = hash.slice(1);
    const section = (value: string) =>
      /^seccion-\d+$/.test(value) && document.getElementById(value);
    const explicit = section(requested);
    const saved = place?.lessonId === id && section(place.sectionId);
    const validPlace = saved && saved.textContent?.trim() === place?.sectionTitle ? saved : null;
    const draft = readDraft(quizStorageKey, lesson.quiz?.questions || []);
    const resumeQuiz = !explicit && (requested === 'quiz' || meaningful(draft));
    // A quiz can stay mounted while the learner reads. Suspend tracking only
    // during automatic positioning, including the frame that expands the quiz.
    positioning.current = true;
    let frame = requestAnimationFrame(() => {
      if (resumeQuiz) {
        setShowQuiz(true);
        frame = requestAnimationFrame(position);
      } else position();
    });
    const position = () => {
      const el = explicit || (resumeQuiz ? document.getElementById('quiz') : validPlace);
      positioning.current = false;
      if (!el) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      if (el === explicit || el === validPlace) {
        writeLessonPlace(
          { lessonId: id, sectionId: el.id, sectionTitle: el.textContent?.trim() ?? '' },
          user?.id
        );
        setReadingSection(el.id);
      }
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    return () => {
      positioning.current = false;
      cancelAnimationFrame(frame);
    };
  }, [
    lesson,
    id,
    isLocked,
    lessonLoading,
    loading,
    entitlementsLoading,
    progressStatus,
    hash,
    quizStorageKey,
    user?.id,
  ]);

  useEffect(() => {
    if (
      !lesson ||
      isLocked ||
      lessonLoading ||
      loading ||
      progressStatus !== 'ready' ||
      entitlementsLoading ||
      lesson.id !== id
    )
      return;
    let recordedSectionId: string | null = null;
    let frame = 0;

    const record = () => {
      frame = 0;
      // Section memory is optional. A measurement failure must not blank the lesson.
      try {
        if (positioning.current) return;
        // Focusing the start button or navigating to a question scrolls the
        // last heading past the reading line without reading that section.
        const quiz = document.getElementById('quiz');
        if (quiz && quiz.getBoundingClientRect().top < window.innerHeight) return;
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('h2[id^="seccion-"]'));
        if (nodes.length === 0) return;
        // scrollIntoView leaves the heading below the sticky bars. Use the
        // same reading line for recording, including fractional CSS pixels.
        const margin = parseFloat(getComputedStyle(nodes[0]).scrollMarginTop) || 0;
        const bottoms: number[] = [margin + 1];
        for (const el of document.querySelectorAll<HTMLElement>('nav, [role="progressbar"]')) {
          const position = getComputedStyle(el).position;
          if (position !== 'sticky' && position !== 'fixed') continue;
          const rect = el.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top > 1) continue;
          bottoms.push(rect.bottom);
        }
        const index = currentSectionIndex(
          nodes.map((node) => node.getBoundingClientRect().top),
          readingLineFromInsets(bottoms, window.innerHeight)
        );
        const node = index >= 0 ? nodes[index] : null;
        if (!node?.id || recordedSectionId === node.id) return;
        recordedSectionId = node.id;
        setReadingSection(node.id);
        writeLessonPlace(
          {
            lessonId: id,
            sectionId: node.id,
            sectionTitle: (node.textContent || '').trim(),
          },
          user?.id
        );
      } catch {
        /* leave the last saved place in place */
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(record);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Images and late layout shifts move headings without a scroll event.
    let resizeObserver: ResizeObserver | null = null;
    try {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(document.documentElement);
    } catch {
      /* scroll and window resize still update the reading position */
    }
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [
    lesson,
    id,
    isLocked,
    lessonLoading,
    user?.id,
    hash,
    loading,
    progressStatus,
    entitlementsLoading,
  ]);

  // Clean up body overflow on unmount (in case lightbox was open)
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const classroomChrome = (body: React.ReactNode) => (
    <>
      <EducationNavbar
        globalProgress={globalProgress}
        onOpenProgress={() => setShowProgress(true)}
        onOpenSearch={() => setShowSearch(true)}
        currentView="lesson"
      />
      <LessonSearch isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <ProgressSheet
        isOpen={showProgress}
        onClose={() => setShowProgress(false)}
        isLessonCompleted={isLessonCompleted}
      />
      {body}
    </>
  );

  if (!isValidId) {
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] flex items-center justify-center text-white bg-navy-950 outline-none"
      >
        <div className="text-center">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Lección no encontrada</h2>
          <button onClick={() => navigate('/education')} className="text-brand-500 hover:underline">
            Volver al inicio
          </button>
        </div>
      </main>
    );
  }

  // Hard paywall: if the lesson's level isn't in the user's tier, show the
  // upgrade screen. This is checked BEFORE loading/not-found because paid
  // lesson bodies aren't bundled and the gated fetch will (correctly) fail for
  // non-premium users, so we must not fall through to a "not found" state.
  const lessonLevel = getLevelForLesson(id);
  const LEVEL_TITLES: Record<string, string> = {
    beginner: 'Nivel Principiante',
    intermediate: 'Nivel Intermedio',
    advanced: 'Nivel Avanzado',
  };
  if (lessonLevel !== 'beginner' && entitlementsLoading)
    return classroomChrome(
      <main id="contenido" className="p-8">
        <p role="status">Verificando tu acceso…</p>
      </main>
    );
  if (entitlementsStatus === 'unknown' && !canAccessLevel(entitlements, lessonLevel)) {
    return classroomChrome(<AccessUnconfirmed onRetry={() => void refreshEntitlements()} />);
  }

  if (
    entitlementsStatus === 'ready' &&
    !entitlementsLoading &&
    !canAccessLevel(entitlements, lessonLevel)
  ) {
    const previous = summary.levels[summary.levels.indexOf(summary.level(lessonLevel)) - 1];
    const targetLevel = lessonLevel === 'advanced' ? ADVANCED_LEVEL : INTERMEDIATE_LEVEL;
    return classroomChrome(
      <UpgradePaywall
        levelTitle={LEVEL_TITLES[lessonLevel] ?? 'Este nivel'}
        teaser={targetLevel.modules.map((m) => m.title)}
        completedContext={
          previous?.eligible
            ? { completedLevelTitle: previous.data.title, lessonsCompleted: previous.main.total }
            : undefined
        }
        onUpgrade={() => navigate('/education?upgrade=inversor')}
        onBack={() => navigate('/education')}
      />
    );
  }

  if (progressStatus === 'error') {
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] bg-navy-950 flex items-center justify-center px-4 outline-none"
      >
        <div
          role="status"
          className="max-w-md w-full text-center bg-navy-900 border border-white/10 rounded-2xl p-8"
        >
          <h2 className="text-xl font-bold text-white mb-3">No pudimos cargar tu progreso.</h2>
          <p className="text-navy-300 text-sm mb-6 leading-relaxed">
            Tus lecciones siguen en tu cuenta.
          </p>
          <button
            type="button"
            onClick={() => void reloadProgress()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-bold text-navy-950 hover:bg-brand-400"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Reintentar
          </button>
        </div>
      </main>
    );
  }

  if (lessonError) {
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] flex items-center justify-center text-white bg-navy-950 p-4 outline-none"
      >
        <div className="text-center max-w-md bg-navy-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
          <AlertCircle size={48} className="mx-auto text-amber-500 mb-4" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">No pudimos cargar la lección</h2>
          <p className="text-navy-400 mb-6 leading-relaxed">
            Puede ser un problema temporal de conexión. Tu acceso está intacto. Intenta de nuevo en
            un momento.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setReloadKey((k) => k + 1)}
              className="w-full py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-all inline-flex items-center justify-center gap-2"
            >
              <RefreshCw size={18} aria-hidden="true" /> Reintentar
            </button>
            <a
              href={`mailto:soporte@hablemoscripto.io?subject=${encodeURIComponent(`No carga la lección ${id}`)}`}
              className="w-full py-3 bg-navy-800 hover:bg-navy-700 text-white font-medium rounded-xl transition-all"
            >
              Escribir a soporte
            </a>
            <button
              onClick={() => navigate('/education')}
              className="text-navy-400 hover:text-white text-sm transition-colors"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (loading)
    return classroomChrome(
      <main id="contenido" className="p-8">
        <p role="status">Consultando tu avance…</p>
      </main>
    );
  if (lessonLoading) {
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-screen bg-navy-950 pb-20 animate-pulse outline-none"
      >
        {/* Header Skeleton */}
        <section className="bg-navy-900 border-b border-white/5 py-12">
          <div className="container max-w-7xl mx-auto px-6">
            <div className="w-24 h-6 bg-navy-800 rounded mb-4"></div>
            <div className="w-3/4 max-w-2xl h-12 bg-navy-800 rounded-lg mb-6"></div>
            <div className="w-full max-w-3xl h-16 bg-navy-800/50 rounded-lg mb-8"></div>
            <div className="flex gap-6 border-t border-white/5 pt-6">
              <div className="w-20 h-5 bg-navy-800 rounded"></div>
              <div className="w-24 h-5 bg-navy-800 rounded"></div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-9 space-y-8">
            {/* Video Skeleton */}
            <div className="w-full aspect-video bg-navy-900 rounded-2xl border border-white/5"></div>

            {/* Paragraph Skeletons */}
            <div className="space-y-4">
              <div className="w-1/3 h-8 bg-navy-900 rounded-lg mb-6"></div>
              <div className="w-full h-4 bg-navy-800/50 rounded"></div>
              <div className="w-full h-4 bg-navy-800/50 rounded"></div>
              <div className="w-5/6 h-4 bg-navy-800/50 rounded"></div>
            </div>
            <div className="space-y-4 pt-4">
              <div className="w-full h-4 bg-navy-800/50 rounded"></div>
              <div className="w-4/5 h-4 bg-navy-800/50 rounded"></div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="lg:col-span-3 space-y-6">
            <div className="w-full h-32 bg-navy-900 rounded-2xl border border-white/5"></div>
            <div className="w-full h-40 bg-navy-900 rounded-2xl border border-white/5"></div>
          </div>
        </div>
      </main>
    );
  }

  if (!lesson) {
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] flex items-center justify-center text-white bg-navy-950 outline-none"
      >
        <div className="text-center">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Lección no encontrada</h2>
          <button onClick={() => navigate('/education')} className="text-brand-500 hover:underline">
            Volver al inicio
          </button>
        </div>
      </main>
    );
  }

  if (isLocked) {
    const blocker = getFirstIncompletePrerequisite(id, isLessonCompleted);
    return classroomChrome(
      <main
        id="contenido"
        tabIndex={-1}
        className="min-h-[calc(100svh-4rem)] flex items-center justify-center text-white bg-navy-950 p-4 outline-none"
      >
        <div className="text-center max-w-md bg-navy-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-20 h-20 bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock size={40} className="text-navy-400" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Lección bloqueada</h2>
          <p className="text-navy-400 mb-8 leading-relaxed">
            {blocker
              ? `Completa "${blocker.title}" para desbloquear este contenido.`
              : 'Completa las lecciones anteriores para desbloquear este contenido.'}
          </p>
          <div className="flex flex-col gap-3">
            {blocker && (
              <button
                onClick={() => navigate(`/education/lesson/${blocker.id}`)}
                className="w-full py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-all"
              >
                Abrir esa lección
              </button>
            )}
            <button
              onClick={() => navigate('/education')}
              className={`w-full py-3 font-bold rounded-xl transition-all ${
                blocker
                  ? 'bg-navy-800 hover:bg-navy-700 text-white font-medium'
                  : 'bg-brand-500 hover:bg-brand-400 text-navy-900'
              }`}
            >
              Ir al panel
            </button>
          </div>
        </div>
      </main>
    );
  }

  const lessonPosition =
    summary
      .level(lessonLevel)
      .modules.filter((m) => !!m.optional === elective)
      .flatMap((m) => m.lessons)
      .findIndex((l) => l.id === id) + 1;
  const isCompleted = isLessonCompleted(id);
  const outlineItems = lesson.sections
    .map((section, idx) => ({ id: sectionHeadingId(idx), title: section.title }))
    .filter((item): item is { id: string; title: string } => Boolean(item.title));
  const quizReviewSection = (() => {
    if (!showQuiz) return null;
    const active = outlineItems.find((item) => item.id === readingSection);
    if (active) return active;
    const place = readLessonPlace(user?.id);
    if (
      place?.lessonId === id &&
      outlineItems.some((item) => item.id === place.sectionId && item.title === place.sectionTitle)
    ) {
      return { id: place.sectionId, title: place.sectionTitle };
    }
    return outlineItems[0] ?? null;
  })();

  const levelJustCompleted = newMilestone && summary.level(lessonLevel).eligible;
  const mapPath = '/education/' + lessonLevel;
  const studentName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Estudiante';

  const handleQuizComplete = async (score: number): Promise<boolean> => {
    const saved = await markLessonComplete(id, score);
    if (saved) {
      setNewMilestone(!elective && !isCompleted && !summary.level(lessonLevel).eligible);
      setQuizPassed(true);
    }
    return saved;
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      navigate(`/education/lesson/${nextLesson.id}`);
    } else {
      navigate(elective ? mapPath + '#opcional' : '/education');
    }
  };

  // Lightbox functions
  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = '';
  };

  return (
    <>
      <Helmet>
        <title>{lesson.title} | Hablemos Cripto</title>
      </Helmet>

      <SelectionTooltip />
      <ImageLightbox image={lightboxImage} onClose={closeLightbox} />

      {showCert && (
        <Certificate
          studentName={studentName}
          courseName="Curso de Criptomonedas"
          level={LEVEL_TITLES[lessonLevel] ?? 'Nivel'}
          date={new Date().toLocaleDateString('es-CO')}
          variant={lessonLevel as 'beginner' | 'intermediate' | 'advanced'}
          onClose={() => setShowCert(false)}
        />
      )}

      <EducationNavbar
        globalProgress={globalProgress}
        onOpenProgress={() => setShowProgress(true)}
        onOpenSearch={() => setShowSearch(true)}
        currentView="lesson"
      />
      <LessonSearch isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <ProgressSheet
        isOpen={showProgress}
        onClose={() => setShowProgress(false)}
        isLessonCompleted={isLessonCompleted}
      />

      <main id="contenido" tabIndex={-1} className="min-h-screen bg-navy-950 pb-20 outline-none wrap-anywhere">
        {/* Reading progress, pinned to the viewport edge so it stays
            attached to the window instead of floating under the navbar. */}
        <div
          className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-[60] h-0.5 bg-white/15"
          role="progressbar"
          aria-label="Posición en la página"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-brand-500 transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress * 100}%` }}
          ></div>
        </div>

        {/* Top Navigation Bar — non-sticky on mobile so it doesn't stack
                    on top of the (sticky) EducationNavbar and bury content;
                    re-stickies from sm: up where there's vertical room. */}
        <nav
          aria-label="Navegación de la lección"
          className="@container/toolbar static sm:sticky top-0 z-40 bg-navy-950/80 backdrop-blur-md border-b border-white/10"
        >
          <div className="max-w-5xl mx-auto px-4 min-h-16 flex items-center justify-between gap-3 @max-[16rem]/toolbar:flex-wrap @max-[16rem]/toolbar:px-2 @max-[16rem]/toolbar:gap-1">
            <button
              onClick={() => navigate(mapPath + '#leccion-' + id)}
              className="flex items-center justify-center gap-1 px-3 @max-[16rem]/toolbar:px-1 min-h-[44px] shrink-0 text-navy-400 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
            >
              <ChevronLeft size={18} aria-hidden="true" />
              <span className="text-sm">Volver</span>
            </button>

            {isFocusMode ? (
              <h1 className="font-medium text-navy-200 truncate min-w-0 flex-1 text-center text-sm sm:text-base @max-[16rem]/toolbar:order-last @max-[16rem]/toolbar:basis-full @max-[16rem]/toolbar:whitespace-normal">
                <span className="hidden sm:inline">{lessonPosition}. </span>
                {lesson.title}
              </h1>
            ) : (
              <span className="font-medium text-navy-200 truncate min-w-0 flex-1 text-center text-sm sm:text-base">
                <span className="hidden sm:inline">{lessonPosition}. </span>
                {lesson.title}
              </span>
            )}

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={isFocusMode}
                aria-label={isFocusMode ? 'Salir del modo enfoque' : 'Activar modo enfoque'}
                className={`min-h-11 min-w-11 @max-[16rem]/toolbar:min-w-[44px] flex items-center justify-center rounded-lg transition-colors ${
                  isFocusMode
                    ? 'bg-brand-500/10 text-brand-400'
                    : 'text-navy-400 hover:text-white hover:bg-navy-800'
                }`}
              >
                <Focus size={18} aria-hidden="true" />
              </button>
              {isCompleted ? (
                <span className="flex items-center gap-1 text-green-500 text-sm font-medium pr-1">
                  <CheckCircle size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">Completado</span>
                </span>
              ) : (
                <div className="w-2 sm:w-24" aria-hidden="true" />
              )}
            </div>
          </div>
        </nav>

        {elective && (
          <div className="mx-auto max-w-5xl px-4 py-2 text-sm text-navy-200">
            Contenido opcional · No se requiere para el certificado.{' '}
            <button onClick={() => navigate(mapPath)} className="min-h-11 underline text-brand-300">
              Volver a la ruta principal
            </button>
          </div>
        )}
        {!isFocusMode && (
          <section className="bg-navy-900 border-b border-white/5 py-5 md:py-12">
            <div className="container max-w-7xl mx-auto px-6">
              <div className="hidden md:flex items-center gap-2 text-sm text-brand-500 font-bold uppercase tracking-wider mb-4">
                <span className="px-2 py-1 bg-brand-500/10 rounded border border-brand-500/20">
                  {elective ? 'Contenido opcional' : 'Ruta principal'} · Lección {lessonPosition}
                </span>
              </div>
              <h1 className="text-2xl md:text-5xl font-heading font-bold text-white mb-3 md:mb-6 leading-tight">
                {lesson.title}
              </h1>
              <p className="text-sm md:text-lg text-navy-400 max-w-3xl leading-relaxed mb-4 md:mb-8 line-clamp-2 md:line-clamp-none">
                {lesson.description}
              </p>

              <div className="flex flex-wrap gap-4 md:gap-6 text-sm font-medium text-navy-400 border-t border-white/5 pt-4 md:pt-6 items-center">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-500" aria-hidden="true" />{' '}
                  {lesson.duration}
                </div>
                <div className="flex items-center gap-2">
                  {lesson.videoId ? (
                    <>
                      <Video size={16} className="text-brand-500" aria-hidden="true" /> Video +
                      Texto
                    </>
                  ) : (
                    <>
                      <BookOpen size={16} className="text-brand-500" aria-hidden="true" /> Lectura
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        <div
          className={`max-w-6xl xl:max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 transition-all duration-500`}
        >
          {/* Main Content */}
          <div
            className={`@container/reader transition-all duration-500 ${isFocusMode ? 'lg:col-span-10 lg:col-start-2' : 'lg:col-span-9'} space-y-8`}
          >
            {/* Video Section — only when the lesson actually has a video */}
            {!isFocusMode && outlineItems.length > 1 && (
              <details className="lg:hidden rounded-xl border border-navy-800 bg-navy-900/50 px-4 py-2">
                <summary className="min-h-11 cursor-pointer list-none flex items-center justify-between text-sm font-bold text-white">
                  En esta lección
                </summary>
                <nav aria-label="En esta lección" className="pb-3 pt-1 space-y-1">
                  {outlineItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block rounded-lg px-2 py-2 text-sm text-navy-300 hover:bg-navy-800 hover:text-white"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </details>
            )}

            {lesson.videoId && <VideoPlayer title={lesson.title} videoId={lesson.videoId} />}

            {/* Content Sections with Checkpoint Quizzes.
                            Measure capped to ~70ch and centered for comfortable
                            study-length reading; bold rendered white so emphasized
                            terms pop on the dark theme. */}
            <div className="prose prose-invert prose-lg max-w-[70ch] mx-auto prose-strong:text-white">
              {lesson.sections.map((section, idx) => (
                <SectionRenderer
                  key={idx}
                  section={section}
                  index={idx}
                  lessonId={id}
                  owner={user?.id}
                  checkpoint={lesson.checkpointQuizzes?.find((cp) => cp.sectionIndex === idx)}
                  onImageClick={openLightbox}
                  onAskSection={
                    isFocusMode
                      ? undefined
                      : (title, origin) => {
                          window.dispatchEvent(
                            new CustomEvent('open-chat-with-prompt', {
                              detail: {
                                origin,
                                prompt: `En la lección "${lesson.title}", sección "${title}", explícamelo en palabras simples.`,
                              },
                            })
                          );
                        }
                  }
                />
              ))}
            </div>

            {!isFocusMode && lesson.referrals && lesson.referrals.length > 0 && (
              <div className="grid gap-4 my-8">
                <p className="text-sm text-navy-400">{REFERRAL_DISCLOSURE}</p>
                {lesson.referrals.map((ref, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-navy-900 to-navy-800 border border-brand-500/30 rounded-xl p-6 relative overflow-hidden group hover:border-brand-500/50 transition-all"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand-500/20 transition-all"></div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-brand-500/20 text-brand-400 text-xs font-bold rounded uppercase tracking-wider">
                            Enlace de referido
                          </span>
                          <h3 className="text-xl font-bold text-white">{ref.title}</h3>
                        </div>
                        <p className="text-navy-300 mb-4">{ref.description}</p>
                        {ref.code && (
                          <div className="inline-flex items-center gap-2 bg-navy-950/50 px-3 py-1 rounded-lg border border-navy-700 text-sm text-navy-300 mb-4">
                            <span>Código:</span>
                            <code className="text-brand-400 font-mono font-bold">{ref.code}</code>
                          </div>
                        )}
                      </div>
                      <a
                        href={ref.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 hover:scale-105 flex items-center gap-2 max-w-full"
                      >
                        {ref.buttonText}
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!isFocusMode && <p className="mt-8 text-xs text-navy-400">{LESSON_DISCLAIMER}</p>}

            {/* Quiz Section */}
            <div
              id="quiz"
              role="region"
              aria-label="Quiz de la lección"
              className="scroll-mt-16 sm:scroll-mt-24 mt-12 rounded-2xl focus-visible:outline-brand-400"
            >
              {!showQuiz ? (
                <div className="text-center py-8">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    ¿Listo para poner a prueba tu conocimiento?
                  </h3>
                  <p className="text-navy-400 text-sm mt-2 mb-6">
                    Necesitas acertar {Math.ceil((lesson.quiz?.questions.length || 0) * 0.7)} de{' '}
                    {lesson.quiz?.questions.length} preguntas para completar la lección. Sin límite
                    de tiempo.
                  </p>
                  <button
                    onClick={() => navigate({ hash: '#quiz', search: window.location.search })}
                    className="px-8 py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 hover:scale-105"
                  >
                    {meaningful(readDraft(quizStorageKey, lesson.quiz?.questions || []))
                      ? 'Retomar el quiz'
                      : 'Comenzar Quiz'}
                  </button>
                </div>
              ) : (
                <>
                  <Quiz
                    key={quizStorageKey}
                    questions={lesson.quiz?.questions || []}
                    onComplete={handleQuizComplete}
                    storageKey={quizStorageKey}
                    reviewSection={quizReviewSection}
                  />

                  {quizPassed && levelJustCompleted && (
                    <div
                      className="mt-8 text-center animate-in zoom-in"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl bg-gradient-to-br from-brand-500/15 to-brand-400/5 border border-brand-500/30">
                        <div className="flex items-center gap-2 text-brand-400 font-bold uppercase tracking-widest text-xs">
                          <Award size={18} aria-hidden="true" />
                          Completaste el {LEVEL_TITLES[lessonLevel] ?? 'nivel'}
                        </div>
                        <p className="text-navy-200 text-sm max-w-sm">
                          Completaste la ruta principal. Ya puedes ver tu certificado.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => setShowCert(true)}
                            className="px-8 py-4 bg-brand-500 hover:bg-brand-400 text-navy-950 font-black uppercase tracking-widest text-xs rounded-xl shadow-glow-brand inline-flex items-center gap-2 hover:scale-105 active:scale-[0.98] transition-all"
                          >
                            <Award size={18} aria-hidden="true" /> Ver mi certificado
                          </button>
                          <button
                            onClick={handleNextLesson}
                            className="px-6 py-4 bg-navy-800 hover:bg-navy-700 text-white font-bold rounded-xl transition-all inline-flex items-center gap-2"
                          >
                            Continuar <ArrowRight size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {quizPassed && !levelJustCompleted && (
                    <div
                      className="mt-8 text-center animate-in zoom-in"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="inline-flex flex-col items-center gap-3 p-6 rounded-2xl bg-green-500/10 border border-green-500/20">
                        <div className="flex items-center gap-2 text-green-400 text-sm font-bold">
                          <CheckCircle size={18} aria-hidden="true" />
                          {elective ? 'Lección opcional completada' : 'Lección completada'}
                        </div>
                        <button
                          onClick={handleNextLesson}
                          className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-500/20 inline-flex items-center gap-2 hover:scale-105 active:scale-[0.98]"
                        >
                          {nextLesson
                            ? 'Siguiente lección'
                            : elective
                              ? 'Volver al contenido opcional'
                              : 'Volver a mi aula'}{' '}
                          <ArrowRight size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Bottom Lesson Navigation */}
            <div className="mt-12 pt-8 border-t border-white/10">
              {elective && (
                <button
                  className="text-amber-300 underline min-h-11 mb-4"
                  onClick={() => navigate(mapPath)}
                >
                  Volver a la ruta principal
                </button>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Previous Lesson Card */}
                {prevLesson ? (
                  <button
                    onClick={() => navigate(`/education/lesson/${prevLesson.id}`)}
                    className="group flex items-center gap-4 p-4 bg-navy-900/50 hover:bg-navy-800/50 border border-navy-700/50 hover:border-navy-600 rounded-xl transition-all text-left"
                  >
                    <div className="shrink-0 w-10 h-10 bg-navy-800 group-hover:bg-navy-700 rounded-lg flex items-center justify-center transition-colors">
                      <ArrowLeft
                        size={20}
                        className="text-navy-400 group-hover:text-white transition-colors"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">
                        Anterior
                      </p>
                      <p className="text-sm text-navy-300 group-hover:text-white truncate transition-colors">
                        {prevLesson.title}
                      </p>
                    </div>
                  </button>
                ) : (
                  <div></div>
                )}

                {/* Next Lesson Card */}
                {nextLesson && (
                  <button
                    onClick={() => canGoNext && navigate(`/education/lesson/${nextLesson.id}`)}
                    disabled={!canGoNext}
                    className={`group flex items-center justify-end gap-4 p-4 border rounded-xl transition-all text-right ${
                      canGoNext
                        ? 'bg-brand-500/10 hover:bg-brand-500/20 border-brand-500/30 hover:border-brand-500/50'
                        : 'bg-navy-900/30 border-navy-700/30 cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-xs uppercase tracking-wider mb-1 ${canGoNext ? 'text-brand-400' : 'text-navy-400'}`}
                      >
                        {canGoNext ? 'Siguiente' : 'Bloqueado'}
                      </p>
                      <p
                        className={`text-sm truncate transition-colors ${
                          canGoNext ? 'text-navy-300 group-hover:text-white' : 'text-navy-400'
                        }`}
                      >
                        {nextLesson.title}
                      </p>
                    </div>
                    <div
                      className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        canGoNext ? 'bg-brand-500/20 group-hover:bg-brand-500/30' : 'bg-navy-800/50'
                      }`}
                    >
                      {canGoNext ? (
                        <ArrowRight
                          size={20}
                          className="text-brand-400 group-hover:text-brand-300 transition-colors"
                        />
                      ) : (
                        <Lock size={18} className="text-navy-400" />
                      )}
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div
            className={`lg:col-span-3 space-y-6 transition-all duration-500 ${isFocusMode ? 'hidden opacity-0' : 'block opacity-100'}`}
          >
            <div className="sticky top-24">
              {outlineItems.length > 1 && (
                <nav
                  aria-label="En esta lección"
                  className="hidden lg:block bg-navy-900 rounded-2xl border border-navy-800 p-6 mb-6"
                >
                  <h3 className="font-bold text-white mb-3">En esta lección</h3>
                  <ul className="space-y-1">
                    {outlineItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1.5 text-sm text-navy-300 hover:bg-navy-800 hover:text-white"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <div className="bg-navy-900 rounded-2xl border border-navy-800 p-6 mb-6">
                <h3 className="font-bold text-white mb-4">Tu progreso</h3>
                <div className="w-full bg-navy-800 rounded-full h-2 mb-2">
                  <div
                    className="bg-brand-500 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${isCompleted ? 100 : Math.round(scrollProgress * 100)}%`,
                    }}
                  ></div>
                </div>
                <p className="text-sm text-navy-400">
                  {isCompleted
                    ? 'Lección completada'
                    : `${Math.round(scrollProgress * 100)}% de la página`}
                </p>
                {isCompleted && getQuizScore(id) !== null && (
                  <p className="text-xs text-navy-400 mt-2">
                    Último quiz: {getQuizScore(id)} aciertos
                  </p>
                )}
              </div>

              {/* Resources */}
              <div className="bg-navy-900 rounded-2xl border border-navy-800 p-6">
                <h3 className="font-bold text-white mb-4">Recursos</h3>
                <div className="space-y-3">
                  {hasCommunityAccess(entitlements) && (
                    <a
                      href={COMMUNITY_INVITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between p-3 bg-navy-800 rounded-xl hover:bg-navy-700 hover:border-brand-500/30 border border-transparent transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <MessageSquare size={18} className="text-brand-500" />
                        <span className="text-navy-300 group-hover:text-white text-sm transition-colors">
                          Comunidad
                        </span>
                      </div>
                      <ExternalLink
                        size={14}
                        className="text-navy-400 group-hover:text-brand-400 transition-colors"
                      />
                    </a>
                  )}
                  <a
                    href={`mailto:soporte@hablemoscripto.io?subject=${encodeURIComponent(`Feedback · Lección ${lesson.number?.split(' ')[0] || id}: ${lesson.title}`)}`}
                    className="w-full flex items-center justify-between p-3 bg-navy-800 rounded-xl hover:bg-navy-700 hover:border-brand-500/30 border border-transparent transition-all text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <ThumbsUp size={18} className="text-brand-500" />
                      <span className="text-navy-300 group-hover:text-white text-sm transition-colors">
                        Dar Feedback
                      </span>
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-navy-400 group-hover:text-brand-400 transition-colors"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default LessonView;
