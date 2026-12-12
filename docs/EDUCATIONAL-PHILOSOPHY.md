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
