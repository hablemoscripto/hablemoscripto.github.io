import { useCallback, useEffect, useMemo, useState } from 'react';
import { useProgress } from '../contexts/ProgressContext';
import { useGamification } from '../contexts/GamificationContext';
import { useAuth } from '../contexts/AuthContext';
import { getAllLessonsOrdered } from '../utils/courseUtils';
import {
  loadReviewState,
  logReviewActivity,
  MAX_REVIEWS_PER_DAY,
  pickReviewQuestion,
  recordReviewAnswer,
  REVIEW_XP,
  saveReviewState,
  todayISO,
  type ReviewQuestion,
  type ReviewState,
} from '../services/dailyReviewService';

export type ReviewStatus = 'hidden' | 'locked-teaser' | 'idle' | 'answered' | 'done-today';

interface UseDailyReviewResult {
  status: ReviewStatus;
  question: ReviewQuestion | null;
  selectedIndex: number | null;
  isCorrect: boolean | null;
  // Lessons still needed to unlock the daily review (only meaningful in
  // 'locked-teaser').
  lessonsToUnlock: number;
  // Questions the user can still answer today (drives the "una más" button).
  remainingToday: number;
  // True when the user has a streak that dies today unless they review or
  // complete a lesson before midnight.
  streakAtRisk: boolean;
  streak: number;
  xpPerReview: number;
  xpAward: 'pending' | 'awarded' | 'failed';
  answer: (index: number) => void;
  nextQuestion: () => void;
  dismissUntilTomorrow: () => void;
}

/**
 * Provides the state machine for the daily review card.
 *
 * - `hidden`        — brand-new user (0 completions); nothing to tease yet
 * - `locked-teaser` — 1-2 completions; compact banner announcing the feature
 * - `idle`          — card shown, waiting for an answer
 * - `answered`      — feedback shown; user may pick "una más" (up to
 *                     MAX_REVIEWS_PER_DAY) or stop
 * - `done-today`    — compact banner state until midnight local time
 *
 * Answering a review is a first-class habit action: it awards REVIEW_XP,
 * logs to daily_review_activity (which qualifies the day for the streak),
 * and refreshes the streak so the navbar chip updates immediately.
 *
 * Persists state to localStorage so refreshing the page keeps the user in
 * the `done-today` state for the rest of the calendar day.
 */
export function useDailyReview(): UseDailyReviewResult {
  const { progress, loading } = useProgress();
  const { streak, addXp, xp, refreshStreak, checkAchievements } = useGamification();
  const { user } = useAuth();
  const owner = user?.id ?? 'guest';
  const [reviewState, setReviewState] = useState<ReviewState>(() => loadReviewState(owner));
  const [dismissed, setDismissed] = useState(() => {
    const initial = loadReviewState(owner);
    return initial.dismissedDate === todayISO();
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [xpAward, setXpAward] = useState<'pending' | 'awarded' | 'failed'>('pending');
  // True while the user is actively reviewing this visit — keeps the card in
  // question mode after the first answer flips "already done today" on.
  const [sessionActive, setSessionActive] = useState(false);

  const completions = useMemo(
    () =>
      progress
        .filter((p) => p.completed)
        .map((p) => ({
          lessonId: p.lessonId,
          // Legacy rows may lack completed_at; fall back so they still enter the pool.
          completedAt: p.completedAt || '1970-01-01T00:00:00.000Z',
        })),
    [progress]
  );

  const today = todayISO();
  const alreadyDone = reviewState.lastDate === today && reviewState.countToday > 0;
  const remainingToday =
    reviewState.lastDate === today
      ? Math.max(0, MAX_REVIEWS_PER_DAY - reviewState.countToday)
      : MAX_REVIEWS_PER_DAY;

  // Whether the card should currently offer a question. A finished-for-today
  // user only re-enters question mode within an active session (the "una más"
  // flow) — on a fresh page load they see the done-today banner.
  const eligible =
    !loading &&
    completions.length >= 3 &&
    !dismissed &&
    (!alreadyDone || sessionActive) &&
    remainingToday >= 0;

  // Freeze the picked question for the session. pickReviewQuestion is random AND
  // excludes reviewState.lastQuestionId, so re-deriving it after answer() writes
  // lastQuestionId would swap in a different question under the answered-state UI.
  const [picked, setPicked] = useState<ReviewQuestion | null>(null);
  useEffect(() => {
    if (eligible && !picked) {
      setPicked(pickReviewQuestion(completions, reviewState, owner));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eligible, picked, completions]);

  const question = eligible ? picked : null;

  // A completion today also protects the streak — only warn when NOTHING
  // qualifying has happened yet today.
  const completedLessonToday = useMemo(
    () => completions.some((c) => todayISO(new Date(c.completedAt)) === today),
    [completions, today]
  );
  const streakAtRisk = streak >= 1 && !completedLessonToday && !alreadyDone;

  const answer = useCallback(
    (index: number) => {
      if (!question || selectedIndex !== null) return;
      const correct = index === question.correctIndex;
      setSelectedIndex(index);
      setIsCorrect(correct);
      setXpAward('pending');
      setSessionActive(true);

      const nextState: ReviewState = {
        lastDate: today,
        lastQuestionId: question.questionId,
        countToday: reviewState.lastDate === today ? reviewState.countToday + 1 : 1,
        dismissedDate: null,
      };
      setReviewState(nextState);
      saveReviewState(nextState, owner);
      recordReviewAnswer(question.questionId, correct, owner);

      if (user) {
        // Persist the activity first; only award XP after the server confirms
        // so the navbar XP chip never lies about an unsynced review.
        void logReviewActivity(user.id, question.questionId, correct).then(async (logged) => {
          if (!logged) {
            setXpAward('failed');
            return;
          }
          addXp(REVIEW_XP);
          setXpAward('awarded');
          const freshStreak = await refreshStreak();
          const completedCount = completions.length;
          const totalLessons = getAllLessonsOrdered().length;
          const activityDates = [
            ...completions.map((c) => todayISO(new Date(c.completedAt))),
            today,
          ];
          checkAchievements({
            completedLessonIds: completions.map((c) => c.lessonId),
            completedCount,
            totalLessons,
            progressPercentage:
              totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0,
            xp: xp + REVIEW_XP,
            streak: freshStreak,
            completions: completions.map((c) => ({
              lessonId: c.lessonId,
              completedAt: c.completedAt,
            })),
            activityDates,
          });
        });
      } else {
        addXp(REVIEW_XP);
        setXpAward('awarded');
      }
    },
    [
      question,
      selectedIndex,
      today,
      reviewState,
      user,
      owner,
      addXp,
      refreshStreak,
      checkAchievements,
      completions,
      xp,
    ]
  );

  // "Una más" — swap in a fresh question (the just-answered one is excluded
  // via lastQuestionId and the recently-seen window).
  const nextQuestion = useCallback(() => {
    if (remainingToday <= 0) return;
    const next = pickReviewQuestion(completions, reviewState, owner);
    if (!next) return;
    setSelectedIndex(null);
    setIsCorrect(null);
    setXpAward('pending');
    setPicked(next);
  }, [remainingToday, completions, reviewState, owner]);

  const dismissUntilTomorrow = useCallback(() => {
    const nextState: ReviewState = {
      lastDate: today,
      lastQuestionId: reviewState.lastQuestionId,
      countToday: reviewState.lastDate === today ? reviewState.countToday : 0,
      dismissedDate: today,
    };
    setReviewState(nextState);
    saveReviewState(nextState, owner);
    setDismissed(true);
    setSessionActive(false);
    setSelectedIndex(null);
    setIsCorrect(null);
  }, [today, reviewState, owner]);

  const status: ReviewStatus = useMemo(() => {
    if (loading) return 'hidden';
    if (completions.length === 0) return 'hidden';
    if (completions.length < 3) return 'locked-teaser';
    if (selectedIndex !== null) return 'answered';
    if (question) return 'idle';
    if (alreadyDone || dismissed) return 'done-today';
    return 'hidden';
  }, [loading, completions.length, alreadyDone, dismissed, selectedIndex, question]);

  return {
    status,
    question,
    selectedIndex,
    isCorrect,
    lessonsToUnlock: Math.max(0, 3 - completions.length),
    remainingToday,
    streakAtRisk,
    streak,
    xpPerReview: REVIEW_XP,
    xpAward,
    answer,
    nextQuestion,
    dismissUntilTomorrow,
  };
}
