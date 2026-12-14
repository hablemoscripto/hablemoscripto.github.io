import { createJiti } from 'jiti';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const load = createJiti(import.meta.url, { jsx: true, fsCache: false });
const { BEGINNER_LEVEL, INTERMEDIATE_LEVEL, ADVANCED_LEVEL } = load('../data/levels.ts');
const { LESSON_INFOGRAPHICS } = load('../data/lessonInfographics.ts');
const { LESSONS_DATA } = load('../data/courseData.ts');
const { PAID_LESSONS } = load('../data/paidContent.ts');
const { lessonWords, computeLessonMinutes } = load('./lesson-metrics.ts');
const levels = [BEGINNER_LEVEL, INTERMEDIATE_LEVEL, ADVANCED_LEVEL];

// Local Node only. No transformed file cache, browser bundle, data export or network.
const { INFOGRAPHIC_MAP } = load('../components/lesson/infographics/index.ts');
const { InfographicSpecView } = load('../components/lesson/infographics/spec.tsx');
const path = new URL('../docs/phase-3c/graphics.csv', import.meta.url);
const table = readFileSync(path, 'utf8').trim().split(/\r?\n/);
const lessonRows = readFileSync(new URL('lessons.md', path), 'utf8')
  .split(/\r?\n/)
  .filter((line) => /^\| \d+ \|/.test(line));
const codes = {
  iconGrid: 'i',
  steps: 's',
  comparison: 'c',
  statCards: 'd',
  timeline: 't',
  checklist: 'k',
  'inflation-calculator': 'A',
  'gold-vs-fiat-1971': 'B',
  'deposit-multiplier': 'C',
  'salary-illusion': 'D',
  'govt-loves-inflation': 'E',
  'hyperinflation-cases': 'F',
  'cantillon-flow': 'G',
  'candlestick-anatomy': 'H',
};
const header =
  'level,module,position,id,section,renderer,stateful,suppressed,dated,checkpoint,specDigest,role,treatment,reason';
assert.equal(table.shift(), header);
const treatments = 'keep access hierarchy label diagram guide merge defer practice'.split(' ');
const stats = {
  modules: 0,
  lessons: 0,
  words: 0,
  minutes: 0,
  sections: 0,
  images: 0,
  checkpoints: 0,
  items: 0,
  final: 0,
  matches: 0,
  overlaps: 0,
  features: 0,
  highlights: 0,
  comparisons: 0,
  plates: 0,
  interactive: 0,
};
const distribution = {},
  actions = {},
  identifiers = new Set(),
  unique = new Set(),
  custom = new Set();
for (const [l, level] of levels.entries())
  for (const [m, mod] of level.modules.entries()) {
    stats.modules++;
    for (const [p, { id, duration }] of mod.lessons.entries()) {
      const lesson = LESSONS_DATA[id] ?? PAID_LESSONS[id];
      assert.ok(lesson?.id === id && !identifiers.has(id));
      identifiers.add(id);
      const specs = LESSON_INFOGRAPHICS[id] ?? {};
      const matches = new Set();
      const figures = [];
      stats.lessons++;
      stats.words += lessonWords(lesson);
      const min = computeLessonMinutes(lesson);
      assert.equal(min, Number.parseInt(duration));
      stats.minutes += min;
      stats.final += lesson.quiz.questions.length;
      const cps = lesson.checkpointQuizzes ?? [];
      stats.checkpoints += cps.length;
      for (const cp of cps) {
        assert.ok(lesson.sections[cp.sectionIndex]);
        stats.items += cp.questions.length;
      }
      for (const [i, s] of lesson.sections.entries()) {
        stats.sections++;
        if (s.image) stats.images++;
        if (id === 1 && s.type === 'intro') stats.plates++;
        const spec = specs[s.title ?? ''];
        if (!spec) continue;
        assert.ok(!matches.has(s.title), 'repeated section key');
        matches.add(s.title);
        const renderer = spec.kind === 'component' ? spec.key : spec.kind;
        assert.ok(codes[renderer]);
        figures.push(codes[renderer] + (i + 1));

        if (spec.kind === 'component') {
          assert.equal(typeof INFOGRAPHIC_MAP[renderer], 'function');
          custom.add(renderer);
        }
        // Verify one figure per resolved spec. Only inspect counts in memory.
        const node =
          spec.kind === 'component'
            ? createElement(INFOGRAPHIC_MAP[renderer])
            : createElement(InfographicSpecView, { spec });
        const html = renderToStaticMarkup(node);
        assert.equal(html.match(/<figure\b/g)?.length, 1);
        const controls = html.match(/<(input|button|select|textarea)\b/g)?.length ?? 0;
        const stateful = controls > 0;
        if (stateful) console.log({ renderer, controls });
        const serialized = JSON.stringify(spec);
        unique.add(serialized);
        const digest = createHash('sha256').update(serialized).digest('hex').slice(0, 12);
        distribution[renderer] = (distribution[renderer] ?? 0) + 1;
        const flags = [
          s.features?.length ? 'F' : '',
          s.highlight ? 'H' : '',
          s.type === 'comparison' ? 'C' : '',
        ].join('');
        stats.matches++;
        if (flags) stats.overlaps++;
        if (flags.includes('F')) stats.features++;
        if (flags.includes('H')) stats.highlights++;
        if (flags.includes('C')) stats.comparisons++;
        if (stateful) stats.interactive++;
        const metadata = [
          l + 1,
          m + 1,
          p + 1,
          id,
          i + 1,
          renderer,
          +stateful,
          flags || '-',
          +!!s.asOf,
          +cps.some((cp) => cp.sectionIndex === i),
          digest,
        ].join(',');
        const row = table.shift()?.split(',') ?? [];
        assert.equal(row.length, 14);
        assert.equal(
          row.slice(0, 11).join(','),
          metadata,
          'review placement ' + id + '.' + (i + 1)
        );
        const [, role, treatment, reason] = row.slice(-4);
        assert.ok(role && treatments.includes(treatment) && reason);
        actions[treatment] = (actions[treatment] ?? 0) + 1;
      }
      assert.equal(matches.size, Object.keys(specs).length, 'unmatched spec for lesson ' + id);
      const cells =
        lessonRows
          .shift()
          ?.split('|')
          .slice(1, -1)
          .map((v) => v.trim()) ?? [];
      assert.equal(cells.length, 8);
      assert.ok(cells.every(Boolean));
      assert.equal(cells[0], String(id));
      const locations = cps.map((cp) => cp.sectionIndex + 1).join(', ') || '–';
      assert.equal(
        cells[4],
        figures.join(' ') + ' · ' + locations + ' / ' + lesson.quiz.questions.length,
        'check lesson ' + id
      );
    }
  }
assert.equal(table.length, 0);
assert.equal(lessonRows.length, 0);
assert.ok(Object.keys(LESSON_INFOGRAPHICS).every((id) => identifiers.has(Number(id))));
console.log({
  stats,
  distribution,
  actions,
  distinctSpecs: unique.size,
  custom: custom.size,
  registered: Object.keys(INFOGRAPHIC_MAP).length,
});
