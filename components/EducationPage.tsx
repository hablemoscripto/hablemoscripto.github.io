import LearningDesk from './education/LearningDesk';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import EducationNavbar from './EducationNavbar';
import LessonSearch from './LessonSearch';
import { reportError } from '../utils/errorReporting';
import {
  Trophy,
  Shield,
  TrendingUp,
  Star,
  LucideIcon,
  Award,
  Crown,
  Footprints,
  BookOpen,
  Flag,
  GraduationCap,
  Gem,
  Zap,
  Flame,
  Activity,
  Calendar,
  Lock,
  ListTree,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';
import { useGamification } from '../contexts/GamificationContext';
import LevelCard from './ui/LevelCard';
import Certificate from './ui/Certificate';
import PricingSection from './PricingSection';
import PaymentModal from './PaymentModal';
import MentoriaModal from './MentoriaModal';
import LessonPlate from './education/LessonPlate';
import DailyReviewCard from './education/DailyReviewCard';
import { useNavigate, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { ADVANCED_LEVEL, BEGINNER_LEVEL, INTERMEDIATE_LEVEL } from '../data/levels';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useEntitlements } from '../contexts/EntitlementsContext';
import {
  getAllLessonsOrdered,
  getCoreLessonIdsForLevel,
  getLevelForLesson,
  isLevelComplete,
  type CourseLevelId,
} from '../utils/courseUtils';
import { useContinuation } from '../hooks/useContinuation';
import {
  getUserEntitlements,
  hasCommunityAccess,
  canAccessLevel,
  courseTierRank,
} from '../services/paymentService';
import ProgressSheet from './ui/ProgressSheet';

interface EducationPageProps {
  onNavigateHome?: () => void; // Optional for backward compat
}

interface ProgressData {
  [key: string]: number[]; // Array of completed lesson IDs for each level
}

interface Level {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  lessons_count: number;
  icon_name: string;
  color: string;
}

// Card copy comes from the catalog so a reorder ships with the frontend.
// lessons_count stays on the Supabase row: the ring still counts every lesson.
const LOCAL_LEVEL_COPY: Record<string, { subtitle: string; description: string }> = {
  beginner: BEGINNER_LEVEL,
  intermediate: INTERMEDIATE_LEVEL,
  advanced: ADVANCED_LEVEL,
};

const ICONS: Record<string, LucideIcon> = {
  Shield,
  TrendingUp,
  Star,
};

const ACHIEVEMENT_ICONS: Record<string, LucideIcon> = {
  Footprints,
  BookOpen,
  Award,
  Flag,
  GraduationCap,
  TrendingUp,
  Crown,
  Gem,
  Zap,
  Flame,
  Star,
  Activity,
  Calendar,
  Trophy,
};

const EducationPage: React.FC<EducationPageProps> = () => {
  const [showProgress, setShowProgress] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showMentoriaModal, setShowMentoriaModal] = useState(false);
  const [levels, setLevels] = useState<Level[]>([]);
  const [levelsError, setLevelsError] = useState(false);
  const { user } = useAuth();
  const {
    entitlements,
    status: entitlementsStatus,
    refresh: refreshEntitlements,
  } = useEntitlements();

  // Pricing / payment state
  const [selectedPlan, setSelectedPlan] = useState<'inversor' | 'experto' | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  // Set when a charge was approved in the widget but the target rank never
  // landed. Keeps the reference on screen instead of going quiet.
  const [upgradeHold, setUpgradeHold] = useState<{ reference: string; rank: number } | null>(null);

  // After a successful Wompi payment the webhook grants premium server-side and
  // asynchronously, so the first entitlements read can still be stale. Stop
  // only when the profile rank covers the SKU that was just bought. Inversor
  // buying Experto must not stop at the tier they already hold.
  const pollEntitlementsUntilUpgraded = useCallback(
    async (reference: string, targetRank: number) => {
      if (!user?.id) {
        setUpgradeHold({ reference, rank: targetRank });
        return;
      }
      const delays = [1000, 2000, 3000, 5000, 5000, 8000];
      for (const delay of delays) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        try {
          const fresh = await getUserEntitlements(user.id);
          if (courseTierRank(fresh.courseTier) >= targetRank) {
            await refreshEntitlements();
            setUpgradeHold(null);
            return;
          }
        } catch {
          // transient; keep polling
        }
      }
      await refreshEntitlements();
      setUpgradeHold({ reference, rank: targetRank });
    },
    [refreshEntitlements, user]
  );

  const [activeCertificate, setActiveCertificate] = useState<{
    level: string;
    title: string;
    variant: 'beginner' | 'intermediate' | 'advanced';
  } | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  // Deep link from a paywall (e.g. /education?upgrade=inversor) opens the
  // payment modal on the matching plan, then clears the param. Wait until
  // entitlements are known: unknown must not open checkout, and a rank the
  // account already holds must not open it either.
  useEffect(() => {
    const upgrade = searchParams.get('upgrade');
    if (upgrade !== 'inversor' && upgrade !== 'experto') return;
    if (entitlementsStatus !== 'ready') return;
    const needed = upgrade === 'experto' ? 2 : 1;
    const next = new URLSearchParams(searchParams);
    next.delete('upgrade');
    setSearchParams(next, { replace: true });
    if (courseTierRank(entitlements.courseTier) >= needed) return;

    setSelectedPlan(upgrade);
    setShowPaymentModal(true);
  }, [searchParams, setSearchParams, entitlementsStatus, entitlements.courseTier]);

  const {
    progress: supabaseProgress,
    isLessonCompleted,
    status: progressStatus,
    stale,
    reload: reloadProgress,
  } = useProgress();
  const { achievements, achievementDefinitions, xp, streak } = useGamification();
  const known = progressStatus === 'ready';
  const catalog = getAllLessonsOrdered();
  const progress = useMemo(() => {
    const progress: ProgressData = {};
    if (known)
      for (const { id } of getAllLessonsOrdered()) {
        if (isLessonCompleted(id)) (progress[getLevelForLesson(id)] ??= []).push(id);
      }
    return progress;
  }, [known, isLessonCompleted]);
  const continuation = useContinuation(user?.id, known, isLessonCompleted, (level) => {
    return (
      level === 'beginner' ||
      (entitlementsStatus === 'ready' && canAccessLevel(entitlements, level))
    );
  });
  const { target: continueTarget, pending } = continuation;
  const fullName = user?.user_metadata?.full_name;
  const givenName = typeof fullName === 'string' ? fullName.trim().split(/\s+/)[0] : '';
  const name =
    typeof givenName === 'string' && /^[\p{L}’-]{2,18}$/u.test(givenName) ? givenName : '';

  const fetchLevels = useCallback(async () => {
    setLevelsError(false);
    const { data, error } = await supabase
      .from('levels')
      .select('id, title, subtitle, description, lessons_count, icon_name, color')
      .order('order', { ascending: true });
    if (error || !data?.length) {
      reportError(error ?? new Error('Empty catalog'), {
        component: 'EducationPage',
        action: 'fetchLevels',
      });
      setLevelsError(true);
    } else {
      setLevels(data as Level[]);
    }
  }, []);

  useEffect(() => {
    fetchLevels();
  }, [fetchLevels]);

  // Snapshot for rendering partial progress on locked achievement cards.
  // Mirrors the shape ProgressContext feeds checkAchievements.
  const achievementSnapshot = useMemo(() => {
    const completedLessonIds = supabaseProgress.filter((p) => p.completed).map((p) => p.lessonId);
    const totalLessons = getAllLessonsOrdered().length;
    return {
      completedLessonIds,
      completedCount: completedLessonIds.length,
      totalLessons,
      progressPercentage:
        totalLessons > 0 ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0,
      xp,
      streak,
    };
  }, [supabaseProgress, xp, streak]);

  const getLevelProgress = (levelId: string) => {
    const level = levels.find((l) => l.id === levelId);
    if (!level || !progress[levelId]) return 0;

    const completed = progress[levelId].length;
    const total = level.lessons_count;
    return Math.round((completed / total) * 100);
  };

  const isLevelLocked = useCallback(
    (levelId: string) => {
      if (progressStatus !== 'ready') return levelId !== 'beginner';
      if (levelId === 'intermediate') return !isLevelComplete('beginner', isLessonCompleted);
      if (levelId === 'advanced') return !isLevelComplete('intermediate', isLessonCompleted);
      return false;
    },
    [progressStatus, isLessonCompleted]
  );

  const getPrerequisiteInfo = useCallback(
    (levelId: string) => {
      if (progressStatus !== 'ready') return null;
      const prerequisiteMap: Record<string, CourseLevelId> = {
        intermediate: 'beginner',
        advanced: 'intermediate',
      };

      const prereqId = prerequisiteMap[levelId];
      if (!prereqId) return null;

      const prereqLevel = levels.find((l) => l.id === prereqId);
      if (!prereqLevel) return null;

      const coreIds = getCoreLessonIdsForLevel(prereqId);
      const completedCount = coreIds.filter((lessonId) => isLessonCompleted(lessonId)).length;
      const totalLessons = coreIds.length;
      const prereqProgress =
        totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
      const lessonsRemaining = totalLessons - completedCount;

      return {
        title: prereqLevel.title,
        progress: prereqProgress,
        lessonsRemaining,
      };
    },
    [progressStatus, levels, isLessonCompleted]
  );

  const totalCompletedLessons = Object.values(progress).reduce((acc, val) => acc + val.length, 0);
  const totalLessons = catalog.length;
  const globalPercentage =
    totalLessons > 0 ? Math.round((totalCompletedLessons / totalLessons) * 100) : 0;

  const handleLevelSelect = (levelId: string) => {
    navigate(`/education/${levelId}`);
  };

  const handleClaimCertificate = (levelId: string, levelTitle: string) => {
    // Map levelId to variant
    const variant = levelId as 'beginner' | 'intermediate' | 'advanced';
    setActiveCertificate({
      level: levelTitle,
      title: 'Curso de Criptomonedas',
      variant: variant,
    });
  };

  const certificateLevel =
    known && !continueTarget && entitlementsStatus === 'ready'
      ? [ADVANCED_LEVEL, INTERMEDIATE_LEVEL, BEGINNER_LEVEL].find(
          (level) =>
            canAccessLevel(entitlements, level.id) &&
            isLevelComplete(level.id as CourseLevelId, isLessonCompleted)
        )
      : undefined;
  const isDashboard = /^\/education\/?$/.test(location.pathname);

  const levelColors: { [key: string]: 'brand' | 'emerald' | 'gold' } = {
    beginner: 'brand',
    intermediate: 'emerald',
    advanced: 'gold',
  };

  return (
    <div className="classroom pb-20">
      <EducationNavbar
        globalProgress={globalPercentage}
        onOpenProgress={() => setShowProgress(true)}
        onOpenSearch={() => setShowSearch(true)}
        currentView="dashboard"
      />
      <LessonSearch isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <ProgressSheet
        isOpen={showProgress}
        onClose={() => setShowProgress(false)}
        isLessonCompleted={isLessonCompleted}
      />

      {entitlementsStatus === 'ready' && entitlements.courseTier !== 'free' && (
        <div className="desk-wrap flex flex-wrap items-center gap-4 pt-4">
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/30"
            aria-label="Miembro Fundador"
          >
            <Award size={12} className="text-brand-400" aria-hidden="true" />
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-300">
              Fundador
            </span>
          </div>
          {hasCommunityAccess(entitlements) && (
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/30"
              aria-label="Miembro de la Comunidad"
            >
              <Award size={12} className="text-brand-400" aria-hidden="true" />
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-300">
                Comunidad Activa
              </span>
            </div>
          )}

          {hasCommunityAccess(entitlements) && (
            <button
              onClick={() => setShowMentoriaModal(true)}
              className="min-h-11 text-xs font-bold px-3 py-2 rounded-lg border border-brand-500/40 text-brand-400 hover:bg-brand-500/10 transition-colors"
            >
              Pedir Mentoría
            </button>
          )}
        </div>
      )}
      {/* Certificate Modal */}
      {activeCertificate && (
        <Certificate
          studentName={user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Estudiante'}
          courseName={activeCertificate.title}
          level={activeCertificate.level}
          date={new Date().toLocaleDateString('es-CO')}
          variant={activeCertificate.variant}
          onClose={() => setActiveCertificate(null)}
        />
      )}

      <main id="contenido" tabIndex={-1} className="outline-none">
        {isDashboard ? (
          <>
            <header className="desk-wrap desk-intro">
              <h1>{name ? 'Hola, ' + name : 'Tu espacio de aprendizaje'}</h1>
              <a href="#niveles">
                <ListTree size={18} aria-hidden />
                Explorar niveles
              </a>
            </header>
            {entitlementsStatus === 'unknown' && (
              <div className="desk-wrap mb-6">
                <div
                  role="status"
                  className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-navy-900 p-5 sm:flex-row sm:items-center"
                >
                  <p className="text-sm text-navy-200">
                    No pudimos confirmar tu acceso de pago. Puedes seguir con las lecciones
                    gratuitas.
                  </p>
                  <button
                    type="button"
                    onClick={() => void refreshEntitlements()}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 text-brand-400 underline underline-offset-4"
                  >
                    <RefreshCw size={16} aria-hidden="true" />
                    Reintentar
                  </button>
                </div>
              </div>
            )}
            {upgradeHold &&
              entitlementsStatus === 'ready' &&
              courseTierRank(entitlements.courseTier) < upgradeHold.rank && (
                <div className="desk-wrap mb-6">
                  <div
                    role="status"
                    className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-5"
                  >
                    <p className="text-sm text-navy-100 leading-relaxed">
                      El cobro puede haber quedado registrado, pero tu acceso todavía no aparece.
                      Referencia: {upgradeHold.reference}. Escríbenos a{' '}
                      <a
                        href="mailto:soporte@hablemoscripto.io"
                        className="text-brand-400 underline"
                      >
                        soporte@hablemoscripto.io
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

            {(progressStatus === 'loading' || pending) && (
              <p className="desk-wrap min-h-[380px] bg-navy-900 rounded-2xl p-8" role="status">
                Consultando tu avance…
              </p>
            )}
            {stale && (
              <p className="desk-wrap mb-4" role="status">
                Último avance confirmado.{' '}
                <button className="underline min-h-11" onClick={reloadProgress}>
                  Actualizar
                </button>
              </p>
            )}
            {progressStatus === 'error' && (
              <div className="desk-wrap mb-6">
                <div
                  role="status"
                  className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-navy-900 p-5 sm:flex-row sm:items-center"
                >
                  <p className="text-sm text-navy-200">
                    No pudimos cargar tu avance. Inténtalo de nuevo para ver dónde te quedaste.
                  </p>
                  <button
                    type="button"
                    onClick={() => void reloadProgress()}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 text-brand-400 underline underline-offset-4"
                  >
                    <RefreshCw size={16} aria-hidden="true" />
                    Reintentar
                  </button>
                </div>
              </div>
            )}
            {known && !pending && continueTarget && (
              <LearningDesk
                {...continuation}
                completed={isLessonCompleted}
                review={<DailyReviewCard />}
              />
            )}
            {known && !continueTarget && (
              <div className="desk-wrap">
                {certificateLevel && (
                  <section className="current-lesson milestone">
                    <LessonPlate icon={Award} id={0} />
                    <div className="lesson-copy">
                      <p className="desk-eyebrow">Nivel completado</p>
                      <h2>{certificateLevel.title}</h2>
                      <p className="lesson-question">
                        Completaste las{' '}
                        {getCoreLessonIdsForLevel(certificateLevel.id as CourseLevelId).length}{' '}
                        lecciones obligatorias. Tu certificado está listo.
                      </p>
                      <div className="desk-actions">
                        <button
                          className="desk-start"
                          onClick={() =>
                            handleClaimCertificate(certificateLevel.id, certificateLevel.title)
                          }
                        >
                          <Award size={20} aria-hidden />
                          Ver mi certificado
                        </button>
                        <button
                          className="desk-text"
                          onClick={() => handleLevelSelect(certificateLevel.id)}
                        >
                          Repasar el nivel
                        </button>
                      </div>
                    </div>
                  </section>
                )}
                {entitlementsStatus === 'loading' && (
                  <p role="status">Estamos verificando tu acceso…</p>
                )}
                <DailyReviewCard />
              </div>
            )}
            <div id="niveles" tabIndex={-1} className="desk-wrap desk-catalog">
              <h2>Niveles del curso</h2>
              {levels.length === 0 && levelsError ? (
                /* Fetch failed — offer a retry instead of an endless skeleton */
                <div className="text-center max-w-md mx-auto bg-navy-900/50 p-8 rounded-3xl border border-white/10 mt-8">
                  <AlertTriangle
                    size={40}
                    className="mx-auto text-amber-500 mb-4"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-bold text-white mb-2">
                    No pudimos cargar tus niveles
                  </h2>
                  <p className="text-navy-400 mb-6 leading-relaxed">
                    Parece un problema de conexión temporal. Tu progreso está a salvo.
                  </p>
                  <button
                    onClick={() => fetchLevels()}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-400 text-navy-900 font-bold rounded-xl transition-all"
                  >
                    <RefreshCw size={18} aria-hidden="true" /> Reintentar
                  </button>
                </div>
              ) : levels.length === 0 ? (
                /* Skeleton loading state */
                <div className="animate-pulse">
                  <div className="grid lg:grid-cols-3 gap-5 mt-6">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="bg-navy-900 rounded-4xl border border-white/5 overflow-hidden"
                      >
                        {/* Top gradient band */}
                        <div className="h-2 bg-navy-800"></div>
                        <div className="p-8 space-y-6">
                          {/* Level number */}
                          <div className="w-12 h-4 bg-navy-800 rounded"></div>
                          {/* Icon placeholder */}
                          <div className="w-16 h-16 bg-navy-800 rounded-2xl"></div>
                          {/* Title */}
                          <div className="w-3/4 h-8 bg-navy-800 rounded-lg"></div>
                          {/* Subtitle */}
                          <div className="w-1/2 h-5 bg-navy-800/60 rounded"></div>
                          {/* Description lines */}
                          <div className="space-y-3">
                            <div className="w-full h-4 bg-navy-800/40 rounded"></div>
                            <div className="w-5/6 h-4 bg-navy-800/40 rounded"></div>
                          </div>
                          {/* Progress bar */}
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <div className="w-20 h-3 bg-navy-800/50 rounded"></div>
                              <div className="w-10 h-3 bg-navy-800/50 rounded"></div>
                            </div>
                            <div className="w-full h-2 bg-navy-800 rounded-full"></div>
                          </div>
                          {/* Button placeholder */}
                          <div className="w-full h-14 bg-navy-800 rounded-2xl"></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Achievements section skeleton */}
                  <div className="mt-24 border-y border-white/5 py-24">
                    <div className="flex items-center gap-4 mb-12">
                      <div className="w-14 h-14 bg-navy-900 rounded-2xl"></div>
                      <div className="w-48 h-8 bg-navy-900 rounded-lg"></div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className="bg-navy-950 border border-white/5 rounded-2xl p-6 flex flex-col items-center"
                        >
                          <div className="w-16 h-16 bg-navy-900 rounded-2xl mb-4"></div>
                          <div className="w-20 h-4 bg-navy-900/60 rounded mb-2"></div>
                          <div className="w-16 h-3 bg-navy-900/40 rounded"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid lg:grid-cols-3 gap-5 mt-6">
                  {levels.map((level, index) => {
                    const isCompleted =
                      known && isLevelComplete(level.id as CourseLevelId, isLessonCompleted);
                    // Payment gate takes precedence over the progress gate: a free
                    // user can't reach paid levels regardless of progress.
                    // Unknown is not a free account: paid levels stay closed and the
                    // card does not offer another charge.
                    const accessUnknown = entitlementsStatus !== 'ready';
                    const paidAndUnconfirmed = accessUnknown && level.id !== 'beginner';
                    const requiresUpgrade =
                      entitlementsStatus === 'ready' && !canAccessLevel(entitlements, level.id);
                    const isProgressLocked =
                      !requiresUpgrade && !paidAndUnconfirmed && isLevelLocked(level.id);
                    const prereqInfo = isProgressLocked ? getPrerequisiteInfo(level.id) : null;
                    return (
                      <div key={level.id} className="relative flex flex-col">
                        <LevelCard
                          className="h-auto flex-1"
                          progressKnown={known}
                          levelNumber={`0${index + 1}`}
                          title={level.title}
                          subtitle={LOCAL_LEVEL_COPY[level.id]?.subtitle ?? level.subtitle}
                          description={LOCAL_LEVEL_COPY[level.id]?.description ?? level.description}
                          tags={[]} // Tags can be added to the database later
                          lessonCount={level.lessons_count}
                          completedCount={progress[level.id]?.length || 0}
                          progress={getLevelProgress(level.id)}
                          color={levelColors[level.id]}
                          icon={ICONS[level.icon_name] || Shield}
                          isLocked={isProgressLocked || paidAndUnconfirmed}
                          requiresUpgrade={requiresUpgrade}
                          onUpgrade={() => {
                            setSelectedPlan('inversor');
                            setShowPaymentModal(true);
                          }}
                          onAction={() => {
                            if (!isProgressLocked && !requiresUpgrade) handleLevelSelect(level.id);
                          }}
                          prerequisiteTitle={prereqInfo?.title}
                          prerequisiteProgress={prereqInfo?.progress}
                          prerequisiteLessonsRemaining={prereqInfo?.lessonsRemaining}
                        />

                        {isCompleted && (
                          <div className="mt-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <button
                              onClick={() => handleClaimCertificate(level.id, level.title)}
                              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-navy-950 font-black uppercase tracking-widest text-xs rounded-2xl shadow-glow-brand hover:scale-105 transition-all"
                            >
                              <Award size={20} className="text-brand-500" />
                              Reclamar Certificado
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {known && (
              <div className="desk-wrap py-12 border-y border-white/5">
                <h2 className="text-white mb-8 flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-navy-900 border border-white/5">
                    <Trophy size={32} className="text-brand-500" />
                  </div>
                  Tus logros
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
                  {achievementDefinitions.map((def) => {
                    const unlocked = achievements.find((a) => a.id === def.id);
                    const Icon = ACHIEVEMENT_ICONS[def.icon] || Trophy;
                    return (
                      <div
                        key={def.id}
                        className={`relative rounded-2xl px-3 py-5 md:p-6 text-center transition-all duration-500 group ${
                          unlocked
                            ? 'bg-navy-900 border border-brand-500/20 shadow-[0_0_30px_rgba(245,158,11,0.08)]'
                            : 'bg-navy-950 border border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${
                            unlocked
                              ? 'bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg shadow-brand-500/20 rotate-3'
                              : 'bg-navy-900 border border-white/5 grayscale'
                          }`}
                        >
                          {unlocked ? (
                            <Icon size={28} className="text-white" />
                          ) : (
                            <div className="relative">
                              <Icon size={24} className="text-navy-400 opacity-50" />
                              <Lock
                                size={12}
                                className="absolute -bottom-1 -right-1 text-navy-400"
                              />
                            </div>
                          )}
                        </div>
                        <p
                          className={`text-sm font-bold mb-2 ${unlocked ? 'text-white' : 'text-navy-400'}`}
                        >
                          {def.title}
                        </p>
                        {unlocked ? (
                          <div className="inline-block px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-[10px] font-bold">
                            {unlocked.unlockedAt
                              ? new Date(unlocked.unlockedAt).toLocaleDateString('es-CO', {
                                  day: 'numeric',
                                  month: 'short',
                                })
                              : 'Desbloqueado'}
                          </div>
                        ) : (
                          <>
                            <p className="text-sm text-navy-400 leading-snug">{def.description}</p>
                            {def.progress &&
                              (() => {
                                const {
                                  current,
                                  target,
                                  suffix = '',
                                } = def.progress(achievementSnapshot);
                                const capped = Math.min(current, target);
                                return (
                                  <div className="mt-3 space-y-1.5">
                                    <div
                                      className="h-1 bg-navy-800 rounded-full overflow-hidden"
                                      role="progressbar"
                                      aria-valuenow={capped}
                                      aria-valuemin={0}
                                      aria-valuemax={target}
                                      aria-label={`Progreso hacia ${def.title}`}
                                    >
                                      <div
                                        className="h-full bg-brand-500/60 rounded-full transition-all duration-500"
                                        style={{
                                          width: `${target > 0 ? (capped / target) * 100 : 0}%`,
                                        }}
                                      />
                                    </div>
                                    <p className="text-[10px] text-navy-400 font-medium">
                                      {capped}
                                      {suffix === '%' ? '%' : ''} / {target}
                                      {suffix}
                                    </p>
                                  </div>
                                );
                              })()}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {/* Pricing stays off the day-zero classroom. Free users see it after
                they have started (3+ completions) or already hold a paid tier.
                Unlock buttons on locked cards still open PaymentModal. */}
            {entitlementsStatus === 'ready' &&
              entitlements.courseTier !== 'experto' &&
              (entitlements.courseTier !== 'free' || totalCompletedLessons >= 3) && (
                <PricingSection
                  entitlements={entitlements}
                  onSelectPlan={(planId) => {
                    setSelectedPlan(planId);
                    setShowPaymentModal(true);
                  }}
                />
              )}
            <PaymentModal
              isOpen={showPaymentModal && entitlementsStatus === 'ready'}
              onClose={() => setShowPaymentModal(false)}
              planId={selectedPlan || 'inversor'}
              onSuccess={(reference) => {
                const targetRank = selectedPlan === 'experto' ? 2 : 1;
                setShowPaymentModal(false);
                void pollEntitlementsUntilUpgraded(reference, targetRank);
              }}
              onSwitchPlan={setSelectedPlan}
              onOpenMentoria={() => setShowMentoriaModal(true)}
            />

            <MentoriaModal isOpen={showMentoriaModal} onClose={() => setShowMentoriaModal(false)} />

            <div className="container max-w-7xl mx-auto px-6 mt-8 mb-12">
              <div className="bg-navy-900/50 border border-white/5 rounded-xl p-6">
                <p className="text-sm text-navy-400 leading-relaxed">
                  <strong>Aviso Educativo:</strong> Todo el contenido de esta plataforma es
                  exclusivamente educativo y no constituye asesoramiento financiero, de inversión o
                  trading. Las criptomonedas son activos de alto riesgo con volatilidad extrema.
                  Existe riesgo de pérdida total de capital. Siempre realiza tu propia investigación
                  (DYOR).
                </p>
              </div>
            </div>
          </>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
};

export default EducationPage;
