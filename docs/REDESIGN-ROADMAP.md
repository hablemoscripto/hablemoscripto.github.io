# Classroom redesign roadmap

Read the [brief](PRODUCT-VISION.md) and [audit](CLASSROOM-AUDIT.md) first. The work below is sequenced by learner dependency. Phases 0–2, discovery 3A, reader reliability 3A.1, the editorial reader 3B, preferences 3B.1 and the isolated work through 3C.3 are complete. Research and implementation require separate decisions.

| Order | Deliverable | Exit test |
|---|---|---|
| 0 · Discovery completed | Current journey, evidence gaps, research and design direction | Every priority has evidence, an owner role and a way to evaluate it |
| 1 · First visit and return · approved | Shipped dashboard and restored quiz, including failed progress and unknown access (A1–A4) | A novice starts the right lesson unaided and recovers the current question after reload without seeing a false zero |
| 2 · Navigation and progress · [founder approved](PHASE-2-REVIEW.md) | Level outline, required and optional paths, search, prerequisites, completion and certificate states | A learner can explain why a level is complete while optional lessons remain |
| 3 · Lesson reader | One representative free lesson with section navigation, interruption recovery and one interactive visual | Learner can leave mid-section, resume and explain the visual on a phone |
| 4 · Assessment | Checkpoint, final quiz, draft, failed save, retry and next lesson | Wrong answers lead to targeted review. Retrying a save preserves answers and awards credit once |
| 5 · Return and retention | Progress-sheet visual refinement, review, achievements and reminder hierarchy | A returning learner can distinguish a review from the next lesson and apply a concept to a new example |
| 6 · Paid journey | Plan comparison, purchase handoff, pending confirmation, already-owned plan and support | Test purchases in a test environment. No duplicate charge prompts or promises of unavailable services |
| 7 · Release review | Integrated free and paid journeys, accessibility, performance and content checks | Resolve blockers, record remaining limits and identify the rollback commit |

## Responsibilities and dependencies

- Design and frontend own A1–A4 in the first prototype. Test the interrupted quiz, failed progress read and next lesson before adjusting styling.
- Frontend and curriculum own A5–A8. Check the required path, review destinations and alternate question with CBas. Address narrow search results in milestone 2.
- CBas owns A9 and the decision to open paid sales. Engineering verifies the payment states with controlled test data.
- Engineering owns the regression runner and obsolete landing assertions described in the audit. Restore a reproducible baseline before calling the release checks green.

## How to work through a milestone

1. Product owner confirms the learning outcome and any commercial or editorial decision. The designer identifies the smallest screen sequence that tests it.
2. Compare the current experience with one proposed alternative using the same tasks. Include interrupted, slow and error states from the start.
3. Record the decision and its evidence. Implement the selected change in a separate development task. Reuse existing components where possible.
4. Check keyboard, touch, small screens, reduced motion and Spanish copy. Verify state after reload and across accounts using test data. Run the relevant regression checks listed in the audit.
5. Capture before and after views with synthetic data. Update the decision log, record the commit and note anything unverified. Tag major milestones when authorized.

## Phase 1 release and migration

**Approved and shipped · 12 December 2026.** The founder approved the [implementation and rendered comparison](PHASE-1-REVIEW.md). GitHub checkpoints are `classroom-before-phase-1` at `02819c2` and `classroom-after-phase-1` at `e309ee9`. The latter includes recovery (1500e3d), editorial design (3976b5a), interaction refinements (a09d7ef) and synthetic evaluation (e309ee9). The approval documentation follows that tag.

- **Browser migration.** No database migration accompanied Phase 1. Reading place, last lesson, final quiz drafts, review state, review history, paid review cache and chat use account-specific keys. Older unowned records remain unused. Do not silently assign them to the next person who signs in. Existing learners may lose a local bookmark, conversation or unfinished attempt while their confirmed course progress remains intact.
- **Recovery limits.** Reading resumes at a heading in the same browser. Final quiz answers depend on tab storage and a matching question revision. Closing the tab, changing devices, blocked storage or changed questions can prevent recovery. Keep explicit lesson links and validate future content edits against saved places and drafts. Resolve ownership, retention and conflict behavior before considering synchronization.
- **Rollback.** The tags identify source revisions. Reverting code cannot restore browser records or rewind service data. Older code may read legacy shared keys again. Before rollback, test two accounts on one device, cached and refreshed app versions, saved completions and access decisions.
- **Evidence.** Four synthetic Chromium layouts passed the recorded tasks. The novice exit test remains unmeasured. Run the [participant study](CLASSROOM-STRATEGY.md#first-research-round) separately. Verify live authentication and account switching, payment and completion persistence, real devices, assistive technology, zoom, service worker updates and performance before claiming release-wide coverage.

## Subsequent sessions

Phase 2 [founder approval](PHASE-2-REVIEW.md) covers the editorial curriculum, three plates, optional navigation, search and progress model. The before checkpoint is `classroom-before-phase-2` at `42a1e01`. The release checkpoint is `classroom-after-phase-2`. No data migration or change to eligibility, entitlement policy or pricing. In Phase 5 refine the visual hierarchy of Mi progreso, especially long labels at larger text sizes. Keep the [three progress meanings](DESIGN-SYSTEM.md#vocabulary) intact.

## Pre-launch technical review · Inconsistent prerequisite history

Frontend and curriculum must reconcile gaps before launch. LevelDetail and LessonView check the immediate predecessor. Search and continuation walk the entire chain. The difference is observable with incomplete historical records. No Phase 2 policy change was made. Record the intended behavior with the founder before changing access or repairing any records.

| Synthetic saved history | Regression scenario |
|---|---|
| Lesson 2 saved, 1 missing | Target 3 passes the immediate check. Search and continuation identify 1 as the earliest gap. Compare direct URL, outline, search and saved draft recovery. |
| Principiante complete and paid, 14 saved without 13 | Target 15 passes the immediate check. The full chain points to 13. Check review of 14 separately. |
| Principiante complete and paid, Intermedio main passes except 19, including 24 | Targets 34 and 25 follow 24 directly. Check the level index, direct reader and both branches against the full chain. Intermedio must remain ineligible for certification. |
| Complete main path through 24, no electives | Positive control. Both 34 and 25 open with confirmed paid access. Electives cannot block the main path. |

Repeat with progress unavailable, access unknown, confirmed free and a second account. Keep missing data distinct from a genuine gap. Never infer a paid entitlement from a pass. Test saved and unsaved attempts independently.

## Phase 3 handoff

**3B and 3C · Numerical readability.** At enlarged sizes, calculator results can wrap within a value even when every digit is accessible. Evaluate whether readers can identify the amount, sign, decimal separator, digit groups and unit accurately. Preserve meaningful grouping wherever possible without reducing text accessibility, clipping content or introducing unnecessary horizontal scrolling.

For 3B, compare reader density, focus mode and long titles with the [founder-approved reliability baseline](PHASE-3A1-REVIEW.md). Browser Back restores a row. Expansion of every module remains outside the recovery contract. Preserve explicit section and quiz hashes, branch-local ordinals, optional return links, and the distinction between page position and saved completion. Repeat 400% zoom after layout changes. Test physical and software keyboards on real phones and verify assistive technology. The 3A.1 scan uses authorized local content. Phase 2 browser tests retain synthetic paid bodies.

For the reader and assessment phases, preserve intentional section links, check heading identity after editorial changes and exercise interrupted saves and retries. Keep [checkpoint drafts](../utils/checkpointDraft.ts) tied to account, lesson, checkpoint and ordered question revision. Repeat the same-tab test whenever identity providers or option shuffling change. Preserve the navigation tutor dock, selection focus return and independent reading location while a quiz is mounted. For retention, carry forward [quiet gamification and the engraving standard](DESIGN-SYSTEM.md#engraved-educational-illustrations). Test review discovery alongside continuation.

## Future dedicated task · Academic history and certificate records

Product, engineering and privacy review required before implementation. Legitimately earned accomplishments should remain part of academic history. Current dialogs render on demand from the existing completion and access checks. “Fecha de consulta” is the date of viewing in the browser. There is no new record of issuance.

1. Define authoritative saved completions, curriculum version, eligibility at the time of completion, and how to represent unavailable historical dates honestly. Establish a correction and reconciliation policy for incomplete histories. Keep issuance date distinct from completion, display and download dates.
2. Specify persistent records, unique opaque identifiers, verification, idempotent creation and controlled sharing. Define what is disclosed by default, consent, name corrections, expiration of shared links, retention and deletion. Review privacy before collecting more information.
3. Decide how refunds, payment reversals, revoked access, account changes, errors and fraud affect current study access, the historical academic record and certificate validity independently. Establish a review and appeal process for revocation.
4. Agree on policy with the founder before schema, service or authorization changes. Test historical and newly earned certificates, duplicate saves, restricted profiles, shared devices and unconfirmed access. Keep paid lesson access independent.

## Reader priorities

[3A discovery and research](PHASE-3A-DISCOVERY.md) approved in D18. These qualitative estimates guide sequence and remain subject to prototype review. Educational value includes preserving opportunities to learn. Cost reflects ongoing testing and editorial work.

| Feature and exit criterion | Educational value | Usability benefit | Complexity | Maintenance cost | Timing |
|---|---|---|---|---|---|
| Account and revision isolation, independent reading and quiz return across interruptions | High | High | High | Medium | 3A.1 complete |
| Reflow, unobstructed reading and reliable focus return across the catalog | High | High | Medium | Medium | 3A.1 complete |
| Continuous article, compact opening, outline and reversible focus prototypes, compare time to first example and place finding | High | High | Medium | Medium | 3B complete |
| Compare existing Inter with a serif body alternative, measure, leading and heading scale using long Spanish passages | Medium | High | Low | Low | 3B Inter selected |
| Evaluate adjustable text size, spacing, width, light, warm paper and dark themes against contrast, zoom and preference reset | Medium | High | High | High | 3B.1 preferences |
| Educational components, engravings and interactive explanations, demonstrate unaided transfer | High | Medium | High | High | 3C |
| Contextual assistance, glossary and AI tutor, preserve a path without AI | High | High | High | High | 3D |
| Personal notes, highlights and review tools, demonstrate voluntary reuse and define deletion and ownership first | Uncertain | Medium | High | High | 3E conditional |
| Integrated evaluation, accessibility and performance across devices, assistive technology and slow connections | High | High | High | Medium | 3F |

The founder approved the reliability corrections on 13 December 2026. The annotated checkpoints are `classroom-before-phase-3a1` (3b325c9) and `classroom-after-phase-3a1` (f883b29). Typography, themes and preferences are candidates for evaluation. Keep commercial, content, progression and grading decisions separate. Retain the Phase 3 handoff risks until verified.

### Phase 3B · Complete

[Exploration](PHASE-3B-EXPLORATION.md) selected A and B’s open objections. The [founder-approved implementation](PHASE-3B-REVIEW.md) was verified with isolated typography checks and independent navigation and recovery state. The annotated checkpoint classroom-before-phase-3b is 12a7d28, based on 5bf1021 with exploration materials only. The corrected release is identified by classroom-after-phase-3b.

- **3B.1** · [Founder approved and complete](PHASE-3B1-REVIEW.md). Preserve the lesson preferences, independent focus, presentation-only reset and passage continuity. Desktop width, automatic system appearance and cross-device sync remain deferred.
- **3C** · [Approved sequence](#phase-3c-handoff). Test a voluntary prediction, explanation and transfer task. Review amounts read aloud, diagram labels, feedback and the opportunity for a reflective close.
- **3D** · Contextual assistance, glossary links and tutor scope. Retain a path without AI.
- **3E** · Notes and highlights remain conditional on demonstrated reuse and privacy decisions.
- **3F** · Integrated physical-device, accessibility, slow network and learner evaluation. Retain separate academic record, prerequisite and assessment reviews.

### Phase 3C handoff

[Founder approval D23](DESIGN-DECISIONS.md#d23) · [Research index](phase-3c/README.md) · Builds on [3A discovery](PHASE-3A-DISCOVERY.md), [evidence](phase-3a/RESEARCH.md) and [inventory](phase-3a/INVENTORY.md).

| Stage | Approved sequence | Status and scope |
|---|---|---|
| 3C.0 | Educational research and strategy | Closed. Independent reasoning, voluntary exploration and delayed application |
| 3C.1 | Curriculum opportunity inventory | Closed. 45 lessons and 179 mapped placements reviewed |
| 3C.2A | Educational visual language and shared educational component exploration | Closed under [D24](DESIGN-DECISIONS.md#d24). Six refined visual and instructional references approved |
| 3C.2B | Interaction principles and reusable learning patterns | Closed. Voluntary reversible studies approved as isolated references |
| 3C.3 | Isolated Lesson 1 controlled prototypes | Closed under [D25](DESIGN-DECISIONS.md#d25). [Technical candidates v1](phase-3c3/v1/README.md), C versus B primary |
| 3C.4 | Formative evaluation and separately authorized learning research | [Preparation handoff](phase-3c3/v1/handoff.md). Await authorization, review and consent. Keep rounds separate |
| 3C.5 | Selective production implementation and flagship expansion | Future implementation and release approval. Use the [flagship order](phase-3c/README.md) and check educational equivalence |

The [approved exploration](phase-3c2/refinement.md) covers comparison (45), icon grid (38), sequential steps (36), statistical cards (24), checklist (18) and timeline (10), together covering 171 placements. Use adaptive educational surfaces by default. Evaluate reading distance in the intended lesson. Defer a comprehensive library until repeated educational needs warrant it. Apply the [content preservation requirement](phase-3c/graphics.md#content-preservation) across every affected placement. The 3C.3 checkpoint covers one local experiment only.
