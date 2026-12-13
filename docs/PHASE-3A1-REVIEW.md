# Phase 3A.1 · Reader reliability and recovery

Founder approved · 13 December 2026 · [Approved discovery](PHASE-3A-DISCOVERY.md) · [Detailed baseline](phase-3a/BROWSER.md) · [Roadmap](REDESIGN-ROADMAP.md#reader-priorities)

The annotated checkpoint `classroom-before-phase-3a1` points to 3b325c9. Its application code matches classroom-after-phase-2 at 99077c9. This stage leaves the continuous article, grading, curricular order, entitlements, payments, lesson text, formulas and data model intact. The approved implementation checkpoint is `classroom-after-phase-3a1` at f883b29. The approval record follows in a separate documentation commit.

The founder reviewed the work and reported successful independent reruns of the production build, TypeScript, ESLint, Node regressions, reader browser tests, all 450 responsive layouts and all 45 lessons at native 400% zoom. Phase 3A.1 is complete. The verification limits below remain in effect.

## Reproduced findings and changes

| Case | Reproduced before correction | Local result |
|---|---|---|
| B4 · Identity | Answering the ID 2 checkpoint and loading a second synthetic learner in the same tab left one radio checked for the second account. | Switching providers without navigation or reload shows zero checked answers for the second learner. The first learner recovers one on return and on reload. |
| B3 · Reading detour | Open the quiz from section 4, return, scroll to section 2 and reopen the bare lesson. The reader restored section 8 at 320, 390, 768 and 1440. These are zero-based hash suffixes. | At 320, 390 and 1440 the start action retains section 4. An empty attempt yields to subsequent reading in section 2. After answering and advancing, a further detour to section 3 survives Back, reload and bare entry. Question two resumes and Volver a la lectura reaches section 3. |
| B1 · Narrow layouts | ID 5 feature text reached x630 at 320 and 390. ID 13 reached x324 at 320. ID 37 had comparison text extending to x433 behind a clipped figure. | Long strings participate in grid and flex sizing. The comparison and feature grids can shrink. No measured article text crossed the viewport or checked clipping boundaries in the final scan. |
| B2 · Enlargement | At twice the root font size ID 1 had 17 text nodes outside 320 and two outside 390 in the original article probe. The catalog scan found additional failures including a deposit diagram and candle controls. | Narrow figures adapt to their available width. Labeled stacked values preserve both sides and units. A visual pass also found fragmented calculator labels and an oversized toolbar control. Spacing and wrapping changed without changing the exercise. |
| B5 · Contextual help | A 48px launcher covered phone prose. Selection assistance followed by Escape focused BODY on both phones and the launcher on desktop. | The tutor lives in classroom navigation. Explicit close returns to the section action. Escape returns to the selection's reading element or navigation launcher. The measured page scroll was unchanged during section and selection help. |

### Visual evidence

All retained captures use free content and synthetic students. The same anchor in ID 5 is aligned 120px from the top. The enlarged ID 1 comparison aligns the time slider. Vertical growth is expected when previously inaccessible text wraps.

| View | Before | After |
|---|---|---|
| ID 5 · 320 × 844 | ![Feature cards extending outside the viewport](phase-3a1/before5.png) | ![Complete feature text with wrapped long strings](phase-3a1/after5.png) |
| ID 1 · 390 × 844 | ![Floating launcher over the opening](phase-3a/start390.png) | ![Tutor control in the navigation](phase-3a1/reader390.png) |
| ID 1 · 320 × 844 · 200% root font | ![Adjacent time label and value with floating tutor](phase-3a1/before1.png) | ![Time and value on separate lines](phase-3a1/after1.png) |

## Recovery contract

- [Checkpoint storage](../utils/checkpointDraft.ts) uses a new tab key containing account, lesson, checkpoint and the existing question revision algorithm over the ordered shuffled questions. Changing text, IDs, option order, feedback or grading changes the revision. No question body is added to the key. [The mounted attempt](../components/education/CheckpointQuiz.tsx) has that React key, resetting answer, hint, completion and expansion state together. Restored choices must be in range and form the reachable prefix up to the current question. Feedback derives from answers. Malformed or unowned records are ignored. A blocked write leaves in-memory interactions available. There is no legacy reassignment.
- [LessonView](../components/LessonView.tsx) keeps the final attempt mounted through a detour. A valid explicit section wins, followed by explicit quiz or a meaningful current draft, then a valid saved section with matching heading. Positioning and a quiz in view suppress incidental scroll recording. An explicit section still records directly. The quiz action adds a history entry. A review link continues to represent a location. It does not establish the teaching concept associated with a mistake.
- One latest reading place per account in this browser remains the contract. It can be replaced by reading a different lesson. Checkpoints and final answers live in the current tab. Empty question one does not take over continuation. No cross-device guarantees. A synthetic submission held open through reload retained responses. The following failed save offered retry and the successful retry exposed the certificate action. This verifies client behavior only.
- [Section actions](../components/lesson/SectionRenderer.tsx) provide their originating button. [Selection assistance](../components/lesson/SelectionTooltip.tsx) uses a stable reading element in the article because the chip disappears. Its own activation handles pointer events. There is no clipboard interception. [Chat](../components/ChatWidget.tsx) restores focus after rendering with preventScroll and contains Tab on the phone sheet. Quiz visibility suppresses assistance while the assessment is onscreen. The existing tutor remains available during a reading detour.

## Layout measurements

The comparison used the pre-reflow build at 8a20b43 and the corrected build. The first two commits after discovery concerned state and recovery. Original B1–B5 cases were also reproduced against the unmodified reader. The wider scan counts unique lesson layouts with at least one viewport or nested range issue. A lesson may occur once per width and size. It checks main text, including the collapsed assessment invitation, so these counts have a wider scope than the original paragraph probe.

| CSS width | Before at default size | Before at 200% | After at default size | After at 200% |
|---|---:|---:|---:|---:|
| 320 | 3 | 45 | 0 | 0 |
| 390 | 2 | 44 | 0 | 0 |
| 768 | 0 | 10 | 0 | 0 |
| 1440 | 0 | 4 | 0 | 0 |
| 1920 | 0 | 0 | 0 | 0 |

Each scan loads 20 free and 25 locally authored paid lessons with completed synthetic progress. The [runner](../scripts/reader-browser.mjs) imports the private records in Node, serializes icons and fulfills intercepted lesson requests in memory. Outside requests are blocked. The save test separately uses a two-question synthetic response. A local spot check found none of 25 120-character samples from the longest section content in each paid lesson in production JS. This sampling complements source isolation. It cannot exclude every shared phrase or infographic.

The scan disables animation and transitions for repeatable settled measurements. It checks document width, nested scroll geometry, text ranges against the viewport, article, figure and clipping ancestors, plus control boxes. It skips hidden outlines, screen-reader-only text and intentional truncation outside the article. The 40 residual scroll-width excess cases belong to decorative gradients in fallback comparisons 18, 22, 43 and 47, across ten configurations each. No associated text crossed those boundaries. Browser zoom is separate from text enlargement. An ephemeral test extension sets native Chromium page zoom to 400% from 1280 × 900 and verifies the 320 CSS pixel viewport and 4× device pixel ratio.

## Verification

Tested the final application at f217d63. Chromium 159.0.8154.58 on Linux with local Inter and Outfit. The [classroom runner](../scripts/classroom-browser.mjs) takes PLAYWRIGHT_CORE, CHROMIUM and CLASSROOM_FONTS as in the [Phase 2 environment](PHASE-2-REVIEW.md#verification-and-reproduction). Use a local checkout authorized to read all lesson records. Do not publish the temporary build or browser profile.

| Command | Result |
|---|---|
| `npm run build` | Pass, production bundle and service worker generated |
| `npm run lint` | Pass, full repository configuration |
| `node_modules/.bin/tsc --noEmit` | Pass |
| `node --test scripts/*.test.mjs` | 12 of 12 test files passed including [checkpoint validation](../scripts/checkpoint-draft.test.mjs) |
| `node scripts/classroom-browser.mjs` | Phase 1 passed at 320, 390, 768 and 1440 |
| `node scripts/classroom-browser.mjs --curriculum` | Phase 2 and classroom checks passed at those four widths, including optional return and save retry |
| `node scripts/classroom-browser.mjs --reader` | Recovery and assistance passed at 320, 390 and 1440 with keyboard input, emulated touch and reduced motion |
| `node scripts/classroom-browser.mjs --reader --scan` | 450 of 450 layouts passed at five widths, default and enlarged text |
| `node scripts/classroom-browser.mjs --reader --zoom` | 45 of 45 lessons passed at 400% native zoom |

Non-blocking tool output included a Node module registration deprecation, stale Browserslist data and Babel's large-file formatting notice during lint. Two older structural tests were updated to follow checkpoint persistence in its new helper and the requested removal of the reader exception to navigation docking. The behavioral checks cover both changes.

### Local history

| Commit | Scope |
|---|---|
| 3b325c9 | Approved discovery and annotated before checkpoint |
| 3cc12cd | Checkpoint ownership, validation, mounted reset and draft tests |
| 8a20b43 | Independent reading and attempt recovery, browser harness |
| b701ebf | Shared reflow, diagram layouts, measurement and zoom tests |
| 57256f1 | Navigation tutor, contextual focus return, detours and help tests |
| f217d63 | Follow-up from visual inspection, enlarged labels and toolbar controls |

## Remaining risks and 3B handoff

- Auth, payments, progress and the pending save were simulated. Live login/logout, server authorization, real network interruption, backend duplicate handling, certificate issuance and service-worker upgrades are unverified. Tab storage loss or denial removes durable tab recovery. The revision fingerprint detects ordinary content changes and is not a security boundary.
- This is a section bookmark, with one stored location per learner in the browser. Long paragraphs still resume at the heading. A heading edit can invalidate a saved marker. Explicit ordinal hashes can change meaning after reordering. The geometry guard pauses passive updates when the quiz enters view, including when the tail of the article shares the viewport. Recheck this boundary when changing reading width or moving the assessment.
- The layout sweep covers the default article and collapsed quiz with confirmed synthetic progress. It does not exhaust all expanded exercises, focus states, chat transcripts, titles, languages or interactive values. The toolbar and next/previous summaries still use compact titles. At enlarged text sizes a calculator result can wrap in the middle of a numerical value. All digits remain accessible, but interpretation needs explicit testing in 3B and 3C. Ask learners to read the amount and unit aloud. Preserve meaningful grouping wherever possible while retaining text enlargement and avoiding clipping or unnecessary horizontal scrolling. Respect the existing [design system](DESIGN-SYSTEM.md) in 3B.
- The selection test uses a scripted DOM range, checks the selected length and activates the chip. Native handles, real clipboard behavior, software keyboards, physical touch and keyboards, screen readers, forced colors and other browser engines remain unverified. No AI responses were requested. Include real-device testing before any accessibility claim.
- Prototype lesson 1 with the compact opening, alternate measures and reversible focus. Preserve these recovery and reflow checks. Evaluate long interrupted passages in 45, the density of 47, and the longest headings in 14 and 32. Keep learning outcomes, illustration effectiveness and independent reasoning subject to participant research. A6/A8 and the noncontiguous prerequisite history review remain separate.
