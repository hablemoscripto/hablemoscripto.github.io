# Phase 3B.1 · Reading preferences

14 December 2026 · **Proposal for founder review** · Local exploration only

[Compare the 43 captures offline](phase-3b1/index.html) · [Prototype](../scripts/lectura/) · [Approved reader](PHASE-3B-REVIEW.md) · [Decision record](DESIGN-DECISIONS.md)

**Keep the first visit exactly as it reads today.** Give the student one Aa button between Índice and Enfoque. Let them change the page they are reading, see the effect immediately and return to the same sentence. Start with three backgrounds, two faces, four sizes and three line heights. Leave column width in the lab and omit automatic system appearance.

| A · Direct access | B · Via Índice |
|---|---|
| [![Papel and Source Serif 4 in the lower sheet](phase-3b1/preview390.jpg)](phase-3b1/preview1440.jpg) | [![Centered settings from the index](phase-3b1/center390.jpg)](phase-3b1/center1440.jpg) |

## Founder review

1. **Entry.** Choose direct Aa (recommended) or the [explicit entry inside Índice](phase-3b1/index390.jpg). A costs a fourth toolbar target. B costs a second action and obscures the text at the center of the screen.
2. **Scope.** Approve the four groups above for a later implementation, or retain the experimental desktop column group. My vote is to remove it. The standard measure already fits both faces.
3. **Light appearances.** Accept navy insets for teaching graphics and assessments, or require component-specific light treatments before release. I recommend the insets for the first iteration, with a separate contrast check on each embedded component.

### Try it locally

Run `bash scripts/lectura/review.sh` at the repository root and open [the comparison menu](http://127.0.0.1:4381/). Use Back to return to the menu. The three columns open the reference and variants A and B for free lessons 1, 2, 5 and 7. The launch links supply simulated prior progress. The two variants share local choices. Reference ignores those choices. Focus remains independent and persists across all three. Use a fresh browser profile for the initial comparison.

- Start halfway through a long paragraph in 7. Try Papel, Source Serif 4, 150 % and Amplio. Close, toggle focus, then reset. Follow a word near the top of the page.
- Change a slider in 1, switch backgrounds and inspect the amount. Answer a checkpoint in 2 before resetting. Return to a partially answered final quiz in the same tab.
- Try B with the keyboard. Open Índice, then Preferencias de lectura. Escape returns to the index. A second Escape returns to the strip.

The clean checkout began at `main` = local `origin/main` = `8d4b47e`. The local before and after 3B tags resolve to `12a7d28` and `8d4b47e`. The comparison uses that reader source and its classroom harness, without live services. The [launcher](../scripts/lectura/start.mjs) builds into a temporary directory, reuses local fixture providers and fonts and adds a conditional guard immediately **after** the live location update in the temporary LessonView. No private corpus is loaded. The lab script activates only on the variant links. All 12 launch links were opened in Chromium. No production source, course material, access rules, database or grading changes.

## Why these choices

The [product promise](PRODUCT-VISION.md) and [teaching approach](EDUCATIONAL-PHILOSOPHY.md) put understanding a concrete example first. Settings should never displace that example or require configuration to begin. The [UX principles](UX-PRINCIPLES.md), [reader audit](CLASSROOM-AUDIT.md), [discovery](PHASE-3A-DISCOVERY.md), [recovery contract](PHASE-3A1-REVIEW.md), [earlier comparison](PHASE-3B-EXPLORATION.md), [design system](DESIGN-SYSTEM.md) and [priorities](REDESIGN-ROADMAP.md#reader-priorities) constrain the experiment. The current outline, visible location, exit, learner-owned recovery and classroom behavior stay in place.

**Design precedents.** These are documented product patterns, without claims of effectiveness for our learners.

- [Apple Books](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/27/ios/27) combines themes with deeper spacing controls and reset. [Kindle](https://digprjsurvey.amazon.com/csad/help/node/T5Y94BzSCGwm0vd75W) uses Aa and themes. Borrow a recognizable entry and a clear way back. Avoid saved combinations and extra tabs.
- [Kobo](https://help.kobo.com/hc/en-us/articles/360017639913-Adjust-font-size-and-change-the-font-style-on-your-Kobo-eReader) offers fine spacing adjustment. [Instapaper](https://instapaper.com/docs/getting-started/mobile-apps) gives readers font, size, margins and leading. [Historical Pocket coverage](https://thenextweb.com/news/with-2-million-downloads-since-rebranding-pocket-launches-a-suite-of-new-features-themes) describes sepia, dark and larger sizes. These informed the range explored.
- [Firefox Reader View](https://support.mozilla.org/en-US/kb/firefox-reader-view-clutter-free-web-pages) separates layout from appearance. [Microsoft Immersive Reader](https://support.microsoft.com/en-us/powerpoint/use-immersive-reader-in-powerpoint) includes educational spacing support. Keep the educational interactions in the original document.

**Evidence and limits.** [Wallace et al., 2022](https://www.bendsawyer.com/wp-content/uploads/2025/05/Wallace-et-al_2022_Toward-Individuated-Reading-Experiences.pdf) found variation in which fonts supported faster reading across individuals. That supports offering choice. It cannot establish that Source Serif 4 improves comprehension in Spanish. The [W3C discussion of publication identifiers](https://www.w3.org/dpub/IG/wiki/Task_Forces/identifiers) informed the distinction between a location inside text and its changing page coordinates. The specific control count, palette and anchor below are design judgments tested in a browser.

## What changed in the browser

[Desktop preview](phase-3b1/preview1440.jpg) · [Phone preview](phase-3b1/preview390.jpg) · [B entry](phase-3b1/index1440.jpg) · [B center](phase-3b1/center1440.jpg)

A uses a native modal dialog positioned below the strip on the right at roomy desktop sizes. It covers the outline before the text. On a phone the sheet leaves the beginning of the visible passage above it. With limited height, scrolling within the panel takes priority. B keeps the original strip and makes the entry explicit beside the module summary. Its centered dialog makes a weaker live preview, particularly in the middle of a paragraph. Discoverability of Aa remains a participant question.

Both use fieldsets, legends and native radios, checked marks plus a stronger boundary, 44px minimum option heights, a named close button, immediate changes, outside dismissal, Escape and focus return. No Apply or Save. Enfoque remains a separate pressed button with its persistent exit. At narrow widths labels collapse before the primary actions. Existing headings and settings titles use Outfit. Interface text, diagram labels, tabular data, sliders and quizzes keep their established roles.

| Comparison | 390 × 844 | 1440 × 900 |
|---|---|---|
| Approved baseline | [Reference](phase-3b1/reference390.jpg) | [Reference](phase-3b1/reference1440.jpg) |
| Noche · Inter | [Phone](phase-3b1/night390.jpg) | [Desktop](phase-3b1/night1440.jpg) |
| Día · Inter | [Phone](phase-3b1/day390.jpg) | [Desktop](phase-3b1/day1440.jpg) |
| Papel · Inter | [Phone](phase-3b1/paper390.jpg) | [Desktop](phase-3b1/paper1440.jpg) |
| Papel · Source Serif 4 | [Phone](phase-3b1/serif390.jpg) | [Desktop](phase-3b1/serif1440.jpg) |

**Default regression.** Both reference JPEGs were byte-identical to the approved 3B opening files. Comparing A against its reference from row 128 down gave zero different decoded pixels at both sizes. The strip still measures 53px. Its contents intentionally change. At 390px the level name gives way to the back icon. The index ordinal and focus control remain.

### Type and measure

Inter 400 at 1.125rem, 1.7 leading, 1.05em paragraph separation and 650 emphasis remains the baseline. Source Serif 4 applies to narrative, lists, examples, alternative perspectives and glossary explanations. The [glossary](phase-3b1/glossary390.jpg) shows a useful distinction between the Inter term and its serif explanation. Spanish accents and punctuation remained legible. Real variable italic loaded for a Spanish punctuation and number probe. Inspect longer italic passages on devices before adoption.

Use 100, 112, 125 and 150 percent of the approved reading size (18, 20.16, 22.5 and 27px at a 16px root). Discrete buttons make returning to the initial value easy with touch or arrows. No smaller setting. Normal, Cómodo and Amplio use 1.7, 1.85 and 2.0. Retain proportional paragraph gaps. At 150 % with Amplio the line box is 54px. Combining this with browser text enlargement can leave just a few words per line. Keep zoom available and let learners reverse either choice independently.

Median characters per nonfinal line, measured with DOM Ranges over Lesson 1 narrative at default size. Each cell shows Inter / Source Serif 4.

| Window | Actual default column | Normal | Estrecha · 522px | Ancha · 750px |
|---|---:|---:|---:|---:|
| 320 | 288 | 30 / 30 | — | — |
| 390 | 351 | 38 / 38 | — | — |
| 768 and 844 landscape | 642 | 72 / 71 | — | — |
| 1440 and 1920 | 642 | 72 / 71 | 58 / 58 | 84 / 85 |

The 750px track already accommodates large figures without shifting the sidebar. Wider prose adds long return sweeps at ordinary sizes. Narrow prose may help some students, but also increases scrolling. Defer width pending learner demand. The lab hides it below 900px or at heights up to 450px. The 80-character guideline in WCAG 1.4.8 is AAA and refers to an available mechanism. These medians are design observations.

### Theme boundary

Apply tokens to the whole lesson root including the index dialog, outline, focus state, local navigation, explanatory prose, definitions, links and next destinations. Keep the global shell unchanged. A paper rectangle inside a navy article would leave unrelated light transitions around every section. Día uses cool ink and burnt amber. Papel uses warm brown ink and a quieter ivory surface. Noche remains the default even on a light OS. If a future Sistema choice is approved, map light to Día and dark to Noche, listen for OS changes only while selected, preserve the passage on changes and never infer Papel.

| Area | Inspection and recommendation |
|---|---|
| [Engraving](phase-3b1/plate390.jpg) | Keep the original colored engraving on a rounded navy ground. Let the caption, terms and values use page ink. The first light pass left the values pale. Corrected and recaptured. |
| [Otra mirada](phase-3b1/opposition1440.jpg), [definitions](phase-3b1/glossary1440.jpg) | Retain cool double rules, labeled scales, bold list emphasis and darkened relevance labels. Underline links. Use ink and a distinct rule for quotations. No dedicated authored quotation capture. |
| [Calculator](phase-3b1/calculator390.jpg), [before/after rows](phase-3b1/table390.jpg), [banking diagram](phase-3b1/diagram1440.jpg) | Preserve navy under translucent layers, grouped numbers, separators, units, highlights and existing responsive stacking. The comparison is a real grid, not an HTML data table. Native table styling needs a separate authored example. |
| [Checkpoint](phase-3b1/checkpoint390.jpg), [invitation](phase-3b1/invite390.jpg), [resumed quiz](phase-3b1/draft390.jpg) | Retain dark assessment surfaces and their feedback vocabulary. Keep success, error and warning meaning in text and symbols. Corrected the low-contrast disabled destination outside the quiz. [Incorrect answer](phase-3b1/error390.jpg) shows the red choice, green correction and amber explanation. [Blocked draft storage](phase-3b1/warning390.jpg) shows a visible warning beside the question count. Inactive distractors are faint. Check their instructional legibility even where inactive controls are exempt. Graded results and server failures still need a dedicated state audit. |

## Continuity and storage

The [experiment](../scripts/lectura/lab.js) samples a text Range near 42% of the article width and the lesser of 135px or 35% of viewport height. It holds a character and its viewport offset through the dialog session. If no nearby text is available, it uses the nearest visible landmark such as a heading, figure, slider or radio. At the top it lets the document stay at the top. After layout it scrolls instantly by the difference, including when the optional font resolves. A cached pre-resize point supports orientation changes.

| Chromium probe | Observed vertical displacement |
|---|---:|
| Open settings halfway through Lesson 7's longest narrative paragraph | 0px |
| All size, appearance, spacing, face and applicable column changes, close and both focus transitions | ≤0.5px absolute across six widths |
| Reset | ≤1px |
| 390 × 844 to 844 × 390 after reset | 1.45px from original |
| Calculator slider after a 420ms delayed first serif fetch plus enlargement, spacing and theme | 0.44px |
| Selected checkpoint option across reset | 0.09px |

These are specific samples. The test tracks a fixed character, not whether it remains the reader's mental focus. An individual may be looking lower down. Rotation is simulated. Quiz recovery was checked by answering, advancing, changing size and reloading into question 2. The checkpoint choice survived reset and reload. The Lesson 7 run compared owner bookmark and session data before and after, and checked the live ordinal against both outlines. No new passage location is persisted.

**Important integration risk.** The lab pauses passive bookmark writes for 450ms after a change while leaving the live location calculation active. A new wheel, touch or key gesture outside the dialog ends the pause. A timeout can miss late shifts and can suppress a genuine immediate scroll. The temporary guard, DOM injection, repeated landmark measurements and Chromium caret API are experimental. Never ship the harness as a production controller.

Use a reader-owned transaction in React. Record lesson ID, section ID, paragraph ordinal, character offset and viewport offset in memory. Prefer the standard caret position API with Range and landmark fallbacks. Restore in a layout effect and remeasure after fonts and bounded resize observation settle. Cancel on navigation, genuine input, owner change or unmount. If a node disappears, resolve the original block by identity, then fall back to the section. Keep explicit destinations and active assessment priority. Continue updating the live outline and suppress only passive writes caused by the transaction. Never remount the article, calculator, checkpoint or quiz to apply a preference.

**Policy proposal.** Store one versioned, browser-profile-local object containing only validated appearance, face, size and rhythm choices. The lab uses `hc_lab_reading_v1` with bounded integer choices and experimental width. Prefer named values in production so reordering labels cannot silently change their meaning. Ignore unknown versions, malformed JSON and invalid fields, retain valid fields and use explicit defaults. Read once before the first lesson render. Write on selection, handle denied reads and writes, and retain in-memory use with a short visible notice. Reset removes only this key. It leaves `hc_focus_mode`, progress, owner records, quiz and checkpoint drafts untouched.

This means two learners sharing a browser profile see the same typography. The benefit is a consistent device setting without collecting identity. The cost is surprise on shared devices. Explain local scope near reset if testing shows confusion. Keep academic data account-specific. No synchronization, analytics, account identifiers or backend work.

**Performance.** Apply appearance on the first lesson root before paint and include the lesson token rules with its CSS. The prototype attaches styles dynamically, so it cannot guarantee a flash-free cold start. It requests no serif file at default. Selecting serif requests the existing 50,936-byte Latin variable upright. A matching 51,576-byte Latin variable italic is available on demand (Fontsource Source Serif 4 5.3.2, [OFL notice](../scripts/folio/source-serif-4-LICENSE.txt)). Preserve Inter until the face resolves. Ignore stale results after reset. Cover failed loads and late italic reflow before integration. Local change-event to next animation-frame layout peaked at 14.2ms in one warm six-width run. This excludes actual screen paint and font transfer. No production bundle was changed.

## Accessibility and evidence quality

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) informs the checks for contrast, resize, text spacing, keyboard operation, focus visibility and obstruction, target size, labels and control state. [Reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow) supports testing native 400% page zoom at a 1280px starting width. This review does not establish AA conformance.

Calculated sRGB contrast in each solid palette, rounded to one decimal. Ink, secondary text, accent and cool focus are measured against the canvas. Option borders use the panel ground.

| Theme | Canvas / panel | Ink | Secondary | Accent / focus | Cool focus | Border |
|---|---|---:|---:|---:|---:|---:|
| Noche | #080f1d / #101c2d | 15.4 | 10.6 | 11.3 | 13.0 | 4.5 |
| Día | #f5f8fc / #ffffff | 14.1 | 6.8 | 6.9 | 7.1 | 4.0 |
| Papel | #f7eedc / #fff8e9 | 11.8 | 6.2 | 6.9 | 6.9 | 4.5 |

All exceed 4.5 for normal text and 3 for meaningful boundaries in those pairs. Selection uses dark ink on light amber in light themes. These calculations exclude antialiasing, translucent component layers, gradients, hover states and OS overrides. Check those independently. Preserve the visible check in forced colors, where swatches can disappear.

### Reproduction and coverage

Run `bash scripts/lectura/review.sh --test` with project dependencies, Chromium and Playwright Core installed. Set `CHROMIUM` and `PLAYWRIGHT_CORE` to local paths if necessary. The [browser suite](../scripts/lectura/test.mjs) refreshes the free-lesson JPEGs. The gallery works offline. Use `--test --feedback` to repeat just the four feedback captures.

- Matched openings and controls use separate Chromium contexts by variant and width, deterministic exercise order, local Inter and Outfit, reduced motion and the same routes. Each capture asserts computed root size, face, font loading, weight, size, leading, letter and word spacing, paragraph margin, background and preferences panel state. The assessment fixtures use synthetic progress. The screenshots show authentic free material.
- Geometry and continuity run independently at 320, 390, 768, 844 × 390, 1440 and 1920. Large text, forced colors, user spacing and browser zoom each have their own context. A route fragment never serves as an accessibility reset. No viewport or nested overflow flags in the 33 main geometry checks or four supplemental feedback checks. These checks sample rendered text and controls and cannot detect every overlap or contrast failure.
- Stress uses Papel, serif, 150 % and Amplio together on 1, 2, 5 and 7. [200% root text](phase-3b1/large320.jpg) gives 54px prose while the calculator amount remains grouped. [Native 400% zoom](phase-3b1/zoom320.jpg) used Chromium tabs zoom in a temporary extension profile, verified 320 CSS pixels and device pixel ratio 4. [Short landscape](phase-3b1/landscape844.jpg) and zoom require panel scrolling. The user stylesheet applies 1.5 line height, 2em paragraph gaps, .12em tracking and .16em word spacing.
- Tab, arrow selection, Escape, returning focus, invalid saved indices and denied storage writes were exercised. No text entry is necessary for preferences. With a software keyboard already visible, available height can shrink while the dialog opens. On hardware check dismissal, bottom insets, rotation, focused controls staying visible and return to quiz inputs. Test voice activation of Aa and screen-reader announcements for selected radios and reset.
- Chromium emulation cannot settle native text scaling, mobile browser chrome, iOS font rendering, screen-reader behavior, low-end latency or comprehension. No participant, real-device or assistive-technology sessions were conducted. No private-lesson visual claims.

## Proposed implementation sequence after review

1. Lock approved scope and add the reference and bookmark regression cases before introducing controls. Keep existing recovery and explicit-hash tests.
2. Build the in-memory anchor transaction and validated device preferences. Verify blocked storage, cold starts, rapid changes, font failure and owner transitions before enabling persistence.
3. Add a native dialog to ReaderNavigation, then use scoped reader variables and explicit component surface classes. Replace the lab's DOM selectors and temporary build guard. Keep illustrations, figures and assessments mounted. Re-run all default, interruption and access checks.
4. Validate day and paper states on actual phones and tablets, desktop keyboard, VoiceOver, TalkBack and Windows forced colors. Include long labels, 200% text and native zoom. Ask Spanish-speaking learners to find Aa, change a passage, resume a draft and restore the default unaided. Revisit width only if observed needs justify it.

Founder review is the next decision. No integration, release, tag or later roadmap phase is authorized by this document.
