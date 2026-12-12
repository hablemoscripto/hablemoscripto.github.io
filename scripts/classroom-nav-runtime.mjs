/**
 * Exercises shipped courseUtils helpers on the live catalog.
 * Prints HELPERS_OK on success; non-zero exit on failure.
 */
import assert from 'node:assert/strict';
import { mainRouteDescription } from '../components/education/chapters.ts';
import {
  getAllLessonsOrdered,
  courseProgress,
  isOptionalLesson,
  getBeginnerLessonIds,
  getContinueTarget,
  getCoreLessonIdsForLevel,
  getFirstIncompletePrerequisite,
  getSequentialPredecessor,
  getSequentialSuccessor,
  isLevelComplete,
  isSequentiallyLocked,
} from '../utils/courseUtils.ts';

const ordered = getAllLessonsOrdered();
assert.ok(ordered.length >= 5, 'catalog should have at least 5 lessons');

const first = ordered[0];
const second = ordered[1];
const fifth = ordered[4];

const noneDone = () => false;
const onlyFirst = (id) => id === first.id;

assert.equal(getFirstIncompletePrerequisite(first.id, noneDone), null);
assert.equal(isSequentiallyLocked(first.id, noneDone), false);

const blocker = getFirstIncompletePrerequisite(fifth.id, onlyFirst);
assert.ok(blocker);
assert.equal(blocker.id, second.id);

assert.equal(isSequentiallyLocked(fifth.id, onlyFirst), true);
assert.equal(isSequentiallyLocked(second.id, onlyFirst), false);
assert.equal(isSequentiallyLocked(first.id, onlyFirst), false);

const canRead = (id) => !isSequentiallyLocked(id, onlyFirst);
const fromLockedLast = getContinueTarget(fifth.id, onlyFirst, canRead);
assert.ok(fromLockedLast);
assert.equal(fromLockedLast.id, second.id);
assert.equal(fromLockedLast.resuming, false);

const resumeSecond = getContinueTarget(second.id, onlyFirst, canRead);
assert.ok(resumeSecond);
assert.equal(resumeSecond.id, second.id);
assert.equal(resumeSecond.resuming, true);

const paidBlocked = getContinueTarget(fifth.id, onlyFirst, () => false);
assert.equal(paidBlocked, null);

const beginnerIds = getBeginnerLessonIds();
const lastBeginner = beginnerIds[beginnerIds.length - 1];
const beginnerDone = (id) => beginnerIds.includes(id);

assert.equal(isSequentiallyLocked(17, beginnerDone), false);
assert.equal(getFirstIncompletePrerequisite(17, beginnerDone), null);
assert.notEqual(getSequentialPredecessor(17), 13);

const afterBeginner = getContinueTarget(lastBeginner, beginnerDone, () => true);
assert.ok(afterBeginner);
assert.equal(afterBeginner.id, 17);
assert.equal(afterBeginner.resuming, false);

assert.equal(isSequentiallyLocked(14, beginnerDone), true);
assert.equal(isSequentiallyLocked(20, beginnerDone), false);
assert.equal(getSequentialPredecessor(13), lastBeginner);
assert.equal(getSequentialPredecessor(20), lastBeginner);
assert.equal(getSequentialSuccessor(16), null);

const intermediateCore = getCoreLessonIdsForLevel('intermediate');
assert.equal(intermediateCore[intermediateCore.length - 1], 24);
assert.equal(getSequentialSuccessor(24), 34);
assert.equal(getSequentialPredecessor(25), 24);

const through34 = (id) => beginnerDone(id) || intermediateCore.includes(id) || id === 34;
assert.equal(isSequentiallyLocked(28, through34), false);
assert.equal(
  isSequentiallyLocked(25, (id) => beginnerDone(id) || intermediateCore.includes(id)),
  false
);
assert.equal(
  isLevelComplete('intermediate', (id) => beginnerDone(id) || intermediateCore.includes(id)),
  true
);
assert.equal(isLevelComplete('advanced', through34), false);

console.log('HELPERS_OK');

assert.equal(courseProgress(null).main.done, null);
assert.equal(courseProgress(null).level('intermediate').eligible, false);
const mainIds = ordered.filter((l) => !isOptionalLesson(l.id)).map((l) => l.id);
assert.equal(new Set(mainIds).size, 37);
for (const [ids, main, extra] of [
  [[], 0, 0],
  [beginnerIds, 20, 0],
  [mainIds.slice(0, 27), 27, 0],
  [[...mainIds.slice(0, 27), 13, 14, 14, 999], 27, 2],
  [mainIds, 37, 0],
  [ordered.map((l) => l.id), 37, 8],
]) {
  const snapshot = courseProgress((id) => ids.includes(id));
  assert.deepEqual(
    snapshot.levels.map((l) => [l.main.total, l.optional.total]),
    [
      [20, 0],
      [7, 5],
      [10, 3],
    ]
  );
  assert.equal(snapshot.main.done, main);
  assert.equal(snapshot.optional.done, extra);
  assert.equal(snapshot.catalog.done, main + extra);
  assert.equal(snapshot.catalog.complete, main + extra === 45);
  assert.equal(snapshot.level('intermediate').eligible, main >= 27);
  assert.equal(snapshot.level('advanced').eligible, main === 37);
}
assert.equal(courseProgress((id) => id !== 24).level('intermediate').eligible, false);
assert.equal(getSequentialSuccessor(20), null);
assert.equal(getSequentialSuccessor(27), null);
assert.equal(getSequentialPredecessor(27), 26);

for (const level of courseProgress(null).levels) {
  const { total } = level.main;
  const title = level.data.title.replace('Nivel ', '');
  const describe = (done, confirmed = false) =>
    mainRouteDescription(title, { done, total }, confirmed);
  assert.equal(describe(null), `Estas ${total} lecciones forman la ruta principal de ${title}.`);
  assert.equal(
    describe(0),
    `Completa estas ${total} lecciones para obtener tu certificado de ${title}.`
  );
  assert.equal(describe(total - 3), 'Te faltan 3 lecciones para completar la ruta principal.');
  assert.equal(describe(total - 1), 'Te falta 1 lección para completar la ruta principal.');
  assert.equal(describe(total), `Has completado la ruta principal de ${title}.`);
  assert.equal(
    describe(total, true),
    `Has completado la ruta principal de ${title}. Tu certificado está disponible.`
  );
}
assert.equal(
  mainRouteDescription('Prueba', { done: 0, total: 1 }, false),
  'Completa esta lección para obtener tu certificado de Prueba.'
);
