# Classroom redesign roadmap

Read the [brief](PRODUCT-VISION.md) and [audit](CLASSROOM-AUDIT.md) first. The work below is sequenced by learner dependency. Phases 0 and 1 are complete. Phase 2 is implemented locally for review. Later milestones remain proposed.

| Order | Deliverable | Exit test |
|---|---|---|
| 0 · Discovery completed | Current journey, evidence gaps, research and design direction | Every priority has evidence, an owner role and a way to evaluate it |
| 1 · First visit and return · approved | Shipped dashboard and restored quiz, including failed progress and unknown access (A1–A4) | A novice starts the right lesson unaided and recovers the current question after reload without seeing a false zero |
| 2 · Navigation and progress · [local implementation under review](PHASE-2-REVIEW.md) | Level outline, required and optional paths, search, prerequisites, completion and certificate states | A learner can explain why a level is complete while optional lessons remain |
| 3 · Lesson reader | One representative free lesson with section navigation, interruption recovery and one interactive visual | Learner can leave mid-section, resume and explain the visual on a phone |
| 4 · Assessment | Checkpoint, final quiz, draft, failed save, retry and next lesson | Wrong answers lead to targeted review. Retrying a save preserves answers and awards credit once |
| 5 · Return and retention | Review, achievements and reminder hierarchy | A returning learner can distinguish a review from the next lesson and apply a concept to a new example |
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

Phase 2 [discovery](PHASE-2-DISCOVERY.md) and D14–D15 received direction approval. The [local implementation](PHASE-2-REVIEW.md) awaits visual and functional review. Local checkpoint `classroom-before-phase-2` identifies `42a1e01`. Keep it local until authorized. No migration or changes to education data, access rules, payment services or pricing. A source rollback cannot restore browser state. Retest two accounts, deep links and the current deployment cache before release. Run the moderated tasks separately before treating the comprehension goal as measured.

For the reader and assessment phases, preserve intentional section links, check heading identity after editorial changes and exercise interrupted saves and retries. The [mid-lesson checkpoint](../components/education/CheckpointQuiz.tsx) still uses a checkpoint ID without an account ID. Test same-tab account changes and isolate that state before extending recovery guarantees to checkpoints. For retention, carry forward [quiet gamification and the engraving standard](DESIGN-SYSTEM.md#engraved-educational-illustrations). Test review discovery alongside continuation.

## Future dedicated task · Academic history and certificate records

Product, engineering and privacy review required before implementation. Legitimately earned accomplishments should remain part of academic history. Current dialogs render on demand from the existing completion and access checks. “Fecha de consulta” is the date of viewing in the browser. There is no new record of issuance.

1. Define authoritative saved completions, curriculum version, eligibility at the time of completion, and how to represent unavailable historical dates honestly. Establish a correction and reconciliation policy for incomplete histories. Keep issuance date distinct from completion, display and download dates.
2. Specify persistent records, unique opaque identifiers, verification, idempotent creation and controlled sharing. Define what is disclosed by default, consent, name corrections, expiration of shared links, retention and deletion. Review privacy before collecting more information.
3. Decide how refunds, payment reversals, revoked access, account changes, errors and fraud affect current study access, the historical academic record and certificate validity independently. Establish a review and appeal process for revocation.
4. Agree on policy with the founder before schema, service or authorization changes. Test historical and newly earned certificates, duplicate saves, restricted profiles, shared devices and unconfirmed access. Keep paid lesson access independent.
