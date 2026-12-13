# Phase 3A · The learning experience

13 December 2026 · Proposal for review · classroom-after-phase-2 · 99077c9

[45-lesson inventory](phase-3a/INVENTORY.md) · [Browser evidence and reproduction](phase-3a/BROWSER.md) · [Research and standards](phase-3a/RESEARCH.md)

**Keep a continuous article. Put the first example within reach, give the reader one meaningful decision to make, and let them leave and return to the thought they were working on.** Prototype the free opening lesson first. Its calculator, historical comparison, counterargument and nine-question assessment already let us test that proposition. Use lesson 2 to test checkpoint recovery separately. No new route, illustration commission, lesson rewrite or grading change is needed to decide whether this direction works.

This report covers the authenticated reader. It records engineering observations and design hypotheses. No participant outcomes or implementation approval are implied. [D12–D17](DESIGN-DECISIONS.md), the [classroom roadmap](REDESIGN-ROADMAP.md), [teaching approach](EDUCATIONAL-PHILOSOPHY.md) and [fact register](FACT-REGISTER.md) remain in force. The earlier [content expansion](CURRICULUM_ROADMAP.md) is a separate workstream.

## What changes the priority

| Priority | Evidence at baseline | Proposed decision and pass condition |
|---|---|---|
| Before extending recovery | [B4](phase-3a/BROWSER.md#reflow-and-interaction-results) reproduced a second account inheriting a checkpoint answer. | Isolate account, lesson, checkpoint and revision. Ignore legacy unowned state. A second user sees an empty exercise and the first user can resume their own eligible attempt. |
| Before visual approval | B1–B2 found off-screen text on IDs 5, 13 and 37, plus enlarged ID 1. The phone tutor visibly covers prose. | Fit all prose, feature headings, values and comparisons. Remove the floating obstruction in the reader. Verify text ranges and screenshots, including focus mode and 200% text. |
| Before claiming reliable return | B3 restored a previous heading after a new reading detour. B5 lost phone focus after help. | Treat active reading, a retained quiz and an open tool separately. Restore the trigger or reading anchor on dismissal. Reopening a lesson without a meaningful attempt lands at the latest deliberate reading place. |
| First design experiment | [Opening](phase-3a/start390.png) shows the example starting at y614 on a 390 × 844 phone. [Focus](phase-3a/focus390.png) starts it at y295 while losing context. | Bring the first paragraph above mid-screen on that fixture at default size with full title, route, duration and outline access. Never truncate required context to meet a pixel target. |
| First learning experiment | 179 graphic placements, two with stateful controls. The longest rendered lesson has only two graphics. | Test prediction and explanation around one existing control. Measure unaided transfer. A higher interaction count alone gives no reason to extend the pattern. |
| Assessment follow-up | [A6 and A8](CLASSROOM-AUDIT.md) remain open. One last section is reused for mistakes and a preview item overlaps assessment. | Label location returns honestly. Only offer targeted review with verified concept mapping. Keep preview and assessment changes in editorial review. |

## The reading sequence to test

### 1 · Arrive with a question

Use the approved soft navy canvas, Outfit heading, Inter body and one amber action at the point of decision. Maintain the global search and progress entry. Replace the second full-width title bar with a compact contextual return and reading controls. Give the actual title one wrapping h1. Keep the opening in the same column as the first paragraph. The current large hero and pre-emptive help create more distance than the mobile font does.

Proposed phone hierarchy, using existing subject matter and provisional interface labels only.

```text
Hablemos Cripto                 Menú
‹ Principiante                Enfoque

Ruta principal · Lección 1
Breve Historia del Dinero
18 min en total       En esta lección ▾

[First section heading]
[Opening example in full]
                         Ayuda de la sección
```

At 320 allow the metadata to wrap. At 390 use 16–20px margins and 18/29px body. Start with 28–32px lesson titles, 22–26px sections and 16px controls. On 768 keep a single column with a constrained measure. At 1440 and 1920 try 600–660px for text and a 240–288px outline alongside when it fits. Measure actual Spanish lines against the [design target](DESIGN-SYSTEM.md#proposed-reading-scale). Allow diagrams a wider track with the caption below. Compare result against the [current opening](phase-3a/start1440.png). Keep the semantic weight of counterarguments comparable to the main text.

Do not add an opening plate to every lesson. The three approved [engravings](PHASE-2-REVIEW.md#the-three-plates) already orient the course. For a later illustration test, draw the two parties and the incompatible wants in the opening exchange, using grain as a visual link. Place it beside or after the relevant paragraph. Ask who needs what and why the exchange fails. Reject it if learners infer a historical claim or if the example is pushed below the fold. Keep labels in HTML, preserve contour and hatching at phone scale, and remove decorative detail first under enlargement.

### 2 · Stay oriented without covering text

Offer one outline with the same order and titles in both layouts. On phones, keep the native disclosure at entry and repeat a small in-flow return to the index at section boundaries. Compare with a compact on-demand control only if people lose the index. On desktop test a persistent rail inside a verified scroll container, with a visible current section, full wrapped labels and an explicit quiz destination. Collapse it when height or zoom cannot accommodate navigation. Avoid two stacked sticky bars. Maintain native links, Back and focused destinations. Section count expresses location only.

Make focus a reversible reading preference. Retain the full title, a compact route and outline control, selected section, educational limits, optional-return context, figures, exercises and quiz. Hide peripheral cards and floating assistance. Switching mode should keep the same visible sentence or figure at the reading line, including after reflow. Keep help available by request from a section. Do not change access, completion, stored attempts or commercial disclosure visibility when showing a commercial link.

### 3 · Make a figure teach

Use the [existing calculator](phase-3a/calc390.png) as the first worked example. Keep the authored default and assumptions intact. The following is a test script for a facilitator, separate from course copy.

1. Ask “Si solo cambia el tiempo, ¿qué esperas que pase?” Let the reader predict before touching the control. No points or forced response.
2. Change one input. Keep its unit, prior value and new result visible together where space allows. Give keyboard and touch users an equivalent small-step action and reset. At high zoom place result after control with a jump back. Announce the settled change.
3. Ask “¿Qué mantuviste igual? ¿Qué no puedes concluir con este ejemplo?” Invite a reason in the learner’s own words. Offer the existing explanation and an authored hint before optional AI. Test another scenario without help.
4. Preserve counterevidence, assumptions, date and a route to the relevant source where approved. Never present a preset as a forecast. At a comparison, pair like attributes and label each side in text. For the candle diagram ask what can be observed versus inferred. No trade, wallet connection or real funds.

Use a static figure for a fixed relationship. Use interaction only when changing something tests a misconception. A checklist illustration is not recorded practice. Keep checkpoints voluntary, short and learner-paced. Avoid forcing a page turn for each concept, adding generic summary cards or awarding XP for scrolling. See the [research synthesis](phase-3a/RESEARCH.md) for supporting evidence and limits.

### 4 · Ask for help and get back

Prioritize an existing definition or explanation near the point of confusion. For the four glossary lessons, test an explicit term button with a compact definition, “Por qué importa” and return to the invoking sentence. Preserve native selection and copying. Keep one section-level Ayuda control reachable without selecting text. On phones remove the launcher over reading content. On desktop test the same action in the margin. Do not make access depend on noticing a hover state.

Offer editable context before sending to CBas. Distinguish the assistant from the author, identify the selected scope, and discourage sharing sensitive information. A question or smaller example is preferable to solving an assessed item. Do not send selected text automatically or add paid bodies to prompts. Preserve a non-AI path when offline, unavailable or declined. Close should restore the invoking section or selection context, with a visible fallback when a tooltip disappears. Test full-screen chat with focus containment and a visible close control above the software keyboard. Defer annotation storage. First see whether learners voluntarily revisit their own paraphrase.

### 5 · Pause, retrieve and continue

Keep the final sequence coherent. End the explanation with takeaways, relevant educational limits and a clear quiz invitation showing the exact integer threshold and unlimited time. Keep referrals visibly optional with disclosure and code together in a secondary resource area separated from the completion action. Test placing them after the learning decision. Preserve a path that works without opening any provider.

On return, distinguish “Volver a la lectura” from “Retomar el quiz · Pregunta 2 de 9”. Keep the attempt intact when reviewing. Display pending, saved and failed states with an explicit retry. A failed save must never award progress or unlock the next lesson. A confirmed pass gets one primary next step. If the level just became eligible preserve certificate access. At branch end return to the optional group and retain “Volver a la ruta principal”. Keep review discoverable on Mi aula while continuation retains priority.

## Implementation audit · source evidence

These are source findings unless linked to a browser case. They explain constraints for a later implementation.

### Reader anatomy and data

[LessonView](../components/LessonView.tsx) combines access, fetching, navigation, recovery, tutor context, outline, lightbox, quiz and milestone UI. [lessonService](../services/lessonService.ts) selects bundled free material or the gated get-lesson-content response, caches eligible paid quiz material locally for review, normalizes questions and referrals and attaches [graphics](../data/lessonInfographics.ts) by lesson ID and exact title. Keep the server boundary and account-scoped review behavior. A cancelled request guard protects route changes. Name changes can detach graphics even when the heading still renders. Use structural validation on the authorized side before editorial changes.

[SectionRenderer](../components/lesson/SectionRenderer.tsx) has six teaching branches. All share an indexed heading convention. The renderer can append a checkpoint by section index. Optional dates are displayed near the heading.

| Type | Current rendering | Design risk or opportunity |
|---|---|---|
| intro | Sanitized Markdown, larger medium text and amber rule | Preserve the concrete opening. Move the generic tutor button away from the heading-to-example gap. |
| main | Sanitized Markdown, optional feature icons, highlight or graphic | Constrain grid children as well as the parent. Provide wrapping for long tokens. Preserve Markdown lists, emphasis and links. |
| comparison | Two stacked or paired sides with positive/negative styling and legacy field fallbacks, or a replacement graphic | Compare by attribute. Avoid a default right/wrong implication for debatable tradeoffs. Preserve labels on stacked values. |
| counterpoint | Dedicated Otra mirada panel, scale icon, anchored heading and smaller Markdown | Keep the distinction between thesis and objection. Give it readable body type and equal opportunity for help. |
| glossary | Definition list with optional relevance text | Strong semantic foundation. Link to first use and make return predictable. |
| takeaways | Dedicated h2 and check-mark list with fallback title | Separate visual checks from saved completion. Use the close to invite recall. |

The [spec renderer](../components/lesson/infographics/spec.tsx) provides comparison, stat cards, icon grid, steps, timeline and checklist. The [custom registry](../components/lesson/infographics/index.ts) handles nine named components. Only eight are used. A matched graphic suppresses ordinary features, highlight and comparison output for the section. A missing custom key can expose fallback material. Verify teaching equivalence before replacing either representation. The [calculator](../components/lesson/infographics/InflationCalculator.tsx) has labeled ranges, presets and a live result. [Candle anatomy](../components/lesson/infographics/CandlestickAnatomy.tsx) combines SVG, direction buttons, component selection and live detail. Expose selected direction programmatically. The [inventory](phase-3a/INVENTORY.md) distinguishes static diagrams from interactive controls. No catalog evidence justifies designing around a video hero or a raster gallery.

The optional image path has a zoom button, responsive WebP candidates, alt fallback, caption and summary. [ImageLightbox](../components/lesson/ImageLightbox.tsx) supports 1–4× zoom, wheel, drag, pinch, plus/minus, Tab containment, Escape and focus return. LessonView and dialog both manipulate body overflow. Verify cleanup under nested overlays and add a keyboard and single-pointer alternative to drag-only panning before expanding usage. Do not flatten interactive text or diagrams into a screenshot to reuse the lightbox.

### Orientation, assistance and progress

- Mobile uses details/summary. Desktop duplicates the links in a sidebar, with no current-item tracking. The main title is the only h1 in normal mode. In focus mode the truncated bar becomes the h1. The normal title still appears twice visually. The preference is stored device-wide in hc_focus_mode. Focus removes the hero, outline, referral block, disclaimer, sidebar and section prompts. It retains selection, quiz, video slot, checkpoint and global assistance. B1–B5 show why using current focus mode as the new default would lose useful context.
- [SelectionTooltip](../components/lesson/SelectionTooltip.tsx) listens across the document, waits 250ms and accepts 3–149 characters. It estimates width and positions differently for coarse pointers. Scope to authorized reading content and dismiss or reposition on scroll. The heading prompt exists for intro, main and comparison only. Both routes prefill [ChatWidget](../components/ChatWidget.tsx) via a window event. Selection uses current lesson context and the excerpt. Section help uses titles alone, so it cannot promise knowledge of that paragraph. Chat has owner-scoped tab history, streaming feedback, retry, clear, Escape, a log and launcher suppression on active quiz or body lock. A full-screen region and launcher-centric dismissal need a distinct phone focus contract.
- [Page progress](../hooks/useScrollProgress.ts) samples document scroll on animation frames. Quiz expansion, outline toggles, zoom and footer height change the denominator and updates wait for scroll. The top strip correctly names page position. The sidebar changes to completion on a pass. Keep position and saved status visibly separate, especially when revisiting. Never derive reading, comprehension or qualification from the strip.
- Preserve **Ruta principal** (37 required, split 20/7/10), **Contenido opcional** (8, split 0/5/3) and **Progreso del catálogo** (45). Respect unavailable and stale progress. [Lesson navigation](../hooks/useLessonNavigation.ts) derives neighbors from [placement](../utils/courseUtils.ts), enabling next for a completed current or already-completed next lesson. Main skips electives. The first elective uses the prior level’s final core prerequisite. Main 24 leads to 34, while 25 begins a branch. Preserve branch-local ordinals and the existing return to the level row. The reader and outline check the immediate predecessor while search and continuation check the chain. Keep the [historical gap decision](REDESIGN-ROADMAP.md#pre-launch-technical-review--inconsistent-prerequisite-history) separate.

### Recovery and state transitions

| Event | Existing behavior | Proposed test or boundary |
|---|---|---|
| Enter lesson | Valid explicit section, then requested quiz or meaningful [draft](../utils/quizDraft.ts), then owner-matched section with matching heading text, otherwise top. Empty question one does not take priority. | Preserve hashes, focus and scroll margins. Explicit links are positional even if a heading changes. Keep existing URLs and test aliases before adopting stable editorial IDs. |
| Read and interrupt | Current heading at the reading line is saved locally with title and lesson. Last accessible lesson is account-specific. No sentence offset. | On a 240-word paragraph test heading restoration against a paragraph anchor. Fall back to heading after edits. Avoid storing raw excerpts or pixel offsets as identity. |
| Review while quiz exists | The reader stops recording while showQuiz or the quiz hash is active. A section jump can leave the quiz mounted. One last valid heading or the first is reused for every Repasa link. | B3 is consistent with this guard. Resume recording on deliberate reading, keep meaningful draft precedence for bare entry, preserve a visible return to the unfinished question and test suppression of the tutor after a detour. |
| Inline practice | [CheckpointQuiz](../components/education/CheckpointQuiz.tsx) renders expanded by default. Hint, selected option, immediate explanation, explicit next and reset are available. Answers, reveal state, index and completion use a tab key based on checkpoint ID. Hints and expansion are local UI state. | B4 requires isolation before broader use. Validate revision, question/option identity and index. Reset mounted state on owner change. Handle unavailable storage in memory. Add expanded state to the header and verify radio arrow behavior and announcements. |
| Final attempt | [Quiz](../components/education/Quiz.tsx) stores revision, index and responses in owner-specific tab storage. It uses raw correct count and rounds 70% upward. Local draft failure and pass persistence failure have different messages. Save success gates milestone UI. | Simulate offline submission, retry without rescoring twice, tab reload during save, changed revision and second account. Check a failed attempt leaves the reading reachable. Keep grading and eligibility unchanged. |
| Access or transport changes | LessonView distinguishes unknown ID, pending access, unconfirmed entitlement, known paywall, progress error, content failure, pending progress, skeleton, missing body and prerequisite lock. Content failure offers retry, support and exit. | Preserve prior confirmed state on stale reads. Ensure pending UI announces activity and avoids a misleading video placeholder. Avoid promising intact access on an unexplained fetch failure. Verify a retry retains the requested destination. Show upgrade only on confirmed insufficient access. |
| Trust and exit | Disclosure, referral labels, code where supplied and protected new-tab links precede the educational disclaimer. IDs 35 and 39 account for all three links. Dates appear on 30 sections. | Keep a plainly labeled commercial boundary. Check disclaimer visibility in focus, contextual dates and source traceability against the fact register. No factual validation or financial claim changes in this audit. |

## Validation plan for the next decision

1. **Repair risks in a separate approved pass.** Reproduce B1–B5 before changes. Require zero inherited responses, lost eligible attempts, obscured essential text or broken explicit destinations. Recheck quiz save failure and retry, invalid revision, both paid tiers, unknown access, stale progress, the 19/24 historical gap and optional endpoints. Keep production bundles free of paid bodies. Run the existing classroom and curriculum suites alongside dedicated reader checks.
2. **Prototype only ID 1 first.** Compare the current page with the compact opening and reachable outline. Keep the same prose and calculator. Test the prediction prompt separately so hierarchy and pedagogy can be evaluated independently. Use ID 2 for interruption, 5 and 37 for reflow, 13 for a paid elective and 45–47 for dense reading. Use authorized local access only. No new gamification or forced checkpoints.
3. **Observe six to eight Spanish-speaking learners in a formative round.** Include newcomers, returning learners and people with some experience across Latin American contexts. Include low-cost Android, iOS, keyboard and magnification users. Arrange dedicated screen-reader sessions. Counterbalance order with comparable tasks to reduce rehearsal. Record consent, viewport, observed difficulty and exact interpretation. Do not collect selected text, AI prompts, financial details or wallet data.
4. **Test independent judgment.** Ask “¿Qué tendrías que hacer para completar esta lección?”, interrupt mid-example, then ask the learner to resume without guidance. Have them predict one change, use the figure, explain the mechanism, distinguish a claim from an objection and identify what the model omits. Ask them to find help, return, start a quiz, review, recover and leave an elective. Ask what was saved and what counts for the certificate. Repeat with a changed scenario after 48 hours without AI.
5. **Decide using observed behavior.** Record first-example visibility, independent recovery to the intended idea, wrong turns, assistance required and accurate saved-state descriptions. Score explanation as 0 for incorrect or absent, 1 for correct direction only, 2 for reasoning with a relevant assumption or limitation. Compare immediate and delayed results separately. Treat any account mix-up, inaccessible task or false completion as a blocker. Rework repeated confusion before expansion. A small round identifies failure modes, it cannot establish population-level retention effects.

The decision for review is whether to prototype the continuous reader with a compact opening, contextual help and one prediction exercise. Keep the broader assessment redesign, synced notes, new illustrations and academic history policy outside that experiment.
