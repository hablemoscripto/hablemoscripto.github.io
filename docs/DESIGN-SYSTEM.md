# Design system · Classroom foundations

Baseline specification for prototypes. The classroom uses [Tailwind theme values](../tailwind.config.js) and the public page adds [scoped landing styles](../components/landing.css). The values below document both. No global token migration has taken place.

## Roles and visual hierarchy

| Role | Existing classroom reference | Landing reference | Proposed classroom use |
|---|---|---|---|
| Canvas | navy-950 #020617 | #080e1b | One calm reading background |
| Surface | navy-900 #0f172a | #111c2f | One raised area for active work |
| Divider | navy-700 #334155 | #29374d | Separate related rows without nesting cards |
| Body | navy-200 #e2e8f0 | #f5f7fb | Long-form reading |
| Secondary text | navy-400 #94a3b8 | #b4c2d6 | Metadata. Keep essential instructions at body contrast |
| Primary | brand-500 #f59e0b | #ffad29 | Dark text on amber for the main action |
| Confirmation | accent-500 #10b981 | Contextual | Pair with a label or icon. Separate pass from save |

Use the existing logo and avatar. Prototype the classroom palette first. Compare the softer landing canvas using identical lesson text before replacing a theme value. Prefer hierarchy from spacing, weight and grouping over extra badges, gradients and raised panels.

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

## Phase 1 classroom treatment · local review

[LearningDesk](../components/education/LearningDesk.tsx) and [its scoped styles](../components/education/learningDesk.css) use the softer landing canvas, a blue-green reading surface, warm amber actions, Outfit headings and Inter body text. The course catalog retains existing classroom components. The lesson title carries more visual weight than the page greeting. The mobile order is activity, optional review, module and catalog. The module sits alongside the activity above 1040px.

[LessonPlate](../components/education/LessonPlate.tsx) uses a 420 × 400 vector field. A golden sun, fine rays, stars, fine ink outlines, teal waves and a lesson-specific foreground tie the series together. The first lesson pairs fish with wheat. Other plates reuse module symbols or a certificate seal. Keep the educational prompt understandable without the image. Decorative plates are hidden from assistive technology and yield space at enlarged text sizes. Test both a short title and a long Spanish title before adding a new plate.
