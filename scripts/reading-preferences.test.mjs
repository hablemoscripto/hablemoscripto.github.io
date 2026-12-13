import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parsePreferences, defaults } from '../utils/readingPreferences.ts';
test('reading settings reject unknown schemas, discard unrelated keys and validate each field', () => {
  for (const raw of [null, '{', 'null', 'false', '{}', '{"version":2,"face":"serif"}'])
    assert.deepEqual(parsePreferences(raw), defaults);
  assert.deepEqual(
    parsePreferences(
      JSON.stringify({
        version: 1,
        tone: 'paper',
        face: 'serif',
        size: 150,
        rhythm: 'wide',
        measure: 2,
        owner: 'x',
      })
    ),
    { ...defaults, tone: 'paper', face: 'serif', size: 150, rhythm: 'wide' }
  );
  assert.deepEqual(
    parsePreferences(
      JSON.stringify({ version: 1, tone: 'system', size: '150', rhythm: 1, face: 'serif' })
    ),
    { ...defaults, face: 'serif' }
  );
});
test('optional fonts stay out of installation precache', () => {
  assert.match(readFileSync('vite.config.ts', 'utf8'), /globIgnores:.*source-serif/);
});

test('failed writes and resets last through remounts and never touch unrelated records', async () => {
  const { readPreferences, savePreferences } = await import('../utils/readingPreferences.ts');
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const memory = new Map([
    ['hc_focus_mode', '1'],
    ['hc_lesson_place:sample', 'untouched'],
  ]);
  const choice = { ...defaults, tone: 'paper', size: 125 };
  let blocked = true;
  const storage = {
    getItem: (k) => memory.get(k),
    setItem(k, v) {
      if (blocked) throw new Error('denied');
      memory.set(k, v);
    },
    removeItem(k) {
      if (blocked) throw new Error('denied');
      memory.delete(k);
    },
  };
  try {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
    assert.equal(savePreferences(choice, false), false);
    assert.deepEqual(readPreferences(), choice);
    assert.equal(savePreferences(defaults, true), false);
    assert.deepEqual(readPreferences(), defaults);
    blocked = false;
    assert.equal(savePreferences(choice, false), true);
    assert.deepEqual(readPreferences(), choice);
    for (let i = 0; i < 2; i++) assert.equal(savePreferences(defaults, true), true);
    assert.deepEqual(
      [...memory],
      [
        ['hc_focus_mode', '1'],
        ['hc_lesson_place:sample', 'untouched'],
      ]
    );
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  }
});
