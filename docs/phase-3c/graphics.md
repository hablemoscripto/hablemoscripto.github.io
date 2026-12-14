# What the 179 placements actually teach

[Placement ledger](graphics.csv) · [Lesson opportunities](lessons.md) · [Local validator](../../scripts/phase3c-graphics.mjs) · [Earlier inventory](../phase-3a/INVENTORY.md)

**Verified against 248eccf, 14 December 2026.** Of the 179 mapped figures, 164 occupy a slot that suppresses one or more authored blocks. Removing a figure can expose different copy. Before any change, compare what a student sees with what remains in the underlying lesson, including dates, assumptions and caveats. The proposed treatments below have no release authority.

## Count from the reader outward

The [catalog](../../data/levels.ts) resolves 45 distinct lessons in ten modules including optional paths. The local sources are 20 beginner records in `data/courseData.ts` and 25 protected records in `data/paidContent.ts`. The [editorial formula](../../scripts/lesson-metrics.ts) yields 83,850 authored words and 863 minutes across 411 sections, matching catalog durations lesson by lesson. It counts selected fields including hidden blocks, uses 200 words per minute, adds 45 seconds per question, a minute per mapped graphic, 30 seconds per image and explicit practice time, then rounds each lesson with a five-minute minimum. The estimate says little about a learner's actual time. The previous rendered word counts predate the approved reader.

The [lesson service](../../services/lessonService.ts) joins [specifications](../../data/lessonInfographics.ts) by lesson ID and exact section title. The [section renderer](../../components/lesson/SectionRenderer.tsx) keeps regular intro or main prose but skips 130 feature groups, 32 highlights and 31 comparison layouts where a figure occupies that slot. Counts overlap. Four fallback comparison sections in IDs 18, 22, 43 and 47 use separate code and deserve the same check for unwarranted value judgments.

| Render path | Instances | Reading task and risk |
|---|---:|---|
| Comparison | 45 | Compare two lists. A check or cross and red or green can imply a winner even for tradeoffs. Pair like criteria on mobile. |
| Icon grid | 38 | Scan a vocabulary set. Independent text labels carry meaning. Preserve them if decorative icons disappear. |
| Steps | 36 | Trace order. Some rows describe alternatives or examples that a numbered spine can misrepresent as consecutive actions. |
| Stat cards | 24 | Compare magnitudes. Verify common bases, time and units before letting scale or color suggest comparability. |
| Checklist | 18 | Consult paired lists. None are tickable or tracked. Preserve fast rereading next to consequential tasks. |
| Timeline | 10 | Follow order. Vertical spacing is ordinal. Dates, illustrative cycles and causal hypotheses need different captions. |
| Bespoke | 8 | Six static and two with controls, listed below. |

The first six [templates](../../components/lesson/infographics/spec.tsx) serve 171 different placements. Each of the remaining eight uses a different [registry entry](../../components/lesson/infographics/index.ts). DollarErosion1971 is registered but unused. Thus 14 distinct renderers serve 179 distinct serialized specs. Similar ideas recur even where no two serialized records match. For example, compare the adjacent L3 flows and the L4 and L18 issuance timelines. Retain the later encounter if it requires retrieval or adds a new inference.

**Beyond the count.** Zero authored section images. One additional [engraved plate](../../components/education/LessonPlate.tsx) in L1 §1 is inserted by SectionRenderer and explained by a three-part definition list. Keep it. Its familiar objects support recall and the caption supplies the missing object. Counting this reader figure separately gives 180 expected figures. Cover art, background shapes, ornamental marks, help actions and fallback text layouts are outside the mapping. No whole mapped figure was judged solely decorative. A conceptual diagram is a role a figure can play, independent of its renderer. For instance a flow of funds and a sequence of interface actions can both use steps. The ledger identifies 22 primarily mechanism explanations alongside 18 procedures.

There are 12 checkpoints with one item each and 336 final questions. Eleven checkpoints follow a section with a mapped placement. The remaining one follows L47 §6. No figure is an assessment. Preserve the [checkpoint placement and ownership](../../components/LessonView.tsx) and avoid stacking a second question at the same boundary, especially L17 §3 and L19 §4.

## Bespoke review

| ID and section | Current mechanism | Review priority |
|---|---|---|
| [1.5](../../components/lesson/infographics/InflationCalculator.tsx) | Three native ranges and three rate presets update a bar, amount and percentages in a polite live region. | Test a fixed balance against changing prices. The [function](../../utils/purchasingPower.ts) uses a constant hypothetical rate. The nearby historical claim and dated country labels may be read as model outputs. Check spoken units, visible and accessible name alignment, announcement volume, pressed states, and positive amounts rounded to zero. Fixed input IDs preclude safe duplication. |
| [1.6](../../components/lesson/infographics/GoldVsFiat1971.tsx) | Thematic rows under two period headings | Associate period, topic and cell semantically. Ask whether the comparison supports a causal conclusion. |
| [2.5](../../components/lesson/infographics/DepositMultiplier.tsx) | Four rounds with shrinking loan values and a textbook-model caveat | Present assumptions before tracing. Give every value a retrievable column header even when stacked. Preserve the qualification. |
| [2.7](../../components/lesson/infographics/SalaryIllusion.tsx) | Paired worked cases and ratio explanation | Keep the two directions and approximation distinction. Check for prior exposure before using wages as a transfer measure. |
| [2.8](../../components/lesson/infographics/GovtLovesInflation.tsx) | Three proposed motives | Flag interpretation and scope for review before increasing salience. |
| [2.11](../../components/lesson/infographics/HyperinflationCases.tsx) | Country cards combining dates, quantities and consequences | Separate exchange-rate and consumer-price measures before inviting comparisons. |
| [3.1](../../components/lesson/infographics/CantillonFlow.tsx) | Ordered recipients and an uncertainty caption | Keep the caveat visible. Test whether the next flow adds a distinction. |
| [13.3](../../components/lesson/infographics/CandlestickAnatomy.tsx) | Two direction buttons and four part buttons change an SVG and a polite text explanation. | The SVG name gives direction. The selected buttons rely on styles. A direction change can move the highlighted point while the explanation stays the same. Expose both selections and relative open and close positions as text. Keep this as descriptive anatomy. |

## How to use the ledger

One CSV row per placement in catalog and section order. Level 1, 2 and 3 mean Principiante, Intermedio and Avanzado. Module counts within level, position within module and section within lesson all start at one. ID is the internal lesson ID. The reader fragment uses a zero-based index, so section 5 maps to #seccion-4. Use ID plus section to find the placement at this revision. Avoid persisting that ordinal as a future learner identity.

- Renderer gives the template or registry key. Stateful indicates native controls confirmed by source inspection. Suppressed flags F, H and C mark features, highlights and comparison layouts, respectively. A dash means none. Dated records section-level asOf only, present in 13 rows. Dates may also appear in text. Checkpoint marks a practice item immediately after the section.
- SpecDigest is the first 12 hexadecimal characters of SHA-256 over JSON.stringify of the matched spec. It detects spec edits including ordering. A custom key's digest cannot detect edits inside its component. Role, treatment and reason are human judgments. Role describes the principal task, so an example illustrated with a step list can be classified as examples.
- **Primary proposals** are keep the format (51), clarify labels or assumptions (59), adjust hierarchy (20), prioritize accessibility (3), try a static diagram (26), compare a guided model with a worked example (4), offer optional practice which can be plain text (5), consolidate after checking for unique teaching points (2), or defer pending review (9). Accessibility, source review and equivalent reading paths apply to every row. Keep does not certify content. The shortlist determines whether to pursue an idea.
- Run `node scripts/phase3c-graphics.mjs` in an authorized checkout with the lockfile dependencies installed. The script loads TypeScript via the existing transitive jiti dependency with file caching disabled. It joins local records, checks matching and registry coverage, renders each resolved spec in memory with React, requires one figure, counts native controls and validates CSV metadata and treatment vocabulary. Use a simple CSV with no commas or newlines inside fields. Recheck the explanation before updating a changed row. No body text or rendered markup is written by the validator.
- The two controlled figures each emitted six native controls. Static rendering cannot exercise behavior, detect every custom gesture or verify layout. The [3B review](../PHASE-3B-REVIEW.md) and [3B.1 review](../PHASE-3B1-REVIEW.md) provide prior geometry evidence. This pass did not query deployed records or establish accessibility, financial accuracy or learner effectiveness.

## Content preservation

**Required by [D23](../DESIGN-DECISIONS.md#d23) before replacement or material redesign.** A figure can carry a lesson’s only visible explanation of a relationship. A suppressed block can be redundant, obsolete, complementary or contradictory. Decide deliberately what to preserve. Never restore every hidden block by default.

1. **Scope the change.** Pin the baseline revision. Find all matching ledger rows for a shared renderer, including repeated applications. Verify the lesson ID, one-based section, title join, spec digest, custom component revision and adjacent checkpoint. Rerun the validator. Confirm the authorized content revision for the target environment or mark parity unverified.
2. **Read the source and the current output separately.** In an authorized environment inspect the authored prose, features, highlights, comparisons, dates and caveats. Trace the service join and SectionRenderer branches. Compare the existing rendered reading order, captions, labels, units, accessible descriptions and meaningful control states. Check the actual viewport and nonvisual path. Use F/H/C to locate suppressed material. Verify each flag manually. A disabled graphic is an investigative comparison only, never the baseline.
3. **Make one record per affected placement.** Use the following fields for each learning point. Keep protected evidence within its authorized context. Share only IDs, structural tags and abstract findings. Never export paid prose, screenshots, fixtures or solution keys to document parity.

| Record field | Evidence needed |
|---|---|
| Authored source | Revision, lesson, section and field pointers, objective and relevant claim or assumption category |
| Currently rendered | Where the learner encounters the point today, including equivalent text or feedback |
| Currently suppressed | Field pointer and reason, plus whether duplicated, complementary, conflicting or obsolete |
| Preserved by replacement | Exact proposed location and equivalent reasoning path including phone and nonvisual use |
| Removed, added or changed | Each difference in meaning, emphasis, units, dates, limitations, examples and nearby question cues. Include rationale |
| Approval and verification | Editorial decision, owner, date, specialist review if needed, remaining uncertainty and regression result |

4. **Resolve before shipping.** For example, at 1 §5 compare the suppressed highlight with the visible calculator and caption. Record whether it adds an assumption or simply repeats a point. A duplicate may stay hidden with a reason. Escalate conflicting or missing substance to the founder and obtain editorial approval for additions, omissions or changed claims before implementing them. Hold unresolved differences. Repeat the comparison on the candidate, checking that a failed enhancement still leaves a complete explanation. A visual sample can guide exploration. A shared production change needs coverage of every affected row.
