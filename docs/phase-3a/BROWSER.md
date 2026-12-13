# Authenticated reader · rendered baseline

[Discovery](../PHASE-3A-DISCOVERY.md) · [Whole catalog](INVENTORY.md) · 13 December 2026 · 99077c9

## Method and scope

Chromium 159.0.8154.58, Playwright, local Inter and Outfit, reduced-motion preference, touch capability below 1000px in the normal matrix. CSS viewports, headless Linux. A temporary adaptation of the [classroom harness](../../scripts/classroom-browser.mjs) built the current React reader in a temporary directory. Playwright fulfilled classroom.invalid locally, blocked outside requests and service workers. No live sign-in, AI, database calls, deployment or production claims.

For reproduction, retain the harness's synthetic identity, progress, gamification and entitlement providers. Replace its single text stub only in the test transport. Read local paid records on the runner side, serialize feature icons as names or null following [seed conventions](../../scripts/seed.ts) and fulfill the requested ID privately. A raw JSON copy of React icon objects failed rendering in an early fixture. That was a fixture error. Never import paid records in a browser module. The built-in stand-in uses type text, which lacks a body branch in SectionRenderer. It cannot establish reading geometry.

Use a clean tab for each size, clear reading and draft state between independent cases, retain the tab for recovery cases. Wait for main, fonts and layout settlement. The width sweep used zero passes on 1 and all passes on other IDs with synthetic Experto access. The complete 320 scan used all passes. Interaction cases include incomplete lessons and one prior pass. Scroll offsets are observations from those states. Only free lesson captures are retained.

## Reading geometry

[Phone opening](start390.png) · [Focus](focus390.png) · [Calculator](calc390.png) · [Quiz boundary](end.png) · [Desktop opening](start1440.png)

ID 1 in normal mode. All dimensions are CSS pixels. First paragraph top includes the opening heading and help. Focus y is the same paragraph after switching mode. Quiz y is the top of the collapsed assessment.

| Viewport | Main paragraph width | Longest sampled line | First y | Focus y | Quiz y | Document height |
|---|---:|---:|---:|---:|---:|---:|
| 320 × 844 | 288 | 32 | 676 | 327 | 13,334 | 14,223 |
| 390 × 844 | 358 | 41 | 614 | 295 | 11,201 | 12,058 |
| 768 × 1024 | 736 | 80 | 822 | 263 | 7,475 | 8,264 |
| 1440 × 900 | 795 | 85 | 760 | 263 | 7,270 | 7,741 |
| 1920 × 844 | 795 | 85 | 760 | 263 | 7,270 | 7,741 |

- Computed main prose 18px/29.25px at every size. Counted characters by grouping single-character DOM ranges by rounded vertical position in the first matching main paragraph. Inline markup and font metrics affect counts. These are sample maxima. ID 2 reached 95 on desktop. Focus kept the same measure. A CSS ch uses the zero glyph, so 70ch cannot guarantee 70 letters.
- The opening spends 130px on two navigation rows. At 390 the example starts 73% down the screen, after a repeated title, truncated description, metadata, collapsed index, heading and help. At 1440 only 140px remain below the first paragraph's top. Focus removes 319px on the phone but leaves both bars, title truncation at 320 and floating help.
- At half document height the two nav rectangles and desktop index had negative y positions, including elements with computed sticky positioning. Only the 2px progress strip spanned the top. The launcher occupied 48 × 48 at (326,780) on 390, (256,780) on 320 and 60 × 60 at (1356,816) on 1440. Scrolling prose under its center returned a paragraph in the hit stack on both phones. It covers text even at entry. Desktop placed it outside prose. In the 390 end capture the quiz invitation coexists with a locked next card and 99% page position.
- At 320, distance to quiz spans 6,619 to 18,744px, roughly 8–22 viewport heights. For IDs 13 / 45 / 46 it was 17,085 / 10,490 / 16,342. At 390 the same trio measured 14,562 / 8,877 / 13,261, at 768 they measured 9,274 / 5,701 / 8,348 and at both desktop widths 8,937 / 5,432 / 7,876. IDs 1, 2, 13, 14, 32, 37, 45 and 46 ran at all five widths.

## Reflow and interaction results

**B1 · Text beyond the viewport.** Screen every .prose descendant for scrollWidth exceeding clientWidth by more than 3px, then inspect text ranges. At 320 the max excess on 5 was 347px in a feature grid. Four text nodes extended past the viewport, the furthest to x630, also at 390. On 13 two feature texts reached x324 and x323 at 320, clear at 390. On 37 a comparison inside overflow-hidden had spans reaching x433 and x340 at 320, one still outside at 390. Those cases cleared at 768 and 1440. The 40px excess on fallback comparisons 18, 22, 43 and 47 came with no outlying text ranges. Avoid treating decorative overflow as lost text. Whole-document width alone missed real problems.

**B2 · Magnification.** Setting the document root font to 200% gave 36/58.5px body, 17 outlying prose text nodes at 320 and two at 390 on ID 1, none at 768 or 1440. The opening reached y1731 and y1607 on the phones. Separately a temporary local Chromium extension used tabs.setZoom(4) in a disposable profile. The 1280 × 900 page became 320 × 225 with devicePixelRatio 4, document width 320 and prose width 288. ID 1 showed zero outlying prose ranges there. Zooming an already 320px window down to 80 CSS pixels produced overflow outside the standard test range. This zoom probe used desktop input. Font enlargement and browser zoom exercise different constraints.

**B3 · Navigate, leave and return.** At 320, 390 and 1440, tap or press Enter on the fourth outline link (open details on mobile). Focus landed on seccion-3. Reopening the bare lesson in the same account focused that heading. Scroll to the quiz, activate Comenzar Quiz, answer, advance, reload. Question two of nine and quiz focus returned. Volver a la lectura landed on seccion-8, the last heading traversed on the way down. In a separate desktop run start at seccion-4, open the quiz without answering, return, scroll seccion-2 into view, wait and reopen the bare URL. It restored seccion-8. The new place did not stick. This test deliberately avoided a meaningful draft.

**B4 · Account change.** With one previous pass open ID 2, activate the first checkpoint radio and reload under the same identity. One answer remained checked and the heading restored at seccion-6. Change only the synthetic account in the same tab with equal eligibility. One radio remained checked while initial focus was BODY. Reproduced at all three interaction widths. This tests a provider change through page load, not a live authentication flow.

**B5 · Help.** Programmatically select a short range in the opening paragraph, let selection settle, tap or keyboard-activate Explicar con CBas. Chat focused the input. Escape left focus on BODY at both phone sizes and on the launcher at 1440. No entendí esto also focused the input. No message was sent. A scripted range does not reproduce native selection handles, the operating system menu or a software keyboard.

**B6 · Media and practice.** ArrowRight changed the calculator rate from 6 to 7 at all five widths. A fresh ArrowLeft yielded 5 and Tab reached a button at 320, 390, 768 and 1440. The calculator occupies most of the phone screen, with the launcher beside the result. Activated Bajista on ID 13 at 320, 390 and 1440, then the lower optional return, which routed to /education/intermediate. Space selected one checkpoint radio on ID 45. A separate ID 17 response added a synthetic favicon image solely for the dormant lightbox. Open focused Cerrar, Acercar activated and Escape returned focus to the opener at the three interaction widths. No authored lesson uses this path. Pinch and pan remain unverified.

**B7 · Failures.** A simulated failed ID 17 request showed the load error at 320, retry rendered the real local lesson. A null ID 18 response showed Lección no encontrada, then a fresh valid response supplied the inventory measurement. Desktop ID 2 without a prior pass showed the lock. ID 1 with pending or failed progress showed the progress status or retry respectively. See [Phase 2](../PHASE-2-REVIEW.md) for earlier synthetic save and access tests.

The runs exercised reduced-motion preference without auditing every transition. No physical device, assistive technology, non-Chromium engine, real account transfer, live save, long-press, real currency operation or participant learning outcome was tested. Range checks cannot establish visual contrast, understanding, all clipping or WCAG conformance.
