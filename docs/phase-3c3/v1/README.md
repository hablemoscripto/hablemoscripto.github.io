# Phase 3C.3 closed · Purchasing power v1

**16 December 2026 · [Founder decision D25](../../DESIGN-DECISIONS.md#d25) · Technical prototype freeze**
[Local gallery](http://127.0.0.1:4400/?views=89&width=390&at=prompt) · [All approved readers](http://127.0.0.1:4400/?views=189&width=390&at=section) · [Future preparation](handoff.md) · [Source checksums](SHA256SUMS)

The annotated checkpoint `classroom-phase-3c3-prototypes-v1` identifies the approved source, isolated harness and review evidence. Baseline `951dcd3e40254f3df965bea49962565c96ef6d04`. Production reader checkpoint `classroom-after-phase-3b1` remains at `248eccf`. No permission to expose candidates to students follows. Formative findings could justify a new version before a separate feasibility freeze.

## Candidate manifest

All three readers use free Lesson 1 §5, the matched title and spec digest 28b3e3191a16. The [preservation record](../record.md) documents the suppressed highlight and financial holds. Surrounding sections, help, assessment boundaries, preferences, navigation and recovery use the existing reader with local synthetic providers. Only the following three entries designate v1.

| Candidate and local entry                                                     | Default, behavior and accessible path                                                                                                                                                                                                                                                    | Matched evidence                                                                                  |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [A · Existing calculator](http://127.0.0.1:4401/education/lesson/1#seccion-4) | Original [calculator](../../../components/lesson/infographics/InflationCalculator.tsx) and [formula](../../../utils/purchasingPower.ts). 1 000 000 COP, 6%, 10 years. Original optional ranges, three presets, calculation, caption, claims, appearance and polite output remain intact. | [Phone](A390.png) · [Desktop](A1440.png)                                                          |
| [B · Static](http://127.0.0.1:4408/education/lesson/1#seccion-4)              | Divided scale, printed 25% and both full workings in ordinary reading order. No teaching input.                                                                                                                                                                                          | [Phone](B390.png) · [Desktop](B1440.png)                                                          |
| [C · Guided](http://127.0.0.1:4409/education/lesson/1#seccion-4)              | Same opening, text, checks and initial comparison. Native 25% and 50% radios change the final price, count and length. 25% restores the default. One atomic status reports the comparison. Selection is local to the mounted instance. Both workings remain visible throughout.          | [Phone](C390.png) · [Desktop](C1440.png) · [50% phone](C390-50.png) · [50% desktop](C1440-50.png) |

### Exact teaching revision

The [shared JSX](../../../scripts/phase-3c3/figure.tsx.txt), [styles](../../../scripts/phase-3c3/figure.css) and [model](../../../scripts/phase-3c3/model.mjs) are authoritative for B/C. The launcher uses the units representation in both, with choice enabled only in C. The founder approved the alternative order and one new sentence. It appears once as normal reader prose directly above the unchanged silent invitation, with the same prominence in both.

> En el segundo caso, la misma canasta cuesta un 50 % más que al inicio.
>
> Antes de mirar el segundo caso, ¿qué pasará con el saldo y con lo que puedes comprar?

1. Open with the approved fictional COP disclosure, fixed contents, proportional portions, one year, no deposits, withdrawals or interest, 1 000 000 COP and ten baskets at 100 000 COP.
2. Distinguish the account balance from what it buys.
3. Work through 25%. The new price is 125 000 COP. Eight baskets cost the full million and were worth 800 000 COP at the initial price. Two fewer out of ten is a 20% decrease.
4. State the second scenario relative to the **initial price** and invite silent prediction as quoted above. No result, required response, hint, scoring or gate is added.
5. Show the original ten-unit scale and 25% comparison. Both periods show the same balance. Only C offers reversible selection. The visual marks repeat labeled text.
6. Work through 50%. At 150 000 COP the million buys “seis canastas completas y dos tercios de otra”. The exact quantity times the new price returns the million. Its starting-price equivalent is approximately 666 667 COP. Fractional arithmetic is never required for educational credit.
7. Retain “El saldo no cambió. Divide el saldo por el nuevo precio. Estas tasas son supuestos.” Explain the starting-peso basis and household limits. These are alternative endings of one hypothetical year, with no sequential increase or forecast.

The [first order](../README.md) and [earlier alternative](../order/README.md) remain historical evidence. Archive ports 4402–4407 cover these sequences and the two other visual studies. Neither the archive nor founder controls are experimental arms. The [Spanish study protocol](../../phase-3c/study.md) is unchanged.

## Review and reproduce

From a clean checkout of the annotated tag with lockfile dependencies installed, run `sha256sum -c docs/phase-3c3/v1/SHA256SUMS`. The list pins the candidate source, calculator, relevant reader and fixture inputs, fonts, protocol and checks. The tag pins the rest of the repository. Run `bash scripts/phase-3c3/review.sh` with Chromium and Playwright Core available, overriding CHROMIUM and PLAYWRIGHT_CORE if needed. Local builds use temporary directories, ports 4400–4409 and local fonts. Stop with Ctrl+C. In a second terminal run `bash scripts/phase-3c3/review.sh v1` for arithmetic, browser, native zoom, order and gallery checks. This regenerates v1 evidence. Timing and pixels may vary by host. Use a disposable checkout for reruns. The older test, order and timings modes target archive evidence.

### Measured exposure

[Distance data](distance.csv) · [Layout](layout.csv) · [Recovery and requests](checks.json) · [Native zoom](zoom.json). Positions are rounded CSS pixels from the top of the figure. Pair end includes the second initial-peso equivalent. Height includes interpretation and limitations. Ordinary captures use Papel, Editorial, 18px and normal leading in independent contexts.

| View                            | Scenario | Invitation | Visual | Pair end | Height |
| ------------------------------- | -------: | ---------: | -----: | -------: | -----: |
| [390 B](finalB390-prompt.png)   |    1,109 |      1,189 |  1,327 |    2,086 |  2,585 |
| [390 C](finalC390-prompt.png)   |    1,109 |      1,189 |  1,327 |    2,137 |  2,637 |
| [1440 B](finalB1440-prompt.png) |      774 |        823 |    930 |    1,566 |  1,882 |
| [1440 C](finalC1440-prompt.png) |      774 |        823 |    930 |    1,618 |  1,934 |

The new sentence adds 80px to each 390px figure relative to the previous alternative. B and C still differ by 52px. A measures 906px on the same phone and 763px at desktop. The founder accepts the longer route for initial formative review. At 320px with maximum reader settings C reaches 7,588px. At 200% root text it reaches 11,282px. Check fatigue and separated controls and results with actual readers.

With the invitation centered, the first words of the second quantity are below both phone screens. They can already appear in [desktop B](finalB1440-center.png) while still below [desktop C](finalC1440-center.png). Scrolling, headings and direct control navigation can bypass the invitation. The clarification matches the information offered before prediction. It cannot ensure attention. Repeating 25% directly afterwards may still confuse a reader.

### Verification and limits

- The [browser suite](../../../scripts/phase-3c3/check.mjs) and [sequence checks](../../../scripts/phase-3c3/order.mjs) compare surrounding section text, both worked records without acting, exact strings, visual defaults, reading order, accessibility snapshots, computations and reversible changes. Removing only the new paragraph restores the earlier alternative’s common markup. The invitation precedes C’s selector. The 50% fill reaches two thirds of the starting length. The [independent vectors](../../../scripts/phase-3c3/math.mjs) verify exact thirds, round only the equivalent and alternate 1,000 times.
- Forty layout observations cover ordinary mobile and desktop, tablet, large desktop, short landscape, themes, faces, all sizes, spacing, forced colors, reduced motion, touch and keyboard. No measured horizontal excess. Native Chromium 400% produced 320 × 218 CSS px in all three. These checks do not establish assistive speech quality or physical-device usability.
- Repeated selection retained visible position and synthetic storage. Aa, focus mode and help preserved selection. The first explanatory paragraph stayed visible but its top shifted by up to 80px on reset. Reload restored the default. Direct §5 entry, §6 bookmark recovery, quiz question recovery and a separate Lesson 2 checkpoint passed. No new assessment or tracking. Earlier independent review covered the preceding candidates. These final checks are engineering evidence only.
- All nine local variants built separately. Clean Vite builds with the same dependencies and no local environment files produced 71 byte-identical files before and after the isolated additions, including worker output. Scans of generated text assets found no matches for the checked moderator phrases or 130 long text samples from 25 protected lessons. These checks cover the local artifacts only. Review assets and documentation stay outside application output. The gallery alone supplies comparison controls. The neutral entries omit the frame helper. Local ports are for controlled rehearsal and cannot enforce participant blinding. No study service was published.
- The primary comparison remains C versus B on delayed unaided transfer, with separate uncertainty scoring. C adds choice, conditional display and opportunities for repetition. The comparison cannot isolate prediction. B can be preferable. Neither use, exposure, engagement nor technical verification demonstrates learning.

**Review holds.** A reproduces the product faithfully. Its historical and country claims, loss framing and currency interpretation remain unverified. No external reviewer has been appointed. Resolve the [editorial queue](../record.md) and assess the surrounding history for all three before showing anyone. B/C still need language, accessibility and instructional review. See the [future handoff](handoff.md) for consent, accommodations and separate authorization.
