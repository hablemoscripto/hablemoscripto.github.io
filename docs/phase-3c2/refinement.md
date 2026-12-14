# One reading path · Phase 3C.2 final refinement

**Founder approved · 14 December 2026.** [D24](../DESIGN-DECISIONS.md#d24) adopts these visual and teaching references. [Closure, outstanding reviews and handoff](closure.md).

[Three-way gallery](http://127.0.0.1:4392/review.html?slot=4.4&mode=three&width=390) · [Offline comparisons](index.html) · [First exploration](README.md) · [Content ledger](content.md) · [New measurements](refined/layout.csv)

Run `bash scripts/phase-3c2/review.sh` from the project root if the server is stopped. Use **Síntesis** for the consolidated article, **Síntesis · Laboratorio** on 1.3 or 2.1 for the optional models, or **Estadística ficticia** for the print shop. The full lesson links open the relevant section. The separate fictional examples follow the static figure and are excluded from its height. The live gallery still offers the original A, B, C and production views.

## What changed

The reader gets a recognizable set of marks with specific jobs. A fork joins two examples of one constraint. A straight bar measures one amount. A bracket identifies the denominator. A broken connection shows a missing condition. A cut coin explains division. Short paragraphs carry reasoning that has no honest spatial equivalent.

Start by scrolling through [the consecutive lesson sections](refined/sequence-adaptive.png) or [the full live lesson](http://127.0.0.1:4392/review.html?slot=1.2&dir=R&face=serif&tone=paper&width=390). The divided coin beside **Divisibilidad** anticipates the problem with cattle in the next section. The shared scarcity fork answers a different question. Both keep the article measure and give the surrounding authorial argument room to stand. The source's competing account involving governments stays above the examples.

### Matched height in CSS pixels

Each link opens the whole figure. Same 390×844 viewport, Papel, Editorial, 18px prose and 1.7 leading. Existing components retain their own internal typography. We remeasured all 18 slots in this pass and reproduced all 12 prior values. Changes are relative to the first proposal. The measured slot includes the figure's internal spacing and excludes the reader's surrounding section text.

| Family | Current | First choice | Refined | Change |
|---|---:|---:|---:|---:|
| Properties | [1,006](images/1.2-O-390-paper-adaptive.png) | [A 847](images/1.2-A-390-paper-adaptive.png) | [557](refined/1.2-R-390-paper-adaptive.png) | −290 |
| Independent cases | [622](images/1.3-O-390-paper-adaptive.png) | [A 882](images/1.3-A-390-paper-adaptive.png) | [667](refined/1.3-R-390-paper-adaptive.png) | −215 |
| Statistics | [482](images/2.1-O-390-paper-adaptive.png) | [A 979](images/2.1-A-390-paper-adaptive.png) | [570](refined/2.1-R-390-paper-adaptive.png) | −409 |
| Argument | [538](images/2.6-O-390-paper-adaptive.png) | [A 844](images/2.6-A-390-paper-adaptive.png) | [544](refined/2.6-R-390-paper-adaptive.png) | −300 |
| Issuance | [455](images/4.4-O-390-paper-adaptive.png) | [B 964](images/4.4-B-390-paper-adaptive.png) | [599](refined/4.4-R-390-paper-adaptive.png) | −365 |
| Capabilities | [358](images/5.9-O-390-paper-adaptive.png) | [B 906](images/5.9-B-390-paper-adaptive.png) | [553](refined/5.9-R-390-paper-adaptive.png) | −353 |
| **Total** | **3,461** | **5,422** | **3,490** | **−1,932** |

The refined sample is 35.6% shorter than the first proposal and 0.8% taller than current. Almost all the apparent parity comes from the unusually tall original property cards. Excluding them, five slots rise from 2,455 to 2,933px, about 19.5%. Do not extrapolate either result to the curriculum.

**Where the distance went.** After measuring the first proposal, the runner temporarily removed its figure heading, reduced the wrapper's margin and padding, then tightened the padding in pairs, cases and quotes. It measured after each change in order, with the copy and type unchanged. This diagnostic deliberately leaves incomplete presentations. It is never shown as a treatment.

| Stage | 1.2 | 1.3 | 2.1 | 2.6 | 4.4 | 5.9 | Sum |
|---|---:|---:|---:|---:|---:|---:|---:|
| First, heading hidden | 812 | 859 | 944 | 808 | 929 | 871 | 5,223 |
| Also tighten outer space | 728 | 775 | 860 | 724 | 845 | 787 | 4,719 |
| Also tighten repeated rows | 629 | 709 | 810 | 691 | 828 | 754 | 4,421 |

The first 1,001px were presentation overhead in this order of changes. The remaining 931px came from reorganizing the content and layout together. Inline definitions eliminate six separate title lines. Directly paired prices, dates and units eliminate stacked labels. An argument reads as two short paragraphs. Rate and length share a row. Scope labels sit inside the claim. The original designs used compact supporting type, often 14px or 12px. Reducing the reader's type or dropping qualifications would confound this comparison. The measurements cannot assign an independent height to every caveat or to typography alone.

### Captions in a real sequence

Compare [numbered](refined/sequence-number.png), [descriptive](refined/sequence-title.png) and [integrated](refined/sequence-adaptive.png) versions of the same two sections. Their two slots total 1,341, 1,291 and 1,224px respectively. The numbered first caption wraps. The descriptive first caption repeats the immediately preceding lesson heading. The second descriptive question is more useful, but the fork already answers it.

**Prefer integrated figures.** Keep a named figcaption for assistive technology even when visually embedded. Keep visible captions that establish scale, missing data, exceptions or a new context such as the invented print shop. Number a figure only when a later explanation must refer back to it or a separate index needs a stable identifier. The section navigation already provides location.

## Updated preservation decisions

These entries extend the [existing six source records](content.md), including their exact spec digests, roles, visible facts, suppressed blocks and specialist holds. Same free placements and surrounding reader. R does not reveal any additional hidden block. All editorial differences below remain proposals.

| Slot | Retained and newly encoded | Cost, risks and approval |
|---|---|---|
| 1.2 · iconGrid | Intro including fiat qualification and six terms and glosses stay in source order. Only divisibility gets an engraving. One die and two complementary halves share the same outline. | Smaller than both predecessors. A cut is an analogy for division. It does not promise that a damaged coin retains value. Discard the generic magnifier and duplicate coins. Historical generalizations still need review. |
| 1.3 · steps | Four independent stories remain, including regional context, properties of the metals and the approximate gold cube. The shell's last scarcity sentence moves into the shared fork. Salt keeps both limitations. | +45px over current. Only the recurring failure gets a second lookup. No empty matrix cells imply an undocumented pass or failure. No order, winner or dated transition. Historical review remains open. |
| 2.1 · statCards | Same two approximate gold quantities, four USD inputs, date, real purchasing power change, 1968 base, EPI attribution, missing hours and gold source, and retail caveat. The separate double rule introduces the consumer-price comparison. | +88px. The short note now states the separate base once. The November 2026 cut dates the lesson, not a verified observation. No gold chart or calculated historical difference. Hold F-010 provenance, hours, ounce convention, observed dates and market interpretation for review. |
| 2.6 · comparison | Both headings and all six statements remain, including the conditional salary point, 2008–2019 counterexample, asset channel, lesson reference, other factors and scope note. Sentences replace bullets. | +6px. No false equivalence between bullet positions. The compact paragraph can be harder to scan. Check retention of the objection and keep the economic interpretation hold. |
| 4.4 · timeline | Five historical amounts, dates or ordinals and original order. Keep B's clarification per block, average interval, programmed schedule, explicit omitted reductions, approximate endpoint and stock distinction. | +144px. The final estimate sits outside the measured rows. Hidden fiat and node elaborations, population and lost-key claims remain withheld. Protocol review must resolve timing, subsidy terminology and endpoint precision. |
| 5.9 · checklist | Two capabilities paired with two boundaries. Retains the address versus legal ownership distinction, truth limitation, automation, creator exception and qualified tradeoff from B. Record and rule become accessible group names. | +195px. Repeat both short labels inline because either pair can start a new screen. Equal type and parallel edge marks keep the limit visible. Preserve editorial, technical and legal review, including speed versus scalability. No restoration of the hidden named example or platform descriptions. |

## Quantitative and interactive studies

**Comparable attributes.** [Open the invented print shop](http://127.0.0.1:4392/review.html?slot=2.1&dir=F) · [Phone](refined/2.1-F-390-paper-adaptive.png) · [Desktop](refined/2.1-F-1440-paper-adaptive.png). The lesson's wage example stays intact above this separate fictional figure. Both shifts print the same notebook over four hours. The bars share a zero and a maximum of 180 copies. The common solid portion is 120. The hatched 60 ends at 180. The text identifies the absolute addition and shows 60 divided by 120, or +50% relative to A. The table aligns hours with hours and printers with printers. The change in equipment is an observation in the fixture. It cannot establish the cause of the output difference. This 739px study teaches a separate objective and should stay out of the historical lesson.

**Issuance.** [320](refined/4.4-R-320-day-adaptive.png) · [390 in the reader](refined/reader-4.4-R-390-paper-adaptive.png) · [768](refined/4.4-R-768-night-adaptive.png) · [1440](refined/4.4-R-1440-paper-adaptive.png). Read across from milestone to bar to exact amount under a unit-bearing header. At extreme enlargement the amount stacks over its mark. All five start at a common zero. The estimated exhaustion of new issuance cannot be read as the fifth halving. Event spacing encodes order only.

The local prototype reads the number at the start of the audited detail string. Its width is 100 × value / 50 with invalid, negative or above-scale inputs rejected. An eventual implementation needs typed amounts with unit metadata and a declared domain. Do not parse translated prose or infer a value from row position. The browser checks 100, 50, 25, 12.5 and 6.25 percent and tests the same function with a reordered and incomplete sequence including a new value and zero. Inputs 25, 50, 0, 9 and 3.125 must yield 50, 100, 0, 18 and 6.25 percent. In production also test a changed limit, missing units and whether each visible and spoken label stays attached after sorting.

**Agreement.** [Live](http://127.0.0.1:4392/review.html?slot=1.3&dir=L) · [One acceptance](refined/initial-1.3-L-390-paper-adaptive.png) · [Both](refined/change-1.3-L-390-paper-adaptive.png). A solid half-line means acceptance and a dashed half means refusal. The center remains disconnected until both agree. Only then do opposing arrows represent the exchange. Yes and no appear by name. On very narrow measures the connector can disappear and the text still gives both conditions. The controls, complete alternative, announced reason and reset survive. This adds 54px to the first 711px activity. The graphic duplicates the control states deliberately so the conjunction can be read in one place.

**Reversal.** [Live](http://127.0.0.1:4392/review.html?slot=2.1&dir=L) · [Forward](refined/initial-2.1-L-390-paper-adaptive.png) · [Reverse](refined/change-2.1-L-390-paper-adaptive.png). A bracket spans four or five equal 3 000 COP segments under the starting price. The same underline marks the starting amount and divisor. The extra segment always represents the same absolute amount. It never means profit. The signed text and equation give the direction. The explicit bracket explanation adds 30px to the first 778px activity. Keep it for a first encounter. No animation, stored activity, score or progression.

Both fixtures retain the [original assumptions, equivalent cases and static alternatives](lab.md). Separate Python rational arithmetic verified 120/180 = 2/3, (180 − 120)/120 = 1/2, 15 000/12 000 − 1 = 1/4 and 12 000/15 000 − 1 = −1/5. No rounding, market data or changes to calculators.

## Approved visual rules

1. Default to integrated adaptive figures in Noche, Día and Papel. Leave navy to original engravings and demonstrated exceptions. Keep the selected face, size, rhythm and section anchors. No extra figure numbering without cross-reference.
2. Use hairlines for grouping, a double rule for a change of basis and a short amber rule for a qualification. Teal identifies the relationship or value. Amber locates an exception or base. Words, shape and position must carry the same distinctions without color.
3. Prefer inline terms with one explanatory illustration to an icon per property. Use a neutral fork for a shared property. Reserve arrowheads for verified movement or exchange. Leave independent accounts unordered.
4. Keep arguments and objections in reading order. Align only genuinely equivalent attributes. Pair a capability immediately with its boundary. Preserve exceptions and review holds ahead of any migration.
5. Use tabular figures with decimal commas and explicit units. Proportional lengths need numeric inputs, a declared common scale, readable values and a caption explaining what spacing means. Distinguish historical, estimated and invented material at the point of use.
6. Show a completed explanation before optional changes. Keep the reference base, changed result, concise reason, reset and full text route together. Accept added height for indispensable distinctions. Review actual adjacent sections at phone width before adopting a pattern.

## Verification and remaining questions

Run the server, then the following commands from the checkout root.

```sh
bash scripts/phase-3c2/test.sh refine
bash scripts/phase-3c2/test.sh refine stress
bash scripts/phase-3c2/test.sh refine zoom
bash scripts/phase-3c2/test.sh archive
```

[Raw layout records](refined/layout.csv) combine the ordinary and stress JSON logs in /tmp. R is static synthesis, F the print-shop fixture and L the individual activity. In the caption column adaptive means integrated. The [previous measurements and capture rules](evidence.md) remain available. Ordinary captures verify computed reader fonts, spacing, theme, preference selections and proposal typography. Current and first rows are remeasured without rewriting their original images.

- 52 ordinary observations cover 320px Día Moderna, 390px Papel Editorial, 768px Noche Editorial and 1440px Papel Editorial, plus matched baselines and caption studies. 45 separate stress observations cover 320px root text at 200%, maximum size and wide spacing at 320px, forced colors, user text spacing and 844×390 landscape. Reduced motion throughout. No diagnosed visible-node or document horizontal excess. Narrow 320px and tablet 768px are different themes and faces, so use the matched 390px set for comparisons.
- Native Chromium 400% tab zoom yielded 360×218 CSS pixels with no sheet or lab width excess on the four lesson pages. Gallery checks reached three-way review, the standalone study within the reader and the intended section after switching to the laboratory. The archive test decoded 123 image selections at 320px.
- Keyboard activation, focus outline, reset by touch or keyboard, disclosure, both price directions, denominator changes and all four barter states were exercised. Rate labels and numerical text remain independent of SVG. No listening test with a screen reader, physical device review or participant evaluation. Extreme enlargement still separates some controls from feedback.
- Future review should ask whether the fork implies an exhaustive classification, whether the limit is recalled alongside the capability and whether the learner can name the base without the bracket. Geometry and visual preference cannot answer these questions.

The project remains at the original production baseline. No authorization to migrate graphics or start the controlled experiment follows from this review.
