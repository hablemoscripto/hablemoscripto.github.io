import type { Question } from '../components/education/types';

export type QuizAnswer = number | boolean | number[] | string | null | undefined;
export interface QuizDraft {
  answers: Record<string, QuizAnswer>;
  index: number;
}

export function quizKey(owner: string | undefined, id: number) {
  return owner && Number.isInteger(id) ? `hc_quiz_draft:${owner}:${id}` : undefined;
}

// Question IDs alone don't detect edited or reordered options. Keep a compact
// content revision in the tab, never a copy of the question bank.
export function quizRevision(questions: readonly unknown[]) {
  let hash = 2166136261;
  for (const char of JSON.stringify(questions)) {
    hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  }
  return hash >>> 0;
}

function valid(q: Question, value: unknown) {
  const inRange = (n: number, size: number) => Number.isInteger(n) && n >= 0 && n < size;
  switch (q.type) {
    case 'true-false':
      return typeof value === 'boolean';
    case 'fill-blank':
      return typeof value === 'string' && !!value.trim();
    case 'multiple-choice':
      return typeof value === 'number' && inRange(value, q.options.length);
    case 'multiple-select':
    case 'ordering': {
      const size = q.type === 'ordering' ? q.items.length : q.options.length;
      return (
        Array.isArray(value) &&
        value.length > 0 &&
        new Set(value).size === value.length &&
        value.every((n) => inRange(n, size)) &&
        (q.type !== 'ordering' || value.length === size)
      );
    }
  }
}

export function hasDraft(key?: string) {
  try {
    if (!key) return false;
    const raw = sessionStorage.getItem(key);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed?.index > 0 || Object.keys(parsed?.answers || {}).length > 0;
  } catch {
    return false;
  }
}

export function readDraft(key: string | undefined, questions: Question[]): QuizDraft | null {
  if (!key) return null;
  try {
    const data = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (
      data?.revision !== quizRevision(questions) ||
      !Number.isInteger(data.index) ||
      !questions[data.index] ||
      !data.answers ||
      typeof data.answers !== 'object'
    )
      return null;
    const answers: QuizDraft['answers'] = {};
    for (const q of questions) {
      if (valid(q, data.answers[q.id])) answers[q.id] = data.answers[q.id];
    }
    return { answers, index: data.index };
  } catch {
    return null;
  }
}

export function meaningful(draft: QuizDraft | null) {
  return !!draft && (draft.index > 0 || Object.keys(draft.answers).length > 0);
}
