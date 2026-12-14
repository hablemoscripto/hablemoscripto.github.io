# Six places where the picture carries the lesson

[Refined slot-by-slot differences and continuing holds](refinement.md#updated-preservation-decisions)

[Exploration](README.md) · [Placement ledger](../phase-3c/graphics.csv) · [Preservation method](../phase-3c/graphics.md#content-preservation) · [Review safeguards](../phase-3c/integrity.md)

**14 December 2026 · Local source and rendering audit, open for editorial review.** The shorthand 4.4 means lesson ID 4, section 4, or `LESSONS_DATA[4].sections[3]`. Links below pair the section with its displayed definition. Baseline `09a2f2b`, last approved reader `248eccf`. The [validator](../../scripts/phase3c-graphics.mjs) passed locally for 45 lessons, 411 sections, 179 distinct mapped definitions and 164 overlapping placements. It rendered one figure per match in memory. Six free, static placements follow. None precedes an immediate checkpoint. Only 2.1 has a section-level date. Deployed content parity remains unverified.

[lessonService](../../services/lessonService.ts#L179) joins by ID and exact title. [SectionRenderer](../../components/lesson/SectionRenderer.tsx#L244) inserts the resolved figure after the text, ahead of section help. This blocks fallback features, highlights and comparison layouts. Four selections have none of these fields. Two lose authored material even though their main paragraph survives. The [six renderers](../../components/lesson/infographics/spec.tsx) contain readable HTML text. Decorative icons and dots are hidden from assistive technology. The following order is from markup inspection, with no claim about actual speech output. In [light reading environments](../../components/lesson/preferences.css#L74) the enclosing inset stays navy. Its internal labels often use fixed Tailwind small and extra-small sizes outside the main prose preference rules.

## 1.2 · Six properties

[Source](../../data/courseData.ts#L122) · [iconGrid](../../data/lessonInfographics.ts#L25) · `2a0e90bba17b` · Nothing suppressed.

- **Role and visible path.** Main prose frames six criteria through a long historical process. The figure adds the claims about gold and the policy-dependent supply of fiat money. Its three-column vocabulary cards read across by row, then in one column on phones. Each title and gloss is a paragraph. The six terms appear only here in this section.
- **Keep together.** Scarcity and value, divisibility and small payments, durability and time, portability and use, fungibility and equal units, verification and deception. Keep the fiat qualification even if the repeated count disappears.
- **Review.** A gem does little to define scarcity. A useful diagram would explain why two equal units can substitute for one another. Any grouping into pairs is an editorial aid. It must avoid suggesting a dependency, an exhaustive economic law or a guarantee against fraud. Review historical generalizations with the economics editor.

## 1.3 · Goods under different constraints

[Source](../../data/courseData.ts#L127) · [steps](../../data/lessonInfographics.ts#L8) · `0ab87b7492b1` · Nothing suppressed.

- **Role and visible path.** Main prose explicitly discusses both properties and state minting and taxation. The ordered list has visible numerals and a spine. The first three cases use warning styling. Their actual failure modes are stated in text. The fourth carries an approximate size analogy.
- **Keep together.** Cowries in Africa and Asia, outside supply and scarcity. Salt, usefulness and divisibility alongside humidity and ease of coastal production. Cattle, value alongside problems making change and moving goods. Gold and silver, scarcity, durability, divisibility and recognition. The approximately 22 m cube concerns extracted gold alone.
- **Review.** The list supplies no dated transitions between cases. Avoid arrows, a final winner, a missing-property score or a claim that every blank is a failure. A historian should check the anecdotes and alternative explanations. Obtain a dated source before drawing the cube to scale.

## 2.1 · Two different benchmarks

[Source](../../data/courseData.ts#L309) · [statCards](../../data/lessonInfographics.ts#L70) · `898e8de7f78f` · Nothing suppressed.

- **Role and visible path.** The November 2026 date precedes the introduction. It includes housing alternatives, an explicit course thesis about monetary policy and a warning that gold appreciation exaggerates the apparent loss. Then come a summary line and three cards, each label → value → small supporting text. The last two numbers share red emphasis.
- **Keep together.** Federal minimum hourly wage in US dollars. The first two cards give monthly gold equivalents of about 7.9 oz in 1971 at USD 1.60/h and USD 35/oz, then about 0.31 oz at USD 7.25/h and about USD 4,070/oz at the lesson cut. The third reports about 43% lower real purchasing power against **1968**, adjusted by consumer prices, attributed to EPI. It is a cumulative difference with its own base. No common bar axis, ratio between the cards or annualized reading is justified.
- **Review hold.** [F-010](../FACT-REGISTER.md#estado) is marked verified. [EPI figure 9](https://www.epi.org/publication/wage-suppression-in-10-charts/) supports the 1968 comparison. The [linked gold series](https://goldvetted.com/us/gold-price/history/) was inaccessible during this review. [Federal Reserve History](https://www.federalreservehistory.org/essays/gold-convertibility-ends) places USD 35 in a fixed convertibility regime. That alone cannot establish a retail transaction. The visible cards lack monthly hours, gold price series, exact observation days and a defined ounce convention. The section date cannot fill those gaps. Before a worked calculation, the economics editor should document each observation and the hours convention. Keep both the arithmetic and any causal interpretation out of new emphasis until resolved.

## 2.6 · A tendency and its limit

[Source](../../data/courseData.ts#L339) · [comparison](../../data/lessonInfographics.ts#L44) · `0ec1198ba2da` · Nothing suppressed.

- **Role and visible path.** The paragraph denies immediate or proportional transmission. The left heading has a red cross and governs three bullets. The right heading has an arrow and governs another three. The full-width small caption comes last. Phones preserve that sequence.
- **Keep together.** Money growing faster than goods, the simplifying case of unchanged goods, a tendency for prices to rise and lower purchasing capacity **if** salary and savings lag. Preserve the 2008–2019 exception, low consumer inflation, proposed asset channel with stocks, bonds, property and lesson 3 reference, productivity, demand and expectations. Retain the long-horizon and high-inflation qualification in the caption.
- **Review.** Three bullets on each side do not establish three equivalent attribute pairs. Prefer an argument followed by a counterexample, with the scope visible in both reading modes. A monetary economist should check geography, aggregate, inflation measure and the proposed transmission channel before diagramming a causal chain.

## 4.4 · Changes in new issuance

[Source](../../data/courseData.ts#L759) · [timeline](../../data/lessonInfographics.ts#L246) · `627ccfcd5191` · Features and highlight suppressed by figure precedence.

- **Role and visible path.** Main text attributes the limit to code and node enforcement. The introduction describes roughly four-year reductions and contrasts scheduled issuance with discretion. A vertical ordered list gives 2009, reductions one through three, April 2024 (fourth), then highlighted 2140. Details say 50, 25, 12.5, 6.25 and 3.125 BTC each ten minutes, then zero new BTC at the cap. Each date or ordinal precedes its detail. Equal visual gaps obscure the last jump.
- **Hidden source.** `features[0]` repeats the start and fourth reduction but qualifies the endpoint as approximate. `features[1]` expands the fiat contrast, schedule since 2009 and resistance to discretionary acceleration. `features[2]` expands the retained node statement with scale and rejection of invalid issuance. `highlight` adds a population comparison, lost-key estimate, millionaire comparison and digital scarcity claim. These are separate, time-sensitive assertions with no dates here. Keep them out of new chart marks pending sourcing.
- **Review.** Show skipped events explicitly. Separate the new subsidy per block, the average interval and the cumulative cap. [Bitcoin FAQ](https://bitcoin.org/en/faq#why-do-i-have-to-wait-for-confirmation) explains the variability of block arrival. Technical review must approve any unit clarification and estimated date language. The ordinal positions cannot encode elapsed years. Zero at the end concerns new issuance alone. Never extrapolate price.

## 5.9 · What a record establishes

[Source](../../data/courseData.ts#L1103) · [checklist](../../data/lessonInfographics.ts#L396) · `8a169ac0d0b7` · Features suppressed by figure precedence.

- **Role and visible path.** A one-line introduction leads to two headed lists. Green checks identify a hard-to-alter digital property record and automated conditional rules. Red crosses identify inability to guarantee external truth, including bad inputs, and the speed/decentralization tradeoff. All four are reference items. There is no stored or tickable state.
- **Hidden source.** `features[0]` scopes the record to tokens at an address and public verification. `features[1]` explains programs and includes the critical exception of creator-reserved power. `features[2]` adds a named example distinguishing a recorded balance from product honesty. `features[3]` explicitly names security, decentralization and scalability, says simultaneous maximization is **very difficult** and gives platform characterizations. That qualification is in tension with the categorical heading. The platform comparison needs its own review.
- **Review.** Request technical and editorial resolution of the missing exception and the trilemma wording. Distinguish a recorded address from a legal determination of ownership. Keep the capability and its boundary available together. A check may be useful for a genuine action elsewhere. Here it risks implying completion or endorsement.

## Where the format earns its place

These are judgments of structural fit among free definitions inspected. Additional examples are source contrasts only, outside the six rendered comparisons. No endorsement of their claims or proposed changes to those placements follows.

| Family | Strong fit to retain | Weak fit to reconsider |
|---|---|---|
| Icon grid | 5.11 gives three dimensions with diagnostic questions | 7.2 flattens the relationship of recovery material, keys and address |
| Steps | 35.3 has genuine prerequisites and a final record | 1.3 turns parallel cases into an apparent procedure |
| Statistics | 2.1 first two labels repeat a unit and expose inputs | 2.12 mixes exchange quotes and domestic purchasing power across time windows |
| Comparison | 2.6 keeps the objection in view alongside the thesis | 4.5 promises three objects and relegates one to a note |
| Timeline | 4.4 through the fourth reduction has a clear ordinal task | 3.4 puts concurrent events and a retrospective result on one line |
| Checklist | 38.12 helps recover concrete conduct rules | 5.9 turns conditional capabilities into categorical ticks |

**Release status for every record above.** No replacement approved. The founder retains publication authority. No external reviewer has been appointed. The validator result applies to the baseline. Before any shared migration, design and curriculum must reconcile each proposed delta and the hidden fields, and engineering must verify the full affected ledger, nonvisual parity, reading anchors and fallback behavior against the authorized delivery revision.
