# C · What can the learner vary?

[Refined mechanisms and verification](refinement.md#quantitative-and-interactive-studies)

[Review guide](README.md) · [Source](../../scripts/phase-3c2/lab.js.txt) · [Styles](../../scripts/phase-3c2/lab.css) · [Integrity rules](../phase-3c/integrity.md)

**Isolated demonstrations.** [D24](../DESIGN-DECISIONS.md#d24) approves their refined versions as references. Both invented Spanish exercises explore mechanisms independently of the lesson claims. Neither is a content-equivalent alternative in a learning study. Keep the actual graphic available for review. Never take the workshop price as historical evidence for lesson 2 or barter as a chronological explanation of lesson 1. No participant data, assessment, persistence, remote input or mandatory prediction.

## Reverse the comparison · statistics

Ask which price supplies the denominator. The learner may expect equal percentage changes because the same 3 000 COP separates the endpoints. Invert the direction while keeping both prices, the workshop, a single hypothetical interval, zero extra charges and the visual unit fixed. Each line starts at zero. Four or five equal widths of 3 000 COP show why the same difference occupies a smaller fraction of the larger base. The extra width is hatched in the opposite direction regardless of gain or loss. Its meaning is magnitude.

The two rows exchange positions while the first remains the base. A signed worked line and sentence identify the divisor. Try predicting the return rate before reversing. Then explain why doubling a length and restoring it requires halving it. **Use static paired lines instead** for a quick lookup, when both directions must be simultaneously visible, or if the learner keeps losing the first amount offscreen. Don't infer real-world reversibility with fees, changed goods or different intervals.

**Independent check.** The browser computes 100 × (end − start) / start on positive integers in thousands of COP. A separate Python Fraction check used end / start − 1 in whole pesos. The results were exactly +1/4 and −1/5. The inverse checks passed, 12 000 × 125 = 15 000 × 100 and 15 000 × 80 = 12 000 × 100. No rounding or annualization. The worked line displays a dimensionless ratio directly as a percentage. Hardcoded text, hatch counts and sign rules are specific to this closed pair. Revalidate all three if the pair changes.

## Remove a condition · process

Distinguish one person's willingness from mutual agreement. In this invented direct exchange both parties can supply their stated lots. Offers stay fixed, with no money, intermediary, negotiation, partial trades or delays. The two checkboxes independently change acceptance. They model consent in this fictional situation and have no completion meaning. The bread and pears stay with their offer labels. Feedback names the missing acceptance or the resulting recipients. Try withdrawing Ana's acceptance after a successful exchange to see whether Luis alone is sufficient. For transfer, describe which agreement is missing if two neighbors offer to swap books but only one likes the proposed titles.

| Ana | Luis | Expected outcome |
|---|---|---|
| Yes | No | Initial state. Luis still needs to accept |
| Yes | Yes | Exchange, Ana receives pears and Luis bread |
| No | Yes | Ana still needs to accept |
| No | No | Both still need to accept |

A fixed sequence would imply an order of acceptance. Independent controls expose that the order is irrelevant. **Prefer a static counterexample** if a single refusal is enough to teach the point or if introducing frictionless agreement would distort the lesson. In particular, the model establishes no historical claim about money and predicts no bargaining behavior.

## Access and review

Read the initial explanation without acting. Open “Ver todos los casos en texto” for every result without manipulating the model. The original ink drawings and bar fills are redundant with text. Keyboard users can Tab to the controls and use Space. Enter also activates buttons and disclosure. “Reiniciar” restores the initial inputs, closes the text disclosure and reports the reset without replacing the focused button. The status region contains the result and its explanation. No animation or forced scroll. Re-entering a newly mounted example starts fresh.

In isolated headless Chromium, tested both fixtures together at widths 220 and 600 CSS px with 32 and 19 px Arial respectively. Checked keyboard reversal and reset, all four consent states via Space, disclosure closure on reset and document width during transitions. These checks passed. They are separate from reader evidence. They cannot establish announcement quality or comprehension. Before adoption, listen for repeated or skipped status text with assistive technology, check whether controls and results stay in sight on short screens, and ask learners to explain a new example without the controls. The local prototype builds even the text disclosure with JS. A shipping implementation should render the complete text before any optional enhancement.
