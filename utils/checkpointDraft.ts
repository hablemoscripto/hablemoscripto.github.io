import type { CheckpointQuestion } from '../components/education/CheckpointQuiz';
import { quizRevision } from './quizDraft.ts';

export interface CheckpointDraft {
  answers: Record<string, number>;
  currentQuestionIndex: number;
  completed: boolean;
}

// Hash the actual shuffled order as well as prompts, feedback and grading.
// Legacy records have neither ownership nor a verifiable option order.
export function checkpointKey(
  owner: string | undefined,
  lesson: number | undefined,
  id: string,
  questions: CheckpointQuestion[]
) {
  if (!owner || !Number.isInteger(lesson) || !id) return undefined;
  return 'hc_checkpoint_v2:' + JSON.stringify([owner, lesson, id, quizRevision(questions)]);
}

export function readCheckpoint(
  key: string | undefined,
  questions: CheckpointQuestion[]
): CheckpointDraft {
  const empty = { answers: {}, currentQuestionIndex: 0, completed: false };
  if (!key) return empty;
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return empty;
    const { answers, currentQuestionIndex: index, completed } = JSON.parse(raw);
    if (
      !answers ||
      typeof answers !== 'object' ||
      Array.isArray(answers) ||
      typeof completed !== 'boolean' ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= questions.length ||
      (completed && index !== questions.length - 1)
    )
      return empty;
    // Only a contiguous prefix can have feedback. The current item may be unanswered.
    const count = Object.keys(answers).length;
    if (count < index || count > index + 1 || (completed && count !== questions.length))
      return empty;
    for (const q of questions.slice(0, count)) {
      const choice = answers[q.id];
      if (
        !Object.hasOwn(answers, q.id) ||
        !Number.isInteger(choice) ||
        choice < 0 ||
        choice >= q.options.length
      )
        return empty;
    }
    return { answers, currentQuestionIndex: index, completed };
  } catch {
    return empty;
  }
}

export function saveCheckpoint(key: string | undefined, draft: CheckpointDraft) {
  if (!key) return;
  try {
    if (Object.keys(draft.answers).length === 0) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(draft));
  } catch {
    // In-memory feedback remains available even when storage is disabled.
  }
}
