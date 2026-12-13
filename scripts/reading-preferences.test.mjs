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
