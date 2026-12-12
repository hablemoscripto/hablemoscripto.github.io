# Phase 2 · Curriculum review

13 December 2026 · Founder approved · Final curriculum and search refinements included. [Discovery](PHASE-2-DISCOVERY.md) · [Decisions](DESIGN-DECISIONS.md) · [Roadmap](REDESIGN-ROADMAP.md)

**The same student can finish Intermedio, open the certificate, start Avanzado and still have all five optional lessons available to explore.** The two screenshots below use the same seven intermediate passes and no optional passes. The primary action changes by context. The desk leads to Seguridad Operacional Avanzada. The level offers the existing certificate first.

| Before | After | Next activity on the desk |
|---|---|---|
| <img width="248" alt="58 percent on the completed intermediate level" src="classroom-evidence/phase-2/seven390.png"> | <img width="248" alt="Ruta principal completada, 7 de 7, certificate, Avanzado and optional count" src="classroom-evidence/phase-2-after/seven390.png"> | <img width="248" alt="The desk opens the next advanced lesson" src="classroom-evidence/phase-2-after/desk7390.png"> |

![Intermediate graduation at 1440px](classroom-evidence/phase-2-after/seven1440.png)

The [certificate view](classroom-evidence/phase-2-after/certseven390.png) now identifies the date as “Fecha de consulta”. A successful saved transition across the main route threshold can show the reader milestone. Completing an elective or repeating a lesson cannot trigger that milestone again. Eligibility, historical dates and permission to retrieve content are different questions. See [D15](DESIGN-DECISIONS.md#d15--2026-12-12--authorization-boundary-approved).

## The three plates

![Engraved grain, token and ledger, a lens comparing sources, and independent lighthouses](classroom-evidence/phase-2-after/collection.png)

| Phone rendering | Size check |
|---|---|
| ![Three classroom plates at 390px viewport](classroom-evidence/phase-2-after/phone-plates.png) | ![Same series rendered from SVG at 110px per illustration](classroom-evidence/phase-2-after/plates110.png) |

The first two scenes share a ledger. The wheat stamped on the token connects the objects of exchange. A lens brings one part of a separate record into focus. No axes, market forecasts or invented prices are taught through the drawing. Three beacons and a repeated signal suggest coordination across separate sites. The [alternative composition](classroom-evidence/phase-2-after/alternative.png) compared three matching record houses. In design review their triangular roofs suggested banks. The beacons were easier to distinguish from the other two chapters at small size. This is an artistic judgment. Ask learners what the different sizes of the towers suggest before extending the series.

The collection and phone strip arrange actual browser crops in curriculum order. The 110px check and alternative are vector previews. [Editable geometry](../components/education/LevelPlate.tsx) and [shared frame](../components/education/LessonPlate.tsx) remain in the project. The illustrations carry no essential information outside the Spanish text.

## Course index

**Before**

![Previous three level cards](classroom-evidence/phase-2/cards1440.png)

**After**

![Chapter index showing outcomes, separate counts and actions](classroom-evidence/phase-2-after/cards1440.png)

The index follows the desk and optional daily practice. It reads the local ordered curriculum directly, removing the dashboard's level-row request and its independent totals. The same [course summary](../utils/courseUtils.ts) supplies the level pages, progress sheet, navigation and learning desk. It intersects saved passes with known placements. Unavailable counts remain null. A confirmed zero is meaningful. An entitlement never comes from the count.

## Orientation and module exploration

| Beginner before | Beginner after | Jump to the current lesson |
|---|---|---|
| <img width="208" alt="Beginner midpoint with repeated headings" src="classroom-evidence/phase-2/mid320.png"> | <img width="208" alt="Beginner cover with ten main lessons completed" src="classroom-evidence/phase-2-after/mid320.png"> | <img width="208" alt="Evitar Estafas as the next eligible lesson" src="classroom-evidence/phase-2-after/current320.png"> |

[Beginner desktop](classroom-evidence/phase-2-after/mid1440.png) · [Intermediate tablet](classroom-evidence/phase-2-after/start768.png) · [Advanced phone](classroom-evidence/phase-2-after/advanced390.png)

![Advanced level with its first module expanded on desktop](classroom-evidence/phase-2-after/advanced1440.png)

The first incomplete eligible lesson gets the main emphasis when there is no valid interruption. The lesson list follows module order. Heading buttons expose duration, learning outcome, counts and expansion state. Multiple modules can be open. “Ver mi lugar” jumps past completed work even inside the 14-lesson beginner module. Returning from a row via browser Back or the reader's Volver uses the lesson fragment. No new bookmark store is introduced.

| Collapsed modules | Gráficos expanded | Two electives completed |
|---|---|---|
| <img width="248" alt="Completed path, all modules collapsed" src="classroom-evidence/phase-2-after/seven390.png"> | <img width="248" alt="Optional first lesson available, later lessons have requirements" src="classroom-evidence/phase-2-after/openseven390.png"> | <img width="248" alt="The first two Gráficos lessons are complete and the third is available" src="classroom-evidence/phase-2-after/openpartial390.png"> |

[Desktop elective detail](classroom-evidence/phase-2-after/openseven1440.png) · [Advanced with one elective](classroom-evidence/phase-2-after/optionalAdvanced390.png) · [Specific prerequisite](classroom-evidence/phase-2-after/optionalLock390.png) · [Returning to an optional quiz](classroom-evidence/phase-2-after/optionalDraft390.png)

A deliberate elective interruption has priority over an automatic next recommendation. Students can return to the main route from the module, the reader or the course index. The final elective returns to its group. Paid lesson bodies in these tests were short local stand-ins. The titles, module flags, navigation, quiz renderer and restoration code are the actual application.

## Mi progreso

| Before at 37 | Seven intermediate passes | All main lessons | All lessons |
|---|---|---|---|
| <img width="184" alt="82% catalog as primary" src="classroom-evidence/phase-2/allcoresheet390.png"> | <img width="184" alt="27 of 37 with 7 of 7 intermediate" src="classroom-evidence/phase-2-after/desk7sheet390.png"> | <img width="184" alt="37 of 37 with 8 optional lessons left" src="classroom-evidence/phase-2-after/allcoresheet390.png"> | <img width="184" alt="Main and catalog complete" src="classroom-evidence/phase-2-after/fullsheet390.png"> |

[Main route complete on the desk](classroom-evidence/phase-2-after/allcore390.png) · [Complete catalog](classroom-evidence/phase-2-after/full390.png)

The top line uses Ruta principal. The sheet names Contenido opcional where it exists. Progreso del catálogo stays below the level results. Completing the entire catalog changes the acknowledgment and leaves the three certificate requirements intact. The old unlabeled navbar hairline is gone. The mobile menu identifies the main route. Catalog-based achievement wording is separate from certificate eligibility. Achievement IDs, conditions and XP rules are unchanged.

## Search, access and recovery

| Search before | Search after | Requirement action | Large text |
|---|---|---|---|
| <img width="185" alt="Overlapping badges on a narrow phone" src="classroom-evidence/phase-2/find320.png"> | <img width="185" alt="Wrapping search results at 320px" src="classroom-evidence/phase-2-after/find320.png"> | <img width="185" alt="Open the earliest prerequisite or return to results" src="classroom-evidence/phase-2-after/blocked390.png"> | <img width="185" alt="Long Spanish result at doubled root size" src="classroom-evidence/phase-2-after/longLarge320.png"> |

The first audit caught an overlay after immediate Escape. Inspection found that both focus requests were scheduled for the next frame, while Escape depended on focus already being inside the modal. The modal now sets initial focus during layout. Search and progress use immediate dismissal. The phone menu restores focus before the new dialog takes it. The explanation view retains the query and selection. A search is local to the current dialog.

| State | Evidence and expectation |
|---|---|
| Progress still loading | [Level](classroom-evidence/phase-2-after/loading390.png) shows curriculum metadata without personal counts. |
| Failed read | [Before](classroom-evidence/phase-2/failed390.png), [after](classroom-evidence/phase-2-after/failed390.png) and [search](classroom-evidence/phase-2-after/findfailed390.png). Retry replaces invented zeros and blockers. |
| Stale history | [Last confirmed snapshot](classroom-evidence/phase-2-after/staleLevel390.png) is labeled. |
| Missing prerequisites | [Paid learner midway through Principiante](classroom-evidence/phase-2-after/early390.png) gets a specific next step. |
| Free boundary | [Confirmed restriction](classroom-evidence/phase-2-after/free390.png) uses actual main counts and omits inferred XP. |
| Unconfirmed access | [Retry](classroom-evidence/phase-2-after/access390.png) and [search](classroom-evidence/phase-2-after/findunknown390.png) avoid treating a failed read as a sales opportunity. |
| Pending confirmation | [Synthetic hold](classroom-evidence/phase-2-after/hold390.png) identifies an unconfirmed purchase. The desk suppresses additional purchase actions while waiting in this mounted session. |
| Text enlargement | [Before](classroom-evidence/phase-2/midlarge320.png), [after](classroom-evidence/phase-2-after/midlarge320.png) and [progress](classroom-evidence/phase-2-after/sheetLarge320.png). Reflow checks include usable search input width. |

## Verification and reproduction

[Browser harness](../scripts/classroom-browser.mjs) · [Curriculum checks](../scripts/curriculum-browser.mjs) · [Catalog tests](../scripts/classroom-nav-runtime.mjs)

The runner creates a temporary local Vite build. It substitutes authentication, gamification, progress, entitlement, payment and database providers. The temporary checkout button reports an invented pending reference. It never submits a purchase. Synthetic paid lesson responses are deliberately small and use two answerable questions for controlled save tests. No live account or remote lesson is needed. The browser blocks external requests and service workers. The real bundled first lesson exercises Phase 1 restoration.

| Synthetic task | Observed outcome |
|---|---|
| New, returning after three passes, midway through the free level | The first and fourth destinations remain correct. At ten passes the level jumps to lesson ID 38. The student's position follows metadata order. |
| Reading, draft, explicit section, reload, second account and unavailable storage | The saved section, question two and selected answer returned. Opening an empty quiz did not replace the reading action. The second identity started fresh. Blocked storage produced a warning. |
| Paid Intermedio at 20, 27 and 29 completed lessons | One recommended start, two independent optional entry points, internal locks, 7 of 7 at both 27 and 29, optional counts 0 and 2. The intermediate certificate opened with Enter and focus returned after Escape. |
| Free boundary, owned plan, unknown access, loading and simulated confirmation delay | Free users saw the paid boundary. Unconfirmed or already-owned plan links did not open the checkout stub. The pending reference suppressed repeat offers on the current dashboard. |
| Optional study and save | The optional quiz resumed from the dashboard. Its saved pass produced no new certificate action. A failed main-route save withheld the milestone until retry. |
| Advanced and catalog | Both paid tiers exercised. One advanced elective pass allowed the second lesson while the third was locked. All main lessons gave 37 of 37 with 37 of 45 catalog. All passes gave 37 of 37 and 45 of 45. |
| Search | Completed, blocked, paid, optional, unknown, unavailable and empty results exercised. A blocked result linked to the earliest missing lesson. Search retained the query on return from the explanation. |
| Layout and input | 320 × 844, 390 × 844, 768 × 1024 and 1440 × 900 CSS px. Touch emulation below 1000px, keyboard across widths, reduced motion, 200% root font and long Spanish titles. Direct Escape and hit testing ran with both motion preferences. |

The 37-case fixture filters main lessons **before** taking a prefix. The 29-case fixture follows the catalog through the first two Gráficos lessons. The 43-case fixture includes all five intermediate electives and the first advanced elective. Profile XP and badges are fixture values. Counts and timing in this report describe synthetic classroom states.

Reproduce from the repository root with Node 26.14, Chromium 159, Playwright Core 1.63 and the same Inter and Outfit variable normal Latin WOFF2 files described in the [Phase 1 review](PHASE-1-REVIEW.md#reproduction-and-limits).

```sh
node --test scripts/*.test.mjs
node_modules/.bin/tsc --noEmit
npm run build
PLAYWRIGHT_CORE=/absolute/path/to/playwright-core CHROMIUM=/path/to/chromium CLASSROOM_FONTS=/path/to/fonts node scripts/classroom-browser.mjs --curriculum
```

The command prints a temporary capture directory. Compare the same account, width and lesson graph when judging visual changes. The diagnostic checks cover content width and selected interaction targets. They cannot certify WCAG compliance.

## Limits and next research

- **No participant sessions.** Reuse the [moderated tasks](CLASSROOM-STRATEGY.md#first-research-round). Before hints ask “¿Qué terminaste? ¿Qué puedes hacer ahora? ¿Qué te falta para el certificado?” Ask for an elective, its first dependency and the way back. Record what the engravings suggest. No claims about comprehension, conversion or retention follow from the browser runs.
- Check physical phones, virtual keyboards, 400% browser zoom, forced colors, screen readers and non-Chromium browsers separately. Native share, certificate downloads, service-worker updates, live identity changes, production paid content, persistence and actual payment settlement were not verified.
- A saved browser heading and a tab-local quiz have different lifetimes. Existing unowned keys remain unused. The current location fragment returns to a lesson row. It does not synchronize expanded sets, drafts or search across tabs, accounts or devices. The mid-lesson checkpoint key remains separate future work.
- Existing authorization is unchanged. Dashboard certificate actions retain their original completion check. The level view still checks entitlements. A historical record under changed access conditions requires the [separate policy task](REDESIGN-ROADMAP.md#future-dedicated-task--academic-history-and-certificate-records). No historical date, permanent identifier or verification service was created.
- For noncontiguous saved histories, the reader and outline retain the immediate predecessor check. Search and continuation retain the full-chain check. Eligibility still requires all main passes in the level. Reconcile any historical gaps explicitly before changing those rules.

## Implementation record

| Revision | Scope |
|---|---|
| `42a1e01` | Discovery and local annotated checkpoint `classroom-before-phase-2` |
| `012eaf7` | Derived counts and catalog invariants |
| `4856548` | Shared engraving frame and three illustration subjects |
| `41b792e` | Chapter index and curriculum |
| `c882e84` | Search, progress, access messages, reader navigation and certificate transitions |
| `2a7e143` | Synthetic evaluation and recovery regression |

The local run passed TypeScript, ESLint on the changed source and test files, all 11 Node test files, the production build and both browser sequences at all four widths. The rapid search loop made 24 immediate dismissals across the motion and width combinations. It asserted input focus, dialog removal and hit testing of the progress control before activating it at the end of each batch. No fixed sleep separates these operations. Full-page fixture loads still allow time for initial rendering.

Refinements during review included reducing repeated requirement links, removing estimated XP from boundary copy, changing the catalog achievement label from “Analista Certificado” to “Analista integral” to avoid implying a second certificate, making the sheet immediate and reducing dialog gutters and input padding at 200% text. The enlarged search regression caught horizontal overflow in the result count footer after the first padding adjustment. The final run passed after removing its negative margins.

[First visit](classroom-evidence/phase-2-after/new390.png) · [Reading return](classroom-evidence/phase-2-after/reading390.png) · [Quiz draft](classroom-evidence/phase-2-after/draft390.png) · [Restored question](classroom-evidence/phase-2-after/restore390.png) · [Intermediate milestone after save retry](classroom-evidence/phase-2-after/savedMilestone390.png)

## Final approval and verification

The founder approved the curriculum and the [three permanent chapter illustrations](#the-three-plates). The release uses `classroom-before-phase-2` and `classroom-after-phase-2` as its boundaries. The final check covers the production build, full ESLint, TypeScript, Node tests and the four-width synthetic Chromium matrix. These are engineering checks. Learner research remains separate.

The supporting line under Ruta principal now distinguishes new, partially complete, finished and unavailable records. Last confirmed data can describe completion without making a fresh availability promise. The browser checks include all three completed levels, a singular remaining lesson and both failed and delayed reads. The Node tests also cover plural agreement and a hypothetical single-lesson level.

| Principiante | Intermedio | Avanzado |
|---|---|---|
| <img width="220" alt="20 of 20 complete" src="classroom-evidence/phase-2-after/beginnerDone320.png"> | <img width="248" alt="7 of 7 complete with certificate available" src="classroom-evidence/phase-2-after/seven390.png"> | <img width="248" alt="10 of 10 complete" src="classroom-evidence/phase-2-after/expertPartial390.png"> |

[One lesson remaining](classroom-evidence/phase-2-after/oneLeft390.png) · [Next lesson in search](classroom-evidence/phase-2-after/searchNext390.png) · [Available elective](classroom-evidence/phase-2-after/optional390.png)

Keep the [prerequisite history review and Phase 3 handoff](REDESIGN-ROADMAP.md#pre-launch-technical-review--inconsistent-prerequisite-history) on the roadmap. Phase 5 owns further progress-sheet visual refinement. Historical dates and verifiable records require dedicated policy and service work.
