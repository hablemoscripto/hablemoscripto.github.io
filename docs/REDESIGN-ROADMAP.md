# Classroom redesign roadmap

Read the [brief](PRODUCT-VISION.md) and [audit](CLASSROOM-AUDIT.md) first. The work below is sequenced by learner dependency. These milestones are proposals.

| Order | Deliverable | Exit test |
|---|---|---|
| 0 · Discovery completed | Current journey, evidence gaps, research and design direction | Every priority has evidence, an owner role and a way to evaluate it |
| 1 · First visit and return | Current versus proposed dashboard and restored quiz, including failed progress and unknown access (A1–A4) | A novice starts the right lesson unaided and recovers the current question after reload without seeing a false zero |
| 2 · Navigation and progress | Level outline, required and optional paths, search, prerequisites, completion and certificate states | A learner can explain why a level is complete while optional lessons remain |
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

## Next working session

Prototype the first minute and the first return together. Start with the [specific scenarios](CLASSROOM-STRATEGY.md). Keep the catalog, payment terms and lesson sequence constant so the comparison isolates hierarchy and recovery. Design tokens evolve with the prototypes. Avoid a platform-wide restyle until the main student task works.

## Phase 1 local checkpoint · 12 December 2026

[Review the four layouts, comparison and open checks](PHASE-1-REVIEW.md). Discovery checkpoint 02819c2 is tagged classroom-before-phase-1. Local stages cover 1A recovery (1500e3d), 1B editorial dashboard (3976b5a), 1C interaction refinement (a09d7ef) and 1D synthetic comparison in the commit containing this entry. Founder visual review and real participant research remain open. No production push or release tag is authorized by this entry.
