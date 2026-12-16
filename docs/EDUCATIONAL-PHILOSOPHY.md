# Teaching approach

**Teach the learner to explain a decision.** Start from a familiar situation in Spanish. Introduce the technical term after the learner recognizes the problem. Keep a path through every core lesson that requires no real funds.

## A lesson-sized example

| Step | Student experience | Evidence sought |
|---|---|---|
| Predict | “Tienes pescado y necesitas sandalias. ¿Qué pasa si el zapatero solo quiere trigo?” | Learner notices mismatched needs |
| Explain | Show the two trades and introduce “doble coincidencia de deseos” | Learner explains why the direct trade fails |
| Change one condition | “Ahora el zapatero quiere pescado. ¿Qué cambia?” | Learner sees when direct trade can work |
| Apply later | “Ana repara bicicletas y necesita un corte de pelo. El peluquero quiere pan. ¿Cómo puede Ana conseguir el corte sin buscar a alguien que acepte reparar una bicicleta a cambio de pan?” | Learner describes separating the sale of work from the purchase of the haircut |
| Reflect | “¿Qué tendría que aceptar el peluquero para que tu solución funcione?” | Learner identifies acceptance of the medium of exchange |

Score the delayed explanation with a simple rubric. Zero means the obstacle is missing or misunderstood. One identifies the mismatch. Two explains how a mutually accepted medium allows separate transactions. Record hint use independently. This is a proposed research rubric, separate from course grades.

## Lesson authoring checklist

- Give each section an outcome that can be demonstrated with a choice, explanation or worked example. Show assumptions and units next to quantities. Explain what a chart cannot establish.
- Include one worked example, one prediction or retrieval opportunity, and feedback that identifies the misconception. Avoid rewarding recognition of a phrase that was just shown.
- Separate verifiable claims, CBas’s interpretation and credible competing explanations. Date changing claims and check the [fact register](FACT-REGISTER.md). Update the body, infographic, explanation and recycled questions together.
- Explain specialist language on first use. Prefer “billetera (wallet)” before relying on the English term. State currency with examples. Avoid presenting one country’s conventions as universal.
- Use the section tutor to ask a guiding question or give a smaller example. Provide an independent explanation when the tutor is unavailable. Never request real credentials, wallet secrets or transactions in exercises.
- Keep practice recoverable. Explain which responses count, what was saved and how to revisit the relevant idea.

## Assessment and review

Current [quiz](../components/education/Quiz.tsx) behavior counts correct items and rounds the 70% requirement up. Explain “Necesitas 7 de 9” before the attempt. Keep explanations available after mistakes. Associate each question with the section that teaches it before promising targeted links.

The [review service](../services/dailyReviewService.ts) samples eligible questions after three completed lessons, weighs elapsed time and misses, and avoids recently seen items where possible. The [daily cap](../services/reviewConstants.ts) is three. Keep review optional. Local history and cached paid questions can produce different pools on different devices. Check this before describing review as fully synchronized.

For research and practical limits see [strategy](CLASSROOM-STRATEGY.md). A certificate records completion of the required path. A delayed explanation provides a separate signal of understanding.

## Reader components · Phase 3B

- Continue the dashboard question with the actual opening example. In Lesson 1 the fish and wheat plate follows the story. Its caption identifies the offer, the need and what the other person wants. The exchange remains understandable without the artwork.
- Use “Otra mirada” only for explicitly authored counterpoints. Preserve the full argument, its attribution and the response. Give it the same reading scale and attention as the surrounding explanation. Educational review owns future mappings.
- An authored highlight gets a narrow rule. A definition names its term and relevance. A comparison keeps like units together. A risk should state what can go wrong. Do not treat green or red as sufficient evidence of a better choice.
- For formulas, preserve a readable expression with variable names, units, assumptions and a verbal equivalent. Use captioned tables with associated headers for future tabular data. Existing illustrations remain in their existing renderer. A static example, an optional checkpoint and a scored assessment have distinct meanings.
- The close preserves the disclaimer and the original quiz invitation. Test voluntary recall, varying a single input and asking about the limits of a model in 3C. No additional action is required for completion.

## Independent reasoning

[Founder approved in D23](DESIGN-DECISIONS.md#d23) · Teach students to apply an idea to an unfamiliar situation, explain their reasoning independently and identify what the evidence leaves uncertain. Prefer delayed transfer in the [first controlled experiment](phase-3c/study.md). A familiar answer, a completed task, positive usability feedback or synthetic engineering results alone cannot demonstrate educational effectiveness.

Use worked examples, prediction, guided experimentation, explanatory feedback and reflection selectively. The lesson checklist above describes teaching opportunities. It does not require every technique in every lesson. Ask which inference a control makes easier than a strong static example. Keep the simpler explanation when it serves the objective better. Preserve uninterrupted reading and an accessible equivalent path to the same reasoning. Participation remains voluntary unless a separate educational requirement receives approval. Exploration is independent of grading, progression and certification.

## Explaining relationships

[Founder approval D24](DESIGN-DECISIONS.md#d24) · [Reference demonstrations](phase-3c2/refinement.md#quantitative-and-interactive-studies)

Start from what the learner should be able to explain independently. Distinguish an observation from an interpretation, a hypothesis and the limits of the evidence. Name assumptions and the reference base beside the result. Show dependencies and exceptions directly. Choose prose when alignment would suggest a false relationship. Protect continuous reading and deliberate density by removing duplication while retaining qualifications and accessible equivalent explanations.

Invite a reversible change only when it exposes a meaningful relationship. State what remains fixed. Give immediate visual and textual feedback explaining the result, a keyboard-accessible reset and a complete path without acting. In the fictional trade, both parties must agree. In the fictional price reversal, the same absolute difference occupies a different share of each starting amount. Keep these examples distinct from observed lesson data and the controlled purchasing-power study. Exploration is voluntary and independent of assessment and progress. Judge learning through independent application under D23.

### Give both groups the same question

[D25](DESIGN-DECISIONS.md#d25) places a complete worked example before the optional prediction. State the new price assumption and original reference base before inviting reflection. Leave the outcome to the comparison. A visible example establishes exposure opportunity. Choosing a price establishes use. A positive reaction speaks to engagement. Independent explanation and delayed application require separate evidence. Prefer the simpler static explanation when reasoning is comparable and burden lower.
