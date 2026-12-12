# Phase 2 · The course map and the meaning of completion

12 December 2026 · Review proposal · Main at `46590fa` matches `classroom-after-phase-1` outside documentation. [D12](DESIGN-DECISIONS.md#d12--2026-12-12--phase-1-approved-and-shipped) stands. No product changes or participant findings. This is separate from the [earlier retention audit](phase-2-audit.md).

**Give students one reliable answer to “¿Ya terminé este nivel?”** Every level should have a visible finish line, a way back to what was learned and a nearby invitation to explore. Keep the desk focused on the next activity. Make the level page the place to understand the journey. A second dashboard would repeat the very information that currently disagrees.

## One learner, four answers today

A paid account has passed Principiante and the seven required lessons of Intermedio. No optional work or saved draft. All pictures in this report show the current application.

| [Desk](classroom-evidence/phase-2/desk7390.png) | [Level](classroom-evidence/phase-2/seven390.png) | [Progress](classroom-evidence/phase-2/desk7sheet390.png) | [Certificate](classroom-evidence/phase-2/cert390.png) |
|---|---|---|---|
| <img width="195" alt="Next lesson in Avanzado" src="classroom-evidence/phase-2/desk7390.png"> | <img width="195" alt="58 percent and Ver certificado" src="classroom-evidence/phase-2/seven390.png"> | <img width="195" alt="60 percent overall and 7 of 12 intermediate" src="classroom-evidence/phase-2/desk7sheet390.png"> | <img width="195" alt="Intermediate certificate opened with Enter" src="classroom-evidence/phase-2/cert390.png"> |

![The same account gets Continuar and Reclamar Certificado on Intermedio beside an available Avanzado](classroom-evidence/phase-2/cards1440.png)

**Observed.** The desk correctly offers Seguridad Operacional Avanzada. The intermediate card suggests continuing there too. The level and progress sheet count optional work against completion. Enter on “Ver certificado” opens the right document. These numbers are accurate catalog fractions. Their placement makes the student reconcile them.

## Priority and evidence

| Priority | Observed in Chromium | Technical finding and proposed acceptance |
|---|---|---|
| 1 · Trust | [Loading](classroom-evidence/phase-2/loading390.png) and [failed level](classroom-evidence/phase-2/failed390.png) both report zero. [Search during failure](classroom-evidence/phase-2/finderror390.png) tells the student to finish lesson one. | [LevelDetail](../components/LevelDetail.tsx) computes counts before checking status. Failure drops locks and can suggest starts. [LessonSearch](../components/LessonSearch.tsx) gates continuation but still classifies results from empty history. No inferred locks, starts, awards or zeros until confirmed. Preserve Phase 1 retry. |
| 2 · Completion, A5 raised to high | Above, and [82% after every required lesson](classroom-evidence/phase-2/allcoresheet390.png). [Two optional passes](classroom-evidence/phase-2/partial390.png) change 58% to 75% without changing eligibility. | [EducationPage](../components/EducationPage.tsx) divides local completions by fetched lessons_count for [LevelCard](../components/ui/LevelCard.tsx), which uses 100% for review. Certificate uses isLevelComplete. [LearningDesk](../components/education/LearningDesk.tsx), [ProgressSheet](../components/ui/ProgressSheet.tsx), level and reader sum the whole catalog. [EducationNavbar](../components/EducationNavbar.tsx) receives even a literal zero on gated level views. All route counts must agree at the same snapshot. |
| 3 · Access and wayfinding | [Fresh paid Intermedio](classroom-evidence/phase-2/start768.png) has three “Comienza aquí” labels across the outline, including both elective starts. [Unknown access](classroom-evidence/phase-2/access390.png) correctly offers retry. [Free boundary](classroom-evidence/phase-2/free390.png) claims 2,000 XP even with zero fixture XP. | Each module resets firstAvailableFound. Level and reader check the immediate predecessor. Search and continuation walk the chain. Paywall context uses all previous IDs and estimates XP as count × 100. Use confirmed core completion for explanatory copy, omit estimated XP and keep all gates. Only one recommended activity. |
| 4 · Accessibility, A7 raised to high | [320 search](classroom-evidence/phase-2/find320.png) overlaps completed status and duration. At [390](classroom-evidence/phase-2/find390.png) the paid row still collides. [Optional](classroom-evidence/phase-2/optional390.png) truncates the title. [Unknown](classroom-evidence/phase-2/findunknown390.png) crowds the access text. [Enlarged level](classroom-evidence/phase-2/midlarge320.png) clips the heading. | Search reserves a rigid right column and truncates title and blocker. A locked selection exits the handler silently. Results need full text and an actionable explanation. Test 200% visually even when body width equals viewport width. |
| 5 · Orientation | [Midpoint](classroom-evidence/phase-2/mid320.png) repeats the level three times. The 20-lesson outline measured 4,086 CSS px high at 320, 3,722 at 390, 2,756 at 768 and 2,704 at 1440. | All modules are expanded. The third contains 14 lessons. Collapsing earlier modules alone still leaves a long search. Provide a direct jump to the active row. [Advanced desktop](classroom-evidence/phase-2/advanced1440.png) has room for an editorial introduction and useful navigation. |

| Search at 320 | Failed read | Enlarged text | All required |
|---|---|---|---|
| <img width="170" src="classroom-evidence/phase-2/find320.png" alt="Overlapping lesson metadata"> | <img width="190" src="classroom-evidence/phase-2/failed390.png" alt="Failure below 0 of 20"> | <img width="170" src="classroom-evidence/phase-2/midlarge320.png" alt="Clipped level title"> | <img width="190" src="classroom-evidence/phase-2/allcoresheet390.png" alt="37 of 45 presented as 82 percent"> |

### Additional source findings

- [LessonView](../components/LessonView.tsx) checks quizPassed and current eligibility, then claims every lesson is finished. A later optional pass can repeat the milestone. Compare eligibility before and after a **confirmed** save for the same account. Offer existing certificates persistently. Use “Completaste las lecciones obligatorias” only for that transition. Keep the quiz intact.
- The level card certificate action checks completion independent of tier. The desk milestone also requires ready access and no continuation. Level and reader sit behind access checks. [Certificate](../components/ui/Certificate.tsx) displays supplied props and opens a local download/share dialog. LevelDetail supplies today's date. Avoid promising an issuance record or a permanent completion date. Keep existing eligibility and access policy until edge cases are decided.
- The Intermedio description mentions DeFi activo, which belongs to Avanzado. Its optional titles already contain “(opcional)”. Derive labels from the flag, avoid repeating the suffix, and leave source content untouched. Review replacement navigation copy with CBas.
- Preserve the strong opening [question](classroom-evidence/phase-2/new390.png), [section return](classroom-evidence/phase-2/reading390.png), [draft](classroom-evidence/phase-2/draft390.png), [restored question](classroom-evidence/phase-2/restore390.png), accent-insensitive search, prerequisite link, quiet review and direct earned seal. Keep the existing [reader navigation hook](../hooks/useLessonNavigation.ts). Generic previous/next catalog helpers cross optional boundaries.

## Verified curriculum and proposed progress contract

Enumerated [levels.ts](../data/levels.ts) in module order. 45 entries, 45 distinct IDs. Module lengths and summed duration strings below are audit examples. Times are estimates, with no extra quiz minutes assumed.

| Level | Required modules | Optional modules | Catalog |
|---|---|---|---|
| Principiante | El Dinero Está Roto 4 · Fundamentos Blockchain 2 · Tu Banco en el Bolsillo 14 | None | 20 |
| Intermedio | Análisis fundamental 3 · Gestión de riesgo 4 | Gráficos 4 · Narrativas 1 | 12 |
| Avanzado | Seguridad y riesgo 2 · Herramientas y ecosistema 8 | DeFi activo 3 | 13 |
| Course | 37 | 8 | 45 |

[Course rules](../utils/courseUtils.ts) establish the following. With paid access, finishing 44 opens 17, 13 and 20. Gráficos proceeds 13 → 14 → 15 → 16. Narrativas stands alone. Finishing 24 opens 34 and 25. DeFi activo proceeds 25 → 26 → 27. Required navigation goes 44 → 17 and 24 → 34. Each elective branch ends locally. A completed lesson remains reviewable subject to access. Never sort by ID or imply that electives require finishing their own level first.

**One derived view of progress.** Extend the existing ordered placement data in courseUtils. Expose per-module, level and course counts from unique catalog IDs, module.optional and the confirmed completion predicate. Reuse isLevelComplete, existing prerequisite helpers, canAccessLevel and [useContinuation](../hooks/useContinuation.ts). Pass the same result to every surface. No parallel catalog, persisted counters, new fetches or lesson bodies in the map. Keep XP, achievement calculations, pricing triggers, scores and reading position independent. Never infer eligibility from rounding.

| Paid fixture | Primary route | Secondary exploration | Catalog detail in Mi progreso |
|---|---|---|---|
| Principiante complete | 20 de 37 | 0 de 8 | 20 de 45 |
| Intermedio complete | 27 de 37 | 0 de 8 | 27 de 45 |
| Plus first two Gráficos | 27 de 37 | 2 de 8 | 29 de 45 |
| [All required](classroom-evidence/phase-2/allcore390.png) | Ruta completada · 37 de 37 | 0 de 8 | 37 de 45 |
| [All lessons](classroom-evidence/phase-2/full390.png) | Ruta completada · 37 de 37 | 8 de 8 | Catálogo completo · 45 de 45 |

Show one required progress line per scope, with visible counts. Omit empty elective groups. At seven passes, say “Ruta completada · 7 de 7 obligatorias” and “Opcionales · 0 de 5”. Explain “Puedes explorar estas cinco lecciones cuando quieras. Ya tienes acceso al certificado y a Avanzado.” Only use that last sentence with confirmed eligibility and paid access. Five remaining does not mean five immediately unlocked. At two passes, “2 de 5 opcionales completadas” with the next eligible lesson in each group. At 37 retain all three certificate links and invite exploration. At 45 offer review with a quiet catalog acknowledgment. No second award.

### Independent states

| Evidence | Presentation and action |
|---|---|
| Loading progress | “Consultando tu avance…” Reserve the outline. Show static titles and durations only where permitted. |
| Cold failure | “No pudimos cargar tu avance.” One retry in the active view. No made-up next step. Preserve query and expanded sections. |
| Same-account stale snapshot | “Último avance confirmado” plus retry. Keep known counts. No new milestone on stale data. |
| Entitlements loading or unknown | “Verificando tu acceso…” then “No pudimos confirmar tu acceso” with retry and free return. Never infer purchase need. Keep pending-payment hold separate. |
| Confirmed free on paid content | “Incluido en ambos planes de pago.” Keep existing paywall. Where known, state remaining prerequisites too. A purchase alone cannot skip them. |
| Confirmed prerequisite gap | Show the dependency and link the earliest actionable missing lesson. For a paid prerequisite without access, explain both conditions and offer the existing plans route. |
| Available or saved | “Disponible”, “Retomar lectura” or “Retomar el quiz” with verified context. “Completada · Repasar” on saved passes. “Opcional” is independent of all these states. |

Example for inconsistent history to test before unifying helpers — lesson 2 saved, lesson 1 missing, target 3. The reader's immediate check passes while search sees a gap. Preserve each existing authorization decision pending reconciliation. Do not silently tighten or relax access.

## Proposed experience · design hypothesis

**The desk answers “¿Qué hago ahora?” The map answers “¿Dónde estoy?”** Keep /education and its existing level and reader URLs. Use “Mi aula” for the return, “Temario” for the three-level index on the desk and “Ver temario de Intermedio” for a level. No extra screen between the student and the lesson.

1. **Desk and navigation.** Preserve the current activity and optional daily practice. Replace the three tall cards below them with three ordered chapter rows. Each gets a short outcome, required count, optional count where relevant and a precise action. A paid student at 27 sees Avanzado as next, with “Intermedio completado · Ver certificado” nearby. A free finisher keeps the seal and certificate first. Keep a resumed elective prominent with “Opcional” and a quiet “Volver a la ruta” link. Never auto-enroll a student in electives.
2. **Level.** One back link and one H1. A concrete question, one outcome, required count and action form the introduction. Use an open table of contents with expandable modules. Start with the current module open. At completion show the certificate and compact completed modules with both optional titles visible. Allow several open for comparison. Each heading keeps its outcome, count and estimated time when collapsed. A short vertical rule links required rows. End the rule at completion. Give optional work its own heading and independent groups, never a dotted extension implying unfinished work.
3. **Rows.** A check and “Completada” support review. A single amber marker and “Siguiente” or “En curso” identify the recommended row. A simple link offers available content. Locked items have readable explanations and a working link to the next requirement. Use duration from metadata, with “21 min en total” on resume. Keep the active lesson outcome visible. Avoid a long description beneath every row. At the beginner midpoint the jump should reach “Evitar Estafas en Web3” directly.
4. **Reader boundary.** Open the requested section or valid quiz using existing precedence. Reader return should expand the source module and focus its row. Preserve Back, refresh, search origin and explicit hashes. Use history entry state scoped to the account for transient orientation. At an elective end offer “Volver a Intermedio” and the next eligible required action if any. Keep paid boundaries. No changes to teaching material or quiz mechanics.
5. **Mi progreso.** Replace the large catalog dial with “Ruta del curso · 27 de 37 obligatorias”. Show three level rows, separate optional fractions, eligible “Ver certificado” links and “Catálogo · 27 de 45 lecciones, incluidas las opcionales” below. Keep the header compact, remove the ambiguous hairline on course pages or name its required scope. Keep the reader's page-position indicator separate. Close the sheet before opening a certificate and restore focus on dismissal.
6. **Search.** Keep Ctrl/Cmd+K and accent folding. Use a full-width title first, wrapping level, module and duration beneath. Last line states completion, optional status and any blocker in words. For restricted results Enter or tap opens an explanation with a named next step. Keep links outside listbox options. Preserve query and selection on return. Add visible “Cerrar” on phones. Test “bitcoin”, “velas”, “narrativas”, “arquitecturas” and no results.

### Layout sketches for discussion

Desktop, 1440px. Center a roughly 1120px spread. Keep the reading column dominant. Use the Phase 1 navy canvas, one blue-green illustrated introduction, Outfit headings, Inter text, teal completion marks and one amber primary action. Thin rules group the rest.

```
‹ Mi aula                       Temario            Buscar     Mi progreso

Intermedio                                         [Lupa sobre dos
¿Cómo comprobarías lo que promete un proyecto?       fuentes de evidencia]
Contrasta la propuesta con datos y explica un riesgo.
Ruta completada · 7 de 7 obligatorias
[Ver certificado]    Ir a Avanzado                 Opcionales · 0 de 5 ↓

En este nivel                   Ruta obligatoria
  Ruta completada               ✓ Análisis fundamental       3 de 3   63 min  ›
  Opcionales                    ✓ Gestión de riesgo          4 de 4   76 min  ›
  Siguiente nivel
                                Opcionales · 0 de 5
                                No se requieren para obtener el certificado.
                                  Gráficos                   0 de 4   81 min  ›
                                  Narrativas                 0 de 1   19 min  ›
```

Phone, 390px. Example after intentionally opening Gráficos. Keep the same document order at 320 and 768. At 768 add room for art and inline durations only when they fit. Introduce the side index above the desk's 1040px breakpoint if useful. Test whether a short level even needs the index.

```
‹ Mi aula                Buscar   Progreso
Intermedio                        [Lupa]
¿Cómo comprobarías lo que
promete un proyecto?
Contrasta la propuesta con datos
y explica un riesgo.

Ruta completada
7 de 7 obligatorias
[        Ver certificado        ]
Ir a Avanzado     Opcionales · 0 de 5 ↓

✓ Análisis fundamental          ›
  3 de 3 · 63 min
✓ Gestión de riesgo             ›
  4 de 4 · 76 min

Opcionales · 0 de 5
No se requieren para obtener
el certificado.

Gráficos                        ⌄
0 de 4 · 81 min
  Velas Japonesas y Tendencias
  Disponible · 22 min
  Soportes y Resistencias
  19 min · Primero completa
  Velas Japonesas y Tendencias
…
Narrativas                      ›
```

At 320 or enlarged type, stack actions and metadata, wrap long words, shrink then hide redundant art and use 16px gutters. Dock help in the header as on the desk. No fixed footer over the last row. Use heading buttons with aria-expanded and aria-controls, Enter/Space, normal Tab order, visible focus and scroll margins. Aim for at least 44px touch targets. Announce meaningful status changes once. Skip animated scrolling and height transitions with reduced motion. Verify focus after collapse, retry, modal return and Back.

### Illustration briefs for curriculum review

A series about **what people accept, what they can verify and what they must trust**. Each question works without the drawing. Keep the [approved engraving grammar](DESIGN-SYSTEM.md#engraved-educational-illustrations), 420 × 400 editable vectors, directional hatching, strong navy silhouettes, golden disk, teal shadows and low waves. Reserve the earned seal for achievements. Use a full plate only on the level page. Test at a 110px silhouette before drawing fine details.

| Level and anchor | Composition and proposed prompt | Misreading to test |
|---|---|---|
| Principiante · 1 | A sheaf echoes the opening plate. One hand offers grain, another holds a small stamped token above an open market ledger. The two hands break opposite edges of the sun. “¿Qué tendría que aceptar el zapatero para que puedas pagarle?” | The stamp alone gives value or every society followed one historical sequence. Keep the question about acceptance. |
| Intermedio · 17 and 19 | A tilted brass lens bridges a folded project proposal and a separate teal record of token allocations. The lens reveals one concentration of marks. “¿Cómo comprobarías lo que promete un proyecto?” | A single indicator proves quality. Ask what the second source still cannot establish. Avoid price charts and fabricated figures. |
| Avanzado · 28 and 40 | Three independent lighthouse keepers on rocky outcrops compare the same marked page by lantern light. One lamp is dark. No central tower. “Si un participante deja de responder, ¿qué tendrías que saber para evaluar el riesgo?” | A picture of three peers implies a voting threshold or guarantees resilience. Present it as an analogy. Remove the dark lamp if it suggests a specific protocol rule. |

Use scoped SVG IDs and lazy level assets. Keep all controls and text in HTML. Provide a Spanish equivalent if the artwork adds information. These are concepts awaiting review.

### External patterns and limits

- [Canvas module requirements](https://community.instructure.com/zh/instructure/kb/articles/660897-how-do-i-add-requirements-to-a-module) distinguish which items count from the order in which they must be taken. Make “Gráficos” optional while explaining why its second lesson still has a prerequisite.
- [Moodle course completion](https://docs.moodle.org/503/en/Course_completion) separates reporting from access restrictions. Keep a confirmed learning record legible during a payment check without using the count to authorize content.
- [W3C accordion guidance](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) supplies the keyboard contract. Keep the module toggle separate from the lesson action so exploring the syllabus never starts a lesson.

Public documentation only. These patterns do not establish learning effects. The proposal to keep several modules open and the value of illustrations need local testing.

## Review decisions and implementation sequence

**For CBas**

1. Approve the compact index on the existing desk and the illustrated level spread? I recommend one level page per existing URL, with no new catalog destination.
2. Approve the action hierarchy? Keep Avanzado primary on the desk at seven passes. Inside completed Intermedio prioritize “Ver certificado”, with “Ir a Avanzado” and optional discovery in sight. Use “Ver” consistently because the current action opens a dialog.
3. Confirm expected behavior for previously completed paid levels when access is no longer confirmed or the plan changes. Keep the existing policy during discovery. My recommendation is to preserve confirmed history, avoid new access claims and retain the current entry points until policy is explicit. Separately, confirm which existing rule governs noncontiguous histories before changing any check.

**After approval**

1. Frontend and curriculum pin the lesson graph, inconsistent histories, counts, failed states and certificate transitions in tests. Build the shared read model. Keep existing schema and services.
2. Prototype the seven-pass and midpoint cases at 320 and 1440. Compare to these captures. Sketch the three plates at phone scale. Review navigation copy and art with CBas before expanding.
3. Integrate the desk, level index, navbar, progress sheet and level outline together. Verify optional entry and return, certificate access and paid gates. Then align search, reader boundary messages and focus restoration.
4. Re-run the matrix at every width. Test slow and failed reads, stale retry, pending payment, both paid tiers, a saved optional quiz, changed revision, deep links, Back, refresh, modal focus, text resizing, real phones, screen readers and reduced motion. Compare saved IDs and eligible actions before and after. Preserve [Phase 1 migration limits](REDESIGN-ROADMAP.md#phase-1-release-and-migration). Ignore legacy unowned records. Never copy tab drafts between users. Checkpoint isolation remains separate. No new storage migration proposed.
5. Run the [moderated study](CLASSROOM-STRATEGY.md#first-research-round) with five Spanish-speaking adults, counterbalancing order and using equivalent tasks. Before prompting, ask “¿Qué terminaste? ¿Qué puedes hacer ahora? ¿Qué te falta para el certificado?” Ask them to reach Avanzado, find an optional lesson and explain a restriction. Repeat with a failed read and unknown purchase. Proposed threshold is four of five explaining completion and finding both destinations unaided, no false belief that a new payment or five extra passes are necessary, and no lost work or keyboard dead end. Record misunderstandings and assistance. No participants have been tested.

## Reproduction and limits

An isolated temporary extension of the [Phase 1 runner](../scripts/classroom-browser.mjs) built the current routes with Vite, local Inter and Outfit, synthetic auth and progress, fixture level rows from metadata, zero XP and a free or inversor tier. External requests and service workers were blocked. No live account, payment, production record or paid lesson body was needed. Images are viewport captures. Dashboard level icons, descriptions and gamification reflect fixtures.

For each width (320 × 844, 390 × 844, 768 × 1024, 1440 × 900), use ordered prefixes of 0, 10, 20 free and paid, 27, 29 and 45. For the 37 case filter by getCoreLessonIdsForLevel(getLevelForLesson(id)) membership before taking the prefix. A prefix of 37 alone is wrong. Open beginner at 10, loading and error. Open intermediate at 20 free, 20 unknown, 20 paid, 27 and 29 paid. Open advanced at 27 paid. At 27 open the certificate with Enter and inspect desk cards and sheet. At 37 open the sheet. Search bitcoin with 10 free, failed progress and unknown access, then velas with 27 paid. Inspect ArrowDown and Escape. Double root font size on beginner and advanced. Run the original recovery sequence after clearing fixture storage.

Chromium ran with reduced motion at all widths and touch emulation below 1000. The original runner timed out once when the search overlay intercepted a menu tap after an immediate Escape. The extended run waited 450ms after search input visibility before Escape. With that delay the four recovery sequences passed, including the menu check where applicable, second identity, storage warning and question two. Overflow was logged for inspection instead of asserted. Recheck fast dismissal independently. This is no blanket accessibility pass. Search activation on every result type, native zoom, real assistive technology, live auth transitions, delivery and persistence, optional quiz saves, network timing and learner comprehension remain unverified.
