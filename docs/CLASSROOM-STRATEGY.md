# Classroom strategy and research plan

[Audit](CLASSROOM-AUDIT.md) · [Brief](PRODUCT-VISION.md) · [Decisions](DESIGN-DECISIONS.md)

## Recommendation

First make returning to an interrupted activity predictable. Keep the catalog, exercises, unlock rules and prices fixed during the experiment. A new onboarding survey would add work before the first demonstration of value. Revisit personalization after observing where novices actually need help.

## External evidence and its limits

| Source | Relevant pattern | What to test here |
|---|---|---|
| [Institute of Education Sciences practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Distributed practice, worked examples interleaved with problems, retrieval and explanatory questions have different levels of support | Pair the barter story with a new scenario, then ask for an explanation on a later visit. The guide does not validate our exact scheduling formula |
| [Brilliant](https://brilliant.org/) | The product describes a shared interactive canvas and guided questions | Ask for a prediction before moving the inflation slider. Offer one hint tied to the current concept |
| [Khan Academy Library](https://support.khanacademy.org/hc/en-us/articles/360037127892-What-are-Mastery-Challenges-in-course-Mastery) | A documented version of Mastery Challenges revisits prior skills based on progress. Its help page limits this description to the Library experience | Explain why a previous concept has returned. Keep review distinct from moving forward |
| [Duolingo](https://blog.duolingo.com/new-subjects/) | A streak can continue through different learning activities | Credit practice and a lesson as meaningful activity. Show a calm invitation after a missed day |
| [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Narrow layouts must preserve information and functions for ordinary vertical reading | Check real Spanish content at 320 CSS pixels and at 400% zoom from 1280px |

These are public descriptions and guidance. No competitor account walkthroughs were performed. Product descriptions illustrate design choices. They do not establish impact on this audience.

## Prototype brief

Compare the current dashboard with a version that puts a single course action first. Use the same name, copy length, saved state, plan and review question in each condition. Keep the review visibly available. Avoid combining this experiment with changes to XP, color palette or lesson requirements.

| State | First information | Primary action | Secondary action |
|---|---|---|---|
| Fresh account | “Breve historia del dinero · 18 min” and the barter outcome | Empezar la primera lección | Ver el temario |
| Mid-reading | Lesson title, saved section and total duration | Retomar lectura | Ver secciones |
| Valid quiz draft | “Pregunta 2 de 9 · 1 respuesta guardada en esta pestaña” | Retomar el quiz | Repasar la lección |
| Just completed third lesson | Next eligible lesson and duration | Empezar la siguiente lección | Repasar una pregunta |
| Required path complete | Certificate eligibility and pending optional count | Ver certificado | Explorar opcionales |
| Confirmed free boundary | What was completed and what requires payment | Explorar el siguiente nivel | Repasar gratis |
| Unknown progress | “No pudimos cargar tu avance” | Reintentar | Ver el temario |

For direct lesson links, honor an explicit valid fragment first. An intentional review link should never throw the student straight back into the quiz. For ordinary return, prefer a valid unfinished attempt in this tab, then a readable saved section, then the first eligible unfinished required lesson. Full access and prerequisite checks precede every resume recommendation. Completed levels can offer certificates independently of the next action.

### A proposed phone view after lesson three

> **Siguiente lección**  
> Bitcoin: La Salida · 22 min en total  
> Descubre qué problema intenta resolver Bitcoin y qué riesgos conserva.  
> **[ Empezar la lección ]**
>
> Repaso de hoy · 1 pregunta sobre el dinero  
> [ Practicar ahora ]
>
> Nivel principiante · 3 de 20 completadas  
> [ Ver mi ruta ]

On desktop, keep this reading order and place the outline alongside it. When there is a draft, replace the first block with the question number and resume action. Never display “guardada” until the storage operation succeeds.

## First research round

Recruit five Spanish-speaking adults as a proposed starting sample. Include first-time learners and people who have used a wallet. Include phone-first use and one keyboard-only session. Informal contacts can participate if they understand the purpose. Ask permission to take notes. Use sample accounts, fictitious examples and no personal balances. Participation does not imply endorsement.

1. **First visit.** “Tienes veinte minutos. Muéstrame cómo empezarías y qué esperas aprender.” Record first click, time until lesson content appears and what the person thinks counts as completion.
2. **Interruption.** Ask them to answer question one, go to question two, then reload. “Sigue donde estabas.” Record whether they find the restored answer and whether they attempt the same work again.
3. **Competing tasks.** With three completions, “Quieres continuar el curso. Después, busca una forma de practicar algo anterior.” Record order, scrolling, mistaken clicks and perceived obligation.
4. **Error.** Simulate failed progress loading. “¿Qué crees que pasó con tu avance? ¿Qué harías ahora?” Record whether the person believes work disappeared.
5. **Eligibility.** Show a complete required intermediate path with five optional lessons left. “¿Ya puedes obtener el certificado? ¿Qué te falta?” Then show the unpaid and unknown-access cases separately.
6. **Delayed transfer.** Invite a return 3–7 days later. Use the alternate example in the [teaching guide](EDUCATIONAL-PHILOSOPHY.md). Record unaided explanation before any hint.

Alternate which design people see first and use equivalent examples to reduce rehearsal effects. Capture one row per task with participant code, device, variant, first action, assistance, outcome, time, misunderstanding and a short consented quote if useful.

Proposed design threshold for a second round — at least four of five complete the resume task unaided, nobody interprets a failed read as erased progress, and everyone can reach the task with the keyboard. Any lost answer or misleading charge prompt blocks release. These thresholds guide iteration. Five people cannot establish a conversion lift.

## Measurement contract

Use [existing analytics](../utils/analytics.ts) as a starting point. Event calls in code do not prove collection. Validate in a test property before interpreting counts. Keep preview interactions outside official progress.

| Question | Definition | Availability |
|---|---|---|
| Does the first lesson lead to completion? | Unique first-time lesson 1 starters with a saved lesson 1 pass in 7 days divided by unique first-time starters with a full 7-day observation window | Existing lesson_start and lesson_complete calls. Verify deduplication and stable identity first |
| Can people resume? | Eligible returns where the saved section or question is reached without restarting divided by eligible returns | Proposed resume_offered and resume_reached, plus observed usability tasks |
| Do they practice again? | First-pass learners with a later lesson start or submitted review on a different local day within 7 days divided by first-pass learners with full follow-up | Verify review logging and timezone semantics before combining |
| Did the idea transfer? | Participants giving a correct explanation on the new scenario divided by those attempting it before hints | Manual rubric. Report missing follow-ups separately |
| Did we damage trust? | Record save failures, successful retries, repeated charge prompts and reported loss of work per relevant attempt | Proposed diagnostics and support review |

Use only necessary event fields such as activity type, lesson ID, device class and outcome. Exclude raw answers, tutor text, contact details, wallet addresses and transaction references. Start with actual counts and task observations. Reserve randomized conversion tests for sufficient traffic.
