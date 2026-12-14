# Classroom audit · 12 December 2026

[Brief](PRODUCT-VISION.md) · [Next experiment](CLASSROOM-STRATEGY.md) · [Roadmap](REDESIGN-ROADMAP.md)

**Start with recovery.** The first-time student already has a clear action. When that same person returns, three different pieces of information can disagree about where they are. Preserve the course and practice tools. Make the last meaningful activity easy to recover and distinguish missing data from an empty account.

## Evidence and limits

Baseline `0d8b39f`. Two types of evidence appear below. **Observed** means rendered in local Chromium with synthetic data. **Source** means code inspection or a deterministic example. Priorities and potential learner reactions are design judgments. There are no student analytics or participant results here.

An isolated Vite build used the real routes, level catalog, lesson data, quiz and components. Local fixtures supplied a free learner, zero XP and streak, zero or three completed lessons, and level rows derived from the catalog. Progress error and unknown access were simulated separately. The browser served files locally, blocked external requests and disabled service workers. Remote fonts could fall back. XP values and catalog descriptions in these captures are fixture values. Measurements include the actual review question sampled in each run. Do not interpret the size comparisons as controlled performance tests.

Checked at 320 × 844, 390 × 844 and 1440 × 900 with reduced motion. Visited dashboard, beginner outline, first lesson, locked lesson 4, intermediate paywall, search, focus mode and quiz reload. Signed-in navigation used synthetic view data. Live signup, account switching, paid content, checkout, chat responses, delivery of analytics, real devices, screen readers and production performance remain unverified. No production data was read or changed.

| [First visit, desktop](classroom-evidence/new1440.png) | [First visit, mobile](classroom-evidence/new390.png) | [Return, mobile](classroom-evidence/review320.png) |
|---|---|---|
| ![Dashboard with a first lesson invitation above the course catalog](classroom-evidence/new1440.png) | <img src="classroom-evidence/new390.png" alt="First lesson button and course outline" width="176"> | <img src="classroom-evidence/review320.png" alt="An expanded review question uses the first screen" width="144"> |

## Findings in priority order

### A1 · Quiz recovery · High · Observed

Open lesson 1 without a hash, start the quiz, select an answer, advance to question two and reload the same tab. The quiz restored one answer and question 2 of 9. The [viewport showed the lesson introduction](classroom-evidence/draft390.png). The quiz heading was approximately 10,983 CSS pixels below the top of that viewport at 390px, 12,929 at 320px and 7,469 on desktop. A student could reasonably conclude the attempt disappeared.

[LessonView](../components/LessonView.tsx) opens the draft but the scroll effect looks for a URL fragment or reading section. [Quiz](../components/education/Quiz.tsx) stores its own tab-local draft. **Acceptance** — on reload land at the restored question with context, or offer a visible one-action return. Preserve intentional section links. Test the existing landing link ending in `#quiz`, a stale draft and a fresh tab separately. Never promise cross-device draft restoration.

### A2 · Failed progress looks like zero · High · Observed and source

In the [failed progress view](classroom-evidence/progress390.png) the message reassures the learner and offers a retry. The header simultaneously reports zero lessons and the beginner card shows 0%. A cold failure does not establish either number. [EducationPage](../components/EducationPage.tsx) also loads the lesson-to-level mapping separately. A failed mapping can leave a stale or empty aggregate even when individual completions are known. The latter branch needs a dedicated test.

**Acceptance** — show unavailable counts as “Sin confirmar”, preserve known values with a freshness label, suppress earned-status claims and avoid suggesting a restart. Retry restores a consistent header, level cards and [progress sheet](../components/ui/ProgressSheet.tsx) without losing place. Keep unconfirmed payment access separate from failed progress.

### A3 · Optional practice competes with continuation · High · Observed

At three completions the expanded daily question came before the next lesson. The label “Siguiente lección” started at y=862 on a [320px phone](classroom-evidence/review320.png), y=756 at 390px and y=582 on desktop. The first viewport was 844px tall on both phones. Wording and question length change the result. At 390px the dashboard grew from 4,882px for a new learner to 7,363px in the second return capture. Pricing also appears for the free account at this stage.

**Acceptance** — show a reachable continuation action before review at both phone sizes. Keep review discoverable as an optional one-question task. Compare review uptake and next-lesson starts together. Do not optimize total page length in isolation.

### A4 · Time and progress labels · Medium · Observed and source

The first dashboard estimates about 15 minutes. The outline and [reader](classroom-evidence/lesson390.png) say 18. A returning section can carry the full lesson duration without a qualifier. [useScrollProgress](../hooks/useScrollProgress.ts) measures document position including the quiz and footer. The UI calls this “leído”. Expanding the quiz changes the denominator.

**Acceptance** — source the onboarding estimate from [levels](../data/levels.ts), label it “18 min en total” on return, and distinguish page position, saved quiz completion and required course progress. Test after opening the quiz and changing orientation.

### A5 · Certificate and progress use different totals · Medium · Source

[Course rules](../utils/courseUtils.ts) use required lessons for eligibility. The [catalog](../data/levels.ts) contains 20 required beginner lessons, 7 required and 5 optional intermediate lessons, and 10 required and 3 optional advanced lessons. The dashboard and progress sheet count all lessons. A learner completing the seven required intermediate lessons can qualify for the certificate with a 58% catalog indicator. Finishing the 37 required lessons leaves overall catalog coverage at 82%.

**Acceptance** — show “Ruta completada · 7 de 7” and “Opcionales · 0 de 5” together. Keep catalog coverage available and label its denominator. Verify the optional branches, prerequisites and certificate together before changing any rules.

### A6 · The review link can point at the wrong idea · Medium · Source

[LessonView](../components/LessonView.tsx) computes a single review section from the saved place or first outline item. [Quiz](../components/education/Quiz.tsx) reuses it for different missed items. The explanations are useful. The link can send two unrelated mistakes to the same section.

**Acceptance** — map two lesson-one items to stable concept references and test both destinations. Where the mapping is absent, offer “Volver al resumen”. A review detour must preserve the attempt.

### A7 · Reading, search and support · Medium · Observed

The mobile beginner outline repeats the level name in three places. The sticky lesson title, introduction and collapsed outline delay the opening example. Focus mode brings the example forward. On [mobile search](classroom-evidence/search390.png), the premium and lock indicators crowd duration text for a long Bitcoin result. The floating tutor occupies the lower-right text area in the [reader](classroom-evidence/lesson390.png). Check whether it hides actionable content during scrolling.

**Acceptance** — keep a single page heading, wrap metadata onto its own line and verify long titles, focus mode, tutor placement and return focus using a keyboard and touch. Preserve the [specific prerequisite link](classroom-evidence/lock390.png), which correctly offered lesson one when lesson four was blocked.

### A8 · Preview and graded assessment share the first item · Medium · Source

[Intro question](../data/introQuestion.ts) is used in both the [public exercise](../components/LessonPreview.tsx) and [graded lesson](../data/courseData.ts). The public explanation already names the answer. The repeat can build confidence, but success on that item provides weak evidence of transfer. Test an equivalent scenario with different actors before changing the pass rule.

### A9 · Commercial readiness · Verify before paid launch

The local intermediate paywall described the paid route and COP price. Public and authenticated plans use [shared benefit copy](../services/paymentService.ts). Confirm the actual private welcome process, future community availability, response time and refund operations with CBas. Retain the pending-payment hold and unknown-access retry. Test a confirmed purchase and a delayed confirmation only in a test environment. This review establishes no operational availability.

## Preserve and verify

- Keep the direct first lesson, Ctrl+K search, section help, optional focus mode, explicit prerequisite action and quiz save retry. Search for “Bitcoin” and compare a next, locked and paid result.
- Keep the existing 70% pass rule while evaluating feedback. Nine items require seven correct. Test six, seven and a failed save after seven. Check one completion and one credit after retry.
- Test two accounts using the same browser. Inspect reading position, quiz drafts and review history separately. [Reading place](../utils/lessonPlace.ts) and tab drafts have different lifetimes. Shared-device behavior is an open check.
- Audit editorial claims separately with the [fact register](FACT-REGISTER.md). A text check cannot verify a market claim.

## Regression checks run

The offline run of `node --test scripts/*.test.mjs` reported 7 passing files of 10. Two wrappers invoked `npx vite-node` and failed in offline mode with an uncached registry request. Running the cached executable directly on [navigation](../scripts/classroom-nav-runtime.mjs) and [reading place](../scripts/classroom-session-runtime.mjs) produced `HELPERS_OK` and `PLACE_OK`. Make the test runner reproducible from project dependencies in a separate tooling change.

The [landing assertions](../scripts/landing-conversion-anchors.test.mjs) still expect the old hero, course card labels and component wiring. Three of six assertions failed. Replace obsolete expectations with tests of the preview, enrollment destination and paid plan handoff. The editorial summary from `vite-node scripts/content-audit.ts --scope=all --summary` reported the correct answer as longest in 10 of 270 cases. Treat this as one editorial heuristic.

### Phase 1 follow-up · 2026-12-12

Reused the isolated 0d8b39f Chromium fixture at 320, 390 and 1440px. Open lesson 1, start the quiz, inspect the draft, answer the first item, advance, then navigate to /education in the same tab with zero completions. Opening alone wrote an empty answer map and index 0 at every width. The dashboard named the last reading section at 320 and showed just the title and duration at the other widths. None named question two. One run per width cannot establish a viewport cause. With three completions the next label began at y=784, 756 and 582 respectively. Review content varies.

Source check — lessonPlace uses one browser key and LessonView keys tab drafts by lesson ID. Neither key establishes account ownership. Verify account switching before surfacing any saved content. No live accounts or participant sessions were used.

### Phase 1 verification · 2026-12-12

The [matched browser comparison](PHASE-1-REVIEW.md) supersedes the A1–A4 baseline observations for the local implementation. Recovery and progress logic landed in 1500e3d, the visual prototype in 3976b5a and interaction refinements in a09d7ef. The old lesson-to-level query was removed. The dashboard groups confirmed lesson IDs using the local navigation catalog. The regression runner now uses installed Vite for TS modules. Landing checks follow the shipped preview, quiz hash and paid plan handoff. All 11 Node test files passed in the recorded environment. These are synthetic engineering checks. The learner exit test remains open.

### Phase 2 discovery · 2026-12-12

[Current screenshots, source findings and proposed tests](PHASE-2-DISCOVERY.md) reproduce A5 and A7 at the approved Phase 1 checkpoint. The level and search also expose remaining A2 cases during unconfirmed progress. This is synthetic evidence. No implementation or participant study has taken place.

### Phase 2 implementation verification · Local review

[Rendered review and limits](PHASE-2-REVIEW.md) cover A5 and the curriculum and search portions of A7. The level view and search now handle the A2 cold-failure case. Preserve the previous evidence above as a baseline. Reader density, focus mode and reader tutor placement remain Phase 3 topics. A6 and A8 remain assessment and editorial work. The [Phase 1 migration limits](REDESIGN-ROADMAP.md#phase-1-release-and-migration) still apply.

### A7 · Reader follow-up · Phase 3B

[Matched review](PHASE-3B-REVIEW.md) at 5bf1021 and the local direction approved in D20. The opening paragraph moved from y614 to y319 on a 390px phone. At 1440px the intro measure changed from 775 to 642px. Moving the module into the index and placing help after the explanation reduced entry cost. The larger counterpoint and new teaching figure increased total scroll. Verify whether people find the module, help and objection unaided.

An early focus toggle displaced the passage by 76px when the browser tried to honor a scroll margin on a sticky button. The final toggle stayed within two pixels in the tested views. A broad bookmark exception also recorded the last heading on a direct quiz jump. The narrower implementation checks that the final heading is still visible at the reading line. The earlier A6 and A8 assessment findings and long-paragraph return limitations remain open.

### Phase 3B final review · A7

The [corrected gallery and navigation tests](PHASE-3B-REVIEW.md#founder-approval-and-final-corrections) supersede the initial visual evidence. A hash change cannot be used as a reset between spacing stress and ordinary captures. Check both outline destinations and the saved place on opposite sides of the assessment boundary. A rapid jump may legitimately leave an earlier bookmark while the last section or Quiz is current.

### Phase 3B.1 · Reading preferences

[Review, accessibility matrix and commands](PHASE-3B1-REVIEW.md) · [Offline comparisons](phase-3b1-reader/index.html)

Preserve the A7 distinction between a live section, saved passage and explicit destination. After Back, verify the destination has focus, has reached its reading line and owns the bookmark before issuing another test scroll. Native focus can occur before positioning finishes. Keep a separate race test for deliberate navigation while a font is pending.

Isolate enlargement, spacing, forced colors and native zoom from ordinary comparisons. Assert active radio values, computed theme and actual prose face, weight, size, line height, root and body size, spacing and font readiness before capture. Reset changes the rendered face to Inter even when the downloaded serif remains in the browser's font set. Test blocked storage and account changes independently. Retain hardware, voice control and assistive technology checks as open work.

Founder approved Phase 3B.1 with the documented limits. On particularly short physical phones, measure how much of the active passage remains visible above the open sheet at ordinary and enlarged text sizes. Include browser controls and safe areas. Screen-reader, voice-control, field performance and participant checks remain open.

## Phase 3C.0 and 3C.1 · 14 December 2026

[Founder approval D23](DESIGN-DECISIONS.md#d23) · Independent strategy and inventory review included execution of the [local validator](../scripts/phase3c-graphics.mjs) and confirmed the counts at 248eccf. Ten modules, 45 lessons, 411 sections, 83,850 authored words, 863 estimated minutes, 12 single-item checkpoints and 336 final items. The [placement ledger](phase-3c/graphics.csv) counts 171 shared-template placements and eight bespoke placements including two with teaching controls. The engraved barter plate is additional. No learner outcomes or deployed protected records were verified.

**Content preservation requirement.** 164 of 179 mapped figures suppress authored material. Apply the [comparison method](phase-3c/graphics.md#content-preservation) before any replacement or material redesign. Eleven checkpoints follow mapped sections. Preserve the current sentence, graphic, checkpoint and quiz boundaries in testing. The [revised protocol](phase-3c/study.md) removes the repeated numerical answer from the delayed case. Financial and editorial [review items](phase-3c/integrity.md) remain open. This closure records research only.

### Phase 3C.2A and 3C.2B · 14 December 2026

[Founder approval D24](DESIGN-DECISIONS.md#d24) closes the isolated exploration. The [390px Papel Editorial comparison](phase-3c2/refinement.md) measures 3,461px current, 5,422px first proposal and 3,490px refined. The refinement is 35.6% shorter than the proposal and about 0.8% taller than current. Excluding the unusually tall original property grid leaves a 19.5% increase across the other five. Evaluate reading distance within actual lessons before any migration. These six observations cannot predict the 171 shared placements or establish learning outcomes. [Holds and handoff](phase-3c2/closure.md).
