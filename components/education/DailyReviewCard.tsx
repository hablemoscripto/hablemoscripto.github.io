import React from 'react';
import {
  Sparkles,
  CheckCircle,
  AlertCircle,
  Trophy,
  ArrowRight,
  Flame,
  Zap,
  RotateCw,
} from 'lucide-react';
import { useDailyReview } from '../../hooks/useDailyReview';
import { moveRadioFocus } from '../../utils/quizKeyboard';

/**
 * Daily review card — surfaces one question from a completed lesson to
 * trigger the testing effect (Roediger & Karpicke 2006). Shown on
 * /education for users with 3+ completed lessons.
 *
 * This is the cheap daily habit: answering counts toward the streak and
 * awards XP, so the streak is sustainable in one minute a day instead of
 * requiring a full lesson. Up to 3 questions per day, dismissible.
 */
const DailyReviewCard: React.FC = () => {
  const {
    status,
    question,
    selectedIndex,
    isCorrect,
    lessonsToUnlock,
    remainingToday,
    streakAtRisk,
    streak,
    xpPerReview,
    xpAward,
    answer,
    nextQuestion,
    dismissUntilTomorrow,
  } = useDailyReview();

  const [expanded, setExpanded] = React.useState(false);
  if (status === 'hidden') return null;

  // Teaser for users with 1-2 completions: the feature exists, here's how to
  // earn it. Without this the daily loop is invisible exactly when the habit
  // should be forming.
  if (status === 'locked-teaser') {
    return (
      <div className="desk-review">
        <div className="flex items-center gap-3 px-4 py-3 bg-navy-900/60 border border-brand-500/20 rounded-2xl">
          <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-brand-400" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium">Repaso diario: casi desbloqueado</p>
            <p className="text-xs text-navy-400">
              {lessonsToUnlock === 1
                ? 'Completa 1 lección más y cada día te esperará una pregunta rápida para reforzar lo aprendido.'
                : `Completa ${lessonsToUnlock} lecciones más y cada día te esperará una pregunta rápida para reforzar lo aprendido.`}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Compact "already reviewed today" banner
  if (status === 'done-today') {
    return (
      <div className="desk-review">
        <div className="flex items-center gap-3 px-4 py-3 bg-navy-900/60 border border-emerald-500/20 rounded-2xl">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
            <Trophy size={16} className="text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium">
              {streak >= 1
                ? `Repaso listo: racha de ${streak} ${streak === 1 ? 'día' : 'días'} protegida`
                : 'Ya revisaste hoy'}
            </p>
            <p className="text-xs text-navy-400">
              Mañana vuelve otra pregunta para reforzar lo que sabes.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // status is 'idle' or 'answered' — need question
  if (!question) return null;

  return (
    <div className="desk-review">
      <button
        className="review-button"
        type="button"
        aria-expanded={expanded}
        aria-controls="daily-question"
        onClick={() => setExpanded(!expanded)}
      >
        <RotateCw className="text-teal-300 shrink-0" size={22} aria-hidden />
        <span>
          <strong>Repaso opcional</strong>
          <small>1 pregunta · {question.lessonTitle}</small>
        </span>
        <span>
          {expanded ? 'Ocultar' : 'Practicar'}
          <ArrowRight aria-hidden size={16} />
        </span>
      </button>
      <div
        id="daily-question"
        hidden={!expanded}
        className="mt-3 rounded-2xl border border-brand-500/30 bg-gradient-to-br from-brand-500/10 to-brand-500/5 overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 flex items-center gap-3 bg-brand-500/10 border-b border-brand-500/20">
          <div className="w-9 h-9 rounded-lg bg-brand-500/20 flex items-center justify-center shrink-0">
            <Sparkles size={18} className="text-brand-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-wider text-brand-400 font-bold">
              Repaso del día
            </p>
            <p className="text-xs text-navy-400 truncate">
              Una pregunta rápida de{' '}
              <span className="text-navy-200 font-medium">{question.lessonTitle}</span>
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-500/15 text-brand-300 text-xs font-bold shrink-0">
            <Zap size={12} aria-hidden="true" /> +{xpPerReview} XP
          </span>
        </div>

        {/* Streak at risk — the loss-aversion nudge that makes the habit real */}
        {status === 'idle' && streakAtRisk && (
          <div className="px-5 py-2.5 bg-amber-500/10 border-b border-amber-500/20 flex items-center gap-2">
            <Flame size={14} className="text-amber-400 shrink-0" aria-hidden="true" />
            <p className="text-xs text-amber-300">
              Tu racha de{' '}
              <span className="font-bold">
                {streak} {streak === 1 ? 'día' : 'días'}
              </span>{' '}
              también cuenta si practicas con esta pregunta.
            </p>
          </div>
        )}

        {/* Body */}
        <div className="p-5 space-y-4">
          <p className="text-white font-medium leading-relaxed">{question.question}</p>

          {/* Options */}
          <div className="space-y-2" role="radiogroup" aria-label="Opciones de respuesta">
            {question.options.map((opt, optIdx) => {
              const isSelected = selectedIndex === optIdx;
              const isCorrectOption = optIdx === question.correctIndex;
              const submitted = selectedIndex !== null;
              const isTabStop =
                selectedIndex === optIdx || (selectedIndex === null && optIdx === 0);

              let className =
                'w-full p-3 rounded-lg text-left border transition-all flex items-center gap-3 text-sm ';
              if (submitted) {
                if (isCorrectOption) {
                  className += 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400';
                } else if (isSelected) {
                  className += 'bg-red-500/10 border-red-500/50 text-red-400';
                } else {
                  className += 'bg-navy-950 border-navy-800 text-navy-400 opacity-60';
                }
              } else {
                className +=
                  'bg-navy-950 border-navy-800 text-navy-300 hover:border-brand-500/50 hover:bg-navy-900 cursor-pointer';
              }

              return (
                <button
                  key={optIdx}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={submitted ? 0 : isTabStop ? 0 : -1}
                  onKeyDown={(e) =>
                    !submitted &&
                    moveRadioFocus(e, optIdx, question.options.length, (i) => answer(i))
                  }
                  onClick={() => answer(optIdx)}
                  disabled={submitted}
                  className={className}
                >
                  <span
                    className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold shrink-0 ${
                      submitted && isCorrectOption
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : submitted && isSelected
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-navy-800 text-navy-400'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {submitted && isCorrectOption && (
                    <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                  )}
                  {submitted && isSelected && !isCorrectOption && (
                    <AlertCircle size={16} className="text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {status === 'answered' && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg p-3 text-sm animate-in fade-in slide-in-from-top-2 ${
                isCorrect
                  ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300'
                  : 'bg-brand-500/10 border border-brand-500/20 text-brand-300'
              }`}
            >
              <div className="flex items-start gap-2">
                {isCorrect ? (
                  <CheckCircle size={16} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">
                  {question.explanation ||
                    (isCorrect ? 'Correcto.' : 'Casi. Revisa la explicación en la lección.')}
                </span>
              </div>
              {xpAward === 'awarded' ? (
                <p className="mt-2 flex items-center gap-1 text-xs font-bold text-brand-300">
                  <Zap size={12} aria-hidden="true" /> +{xpPerReview} XP
                  {streak >= 1 && (
                    <span className="ml-2 inline-flex items-center gap-1 text-amber-300">
                      <Flame size={12} aria-hidden="true" /> Racha protegida
                    </span>
                  )}
                </p>
              ) : xpAward === 'failed' ? (
                <p className="mt-2 text-xs text-navy-400">
                  Repaso contado. El XP se suma al reconectar.
                </p>
              ) : (
                <p className="mt-2 text-xs text-navy-400">Sincronizando XP...</p>
              )}
            </div>
          )}

          {/* Done state CTA */}
          {status === 'answered' && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <p className="text-xs text-navy-400">
                {remainingToday > 0
                  ? `Puedes repasar ${remainingToday} ${remainingToday === 1 ? 'pregunta más' : 'preguntas más'} hoy.`
                  : 'Mañana te espera otra pregunta.'}
              </p>
              <div className="flex items-center gap-2">
                {remainingToday > 0 && (
                  <button
                    onClick={nextQuestion}
                    className="flex items-center gap-2 px-4 py-2 bg-navy-800 hover:bg-navy-700 text-white text-sm font-bold rounded-lg transition-all active:scale-[0.98]"
                  >
                    <RotateCw size={14} aria-hidden="true" /> Una más
                  </button>
                )}
                <button
                  onClick={dismissUntilTomorrow}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-400 text-navy-950 text-sm font-bold rounded-lg transition-all active:scale-[0.98]"
                >
                  Hasta mañana
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyReviewCard;
