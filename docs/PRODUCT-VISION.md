# Hablemos Cripto · Product design brief

Start here for classroom work. Baseline [0d8b39f](https://github.com/hablemoscripto/hablemoscripto.github.io/tree/0d8b39f) · 12 December 2026 · pre-launch. The brief records direction and proposals. Check the [decision log](DESIGN-DECISIONS.md) before treating a proposal as a commitment.

## The promise

Help Spanish-speaking adults in Latin America understand how money and crypto work, recognize uncertainty and make independent decisions. A successful student can explain a choice in their own words, identify a risk, and decide when to stop. They can practice without investing money.

CBas teaches under a pseudonym. Use the existing avatar and public handle. The founder has helped people informally with wallets and analysis. There are no enrolled students or paid outcomes to cite at this baseline. Demonstrate the product with real lessons and explain the reasoning behind examples. Publish only attributable analysis and consented feedback when available.

## People and situations to design for

These are hypotheses to test with learners.

| Situation | What the learner wants | What would convince us it works |
|---|---|---|
| Curious beginner on a phone | Try a useful example before registering | Can explain the example and find the next step unaided |
| Returning after an interruption | Pick up the unfinished thought or quiz | Recognizes the right section and knows what was saved |
| Independent learner | Understand a conflicting claim | Can distinguish the evidence, CBas’s thesis and a counterargument |
| Free learner at a locked lesson | Understand the next requirement | Can tell prerequisite, purchase and temporary access issues apart |
| Paying learner | Know what the purchase unlocked | Can locate the next eligible lesson and describe included support |

## What we are building

A guided course with a useful free beginning, deliberate practice, progress recovery and optional depth. Prioritize the journey from a first example to a second voluntary visit. Use the existing three levels and 45 lessons, including 20 free. The two paid plans share the curriculum. Keep commercial terms in [paymentService](../services/paymentService.ts) and verify operating promises before launch.

Leave investment signals, public performance rankings, trading incentives and pressure to buy outside the core learning experience. Defer new dashboards, placement tests and social features until a concrete learning problem warrants them.

## Success

The first product question is whether a beginner can complete lesson one and return for another meaningful activity. The learning question is whether they can apply the idea to a different situation later. Track both. A quiz pass alone gives limited evidence of transfer. See the [research plan](CLASSROOM-STRATEGY.md) for definitions, safeguards and a study script.

## Working documents

- [Roadmap](REDESIGN-ROADMAP.md) sets the sequence and acceptance criteria.
- [Classroom audit](CLASSROOM-AUDIT.md) distinguishes observed behavior, source findings and open checks.
- [Teaching approach](EDUCATIONAL-PHILOSOPHY.md) and [UX principles](UX-PRINCIPLES.md) define how lessons and controls should work.
- [Design system](DESIGN-SYSTEM.md) maps the existing brand to classroom use.
- [Curriculum roadmap](CURRICULUM_ROADMAP.md) and [fact register](FACT-REGISTER.md) remain the editorial records.

At the end of each design session update the evidence, decisions and next experiment. Keep internal planning in English and learner-facing examples in natural Spanish.

## Permanent classroom information architecture

Founder approved · 12 December 2026 · [Phase 2 review](PHASE-2-REVIEW.md)

| Surface | Learner question | What gets priority |
|---|---|---|
| Dashboard | ¿Qué hago ahora? | One valid next action, with interrupted work first. The compact course index supports exploration. |
| Curriculum | ¿Dónde estoy y qué voy a aprender? | A level question, the learning outcome, accessible module outline and precise requirements. |
| Progress | ¿Qué he conseguido y qué me falta? | Confirmed main route progress, level certificates and separate optional counts. Catalog coverage is secondary. |

Use these questions to decide where a new control belongs. Keep estimates of reading position, quiz drafts and confirmed academic results distinct. Completing a level, finishing the course's main route and exploring the entire catalog are three different accomplishments.
