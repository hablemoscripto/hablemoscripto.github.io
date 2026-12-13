import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkpointKey, readCheckpoint, saveCheckpoint } from '../utils/checkpointDraft.ts';

const q = {
  id: 'a',
  question: 'Color',
  options: ['Azul', 'Verde'],
  correctAnswer: 0,
  explanation: 'Ejemplo',
};
const questions = [q, { ...q, id: 'b' }];
const empty = { answers: {}, currentQuestionIndex: 0, completed: false };
const draft = { ...empty, answers: { a: 0 }, currentQuestionIndex: 1 };
const key = checkpointKey('one', 2, 'cp', questions);

test('checkpoint reload requires owner, lesson, checkpoint and ordered revision', () => {
  const data = new Map([['hc_checkpoint_cp', JSON.stringify(draft)]]);
  globalThis.sessionStorage = {
    getItem: (k) => data.get(k),
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
  assert.deepEqual(readCheckpoint(key, questions), empty);
  saveCheckpoint(key, draft);
  assert.deepEqual(readCheckpoint(key, questions), draft);
  for (const other of [
    checkpointKey('two', 2, 'cp', questions),
    checkpointKey('one', 3, 'cp', questions),
    checkpointKey('one', 2, 'other', questions),
    checkpointKey(undefined, 2, 'cp', questions),
    ...[
      { id: 'z' },
      { question: 'Otra' },
      { correctAnswer: 1 },
      { options: ['Verde', 'Azul'] },
      { options: ['Azul', 'Otro'] },
    ].map((edit) => checkpointKey('one', 2, 'cp', [{ ...q, ...edit }, questions[1]])),
  ])
    assert.deepEqual(readCheckpoint(other, questions), empty);
  saveCheckpoint(key, empty);
  assert.equal(data.has(key), false);
});

test('reject corrupted or impossible checkpoint transitions and tolerate denied storage', () => {
  for (const edit of [
    { currentQuestionIndex: -1 },
    { currentQuestionIndex: 2 },
    { currentQuestionIndex: 0.5 },
    { answers: { z: 0 } },
    { answers: { b: 0 } },
    { answers: [] },
    { answers: { a: 2 } },
    { answers: { a: -1 } },
    { answers: { a: '1' } },
    { completed: true },
    { completed: 1 },
  ]) {
    globalThis.sessionStorage = { getItem: () => JSON.stringify({ ...draft, ...edit }) };
    assert.deepEqual(readCheckpoint(key, questions), empty);
  }
  globalThis.sessionStorage = { getItem: () => '{bad' };
  assert.deepEqual(readCheckpoint(key, questions), empty);
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    get() {
      throw new Error('denied');
    },
  });
  assert.deepEqual(readCheckpoint(key, questions), empty);
  saveCheckpoint(key, draft);
});
