# Evidence · What the reader shows

[Design brief](README.md) · [Local gallery](http://127.0.0.1:4392/review.html) · [222 layout records](layout.csv) · [Verification code](../../scripts/phase-3c2/check.mjs)

## Matched reader captures

Papel, Editorial, ordinary spacing and size. O is the existing presentation. A and B use adaptive ink. Open the full-resolution images to compare. Captures include the complete slot even when it is taller than the viewport. Numbers are rounded slot heights in CSS pixels. They quantify the vertical cost of the whole proposal, including type, copy, notes and spacing.

| Slot | 390 · O / A / B | 1440 · O / A / B | Noche, Moderna · 390 | Current read and risk |
|---|---|---|---|---|
| 1.2 | [O 1006](images/1.2-O-390-paper-adaptive.png) / [A 847](images/1.2-A-390-paper-adaptive.png) / [B 1133](images/1.2-B-390-paper-adaptive.png) | [O 426](images/1.2-O-1440-paper-adaptive.png) / [A 589](images/1.2-A-1440-paper-adaptive.png) / [B 740](images/1.2-B-1440-paper-adaptive.png) | [O 1006](images/1.2-O-390-night-adaptive.png) / [B 1133](images/1.2-B-390-night-adaptive.png) | Six isolated icon tiles collapse into a long scroll. The desktop grid still gives a good single glance. |
| 1.3 | [O 622](images/1.3-O-390-paper-adaptive.png) / [A 882](images/1.3-A-390-paper-adaptive.png) / [B 1325](images/1.3-B-390-paper-adaptive.png) | [O 474](images/1.3-O-1440-paper-adaptive.png) / [A 648](images/1.3-A-1440-paper-adaptive.png) / [B 882](images/1.3-B-1440-paper-adaptive.png) | [O 622](images/1.3-O-390-night-adaptive.png) / [B 1325](images/1.3-B-390-night-adaptive.png) | An ordered spine gives four unconnected examples an apparent chronology. Warning color makes the last example look like a verdict. |
| 2.1 | [O 482](images/2.1-O-390-paper-adaptive.png) / [A 979](images/2.1-A-390-paper-adaptive.png) / [B 1082](images/2.1-B-390-paper-adaptive.png) | [O 182](images/2.1-O-1440-paper-adaptive.png) / [A 665](images/2.1-A-1440-paper-adaptive.png) / [B 767](images/2.1-B-1440-paper-adaptive.png) | [O 482](images/2.1-O-390-night-adaptive.png) / [B 1082](images/2.1-B-390-night-adaptive.png) | The shortest desktop summary. Magnitudes and red emphasis dominate small denominators. The third card switches base. |
| 2.6 | [O 538](images/2.6-O-390-paper-adaptive.png) / [A 844](images/2.6-A-390-paper-adaptive.png) / [B 1080](images/2.6-B-390-paper-adaptive.png) | [O 294](images/2.6-O-1440-paper-adaptive.png) / [A 603](images/2.6-A-1440-paper-adaptive.png) / [B 735](images/2.6-B-1440-paper-adaptive.png) | [O 538](images/2.6-O-390-night-adaptive.png) / [B 1080](images/2.6-B-390-night-adaptive.png) | Wide columns preserve an objection. The leading cross appears to reject the conditional thesis. The small footer holds a material qualification. |
| 4.4 | [O 455](images/4.4-O-390-paper-adaptive.png) / [A 894](images/4.4-A-390-paper-adaptive.png) / [B 964](images/4.4-B-390-paper-adaptive.png) | [O 441](images/4.4-O-1440-paper-adaptive.png) / [A 748](images/4.4-A-1440-paper-adaptive.png) / [B 818](images/4.4-B-1440-paper-adaptive.png) | [O 455](images/4.4-O-390-night-adaptive.png) / [B 964](images/4.4-B-390-night-adaptive.png) | Compact and easy to scan. Equal gaps and the bright end dot give an estimate the appearance of a scheduled date. |
| 5.9 | [O 358](images/5.9-O-390-paper-adaptive.png) / [A 709](images/5.9-A-390-paper-adaptive.png) / [B 906](images/5.9-B-390-paper-adaptive.png) | [O 173](images/5.9-O-1440-paper-adaptive.png) / [A 466](images/5.9-A-1440-paper-adaptive.png) / [B 635](images/5.9-B-1440-paper-adaptive.png) | [O 358](images/5.9-O-390-night-adaptive.png) / [B 906](images/5.9-B-390-night-adaptive.png) | Fast lookup with short lists. Ticks look like completed actions and the counterexample is absent. |

**Keep the surrounding prose in view.** Compare [current phone](images/reader-4.4-O-390-paper-adaptive.png), [A phone](images/reader-4.4-A-390-paper-adaptive.png), [B phone](images/reader-4.4-B-390-paper-adaptive.png) and [current desktop](images/reader-4.4-O-1440-paper-adaptive.png), [A desktop](images/reader-4.4-A-1440-paper-adaptive.png), [B desktop](images/reader-4.4-B-1440-paper-adaptive.png). In [Noche](images/reader-4.4-B-390-night-adaptive.png) lettering and the rule do most of the separating work.

**Interpretation.** A saves 159px on the phone vocabulary example. Every other A and B phone slot grows. In B the explanation of the first four reductions and the estimated endpoint cannot all fit on one phone screen. The 964px result is a real cost even though the heights of the bars are small. Keep the break and average-interval caveat. Next test a shorter caption and tighter row padding while preserving reader settings. Current wins compactness for short reference tasks. Long Spanish labels at maximum settings often take multiple lines even without horizontal overflow.

## Theme decision

Follow **both** consecutive 1.2 and 1.3 figures in the real lesson. The table links first to an in-context viewport, then to both complete figures. All three conditions use the same B content. The hybrid retains the illustrated coin plate on navy and lets the goods index inherit the page.

| Mode | Always navy | Adaptive | Hybrid |
|---|---|---|---|
| day |[reader](images/reader-1.2-B-390-day-navy.png) · [first](images/1.2-B-390-day-navy.png) · [next](images/1.3-B-390-day-navy.png) |[reader](images/reader-1.2-B-390-day-adaptive.png) · [first](images/1.2-B-390-day-adaptive.png) · [next](images/1.3-B-390-day-adaptive.png) |[reader](images/reader-1.2-B-390-day-hybrid.png) · [first](images/1.2-B-390-day-hybrid.png) · [next](images/1.3-B-390-day-hybrid.png) |
| paper |[reader](images/reader-1.2-B-390-paper-navy.png) · [first](images/1.2-B-390-paper-navy.png) · [next](images/1.3-B-390-paper-navy.png) |[reader](images/reader-1.2-B-390-paper-adaptive.png) · [first](images/1.2-B-390-paper-adaptive.png) · [next](images/1.3-B-390-paper-adaptive.png) |[reader](images/reader-1.2-B-390-paper-hybrid.png) · [first](images/1.2-B-390-paper-hybrid.png) · [next](images/1.3-B-390-paper-hybrid.png) |

- **Permanent navy** preserves luminous engraving contrast, clear boundaries and one internal palette. Each return to the surrounding paragraph also reverses the text polarity. On Papel the two navy slots total 2,526px. Their padding reduces line measure. Strongest justification is artwork whose highlights depend on a dark ground.
- **Adaptive** keeps numerals and prose on the same ground. Direct labels, rules and the cut diamond separate tasks without changing polarity. On Papel the same slots total 2,458px. Requires role-based color checks in all three themes. My choice for all six ordinary patterns, including the table and the small die. The cost of maintaining the tokens looks justified by how frequently these figures recur.
- **Hybrid** reduces the second interruption. At 2,493px the two slots sit between the extremes. It adds an author decision, extra focus styles and ambiguity about what warrants contrast. Reserve it for original narrative artwork and individually tested exceptions. An interactive control alone is a weak reason to switch surfaces.

**Calculated contrast.** Nominal sRGB relative luminance against each flat background, in the order ink, muted, amber and teal. Noche 15.38, 10.61, 11.32, 12.22 to one. Papel 11.81, 6.17, 6.94, 6.18. Día 14.07, 6.76, 6.92, 6.69. These values cover proposed text tokens on their intended ground. Fine separator lines are redundant. They cannot carry the only indication of a boundary. Contrast calculations cannot predict fatigue or establish a preference for positive polarity.

## C · Optional and separate

| Invented exercise | Phone | Desktop |
|---|---|---|
| Trade | [Before](images/initial-1.3-C-390-paper-adaptive.png) · [Both accept](images/change-1.3-C-390-paper-adaptive.png) | [Before](images/initial-1.3-C-1440-paper-adaptive.png) · [Both accept](images/change-1.3-C-1440-paper-adaptive.png) |
| Workshop | [Before](images/initial-2.1-C-390-paper-adaptive.png) · [Reverse](images/change-2.1-C-390-paper-adaptive.png) | [Before](images/initial-2.1-C-1440-paper-adaptive.png) · [Reverse](images/change-2.1-C-1440-paper-adaptive.png) |

The C measurements cover the activity alone. The complete reading also includes A. In particular 778px for the workshop follows 979px of discussion on a phone. This is a reason to question placement. Avoid stacking secondary objectives in an actual lesson.

## Reproduction and limits

Run the [gallery](README.md#review-in-the-reader) first. From the repository root, run each separately.

```sh
bash scripts/phase-3c2/test.sh
bash scripts/phase-3c2/test.sh stress
bash scripts/phase-3c2/test.sh zoom
bash scripts/phase-3c2/test.sh archive
```

The archive command independently decoded the original 74 selections in the [offline viewer](index.html) at 320px without document width excess. The expanded viewer now covers 123 selections. Seven additional original reader-context captures are available in the image directory. The first command regenerates the PNGs. The first two write raw arrays to /tmp/plates.json and /tmp/platesstress.json respectively. The CSV combines and sorts them. O rows use the default adaptive query but the existing renderer ignores this switch. Height is getBoundingClientRect rounded to the nearest CSS pixel. DOM overflow includes visible descendants whose scrollWidth exceeds clientWidth by more than 2px. Intentionally visually hidden division cues are excluded. Document excess uses the root scroll width minus the viewport. Test contexts start fresh for each width, direction, theme, face and stress combination. No screenshot comes from a stress context.

- **62 ordinary observations** at 390×844 and 1440×960. Before capture the runner checks root and body sizes, loaded fonts, prose family, weight, size, leading, letter and word spacing, paragraph margin, reader background, active appearance, panel closure and checked preference inputs. Proposed plate family, size and surface class are checked too. Component crops temporarily unpin the reader toolbar and hide the progress hairline so tall captures are unobstructed. Reader viewport captures preserve both.
- **160 stress observations**, all four treatments at eight settings. Día Moderna 320×844, Noche Editorial 768×960 maximum 150% and wide leading, Papel Moderna 1920×960, Noche Moderna 844×390 landscape, Papel Editorial 320×844 with root at 200%, Día Editorial 390×844 with 0.12em tracking, 0.16em word spacing, 1.5 leading and 2em paragraph margins, Noche Moderna 390×844 forced colors and Papel Editorial 320×844 maximum size and spacing. All runs request reduced motion. Touch is emulated below 900px. No document excess or flagged visible node overflow in either set. This is a sample of combinations.
- **Real browser zoom.** In a separate temporary Chromium profile a local extension set tab zoom to 4 through chrome.tabs.setZoom. All four lesson URLs reported a 360×218 CSS viewport, DPR 4 and document width 360. No sheet or lab width excess. Tested C in lessons 1 and 2, B in 4 and 5, Día Moderna. Gallery pair switched to 1.3 and both readers landed at the intended heading around 80px from the top.
- **Access.** Checkbox labels and button text supply names. Space changed both mechanisms and a solid focus outline was present. Touch reset on smaller widths, Enter reset on desktop and keyboard disclosure worked. The captioned table uses row and column headers. Bars, engravings and strip marks are redundant with text. Hidden division words linearize the fraction. Status regions supply a result plus reason. At extreme sizes even adjacent controls and results can occupy different screens. No auto-scroll is attempted. A screen-reader listening pass, sequential keyboard traversal through all surrounding controls, physical touch, contrast modes on other platforms and long-session fatigue remain open.
- **Interpretation.** These checks constrain geometry and behavior. They measure neither comprehension nor production runtime. The reader, fonts and typography are real. The account, progress and backend are fixtures. No trial, outcome data, paid body capture, browser diversity or accessibility certification is claimed.
