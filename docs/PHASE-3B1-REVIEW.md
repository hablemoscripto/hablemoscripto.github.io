# Phase 3B.1 · Reading preferences

14 December 2026 · **Founder approved · Phase 3B.1 complete** · Implementation and evidence reviewed at `d825f4d`

[Open the offline comparison gallery](phase-3b1-reader/index.html) · [Approved exploration](PHASE-3B1-EXPLORATION.md) · [D22](DESIGN-DECISIONS.md#d22--lesson-reading-preferences--14-december-2026) · [Design system](DESIGN-SYSTEM.md#reading-preferences--phase-3b1)

Run `bash scripts/reader-review.sh` from the repository root. Open [the local review](http://127.0.0.1:4382/). The launcher builds real production components with the existing offline classroom providers, local fonts and simulated prior progress. It binds only to loopback. Its five links cover free lessons 1, 2, 5, 7 and the first final quiz. Use browser Back to return to the menu. For a fresh default, use a new browser profile. Focus is independent.

| Noche · Aa | Papel · Editorial |
|---|---|
| [![Default phone controls](phase-3b1-reader/sheet390.jpg)](phase-3b1-reader/sheet1440.jpg) | [![Serif phone preview](phase-3b1-reader/preview390.jpg)](phase-3b1-reader/preview1440.jpg) |

![Papel and the anchored desktop preferences dialog](phase-3b1-reader/preview1440.jpg)

## Review path

1. Compare the [approved opening](phase-3b-reader/after/open390.jpg) and [candidate](phase-3b1-reader/base390.jpg). Choose Aa from the one local strip. Check [Día](phase-3b1-reader/daypanel390.jpg), [Papel](phase-3b1-reader/paper390.jpg) and [serif prose](phase-3b1-reader/serif390.jpg). Close with Escape, the close button or the backdrop.
2. Mid-paragraph in 7, try 150 % and Amplio, then leave and return. Look near the top third for the same phrase after changing settings. Reload still follows the approved section or quiz recovery policy. Try [reset in focus mode](phase-3b1-reader/reset390.jpg) after [this state](phase-3b1-reader/focus390.jpg).
3. Change the calculator in 1 and the checkpoint in 2. Change background and text size, then reset. In the final quiz answer, advance and reload. Return from the quiz to the saved reading section. Presentation preferences may survive sign-out on a shared browser. Academic records remain learner-specific.

## Decisions implemented

- Direct Aa between Índice and Enfoque. The accessible name includes both the visible letters and “Preferencias de lectura”. The modal sits below the local bar on desktop, towards the outline. The bottom sheet keeps the lesson visible where space allows. In short landscape it moves to the side. The page behind it is inert. No extra toolbar row, Apply action or confirmation.
- **Moderna** and **Editorial** describe the visible difference. Technical names add little on a narrow phone. Moderna uses Inter. Editorial previews with a local serif until genuine Source Serif 4 loads. Both upright and italic are variable fonts. Headings retain Outfit. Quantitative controls, tables and diagrams keep established labels. Percentage choices include graduated A samples when there is space. Small viewports and large root text prioritize the percentage. Background choices use swatches, labels, checkmarks and a stronger boundary. Inspection caught a CSS specificity error that made all swatches navy. The gallery now asserts the three computed swatch colors.
- [Reader tokens](../components/lesson/preferences.css) affect only lessons. Retain the 642px narrative constraint, 750px figure track and proportional paragraph spacing. Initial prose is Inter 400, 1.125rem/1.7. Sizes 100, 112, 125 and 150 % give 18, 20.16, 22.5 and 27px at the ordinary root. Normal, Cómodo and Amplio use 1.7, 1.85 and 2. No automatic OS mapping or width controls.
- [Validated settings](../utils/readingPreferences.ts) use the browser profile key `hc_reading_preferences`. Version 1 stores tone, face, size and rhythm only. Missing or unknown versions and malformed JSON default safely. Invalid fields fall back individually. No owner, passage, course or analytics data enters this key. Blocked reads permit lesson access. A failed write or removal leaves a tab-memory override across reader mounts with an inline notice. A reload can restore the last successful disk value. No cross-device sync or live cross-tab updates.
- Restablecer preferencias removes only this key, even on repeated use. `hc_focus_mode`, section bookmarks, other settings, activity and progress remain independent. The production implementation imports no prototype assets from scripts. A separate [licensed local font pair](../public/fonts/source-serif-4-LICENSE.txt) is served from the app.

## Reading continuity

[Passage controller](../components/lesson/passage.ts) · [Dialog](../components/lesson/ReadingPreferences.tsx) · [Live location and persisted place](../components/LessonView.tsx)

Before opening, capture a DOM Range at a character near 42% across the article and the lesser of 135px or 35% down the viewport. Prefer caretPositionFromPoint, then caretRangeFromPoint. The live owning block and its viewport offset provide a fallback. For non-prose, choose a nearby heading, figure, table row, slider or radio in the current figure, quiz or identified lesson section. At the very top allow the opening to stay at the top. No selection is changed. The point exists only in memory for the mounted reader.

Apply tokens in a layout effect and correct only the anchor's displacement. A ResizeObserver can correct secondary shifts for up to eight animation frames. It disconnects on completion, cancellation or cleanup. A settled scroll supplies a fresh point for orientation changes. Older engines coalesce that snapshot after scrolling quiets. There is no timer governing bookmark eligibility. The live outline still updates before a passive write is considered. The corrected scroll coordinate identifies a layout-only change. A different scroll position releases the guard. Wheel, touch, pointer, navigation keys, history, hash, lesson or owner changes cancel pending correction. A late successful font change samples the current passage when the panel is closed. Switching to Inter cancels the pending serif application.

| Observed in Chromium | Result |
|---|---|
| Longest narrative paragraph in 7 at 320, 390, 768, 844 landscape, 1440 and 1920 | ≤0.5px absolute movement through size, theme, spacing, face, close and both focus toggles. Reset ≤1px. Both outlines agreed with the visible ordinal. Bookmark and session data unchanged. |
| 390 × 844 to 844 × 390 | Within 1.5px of the original character, including prior changes and reset |
| Slider with a 420ms delayed font plus large type, spacing and theme | 0.44px movement. Same input node and amount. |
| Answered checkpoint across reset | 0.09px movement. Choice survived reload and followed the correct account. |
| Held font request | Scroll, switch back, explicit section jump, Back, failed request and quiz answer passed. The post-scroll sample moved 0px when the font arrived. |
| Active final quiz | Saved answer remained through reset. Returning to question 2 after size change and reload passed. |

The anchor estimates attention. It cannot identify the exact word a learner was looking at. Extreme scroll limits, a disappearing node or very late third-party layout changes can constrain correction. The finite observation avoids continually moving the student back. Sentence-level resume is deliberately absent.

## Educational and accessibility review

| Area | Evaluation |
|---|---|
| [Engraving](phase-3b1-reader/plate390.jpg), [counterargument](phase-3b1-reader/opposition1440.jpg), [glossary](phase-3b1-reader/glossary390.jpg) | Keep the original colored engraving against navy. The caption and definition text adapt to page ink. Keep emphasized lists and the cool double-rule distinction. Links stay underlined. |
| [Comparison rows](phase-3b1-reader/table390.jpg), [banking diagram](phase-3b1-reader/diagram1440.jpg), [calculator](phase-3b1-reader/calculator390.jpg) | Dark teaching surfaces preserve existing unit, amount and color relationships. The pictured comparison is a responsive grid. Generic table rules preserve ink and numeric roles. No authored native-table screenshot was manufactured. |
| [Correct](phase-3b1-reader/checkpoint390.jpg), [incorrect](phase-3b1-reader/error390.jpg), [invitation and lock](phase-3b1-reader/invite390.jpg), [draft](phase-3b1-reader/draft390.jpg), [storage warning](phase-3b1-reader/warning390.jpg) | Existing quiz interactions and feedback stay on navy. The next destination uses themed disabled ink and a lock. Recovery tests include pending, failed and retried saves. Loading and access-error views outside the reader keep the existing classroom theme. Tutor entry and return still pass. |
| [320px](phase-3b1-reader/narrow320.jpg), [200% text](phase-3b1-reader/largepanel320.jpg), [large currency](phase-3b1-reader/large320.jpg), [landscape](phase-3b1-reader/landscape844.jpg), [400% zoom](phase-3b1-reader/zoom320.jpg) | At 200% root text with maximum serif settings, narrative reaches 54px with 108px line boxes. Options wrap vertically. The dialog scrolls with safe-area padding. Native 400% used the browser extension API at 1280 × 900, verified 320 CSS pixels and pixel ratio 4. |

Solid foreground contrast against the page, in Noche / Día / Papel order, is 15.38 / 14.07 / 11.81 for prose, 10.61 / 6.76 / 6.17 for secondary copy and 11.32 / 6.92 / 6.94 for accents. Radio borders against the panel are 4.52 / 3.98 / 4.49. Cool focus outlines against the panel are 11.64 / 7.58 / 7.48. These are token calculations, not an assertion about every gradient, inactive state or translucent overlay.

Native dialog, fieldsets, legends, checked controls, status region, Escape, close, focus return, background focus exclusion, arrow selection and keyboard reachability were exercised. Touch targets in the mobile settings probe were at least 44 × 44 CSS pixels. Browser probes covered reduced motion, forced colors, text spacing overrides and keyboard focus through reset under stress. The four groups require no software keyboard. No speech recognition, real screen reader, physical keyboard, phone safe-area, virtual keyboard or participant evaluation was conducted. No automated conformance claim.

For a future 3C review, inspect inactive distractor legibility, spoken monetary quantities, dense diagram legends and comparison headers. Check assessment feedback on hardware before considering new light surfaces. The current phase leaves the interactions and content intact.

## Performance

The production LessonView chunk went from 61.10 to 68.05 kB JS (16.68 to 19.24 kB gzip) and 6.62 to 14.01 kB CSS (2.08 to 3.76 kB gzip). Both service workers report 49 precache entries. The new worker excludes the optional fonts from installation and uses a cache-first runtime rule. The production manifest contains neither optional font URL. The licensed Latin variable assets are 50,936 bytes upright and 51,576 bytes italic. They are fetched together to avoid a second italic layout shift. The worker itself was inspected in the build. The classroom fixture does not simulate an installed offline PWA.

Two alternating cold fixture benchmarks, ten ordinary runs per build at 390px, gave the following medians. Runs clustered in separate timing bands. Treat the differences as local noise.

| Measurement | 8d4b47e | Candidate during refinement |
|---|---:|---:|
| First narrative DOM | 549 ms | 540 ms |
| Fonts ready | 585 ms | 569 ms |
| Observed layout shift sum | 0.072 | 0.072 |
| Slider through two frames | 32.3 ms | 32.4 ms |
| Index through two frames | 33.3 ms | 33.3 ms |

An 800ms artificial font delay gave 0.099 shift for both builds. These comparisons exercised default Inter. The final preference run measured at most 11.5ms from change event to the next frame's layout in the long-paragraph probe. This excludes complete paint and network time.

In the final local server smoke test, opening Aa transferred zero optional fonts. The first selection took 15.7ms to set the serif attribute. Reselection in the same document took 3.2ms. Returning learners start the font pair in parallel with lesson data. On both cold and cached profile visits the first measured lesson appearance was Papel. The cold probe sampled Inter on the first frame before serif application. The cached probe sampled Source Serif 4 immediately with zero further font transfer. This deliberately permits readable fallback during a slow cold load. Failed loads retain Inter and show a message in settings. No device or network speed guarantees follow from localhost timings.

## Verification and reproduction

The local annotated tag `classroom-before-phase-3b1` points to the deployed source `8d4b47e`. Commit `619b88b` preserves the historical exploration. Run the old lab only at that revision. Its temporary 450ms suppression is absent from production. The current launcher and tests use the actual new components. No private lesson text is emitted by the catalog checks. The offline gallery references only free material, including the approved 3B captures.

- Production build, TypeScript, full ESLint, Node discovery (15 passing entries) and direct preference model tests passed. Existing browser data freshness and tool deprecation notices remain.
- Phase 1 classroom and Phase 2 curriculum passed at 320, 390, 768 and 1440px. Reader recovery and assistance passed at 320, 390 and 1440px. Editorial and location regressions passed at 320, 390, 768, 844 landscape and 1440px.
- One early editorial run initiated a second scroll while Back was still positioning the previous section. The test now requires focused heading, correct offset and saved destination before the second scroll. The original last-section bookmark assertion remains. Fast intentional navigation is tested separately.
- All 45 lessons passed default reflow at five widths and two root sizes (450 layouts), native 400% zoom and 135 further theme layouts. The theme scan uses Día/Inter at 390, Papel/serif maximum at 320 and Noche/serif maximum at 1440. The default scanner also reports 40 nested scroll-size excesses in IDs 18, 22, 43 and 47. These are existing clipped decorative circles on comparison cards. Text and control range checks passed. The dedicated preference suite passed 40 additional geometry checks.
- The reference rebuild matched the approved opening JPEGs byte for byte at 320, 390 and 1440. Decoded pixels from row 128 down matched the candidate in all three cases. The strip has a fourth action and retains its original height. Before each ordinary or enlarged capture the fixture asserts loaded faces, computed family, root and body size, prose size, weight, leading, letter and word spacing, paragraph margin, active appearance, panel state and checked values. Stress contexts are separate from ordinary evidence. The [gallery](phase-3b1-reader/index.html) contains 24 selectable comparisons. The smoke test decodes both viewport sets.

Run from the repository root with installed dependencies, Chromium and Playwright Core. The wrapper detects local binaries and the existing offline classroom fonts. Override CHROMIUM and PLAYWRIGHT_CORE when needed. Use the same environment for direct classroom commands.

```sh
npm run build
npx tsc --noEmit
npm run lint
node --test
node --test --test-isolation=none scripts/reading-preferences.test.mjs
CLASSROOM_FONTS="$PWD/scripts/folio" node scripts/classroom-browser.mjs
CLASSROOM_FONTS="$PWD/scripts/folio" node scripts/classroom-browser.mjs --curriculum
bash scripts/reader-review.sh --reader
bash scripts/reader-review.sh --editorial
bash scripts/reader-review.sh --scan
bash scripts/reader-review.sh --zoom
bash scripts/reader-review.sh --themes
bash scripts/reader-review.sh --preferences
bash scripts/reader-review.sh --intent
bash scripts/reader-review.sh --smoke
```

The preferences command regenerates the gallery JPEGs. To benchmark, build the baseline classroom harness at the annotated checkpoint and set READER_BASELINE to the printed temporary directory's dist subdirectory. Run `bash scripts/reader-review.sh --editorial --benchmark`. Do not publish classroom fixtures.

## Founder approval and release boundary

The founder approved the visual design, interaction model, technical architecture and measured performance tradeoffs, including the brief Inter fallback while the optional upright and italic Source Serif 4 files load. The independent reviewer inspected the implementation and rendered evidence, reran the production build, TypeScript, full ESLint, all 15 Node entries and the deliberate navigation, pending font, quiz, account and storage browser checks. The review identified no material release blocker.

The approved experience uses direct Aa access, an anchored desktop panel, a mobile bottom sheet and immediate preview. Noche, Moderna (Inter), 100 % and Normal remain the defaults. Día and Papel, Editorial (Source Serif 4), 112 %, 125 %, 150 %, Cómodo and Amplio are optional. Preserve the passage through reflow and retain navy teaching and assessment surfaces. Instant reset affects only the four browser-profile presentation choices. Focus remains independent. Academic progress, reading bookmarks, quiz drafts and checkpoint activity retain their account boundaries.

The annotated checkpoints are `classroom-before-phase-3b1` at `8d4b47e` and `classroom-after-phase-3b1` at the closing documentation commit. Desktop width customization, automatic system appearance and cross-device preference synchronization remain deferred.

Physical-device, screen-reader, voice-control, real-world performance and participant evaluation remain open. On particularly short phones, record how many lines of the current passage remain visible above the open sheet with browser chrome, safe areas and enlarged text. Check whether learners can judge the live preview and return to the passage without losing their place. See the [Phase 3C handoff](REDESIGN-ROADMAP.md#phase-3c-handoff).
