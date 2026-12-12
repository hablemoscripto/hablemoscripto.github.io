import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quizKey, quizRevision, readDraft, meaningful, hasDraft } from '../utils/quizDraft.ts';
import { writeLessonPlace, readLessonPlace } from '../utils/lessonPlace.ts';

test('quiz and section recovery are scoped to the account and current content', () => {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  globalThis.window = { localStorage: storage };
  globalThis.sessionStorage = storage;
  const place = { lessonId: 1, sectionId: 'seccion-2', sectionTitle: 'El dinero' };
  writeLessonPlace(place, 'a');
  assert.deepEqual(readLessonPlace('a'), place);
  assert.equal(readLessonPlace('b'), null);
  const key = quizKey('a', 1);
  const questions = [
    { id: 'one', type: 'multiple-choice', options: ['a', 'b'] },
    { id: 'two', type: 'true-false' },
  ];
  const save = (answers, index) =>
    storage.setItem(key, JSON.stringify({ answers, index, revision: quizRevision(questions) }));
  save({}, 0);
  assert.equal(hasDraft(key), false);
  save({}, 1);
  assert.equal(meaningful(readDraft(key, questions)), true);
  save({ one: 0, two: false }, 1);
  assert.deepEqual(readDraft(key, questions), { answers: { one: 0, two: false }, index: 1 });
  assert.equal(readDraft(quizKey('b', 1), questions), null);
  assert.equal(readDraft(key, questions.toReversed()), null);
  save({ one: 3 }, 0);
  assert.equal(meaningful(readDraft(key, questions)), false);
  save({}, 4);
  assert.equal(readDraft(key, questions), null);
  storage.setItem(key, '{');
  assert.equal(readDraft(key, questions), null);
});
