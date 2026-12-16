# Design system · Classroom foundations

The [engraved illustration standard](#engraved-educational-illustrations) and quiet gamification are approved brand direction across Hablemos Cripto. The classroom uses [Tailwind theme values](../tailwind.config.js) and the public page adds [scoped landing styles](../components/landing.css). The values below document both. No global token migration has taken place.

## Roles and visual hierarchy

| Role | Existing classroom reference | Landing reference | Classroom use |
|---|---|---|---|
| Canvas | navy-950 #020617 | #080e1b | One calm reading background |
| Surface | navy-900 #0f172a | #111c2f | One raised area for active work |
| Divider | navy-700 #334155 | #29374d | Separate related rows without nesting cards |
| Body | navy-200 #e2e8f0 | #f5f7fb | Long-form reading |
| Secondary text | navy-400 #94a3b8 | #b4c2d6 | Metadata. Keep essential instructions at body contrast |
| Primary | brand-500 #f59e0b | #ffad29 | Dark text on amber for the main action |
| Confirmation | accent-500 #10b981 | Contextual | Pair with a label or icon. Separate pass from save |

Use the existing logo and avatar. The approved dashboard uses the softer canvas and amber from the landing palette. Check reading contrast in context before extending these choices to other surfaces. Prefer hierarchy from spacing, weight and grouping over extra badges, gradients and raised panels.

## Proposed reading scale

| Element | Mobile | Desktop | Behavior |
|---|---|---|---|
| Page heading | 28–32px | 36–42px | Outfit 700, wrap long titles |
| Section heading | 22–26px | 26–30px | Outfit 600–700, leave room for anchors |
| Body | 17–18px | 18–20px | Inter 400, line height 1.6–1.75, aim for 60–70 characters per line |
| Controls | 16px | 16px | Inter 600 with clear focus |
| Supporting text | 14px | 14–16px | Use sentence case and readable contrast |

Use 4, 8, 12, 16, 24, 32 and 48px spacing increments. Start phone layouts with 16–20px side padding. Preserve a single reading column until an outline can sit beside it without compressing content. The 320px layout must accommodate long Spanish labels and larger system fonts.

## Component contracts

| Component | Preserve | Prototype or check |
|---|---|---|
| [Navigation](../components/EducationNavbar.tsx) | Search shortcut and progress entry | Compact phone header, direct return action and accessible names |
| [Level card](../components/ui/LevelCard.tsx) | Next prerequisite and cost distinctions | Required count first, optional count second, retry state without percentages |
| [Progress sheet](../components/ui/ProgressSheet.tsx) | Single place to inspect the course | Same denominator labels as level and certificate |
| [Lesson section](../components/lesson/SectionRenderer.tsx) | Short section links, inline visual and local help | Keep a short example visible early. Reserve space for sticky navigation |
| [Quiz](../components/education/Quiz.tsx) | Question navigation, draft and save feedback | Visible current question after reload and item-specific remediation |
| [Search](../components/LessonSearch.tsx) | Discoverability of locked lessons | Full title on focus, metadata on its own row and clear path to the prerequisite |
| [Modal](../components/ui/Modal.tsx) | Keyboard dismissal and focus restoration | Announce purpose, contain focus and avoid conflicts with chat |
| [Tutor](../components/ChatWidget.tsx) | Help in context | Keep text and active controls visible when collapsed or expanded |

## Accessibility and release checks

Target WCAG 2.2 AA. Compliance has not been assessed. Check the rendered colors, including translucent surfaces, for [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) of 4.5:1 for ordinary text and 3:1 for large text. Aim for 44 × 44 CSS pixel touch controls. The [AA target-size criterion](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) sets 24 × 24 with exceptions. Check spacing where controls are close.

- Verify [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) at 320px, 200% text resizing and 400% browser zoom from a 1280px viewport. Include tables, infographics and quiz ordering.
- Check [visible keyboard focus around sticky UI](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). Aim for the entire control visible. Verify the software keyboard, safe areas and tutor overlay on a real phone.
- Test reduced motion, loading, empty, stale, offline, save failure and success. Communicate every state with text. Verify a complete attempt with a screen reader.
- Compare cold and warm lesson loads on the same device and connection. Record when the first action works, layout movement and quiz response latency. Run with real fonts and service worker enabled before release.

## Approved classroom hierarchy

[LearningDesk](../components/education/LearningDesk.tsx) and [its scoped styles](../components/education/learningDesk.css) use the softer landing canvas, a blue-green reading surface, warm amber actions, Outfit headings and Inter body text. The Phase 2 index and curriculum use the same editorial palette. The lesson title carries more visual weight than the page greeting. The mobile order is activity, optional review, module and catalog. The module sits alongside the activity above 1040px.

## Engraved educational illustrations

Engraved educational illustrations are a defining part of the Hablemos Cripto brand. Use them to give a learner a concrete object or relationship to recall. The [first lesson artwork](../components/education/LessonPlate.tsx) is the visual reference. Its fish and wheat connect the learner’s goods to what the shoemaker wants. The Spanish question supplies the missing sandals and invites a prediction.

| Original narrative illustration | Reusable module treatment | Earned milestone |
|---|---|---|
| <img width="230" src="classroom-evidence/phase-1/new390.png" alt="Fish and wheat in front of a golden sun"> | <img width="190" src="classroom-evidence/phase-1/next320.png" alt="Bitcoin symbol inside an engraved medallion"> | <img width="230" src="classroom-evidence/phase-1/boundary390.png" alt="Certificate seal on completing the beginner level"> |

### Drawing and composition

- Begin with one question the learner can answer in their own words. Choose familiar objects from the actual lesson. Convey exchange, scarcity or a change in conditions through placement and scale. Avoid decorative token piles, price predictions, luxury imagery and implied financial rewards.
- Build the silhouette first. Use a dark, continuous outer contour, lighter internal strokes and directional hatching that follows the form. Preserve areas of solid color between marks. The fish uses a 2.6-unit contour and roughly 1.5-unit scale detail. Finer marks may disappear on a phone without losing the subject.
- Reuse the 420 × 400 SVG viewBox. The reference sun sits near (206, 193) with a radius of 115. Use its circular frame, sparse stars and short radial strokes to lead the eye inward. A low band of waves grounds the scene. Let one or two objects break the circle to create depth. Vary the subject and pose while keeping the perspective, line weight and light consistent.
- In a wide lesson panel, keep copy on the left and give the illustration about 46% of the panel width on the right. On phones, place it beside the title at roughly 37% width. Let the question and action use the full width below. Reduce detail first. Hide decorative art if enlarged text needs the space. Keep labels, numbers and controls in HTML.
- Use a module medallion when no original scene is ready. A single relevant symbol sits inside the engraved rim. Preserve the distinction between a topic symbol and an earned seal. The opening lesson and the three level covers have bespoke scenes.

### Illustration palette

| Role | Reference colors | Application |
|---|---|---|
| Paper and ink | `#080e1b`, `#111e32`, `#071e32`, `#382817` | Navy canvas and surface, cool contours, warm outlines on grain |
| Light | `#ffdd83` to `#de691a`, `#ffe499` | Golden sun, sparing star and edge highlights |
| Warm foreground | `#ffc04b`, `#f39223`, `#ffe4a3` | Wheat, warm highlights and reflected light |
| Cool foreground | `#50b7c6`, `#126285`, `#7ddbd6`, `#2b93a4` | Teal subject, deep blue shadows and wave lines |
| Interactive amber | `#ffad29` on the button with `#091121` text | Keep the main action distinct from the illustrated gold |

Use the warm and cool families together. Reserve the strongest light for the teaching subject. A decorative gradient may suggest light, but value changes and linework should still describe the form when viewed in grayscale.

### Future curriculum artwork

1. Curriculum and design agree on the lesson ID, intended explanation, possible misconception and one visual idea. For inflation, a candidate is the same shopping basket at two moments with different quantities. State the comparison assumptions alongside it. Avoid invented price data.
2. Sketch at phone size and compare alongside the opening plate. Prioritize original scenes where a relationship is hard to explain in words. Reuse a symbol for a straightforward topic. Do not imply that an engraved object is a historical artifact or evidence for a claim.
3. Keep editable vector sources with the project. Reuse shared framing, isolate subject geometry and scope SVG gradient and pattern IDs when several plates can render together. Avoid embedding raster textures, remote assets or large artwork libraries in the initial classroom bundle.
4. If the prose carries the full idea, mark the illustration decorative. If a diagram teaches information, provide an accessible Spanish name and equivalent explanation, with units, dates and sources where applicable. Review changing claims against the [fact register](FACT-REGISTER.md). Never make color or motion the only cue.
5. Compare rendered screenshots at 320, 390, 768 and 1440 CSS pixels with real Spanish titles, enlarged text and reduced motion. Verify silhouette, reading order, action visibility and contrast. Ask a learner what the illustration helped them understand before expanding the series.

### Quiet gamification

The next learning activity has the strongest action. Keep XP, streaks and achievements secondary. Offer review as an optional invitation below continuation. Welcome a return after any absence without loss warnings or guilt. Avoid rankings, forced streak prompts and trading incentives.

Give genuine milestones room to breathe. Pair an earned seal with the specific accomplishment, confirmed completion and a clear certificate action. Separate an estimated reading position, quiz score and saved completion. Never show an unconfirmed award, and preserve a calm reduced-motion experience. Future achievement and certificate designs should use the same engraved craft while leaving the lesson itself uncluttered.

## Curriculum and progress

Follow the [three classroom purposes](PRODUCT-VISION.md#permanent-classroom-information-architecture). The course index uses a chapter number, outcome, progress and action on a single ruled row. At narrow widths the count and action stack below the outcome. The level cover carries the only narrative artwork on the page. Use a single H1 and a short question. On phones, let the question span the width under the illustration. Remove the plate when text needs its space. Use a single required progress line. Give the final certificate a primary action on the completed level while the dashboard continues the next eligible activity.

### Vocabulary

These three meanings are permanent across the dashboard, curriculum, search, reader and progress sheet. The founder approved them with Phase 2 on 13 December 2026.

- **Ruta principal** counts confirmed passes on the certification path. Explain that every lesson on this path in a level is needed for that level's certificate. A check and a text label mark completion.
- **Contenido opcional** has its own fraction. The branch can begin after the previous level's main path and the usual access check. Lessons inside each module retain their sequence. Make return to the main route explicit.
- **Progreso del catálogo** counts both groups. Show this in the progress sheet after per-level results. Reserve “Catálogo completo” for coverage of every lesson. Catalog achievements may require optional work. They never confer certificate eligibility.

Use the [shared summary](../utils/courseUtils.ts) for confirmed numbers. A missing snapshot has no personal fraction. Distinguish loading, retry, last confirmed data, paid restriction, payment confirmation and the next lesson prerequisite. Avoid estimating XP from lesson counts.

### Illustration collection

**Founder approved · 13 December 2026.** The [grain and ledger, magnifying lens and lighthouse plates](classroom-evidence/phase-2-after/collection.png) are permanent visual references for future curriculum artwork alongside the Phase 1 barter scene.

[LevelPlate](../components/education/LevelPlate.tsx) shares the sun, orbit, radiating ticks, stars, engraved waves and wheat of [LessonPlate](../components/education/LessonPlate.tsx). React scopes each engraving's paint references. The market's token repeats the grain engraved on it. The ledger returns in the investigation scene, now read against a separate proposal. The third scene uses independent beacons with matching signals. The learner question and outcome carry the meaning in HTML. These are analogies, with no data values, historical dating or consensus threshold implied. Keep recognition seals separate.

Review the [rendered series](PHASE-2-REVIEW.md#the-three-plates) together at display size and 110px before adding chapters. Compare silhouette, highlight placement, density of lines and negative space. Look for accidental implications of profit, centralized authority or guaranteed outcomes.

## Editorial reader · Phase 3B

[D20](DESIGN-DECISIONS.md#d20--phase-3b-direction--13-december-2026) records the approved direction. These scoped [reader rules](../components/lesson/reader.css) supersede the proposed scale for lesson pages. See the [corrected visual review](PHASE-3B-REVIEW.md).

| Element | Production candidate |
|---|---|
| Canvas | #080f1d, ink #e1e7ee, supporting #b4c2d6, accent #ffba55. Approximate solid-color contrast against the canvas is 15.4, 10.6 and 11.3 to one respectively. Check interactive states independently. |
| Opening | One wrapping h1 in Outfit 700, 32–46.4px at standard text size, 28.8px on short screens. Route, ordinal and grouped time precede it. Level in navigation, module and authored introduction in the index. |
| Narrative | Inter 400, 1.125rem at 1.7, paragraph separation 1.05em, emphasis 650 with available fallback. Left aligned, ragged right. Preserve authored punctuation and accents. At 642px the measured median full line in Lesson 1 is 72 characters. |
| Sections | Outfit 650, 1.43–1.78rem, leading 1.23. Keep heading IDs, text and order stable. Put contextual help after the explanation. No button between a heading and the concrete example. |
| Figures | Up to 750px in the article. Use the intrinsic container width for nested stacking. Keep text labels, units and calculation assumptions visible. Use tabular numbers and group digits. Prefer stacking the value below the label to compressing the type. |
| Navigation | Desktop outline from 1100px. One sticky local bar, 53px at default size or 45px on short screens. Index dialog with real fragment destinations, live reading location and quiz action. The toolbar and both outlines follow the reading line independently of the bookmark. Keep the final ordinal through the end of the article and indicate Quiz when the assessment reaches that line. Focus centers the same-width article and mutes secondary marks. Keep the exit, index, help, commercial disclosures, educational disclaimer and resources reachable. |
| Closure | Separate the educational disclaimer, assessment invitation, existing result controls and next destinations with spacing. A confirmed pass and the page position have independent displays. |

**Otra mirada.** Use only the authored counterpoint type. Keep the label, scales icon, cool double rules and original h2. Use the main narrative face, measure, contrast, emphasis, lists and paragraph rhythm. No alert styling or automatic inference from vocabulary. Use a cited quotation only for attributable words. Preserve the definition list and distinguish the term, definition and relevance. See [component guidance](EDUCATIONAL-PHILOSOPHY.md#reader-components--phase-3b).

Preserve small-screen gutters of at least 16px. Use meaningful HTML text for relationships in engraved scenes. Keep monetary quantities out of artwork. A future preference should preserve the visible passage across reflow, support reset and avoid fetching an alternate face before selection. Validate enlarged type and native zoom separately.

## Reading preferences · Phase 3B.1

Founder approved on 14 December 2026. Preserve this lesson-specific contract during the [future graphics review](REDESIGN-ROADMAP.md#phase-3c-handoff).

[Decision D22](DESIGN-DECISIONS.md#d22--lesson-reading-preferences--14-december-2026) · [Visual review](PHASE-3B1-REVIEW.md) · [Tokens and controls](../components/lesson/preferences.css)

| Surface | Paper | Panel | Ink | Secondary | Accent | Focus on radios |
|---|---|---|---|---|---|---|
| Noche | #080f1d | #101c2d | #e1e7ee | #b4c2d6 | #ffba55 | #94e1ef |
| Día | #f5f8fc | #ffffff | #13283e | #445972 | #884300 | #075b77 |
| Papel | #f7eedc | #fff8e9 | #392b22 | #685449 | #863a0e | #20595f |

- Keep appearance on `main.reader`. Use the local paper, surface, ink, muted, gold, mark and edge tokens. Mark dark diagrams, features and checkpoints with `reader-inset`. The quiz and resources retain navy. Engravings keep their original colors with a dark ground under the image and a themed semantic caption.
- Moderna uses Inter. Editorial uses Source Serif 4 for narrative, examples, counterarguments and definition prose. The picker uses a local serif preview until the optional pair loads. Keep headings in Outfit, interface labels and quantitative tables in their established roles. The narrative scale is 1.125rem times 1, 1.12, 1.25 or 1.5. Unitless leading is 1.7, 1.85 or 2. Paragraph separation stays proportional at 1.05em. The default definition hierarchy is preserved.
- Use a single Aa action with a label containing the visible text. Maintain a visible dismissal action, keyboard focus return, native radio groups, textual names, checkmarks and a distinct focus outline. Give targets at least 44px height. Hide decorative size samples before crowding percentages. Let the panel scroll independently at high zoom. Preserve zoom, native font overrides, the existing focus exit and reading width.
- Never preload the optional family for a default reader. Warm it alongside lesson data only for a validated returning serif selection. Use genuine upright and italic variable cuts. A load failure retains Inter and exposes a status message.

## Educational figures

[Approved D24](DESIGN-DECISIONS.md#d24) · [Matched references](phase-3c2/refinement.md) · [Reading sequence](phase-3c2/refined/sequence-adaptive.png)

For future educational figures, inherit the article measure, reading face, size, spacing and theme. Use adaptive ink in Noche, Día and Papel. Reserve navy for intentional engraved artwork or a demonstrated benefit in a particular component. Keep the existing inset treatment intact until a placement is reviewed. Give each figure a descriptive accessible name. Show a heading when it introduces a new question and a visible caption when it explains scale, scope or context. Use numbers only when the reader needs a cross-reference.

| Family | Approved visual and instructional reference |
|---|---|
| Properties | [Inline definitions](phase-3c2/refined/1.2-R-390-paper-adaptive.png) with selective explanatory engraving. The divided coin illustrates division. |
| Independent examples | [Parallel cases](phase-3c2/refined/1.3-R-390-paper-adaptive.png) with a shared constraint joined once. Reserve numbering for genuine order. |
| Statistics | [Separate bases](phase-3c2/refined/2.1-R-390-paper-adaptive.png). Label quantities, units, assumptions, period, source and limitations directly. Use proportional lengths only on an honest common scale. |
| Comparisons | Align [equivalent attributes](phase-3c2/refined/2.1-F-390-paper-adaptive.png) by row. Let an [argument and its counterexample](phase-3c2/refined/2.6-R-390-paper-adaptive.png) follow each other with qualifications attached. |
| Timelines | [Align milestones, values and marks](phase-3c2/refined/4.4-R-390-paper-adaptive.png). Distinguish sequence from elapsed time, gaps from intervals, estimates from observations and a rate from a cumulative amount. |
| Checklists | [Pair each capability with its limit](phase-3c2/refined/5.9-R-390-paper-adaptive.png) when explaining boundaries. Preserve exceptions at equal prominence. Reserve completion controls for actions. |

Use tabular numerals. Compute proportional marks from numeric values and a defined scale. Verify changed, skipped and reordered inputs. Prefer direct labels, neutral connectors for association and arrows only for justified direction. Teal can identify the relationship and amber the boundary or base. Keep equivalent text or tables, conditions and reference labels available without color, motion or interaction. Test consecutive figures in real lessons with narrow and enlarged text. Remove repeated furniture before shortening the explanation.

### Purchasing power · controlled reference

[D25](DESIGN-DECISIONS.md#d25) approves the [divided quantity scale](phase-3c3/v1/finalC390-chosen.png) for isolated Lesson 1 candidates. Repeat the unchanged balance in digits. Show the price per basket beside the affordable quantity. Divide a shared zero-to-ten length into equal basket units with words for the fractional case. Keep the new scenario in ordinary prose immediately before the emphasized invitation. Only C adds the native two-choice group. Keep the static records visible. This reference has no production migration authority.
