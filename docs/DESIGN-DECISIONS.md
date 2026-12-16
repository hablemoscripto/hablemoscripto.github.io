# Design decisions

[Product brief](PRODUCT-VISION.md) · [Current audit](CLASSROOM-AUDIT.md) · [Roadmap](REDESIGN-ROADMAP.md)

These entries distinguish founder direction, shipped behavior and recommendations awaiting evaluation.

| ID | Date | Status | Decision and reason | Revisit when |
|---|---|---|---|---|
| D01 | 2026-12-12 | Founder direction | Keep CBas pseudonymous. Describe informal teaching accurately and demonstrate the course directly | CBas supplies public analysis or learners consent to publication |
| D02 | 2026-12-12 | Shipped | Preserve the interactive public preview, first lesson and enrollment destinations from [0d8b39f](https://github.com/hablemoscripto/hablemoscripto.github.io/commit/0d8b39f) | Learners lose context during registration |
| D03 | 2026-12-12 | Shipped | Keep plan names and the shared paid curriculum. Community benefits are described as future availability | Founder confirms actual operations and terms |
| D04 | 2026-12-12 | Superseded by D09 | Put a valid unfinished attempt or next lesson before optional practice. A1 and A3 document recovery and visibility issues | First usability round measures both continuation and review |
| D05 | 2026-12-12 | Partially shipped in D10 | Hide unconfirmed counts and separate required progress from catalog coverage. A2 and A5 explain current ambiguity | Error and certificate comprehension tests pass |
| D06 | 2026-12-12 | Proposed | Keep existing scoring while testing targeted feedback and alternate examples | Delayed transfer study identifies remaining misconceptions |
| D07 | 2026-12-12 | Proposed | Defer mandatory onboarding questions, public rankings and broad visual rewrites | Evidence shows a learner need that the simpler flow cannot address |

## Release checkpoints

- [Before classroom Phase 1](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/classroom-before-phase-1) · `02819c2`
- [After classroom Phase 1](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/classroom-after-phase-1) · `e309ee9`

- [Before landing redesign](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/landing-before-redesign) · `74d9fc0`
- [After landing redesign](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/landing-after-redesign) · `0d8b39f`

- [Before Phase 3B.1](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/classroom-before-phase-3b1) · `8d4b47e`
- [After Phase 3B.1](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/classroom-after-phase-3b1) · Founder approval and final documentation

These tags identify tracked repository versions. Database state, service configuration and live entitlements have separate histories.

## How to continue

Append an entry with date, status, evidence, decision, affected screens, owner role, verification and a revisit condition. Mark replaced entries as superseded and link their replacements. Keep personal contact information and unpublished identity details outside public documentation.

### D08 · 2026-12-12 · Refined by D09 and D10

Design and frontend · Dashboard and lesson return. Refine D04 using the [Phase 1 observation](CLASSROOM-AUDIT.md#phase-1-follow-up--2026-12-12). Keep one stable lesson panel. Prefer an eligible, account-matched attempt with a valid response or deliberate question navigation over an automatic section marker. Opening question one alone should not displace reading on the dashboard. Honor explicit links. Revisit if readers lose their place after intentional review or quiz starters cannot find the attempt.

Phase 1 experiment (see [results](PHASE-1-REVIEW.md)) — compare baseline and proposal with identical fixtures and fixed review content. Include opening then leaving question one, answering then returning via dashboard, direct reload, explicit section detour, account switch, progress failure and unknown access. Check first action, actual destination, keyboard focus, restored answers and what learners believe was saved. Apply the [research thresholds](CLASSROOM-STRATEGY.md#first-research-round).

### D09 · 2026-12-12 · Approved and shipped

Founder, design and frontend · Supersedes the proposed ordering in D04 and refines D08. Keep a guided learning space with a question from the lesson, a compact current module and optional practice below continuation. A short first name may come from profile metadata. Never derive a greeting from an email address. Keep the tutor available in the dashboard header. Recognize completion with an illustrated milestone and direct certificate action. See [rendered comparison](PHASE-1-REVIEW.md). Revisit if students miss practice or confuse the module with the complete syllabus.

### D10 · 2026-12-12 · Approved and shipped

Frontend · Dashboard, search, quiz and progress sheet. Apply D08 to meaningful attempts. Check account, question revision, valid answers, prerequisites and access before offering quiz recovery. Honor intentional reading links. Show one retry and omit unconfirmed counts, implementing the first half of D05. Keep required versus optional denominator work in Phase 2. Unowned browser records cannot be safely assigned to a learner and remain unused. See [checks and limits](PHASE-1-REVIEW.md#what-the-browser-established). Reopen on any lost answer, incorrect account association, misleading access prompt or failed section return.

### D11 · 2026-12-12 · Approved and shipped · ratified in D12

Design · Premium editorial classroom with quiet recognition, original educational artwork and a consistent illustrated motif. The fish and wheat are custom vector drawings for lesson one. Other lessons reuse a medallion with an existing symbol. The complete illustration library and broader award redesign are future design work. Check [the design system](DESIGN-SYSTEM.md) and revisit after founder review and learner testing.

### D12 · 2026-12-12 · Phase 1 approved and shipped

The founder approved the implementation at `e309ee9` after launch, including the educational atmosphere, original engraved illustrations, quiet gamification and interruption recovery. This closes the implementation review for D09–D11. The [permanent design system](DESIGN-SYSTEM.md#engraved-educational-illustrations) governs future curriculum artwork and recognition across the platform.

Design and curriculum own the illustration language. Frontend owns recovery, responsive rendering and account isolation. The [matched comparison](PHASE-1-REVIEW.md) records synthetic browser evidence. Participant research remains separate. Revisit if learners misread a visual, miss the next action, lose an answer or mistake a local draft for synced progress. See [migration and follow-up work](REDESIGN-ROADMAP.md#phase-1-release-and-migration).

### D13 · 2026-12-12 · Proposed for review

Design, curriculum and frontend · Complete D05 across the desk, level index, outline, navigation, search, progress sheet and certificate entry points. Use required counts for progression, show elective work separately and reserve total coverage for labeled catalog detail. The [same-account comparison](PHASE-2-DISCOVERY.md) shows 58% beside a valid certificate. Review the action hierarchy, access edge cases and illustration concepts with CBas before implementation. Revisit if learners cannot explain eligibility, locate electives or resume their chosen activity. D12 remains in force.

### D14 · 2026-12-12 · Direction approved, ratified in D17

Founder, design and frontend · Adopts D13 with [permanent information architecture](PRODUCT-VISION.md#permanent-classroom-information-architecture) and [terminology](DESIGN-SYSTEM.md#vocabulary). Use “Ruta principal”, “Contenido opcional” and “Progreso del catálogo”. Finishing Intermedio prioritizes Avanzado on the desk and the existing certificate inside Intermedio. An intentional elective interruption can still take precedence. See the [seven-pass comparison](PHASE-2-REVIEW.md). Revisit if a student feels obliged to complete electives, cannot resume or cannot explain the certificate.

### D15 · 2026-12-12 · Authorization boundary approved

Founder and engineering · Preserve the current course, payment gates and certificate rules. Separate educational history from transient access failures. The UI can provide the existing certificate view without claiming a recorded issuance date. The browser date is labeled “Fecha de consulta”. No extra certificate for electives or catalog completion. [Future academic records work](REDESIGN-ROADMAP.md#future-dedicated-task--academic-history-and-certificate-records) requires explicit policy review. Revisit on historical record, refund or revocation changes.

### D16 · 2026-12-12 · Illustration proposal ratified in D17

Design and curriculum · Extend D12 with a related series. A wheat stamp echoes the surrounding grain. A proposal and a separate ledger invite comparison. Independent lighthouses signal across the water. The alternate identical archives read as financial institutions at small size in design review. [Compare both](PHASE-2-REVIEW.md#the-three-plates). This interpretation awaits participant feedback. Revisit if the middle tower suggests a central authority or the lens suggests financial prediction.

### D17 · 2026-12-13 · Phase 2 founder approval

Founder, design, curriculum and frontend · Approves D14–D16, the editorial course index, expandable modules, illustrated level introductions and optional paths. The three chapter plates are permanent references. Retain Ruta principal for certification, Contenido opcional for elective study and Progreso del catálogo for total coverage. The supporting sentence must agree with the count, including singular, complete, stale and unavailable states. Search uses text and a single status icon, with selection independent of progress.

See the [final review](PHASE-2-REVIEW.md). Revisit on misleading completion claims or inaccessible status text. Keep the [pre-launch prerequisite review](REDESIGN-ROADMAP.md#pre-launch-technical-review--inconsistent-prerequisite-history), historical academic records work and Phase 5 progress-sheet refinement separate. Approval records founder judgment. Participant testing is still open.

### D18 · 2026-12-13 · Phase 3A founder approval

Founder, curriculum, design and engineering approve [discovery](PHASE-3A-DISCOVERY.md). Keep a continuous editorial article with compact opening, constrained reading width, reversible focus, contextual assistance and purposeful interactive learning experiments. Test the existing lesson 1 visual through prediction and independent explanation before expanding. Preserve D12–D17 and the existing authority for grading and access.

[Browser findings](phase-3a/BROWSER.md) B1–B5 require a reliability stage first. Fix nested text loss and enlargement, quiz detours that stop recording reading, checkpoint answers crossing accounts, tutor overlap and dismissal focus. B6–B7 describe media and failure behavior to preserve. Local recovery remains device or tab limited. Active learner isolation, revision validity, intentional navigation and readable alternatives are prerequisites for extending tools. Physical devices, assistive technology, transfer of learning, the A6/A8 assessment findings and prerequisite history remain open. Revisit the direction if readers cannot resume independently or explain an example without help. See the [provisional sequence](REDESIGN-ROADMAP.md#reader-priorities).

### D19 · Phase 3A.1 · Founder approved · 13 December 2026

Engineering · [Verification and limits](PHASE-3A1-REVIEW.md). Reading position remains a local account-owned section. Checkpoint answers and final quiz drafts are separate tab-local records. The checkpoint revision includes question IDs and the actual ordered options. Ignore unowned keys. There is no migration or synchronization. An explicit section controls entry even with a draft. A meaningful draft takes precedence on bare entry and keeps a link back to the saved reading. Preserve the distinction between a mounted assessment and visible quiz content.

The lesson uses the classroom tutor dock. Restore focus to the launcher, section action or originating reading element. Preserve native selection. Keep the existing type scale and financial examples. Let long tokens participate in intrinsic sizing, use stacked labeled values where columns no longer fit, and check actual text ranges at enlarged settings. A geometry pass still requires visual review for awkward wrapping. Revisit if the reading line, assessment position, header dimensions, identity lifecycle or learning tools change. The founder approved f883b29 as `classroom-after-phase-3a1`. The [remaining verification work](PHASE-3A1-REVIEW.md#remaining-risks-and-3b-handoff) carries forward, including interpretation of wrapped numerical values.

### D20 · Phase 3B direction · 13 December 2026

Founder approved [Direction A](PHASE-3B-EXPLORATION.md) with B’s open editorial counterargument treatment. Use Outfit headings and Inter prose in the continuous navy reader. Keep the desktop outline, compact phone index, engraved educational art, reversible focus and the classroom tutor. Preserve D14–D19. Source Serif 4 remains a possible optional preference in 3B.1. Evaluate C’s voluntary predictions, questions and contextual explanations separately in 3C.

The founder approved the [implementation and comparisons](PHASE-3B-REVIEW.md) subject to the two corrections recorded in D21. The implementation moves the module title and summary into the index, keeps one local navigation strip while reading and permits a bookmark when the last heading is visible at the reading line above the assessment. Revisit if learners lose module context, miss help, confuse position with completion or cannot recover the passage. Publication was authorized following verification of D21.

### D21 · Phase 3B approval and evidence contract

Founder, design and engineering · The approved design remains intact. Live navigation, bookmark persistence and active assessment are separate concerns. Compute the current location from the viewport before persistence checks. An explicit destination controls initial positioning. A protected reading place controls the return from assessment. A visible invitation alone must never advance that place. Announce the assessment as Quiz at the reading line. Retain the original lesson section denominator.

For comparisons use fresh, equivalent contexts and assert computed typography at capture time. Run accessibility overrides on separate pages. Mark intentional enlarged captures explicitly. Revisit when changing navigation height, reading preferences or recovery. [Verified comparisons and remaining limits](PHASE-3B-REVIEW.md#founder-approval-and-final-corrections).

### D22 · Lesson reading preferences · 14 December 2026

Founder approved the [3B.1 exploration](PHASE-3B1-EXPLORATION.md) for implementation. The founder subsequently approved the [production implementation, evidence and performance tradeoffs](PHASE-3B1-REVIEW.md#founder-approval-and-release-boundary). Phase 3B.1 is complete. Annotated checkpoint `classroom-before-phase-3b1` resolves to the same `8d4b47e` as `classroom-after-phase-3b`. The separate exploration commit preserves the evidence without moving the checkpoint.

Keep the single reader strip and add Aa with an immediate native dialog, anchored on desktop and presented from below on phones. Noche, Inter, 100 % and Normal preserve D20. Día, Papel, Source Serif 4, larger sizes and additional leading are optional. Keep the approved measure, independent focus, intentional navy figures and assessments. Use Moderna for Inter and Editorial for the on-demand Source Serif 4 family. Keep Inter available on loading failure. Defer desktop width controls, automatic OS appearance and cross-device preference synchronization.

Presentation choices are local to the browser profile. Restablecer preferencias clears only these four choices. D21 still controls navigation and recovery. A transient text or component anchor never becomes learner data. No database, tracking or synchronization changes.

### D23

**14 December 2026 · Founder strategic approval · Phase 3C.0 and 3C.1 closed.** [Strategy and inventory](phase-3c/README.md) · [Teaching principles](EDUCATIONAL-PHILOSOPHY.md#independent-reasoning) · [Revised study](phase-3c/study.md) · [Sequence](REDESIGN-ROADMAP.md#phase-3c-handoff)

Independent explanation and application define the educational goal. Prefer delayed unaided transfer as the primary learning criterion. Require meaningful accessible equivalents and a specific instructional contribution for any interaction. Retain the option to choose static explanations. Participation remains voluntary unless a distinct educational requirement is separately approved. Exploration cannot confer grades, progression or certification. Synthetic and usability results alone cannot establish effectiveness.

Approve the following order for future exploration. Start with purchasing power (1), then linked records (5), evidence versus narrative (19) and supply and capitalization (17). The first controlled experiment compares the existing calculator A, improved static worked explanation B and improved guided interactive explanation C. C versus B is primary. Lesson 19 has particular strategic value for independent project analysis. “Laboratorio de análisis” is a tentative future format without an implementation commitment.

The founder approves clearly fictional COP examples under the [financial review conditions](phase-3c/integrity.md). The founder retains publication authority. No external reviewer has been appointed. Design and curriculum must document [educational equivalence](phase-3c/graphics.md#content-preservation) before replacing or materially redesigning a figure, including shared templates. Engineering verifies the full affected set. Revisit if assumptions, source coverage, accessibility or delayed reasoning change. Individual ranking judgments, visual solutions, study logistics and implementation remain proposals. No authority to recruit, build or change course material follows from this decision.

### D24

**14 December 2026 · Founder approval · Phase 3C.2A and 3C.2B closed.** The [consolidated studies](phase-3c2/refinement.md) are permanent visual and instructional references. The founder reviewed the rendered families, reading sequence and quantitative and interactive studies. Independent review covered the evidence, content records, measurement implementation and results. [Closure and next session](phase-3c2/closure.md).

Integrate educational figures into continuous reading. Prefer adaptive surfaces, accessible descriptive identities and numbering only for meaningful cross-reference. Retain intentional navy grounds for selected engraved art and justified specialized displays. This refines the D22 inset guidance for future educational designs. Preserve the shipped reader, its settings and D21 recovery contract.

Adopt the [six family patterns](DESIGN-SYSTEM.md#educational-figures) and [teaching rules](EDUCATIONAL-PHILOSOPHY.md#explaining-relationships). Preserve the voluntary barter and percentage studies as isolated references. The founder singled out percentage reversal for possible later selective implementation. D23 remains in force. No blanket migration, claim verification, specialist endorsement, learning outcome, research authorization or production change follows from this approval.

### D25

**16 December 2026 · Founder approval · Phase 3C.3 closed.** [Experimental candidates v1](phase-3c3/v1/README.md) · [Handoff](phase-3c3/v1/handoff.md) · Annotated experimental checkpoint `classroom-phase-3c3-prototypes-v1`. Production reader checkpoint remains `classroom-after-phase-3b1`.

Retain A as the existing optional calculator under editorial hold. Approve the divided ten-basket scale, fixed account balance and fictional one-year COP examples for B and C. Use the alternative order in both. Introduce the assumptions, distinguish balance and purchasing power, finish the 25% working, name the second scenario, invite silent prediction, show the 25% visual, work through 50%, interpret and bound the conclusion. Only C adds reversible price selection and its contingent accessible result. Keep the full explanation available without acting.

The founder approved this addition to the shared teaching material immediately before the unchanged invitation. Both groups now receive the same comparison base before the choice.

> En el segundo caso, la misma canasta cuesta un 50 % más que al inicio.
>
> Antes de mirar el segundo caso, ¿qué pasará con el saldo y con lo que puedes comprar?

Accept current reading distance for initial formative evaluation. Preserve C versus B as primary, delayed independent transfer and a separately scored uncertainty inference. Exposure, voluntary use, engagement and demonstrated learning are different observations. B may be preferable. Neither engineering success nor founder preference establishes learning.

This freezes local technical candidates only. Before participant exposure, resolve editorial and financial holds, check physical devices and assistive technology and authorize research separately. No external reviewer has been appointed. The [Spanish protocol](phase-3c/study.md) is unchanged. A later feasibility freeze may follow formative revisions.
