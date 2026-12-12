import { useEffect, useState } from 'react';
import {
  getAllLessonsOrdered,
  getContinueTarget,
  isSequentiallyLocked,
} from '../utils/courseUtils';
import { readLessonPlace, type LessonPlace } from '../utils/lessonPlace';
import { hasDraft, meaningful, quizKey, readDraft } from '../utils/quizDraft';

interface Recovery {
  key: string;
  place?: LessonPlace;
  quiz?: { number: number; total: number; answered: number };
}

// Only retrieve a lesson body when there's local work to validate. Paid
// content must pass the same permission and prerequisite checks as reading.
export function useContinuation(
  owner: string | undefined,
  ready: boolean,
  completed: (id: number) => boolean,
  accessible: (id: number) => boolean
) {
  const [verified, setVerified] = useState<Recovery>();
  const lessons = getAllLessonsOrdered();
  const eligible = (id: number) => accessible(id) && !isSequentiallyLocked(id, completed);
  const candidate =
    ready &&
    owner &&
    lessons.find(({ id }) => !completed(id) && eligible(id) && hasDraft(quizKey(owner, id)));
  const place = readLessonPlace(owner);
  let last: number | null = null;
  try {
    last = Number(localStorage.getItem('last_lesson_id:' + owner)) || null;
  } catch {
    /* optional */
  }
  const target = ready
    ? getContinueTarget(candidate ? candidate.id : last, completed, eligible)
    : null;
  const id = target?.id;
  const key = id && (candidate || place?.lessonId === id) ? quizKey(owner, id) : undefined;
  useEffect(() => {
    if (!key || !id) return;
    let cancelled = false;
    const result: Recovery = { key };
    import('../services/lessonService')
      .then((m) => m.fetchLessonById(id))
      .then((lesson) => {
        if (!lesson) return;
        const saved = readLessonPlace(owner);
        const title =
          saved?.lessonId === id && lesson.sections[Number(saved.sectionId.slice(8))]?.title;
        if (saved && title && title.trim() === saved.sectionTitle) result.place = saved;
        const questions = lesson.quiz?.questions || [];
        const draft = readDraft(key, questions);
        if (draft && meaningful(draft))
          result.quiz = {
            number: draft.index + 1,
            total: questions.length,
            answered: Object.keys(draft.answers).length,
          };
      })
      .catch(() => {
        /* Keep the ordinary lesson link so the reader can retry. */
      })
      .finally(() => {
        if (!cancelled) setVerified(result);
      });
    return () => {
      cancelled = true;
    };
  }, [key, id, owner]);
  const recovery = key && verified?.key === key ? verified : null;
  return {
    target,
    pending: !!key && !recovery,
    quiz: recovery?.quiz,
    place: recovery?.place,
    lesson: lessons.find((item) => item.id === id),
  };
}
