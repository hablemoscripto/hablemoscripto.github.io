# Phase 3B · Editorial reader

13 December 2026 · Founder approved · Corrections verified · Phase 3B complete

**The opening now reaches the mismatch in the trade on the first phone screen.** At 390px the story begins 295px earlier than production and 42px earlier than the approved A prototype. The largest improvement after the opening is the weight given to an opposing argument. Read it next to the passage it questions, then try leaving for the quiz and coming back.

[Open 34 matched comparisons](phase-3b-reader/index.html) · [Decision D20](DESIGN-DECISIONS.md) · [Approved exploration](PHASE-3B-EXPLORATION.md) · [Recovery contract](PHASE-3A1-REVIEW.md#recovery-contract)

The gallery works as a local HTML file with its sibling folders. Select a moment and size, then open either full-size image. All 68 captures use bundled free material and synthetic students. No paid passages are reproduced. The baseline is built locally from the approved reader, without any prototype transformation.

| Before · 390 × 844 | Phase 3B · same learner |
|---|---|
| ![Previous opening](phase-3b-reader/before/open390.jpg) | ![New opening with the example in view](phase-3b-reader/after/open390.jpg) |

![Desktop reading track, engraved barter example and outline](phase-3b-reader/after/open1440.jpg)

## Review sequence

| State | Before | Phase 3B | What to inspect |
|---|---|---|---|
| First visit | [Desktop](phase-3b-reader/before/open1440.jpg) | [Desktop](phase-3b-reader/after/open1440.jpg) | One title, route and time. The side outline leaves with the opening. |
| Narrow phone | [320](phase-3b-reader/before/open320.jpg) | [320](phase-3b-reader/after/open320.jpg) | Grouped duration and full title |
| Tablet | [768](phase-3b-reader/before/open768.jpg) | [768](phase-3b-reader/after/open768.jpg) | A centered column before a second track fits |
| Short landscape | [844](phase-3b-reader/before/open844.jpg) | [844](phase-3b-reader/after/open844.jpg) | Space above the first lines |
| Exchange | [Phone](phase-3b-reader/before/story390.jpg) | [Phone](phase-3b-reader/after/story390.jpg) | The fish and wheat return after the example. The caption names all three goods. |
| Navigation | [Phone](phase-3b-reader/before/outline390.jpg) | [Phone](phase-3b-reader/after/outline390.jpg) | The module and overview now live with the full outline. Escape restores the trigger. |
| Passage return | [Desktop](phase-3b-reader/before/return1440.jpg) | [Desktop](phase-3b-reader/after/return1440.jpg) | Same fourth heading and visible focus |
| Focus | [Desktop](phase-3b-reader/before/focus1440.jpg) | [Desktop](phase-3b-reader/after/focus1440.jpg) | Centered passage and persistent exit |
| Calculator | [Phone](phase-3b-reader/before/calculator390.jpg) | [Phone](phase-3b-reader/after/calculator390.jpg) | Same inputs and result |
| Maximum principal | [200%](phase-3b-reader/before/large320.jpg) | [200%](phase-3b-reader/after/large320.jpg) | The oversized number now fits with all its grouped digits. |
| Otra mirada | [Desktop](phase-3b-reader/before/opposition1440.jpg) | [Desktop](phase-3b-reader/after/opposition1440.jpg) | Check list rhythm, attribution and line length. |
| Assessment boundary | [Phone](phase-3b-reader/before/close390.jpg) | [Phone](phase-3b-reader/after/close390.jpg) | Existing disclaimer, threshold, unlimited time and next destination |
| Reload | [Phone](phase-3b-reader/before/draft390.jpg) | [Phone](phase-3b-reader/after/draft390.jpg) | One answer, question two and reading return |
| Completed review | [Phone](phase-3b-reader/before/completed390.jpg) | [Phone](phase-3b-reader/after/completed390.jpg) | Explicit pass independent of page position |
| Lesson 2 | [Diagram](phase-3b-reader/before/multiplier390.jpg) | [Diagram](phase-3b-reader/after/multiplier390.jpg) | Column headers, decimals and repeated rounds |
| Lesson 2 | [Practice](phase-3b-reader/before/checkpoint390.jpg) | [Practice](phase-3b-reader/after/checkpoint390.jpg) | In-flow checkpoint and first feedback |
| Lesson 5 | [Glossary](phase-3b-reader/before/definition390.jpg) | [Glossary](phase-3b-reader/after/definition390.jpg) | Term, definition and relevance |
| Lesson 7 | [Passage](phase-3b-reader/before/long1440.jpg) | [Passage](phase-3b-reader/after/long1440.jpg) | Longest paragraph in this lesson |

## Composition and costs

Each row measures the same Lesson 1 new-student state. First y is the paragraph’s top in CSS pixels. Median line counts group single-character DOM ranges by rounded top and omit terminal lines in paragraph samples. Emphasis, rounding and the set of supporting paragraphs affect the estimate. The quiz position is the document offset of its collapsed invitation.

| Viewport | First y before → after | Intro width | Median full line | Quiz y |
|---|---:|---:|---:|---:|
| 320 × 844 | 676 → 354 | 268 → 288 | 30 → 30 | 13,350 → 14,335 |
| 390 × 844 | 614 → 319 | 338 → 351 | 39 → 38 | 11,201 → 12,248 |
| 768 × 900 | 822 → 299 | 716 → 642 | 82 → 72 | 7,475 → 7,917 |
| 1440 × 900 | 760 → 358 | 775 → 642 | 89 → 72 | 7,270 → 8,111 |
| 844 × 390 | 822 → 256 | 775 → 642 | 89 → 72 | 7,348 → 7,758 |

The first phone screen at 390 has room for about 17 normal lines instead of seven. The whole lesson takes about 1,047px more scrolling. This is the cost of spacing, more readable opposing views, definitions and the in-flow plate. Retain the continuous article. Test fatigue over 20–30 minutes before adding further material.

- **Continuity.** The desk asks about the terms of exchange. The reader opens with the unchanged example. The module was competing with the first authored heading in A. Moving it into Índice freed a line while retaining the full description. The price is lower module visibility. Keep the curriculum return within reach.
- **Navigation.** [ReaderNavigation](../components/lesson/ReaderNavigation.tsx) renders both outlines from the same ordered data. The global bar scrolls away. The local strip remains, with a current count when space permits. Narrow layouts drop secondary labels. The native dialog supplies location, ordinary anchor links and a direct quiz destination. Feedback and eligible community links remain in the side area or follow the article. Focus hides the rail, moves the article to the center and quiets controls. The mobile effect is deliberately subtle. The desktop track keeps its width. The focus button has an explicit accessible name and an exit symbol. A sticky trigger with an 80px scroll margin originally displaced the passage by 76px. The trigger now has zero margin.
- **Teaching.** [SectionRenderer](../components/lesson/SectionRenderer.tsx) preserves sanitized Markdown and the original graphic lookup. Only explicit counterpoint metadata invokes the open, double-rule treatment. The 18px Inter body and 30.6px line height continue through that argument. Section help follows the worked material. Existing keyboard, selection and classroom tutor paths remain. The calculator uses tabular figures, more range height and a container-dependent result size. The 320px enlarged capture kept $ 27.919.739 on one line. A responsive step changes the nominal result size. Other values, font substitutions and user spacing can still wrap. Verify reading aloud with the unit. No arithmetic or locale changes.
- **Closing.** A single raised invitation follows the disclaimer. Existing quiz actions, question wording, seven-of-nine threshold in Lesson 1, retry logic and onward eligibility remain. Optional returns, disclosures, links and educational limits survive focus. Future 3C work may test a voluntary explanation of what a model leaves out.
- **Recovery.** A first pass allowing any shared quiz viewport overwrote section four with section nine during a jump to the quiz. The final guard keeps the prior bookmark when the quiz owns focus or the heading has passed behind the bar. The exception requires the final heading to be visible at the reading line. In the 768 and 1440 tests the quiz invitation was already visible and the last heading restored on bare entry. A fast jump past the heading can still miss this narrow interval. Explicit links, meaningful drafts and account-owned heading bookmarks retain D19 precedence. Browser Back and the existing reading-return link are the return mechanisms. No sentence offset or multi-lesson history was added.

## Verification

Linux Chromium with local Inter and Outfit, simulated progress and accounts, no live tutor, charges or persistence. The production build and test harness are separate. Catalog geometry uses paid lesson responses in memory through the private runner. No screenshot loop has access to that corpus.

| Check | Result |
|---|---|
| Production build, TypeScript, full ESLint, Node regression | Passed. 12 test files. Browserslist freshness, Node module deprecation and Babel large-file notices were non-blocking. |
| Classroom and curriculum | Passed 320, 390, 768, 1440. Includes interrupted reading, storage denial, unavailable progress, unknown access, optional and main returns, progress and save retry. |
| Dedicated reader | Recovery and assistance passed at 320, 390, 1440. Keyboard and emulated touch, reduced motion, account switch, checkpoint reload, explicit destinations, Back, retained attempts, pending reload and failed-save retry. Section and selection dismissal restored focus. |
| Full catalog | 45 × 5 widths × 2 root sizes, 450 layouts. No reported text/control boundary failure. Widths 320, 390, 768, 1440, 1920, standard and 200%. The same 40 decorative background excesses in IDs 18, 22, 43 and 47 remain. |
| Native zoom | 45 of 45 passed Chromium extension-driven 400% zoom from 1280 × 900 to 320 CSS pixels. |
| Editorial validation | One main h1, index entry, Escape, jump, Back, focus toggle, last heading and reload passed at all five table widths. The sampled heading moved under 2px on both toggles. Spacing overrides including 1.5 line height, 2em paragraph margin, .12em letter and .16em word spacing passed range checks with the index open, then at 200% with the dialog closed. |
| Evidence | Verified both images decoded at each selected width across 34 gallery pairs. Four local fixture links opened with one main h1. |

**Limits.** This is not WCAG certification. [Color and scale checks](DESIGN-SYSTEM.md#editorial-reader--phase-3b) cover principal text, not every inherited graphic or state. Check actual screen reader output, accent and numerical pronunciation, forced colors, phone keyboards, native text selection, physical Android/iOS, other engines, live backend behavior, offline upgrades and slow remote fonts. Only selected exercises were expanded. The private corpus checks cannot assess teaching accuracy or comprehension.

## Performance

| Equivalent production builds | Before | After |
|---|---:|---:|
| LessonView JS gzip | 16.75 kB | 16.68 kB |
| Separate LessonView CSS gzip | — | 2.08 kB |
| Shared index CSS gzip | 18.01 kB | 17.60 kB |
| Service worker precache | 48 entries, 1707.36 KiB | 49 entries, 1709.30 KiB |

A dedicated stylesheet accounts for the extra precache entry. The production output contained no experimental WOFF2 files. Inter and Outfit remain the existing sources. No package or production font dependency was added.

Before the two final corrections, five alternating pairs of fresh 390px contexts used locally intercepted Vite fixtures, with the same providers, headless browser and local fonts. Timings include runner overhead. The first paragraph entered the DOM in 431–722ms before and 416–719ms after. The median font-ready mark was 736ms and 458ms respectively. The two clusters overlap substantially. **No speedup claim.** The median slider dispatch through two animation frames was 30.6ms in both. The outline click through two frames took 32.8ms versus 33.3ms. The new control opens a dialog and the original expands a disclosure. The observed sum of layout-shift entries excluding recent input was 0.448 versus 0.072 in ordinary runs. This whole-page diagnostic includes startup transitions and is not field CLS. A single 800ms delayed-font pair gave 0.448 and 0.099 respectively. Both settled. First readable paint and interaction latency on a physical phone remain unmeasured.

## Reproduction and history

Use the [Phase 2 environment](PHASE-2-REVIEW.md#verification-and-reproduction) with PLAYWRIGHT_CORE, CHROMIUM and CLASSROOM_FONTS. Run from an authorized checkout. The scripts print private temporary directories. Keep generated builds, raw logs and private profiles out of the repository.

```sh
npm run build
node_modules/.bin/tsc --noEmit
npm run lint
node --test scripts/*.test.mjs
node scripts/classroom-browser.mjs
node scripts/classroom-browser.mjs --curriculum
node scripts/classroom-browser.mjs --reader
node scripts/classroom-browser.mjs --reader --scan
node scripts/classroom-browser.mjs --reader --zoom
node scripts/classroom-browser.mjs --reader --editorial
```

For comparisons run the original classroom runner with --reader from the pre-implementation checkpoint. Set READER_BASELINE to that temporary fixture’s dist directory and use the current --reader --editorial command with --before or --benchmark. Only retain the free lesson review images. The prototype substitutions are confined to [the historical runner](../scripts/folio/start.mjs), which now directs reviewers to the tagged checkout. Its local fonts retain their license notices. The production reader does not import that runner.

| Local revision | Purpose |
|---|---|
| 5bf1021 | Approved production baseline |
| 12a7d28 · classroom-before-phase-3b | Annotated checkpoint with approved exploration only. Application source unchanged. |
| afd8a30 | Reader shell, navigation, section presentation and final-heading recovery |
| 0ff4092 | Numerical layout, browser regressions, performance probe and prototype isolation |

### Founder approval and final corrections

The founder approved the compact opening, index, editorial scale, artwork, continuous reading, focus, additional scroll distance and open objections. The following corrections close the independent review. The application CSS and type scale stayed unchanged.

1. **Evidence isolation.** The previous stress test injected spacing rules and doubled the root size. A fragment-only change reused that same document. Reproduction showed 36px prose, 54px leading and 4.32px letter spacing during an ordinary capture. Discard the initial gallery for visual decisions. The [editorial runner](../scripts/editorial-browser.mjs) now completes and closes each capture context before creating a separate browser context for stress and navigation tests. Both builds use the same deterministic free exercise sequence. Before every screenshot it waits for font readiness and asserts loaded Inter, family, weight, root and paragraph size, line height, letter and word spacing and both paragraph margins.
2. **Live location.** Moving rapidly from the objection to the [invitation](phase-3b-reader/after/close390.jpg) previously left 8 / 9 on the strip. The bookmark guard had correctly protected the earlier passage, but the strip used that same state. The toolbar and both outlines now track the live reading line before any bookmark guard. The final passage remains 9 / 9 while the invitation is lower in the viewport. At the assessment itself, [Quiz](phase-3b-reader/after/draft390.jpg) identifies the separate destination without implying a tenth section. Scrolling back updates the display even with a mounted quiz. Explicit destinations still position the reader and the existing saved place still controls the return from an attempt.

All 34 pairs were regenerated and visually checked. The 33 ordinary pairs have 16px roots, 18px prose, normal tracking and zero extra word spacing. Baseline opening leading is 29.25px, weight 500 and margins 24px. The approved opening has 30.6px leading, weight 400 and margins 0 / 18.9px. Only the 320px maximum-principal pair uses a 32px root and 36px prose, with normal spacing and leading of 58.5px and 61.2px respectively. The accessibility stress overrides never enter the gallery.

The new location regression compares the toolbar, both aria-current links and the account-owned bookmark at 320, 390, 768, 1440 and short 844px landscape. It covers incremental and rapid scrolling, backward movement, direct final and quiz destinations, focus, enlargement, reloading, a saved answer, bare resume, Back and deliberate passage return. At compact widths the count remains visually suppressed where space requires, with the current destination available in the index. The original recovery limitations above remain in force.

Use the annotated checkpoints classroom-before-phase-3b and classroom-after-phase-3b to reproduce the application states. The original review commit cc801cd predates these corrections.

Keep [3B.1 through 3F](REDESIGN-ROADMAP.md#reader-priorities) separate. In an editorial pass consider natural paragraph breaks in IDs 7 and 45, shorter conceptual subdivisions around the dense stretches of 47 and a review of the long title and section in 32 and 14. These are reading observations only. Lesson content and educational claims remain unchanged. Use the [formative protocol](PHASE-3B-EXPLORATION.md#formative-protocol) before making learning or retention claims.
