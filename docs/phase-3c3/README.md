# What does the same million buy?

**Phase 3C.3 closed · 16 December 2026 · [Approved technical freeze v1](v1/README.md) · [D25](../DESIGN-DECISIONS.md#d25) · [Future preparation](v1/handoff.md)**

[Open approved B and C](http://127.0.0.1:4400/?views=89&width=390&at=prompt) · [Approved A, B and C](http://127.0.0.1:4400/?views=189&width=390&at=section)

## Archive · Original review of 14 December

The original review, its checklist and its evidence below describe the first sequence. The v1 record supersedes its recommendations and release status.

[Open the comparison](http://127.0.0.1:4400/?views=23&width=390&at=lens) · [Three complete readers](http://127.0.0.1:4400/?views=123&width=390&at=section) · [Visual studies](http://127.0.0.1:4400/?views=452&width=390&at=lens) · [Content and mathematics](record.md) · [Verification](verification.md)

**[Pre-freeze sequence review](order/README.md)** · The founder subsequently approved the alternative order with the shared clarification in v1.

**Original recommendation.** Keep the divided scale and advance B and C together to accessibility and editorial review. B lets a reader reconstruct both cases with no decision about how to operate the page. C lets the reader hold the first price and balance in sight while switching between two possible endings. Both deserve testing. Prefer B if independent reasoning is similar and it costs less effort. Keep A in consideration subject to its separate editorial review.

## Review in five minutes

From the checkout root with installed dependencies, local Chromium and Playwright Core, run `bash scripts/phase-3c3/review.sh`. Leave the terminal open. The launcher builds the five original readers, two alternative-order previews and the two final B/C builds in temporary storage and starts the gallery on IPv4 loopback. Ctrl+C stops it. No account, network service or deployment credentials required. Use a fresh browser profile. Ports 4400–4409 must be available. Override CHROMIUM and PLAYWRIGHT_CORE for other installations.

1. Open the comparison above. Read the two balances and the two prices. Choose 50 % in C, then 25 %. Look at which numbers move. The rate printed in B is static.
2. Scroll each article without selecting anything. Find the invitation, the second calculation and the limit on conclusions about households. Compare the end of the worked example with the start of §6.
3. Select **A, B y C** to examine the existing calculator. Try **Estudios visuales** to judge the three marks independently. At narrow widths pan the gallery horizontally. Reader content itself reflows.
4. Select one view and **Adaptable** for full available width. **Lector individual** opens a clean section link in a separate tab. Use Aa and Enfoque there. The gallery panel reloads its frames and can preset C to 50 % for review. Neutral entries below always mount the example at 25 % where applicable. Native reader preferences and simulated bookmarks can persist on each origin.
5. In a second terminal run `bash scripts/phase-3c3/review.sh test` and then `bash scripts/phase-3c3/review.sh timings` to regenerate the evidence. Run the arithmetic alone with `node scripts/phase-3c3/math.mjs`.

| Reader at §5                                                                    | Phone 390 × 844                                           | Desktop 1440 × 960                                          |
| ------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------- |
| [A · existing calculator](http://127.0.0.1:4401/education/lesson/1#seccion-4)   | [Reader](A390-reader.png) · [Full figure](A390.png)       | [Reader](A1440-reader.png) · [Full figure](A1440.png)       |
| [B · worked reading](http://127.0.0.1:4402/education/lesson/1#seccion-4)        | [Reader](B390-reader.png) · [Full figure](B390.png)       | [Reader](B1440-reader.png) · [Full figure](B1440.png)       |
| [C · initial choice](http://127.0.0.1:4403/education/lesson/1#seccion-4)        | [Reader](C390-reader.png) · [Full figure](C390.png)       | [Reader](C1440-reader.png) · [Full figure](C1440.png)       |
| [C · second choice in gallery](http://127.0.0.1:4400/?views=3&price=50&at=lens) | [Reader](C390-50-reader.png) · [Full figure](C390-50.png) | [Reader](C1440-50-reader.png) · [Full figure](C1440-50.png) |

## Why this drawing

All three studies occupy the real calculator slot. They share the static text and differ in the marks and scale key. The letters A, B and C remain reserved for the study.

| Render                              | Reading task and design judgment                                                                                                                                                                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Continuous lengths](bars390.png)   | Compare endpoints at a glance. The difference is visible but reconstructing eight from the mark alone requires estimation.                                                                                                                                              |
| [Basket pictograms](objects390.png) | The original SVG outlines make the shopping context recognizable. Filled and empty baskets compete for attention. A fraction of a tapered object could mean area, contents or a damaged basket. Keep as a whole-unit study only.                                        |
| [Divided measure](B390.png)         | Count equal intervals from zero on a ten-basket scale. At the second price the seventh interval is filled through two thirds. The adjacent count and words carry exact meaning. Only quantity has length. Drawing the balance as a shrinking bar could suggest a debit. |

The two balances occupy the same position in consecutive records. The price is next to its quantity. The base is amber, the quantity bold with teal ink, and a double rule separates conversion to starting pesos. The disclosure and household qualification use a short edge mark. The original lesson engraving stays in §1. Repeating a detailed engraving here would put texture behind the count. The discrete native radio pair retains visible selection, tab and arrow behavior and a touch label. A range would suggest intermediate rates. A single toggle would hide the alternative or require a changing action label.

The first phone review revealed a utility class collision that detached the static rate. We renamed it, grouped currency amounts, gave multiplication its own label and stacked quantities at narrow measures. The final 390px versions take roughly three phone heights each before accounting for the reader bar. The current calculator takes just over one. This is a material cost even if C adds only about 52px over B. Evaluate whether readers reach the second example before adding more detail.

## Experimental boundaries and next gate

The [original Spanish protocol](../phase-3c/study.md) remains authoritative under [D23 and D24](../DESIGN-DECISIONS.md#d23). The delayed case, questions, expected outcomes and scoring stay there. The primary question is whether assignment to C improves unaided application after 5–7 days relative to B. The 0–3 comparison score stays separate from the 0–2 inference score. The comparison includes choice, contingent feedback, discoverability and possible repetition. A is already interactive and changes many variables at once.

| Risk                                                                                                                                                                         | Future safeguard under separate approval                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C makes a second rate conspicuous. A reader can voluntarily see its result before the silent prompt. The next answer can also be visible below the prompt in either version. | Keep the default at 25 %, avoid coaching or enforced pauses, document spontaneous use and exposure separately. No inference about prediction alone.                                                                             |
| Radio prominence, repeated looks, extra distance, reading preferences, arithmetic burden and time on task                                                                    | Use equal reading opportunity, start and stop points, initial settings, aids and device class where practical. Allow accommodations. Record extra time and whether each result was reached. Retain nonusers in assigned groups. |
| Prior numeracy, prior lesson exposure, the surrounding 1971 discussion, §6 comparison, savings quiz item, later salary example and common immediate practice                 | Use the original screen and allocation blocks, exclude repeat readers as specified, keep tutor and quiz outside the session, ask about re-exposure after delayed tasks. Interpret results conditional on shared practice.       |
| A’s historical framing, percentage shortcuts, a debit interpretation, confusing base pesos with the account or a basket with all household spending                          | Treat each as a hypothesis. Look for independent explanations and confident errors. Follow protocol stop and safety correction rules. Multiplication is in both lessons, never added as a moderator hint.                       |
| Voluntary use and loss to follow-up                                                                                                                                          | Conceal version during independent scoring where practical. Retain omissions, assistance, deviations, disagreement and denominators. Apply the existing missing-case sensitivity analysis.                                      |

### Founder decisions and readiness

- [ ] Decide whether to retain the divided measure and accept the reading distance for walkthroughs. Confirm the two-choice layout and the Spanish fraction and COP pronunciation after assistive technology review.
- [ ] Resolve or hold the [historical and editorial items](record.md) with the economics reviewer. Decide whether A can be shown safely as frozen. A correction would require a new documented baseline.
- [ ] Before 3C.4, authorize research and consent, privacy, handling, withdrawal, debrief and deletion procedures separately. Verify clean isolated profiles and one neutral entry per person. Keep the gallery, study record and answer keys inaccessible to participants. Rehearse on physical phones, screen readers, keyboard and alternative input. Clear any access blocker first.
- [ ] Preserve the original formative round of 3–5 adults. Resolve issues and freeze versions before a separate feasibility round with 12–18 fresh adults. Never pool rounds. Keep the delayed task first, then retention. No changes to tasks or scoring here. Feasibility cannot establish an efficacy estimate.
- [ ] Require a later decision for replication or selective implementation. No study conduct, participants, telemetry, publication, commit or production integration in this work.

Engineering establishes which material was available and how the display behaved. It leaves open whether beginners notice the invariant, welcome the control, can explain the inverse relationship, recognize missing evidence or apply the idea later.
