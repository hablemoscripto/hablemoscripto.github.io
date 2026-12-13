# Reader inventory · 99077c9

[Discovery and proposal](../PHASE-3A-DISCOVERY.md) · [Browser protocol](BROWSER.md)

**Use the rendered column for layout decisions and the authored column to reconcile duration.** Across 45 lessons the editorial formula counts 83,850 words and estimates 863 minutes. Chromium exposed 69,626 whitespace-delimited tokens in the lesson column. The difference combines substitutions, formatting, UI labels and activities. Subtracting the two would give a misleading estimate of missing material.

## How to read the rows

- Internal IDs follow [catalog order](../../data/levels.ts). Principiante uses 20 bundled lessons. The other 25 rows use local authored paid records retrieved through a private test response. Only structural measurements appear here. Optional groups restart their numbering.
- **Words A/R** uses [lessonWords](../../scripts/lesson-metrics.ts) across section fields, then visible innerText under .prose at 320 CSS pixels. R includes graphic labels, help and open checkpoint controls, excludes page header, referrals and final quiz. For approximate reading alone divide R by 200. **Min** uses the repository convention of A/200 plus 45 seconds per final or checkpoint question, 60 per mapped graphic, 30 per section image and practice allowance, rounded with a five-minute floor. Estimates match the authored duration numbers. Neither measure predicts individual learning time.
- **Sections** shows count and sequence. i intro (45), m main (274), c comparison (35), o counterpoint (8), g glossary (4), t takeaways (45). Every glossary has one term. 411 sections in total.
- **Graphics** lists matched specs in order. c comparison (45), d stat cards (24), i icon grid (38), k checklist (18), s steps (36), t timeline (10). Capitals are the eight custom placements. A inflation calculator, B historical comparison, C deposit multiplier, D salary illusion, E government incentives, F case collection, G Cantillon flow, H candle anatomy. A and H have stateful controls. The other six illustrate relationships. The registered DollarErosion1971 has no matched placement. All rows have zero section images, embedded video players and rendered HTML tables. Side-by-side grids can still require row and column associations.
- **F/H/C** counts sections with feature arrays, highlights and comparison layouts respectively where no matched graphic replaces them. Across the catalog that gives 114, 73 and 4. A comparison section and a comparison graphic are different dimensions.
- **P/max** counts rendered paragraph elements and the largest word count in one. Includes captions and interface paragraphs. 37 lessons reach 100 words in a paragraph, 12 reach 150. **Title/H2** gives the authored lesson title length and longest authored section title in JS string units. **CP/Q** gives the one-based section after which a single practice item appears, then total final questions. A dash means no checkpoint. There are 12 checkpoint items and 336 final items. **Dates/refs** counts asOf fields and referral entries. **Quiz y** gives CSS pixels from document start to the unopened quiz at 320 × 844 in the scan described in the browser report.

### Principiante · main

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1369/1567 | 18 | 9 `immmmcmot` | `isAB` | 2/1/0 | 53/111 | 25/55 | -/9 | 0/0 | 13334 |
| 2 | 1896/2136 | 24 | 13 `immmmmmmommmt` | `dsCcDEiFd` | 1/0/0 | 98/118 | 25/52 | 7/6 | 1/0 | 18104 |
| 3 | 1437/1589 | 18 | 10 `imcmmmommt` | `Gscti` | 3/0/0 | 59/95 | 19/56 | -/8 | 1/0 | 13998 |
| 4 | 2326/2081 | 22 | 11 `immmcmmmomt` | `itcd` | 4/3/0 | 65/104 | 18/50 | 5/7 | 1/0 | 17211 |
| 5 | 2192/2058 | 21 | 13 `immmmcmmmgmmt` | `scki` | 6/7/0 | 55/124 | 19/44 | -/8 | 1/0 | 17726 |
| 6 | 2364/1911 | 22 | 11 `immmcmmmmmt` | `tcdd` | 5/5/0 | 74/94 | 35/63 | -/8 | 3/0 | 17640 |
| 7 | 1231/1033 | 15 | 7 `imcmmmt` | `icid` | 1/2/0 | 33/206 | 28/52 | -/6 | 0/0 | 9664 |
| 8 | 1435/1217 | 16 | 7 `immmmmt` | `siik` | 2/2/0 | 42/98 | 30/53 | -/7 | 0/0 | 11422 |
| 9 | 1247/1266 | 16 | 7 `immmmmt` | `ksck` | 3/0/0 | 33/121 | 25/45 | 3/7 | 1/0 | 12059 |
| 10 | 1823/1514 | 18 | 9 `icmmgmmmt` | `ccdi` | 2/1/0 | 41/183 | 36/44 | -/7 | 6/0 | 12701 |
| 38 | 2057/1919 | 20 | 12 `immmmmmmmcmt` | `scik` | 7/4/0 | 59/79 | 22/43 | -/7 | 0/0 | 18325 |
| 41 | 2069/1581 | 19 | 8 `immcmmmt` | `icsd` | 2/1/0 | 45/155 | 29/61 | -/6 | 1/0 | 13351 |
| 35 | 1549/1146 | 17 | 7 `immmmmt` | `iscd` | 1/1/0 | 47/88 | 27/50 | 4/6 | 1/1 | 11227 |
| 36 | 981/742 | 12 | 6 `immmmt` | `csk` | 2/0/0 | 23/81 | 22/43 | -/5 | 0/0 | 7613 |
| 37 | 821/582 | 12 | 6 `immmmt` | `iskc` | 0/1/0 | 24/78 | 33/40 | -/5 | 0/0 | 6619 |
| 39 | 1203/937 | 14 | 7 `immmmmt` | `sdcs` | 2/0/0 | 44/94 | 16/45 | -/5 | 1/2 | 10463 |
| 42 | 1484/1137 | 16 | 8 `immommmt` | `ids` | 1/2/0 | 39/156 | 24/47 | -/7 | 1/0 | 9553 |
| 43 | 1488/1203 | 15 | 8 `immmcmmt` | `cid` | 1/2/1 | 32/122 | 40/57 | -/6 | 1/0 | 11104 |
| 47 | 2432/2444 | 21 | 12 `immmmcmmmomt` | `sk` | 4/5/1 | 48/106 | 43/61 | 6/8 | 3/0 | 18744 |
| 44 | 2444/1993 | 22 | 9 `immmmmmmt` | `dids` | 4/2/0 | 71/132 | 29/53 | -/8 | 2/0 | 16925 |

### Intermedio · main

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 17 | 2054/1845 | 21 | 11 `immmmmcmmmt` | `citk` | 4/2/0 | 46/117 | 14/55 | 3/8 | 0/0 | 15965 |
| 18 | 2237/1699 | 21 | 10 `immmmcmmmt` | `ttds` | 2/1/1 | 62/160 | 27/41 | -/8 | 1/0 | 14181 |
| 19 | 2017/1496 | 21 | 9 `immmcmmmt` | `iisc` | 2/1/0 | 46/121 | 29/58 | 4/8 | 0/0 | 14181 |
| 21 | 1687/1491 | 17 | 9 `immmmcmmt` | `dic` | 3/1/0 | 34/171 | 27/46 | -/8 | 0/0 | 12928 |
| 22 | 1769/1387 | 20 | 9 `immmmcmmt` | `diks` | 1/1/1 | 46/158 | 21/58 | 5/8 | 0/0 | 12196 |
| 23 | 1509/1306 | 18 | 9 `immmcmmmt` | `ssck` | 2/1/0 | 34/135 | 31/47 | -/8 | 0/0 | 11800 |
| 24 | 2184/1812 | 21 | 10 `immcmmmmmt` | `ickd` | 3/1/0 | 41/137 | 20/44 | -/8 | 0/0 | 15119 |

### Intermedio · optional A

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 13 | 2338/2091 | 22 | 12 `immmmmcmmomt` | `Hicc` | 4/3/0 | 40/129 | 28/51 | -/8 | 0/0 | 17085 |
| 14 | 1876/1511 | 19 | 10 `immmmcmmmt` | `scss` | 3/1/0 | 44/122 | 23/65 | -/8 | 0/0 | 13111 |
| 15 | 1878/1568 | 19 | 10 `immmmcmmmt` | `dicc` | 3/2/0 | 34/110 | 29/63 | -/8 | 0/0 | 13287 |
| 16 | 2227/1727 | 21 | 11 `immmmcmmmmt` | `tccs` | 4/2/0 | 43/125 | 21/58 | -/8 | 0/0 | 14765 |

### Intermedio · optional B

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 | 1863/1440 | 19 | 9 `immmmcmmt` | `ttcs` | 2/1/0 | 49/186 | 21/53 | -/8 | 0/0 | 12731 |

### Avanzado · main

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 34 | 2237/1797 | 21 | 8 `immcmmmt` | `iick` | 2/2/0 | 33/122 | 30/47 | -/8 | 0/0 | 14927 |
| 28 | 2003/1551 | 20 | 9 `immmmmcmt` | `kdci` | 3/1/0 | 37/124 | 33/41 | -/8 | 0/0 | 14062 |
| 45 | 2026/1171 | 21 | 6 `immmmt` | `sici` | 0/1/0 | 34/240 | 26/36 | 2/8 | 1/0 | 10490 |
| 40 | 1808/1465 | 20 | 8 `immcmmmt` | `kcis` | 1/1/0 | 37/106 | 37/47 | 3/8 | 1/0 | 13215 |
| 29 | 1576/1028 | 18 | 7 `immmcmt` | `ikck` | 1/1/0 | 17/131 | 14/40 | -/8 | 0/0 | 10050 |
| 30 | 2032/1793 | 19 | 8 `immmmcmt` | `scd` | 3/2/0 | 38/182 | 25/50 | -/8 | 0/0 | 15414 |
| 31 | 1555/1125 | 18 | 7 `immcmmt` | `tici` | 1/1/0 | 37/188 | 45/45 | -/8 | 1/0 | 10814 |
| 32 | 1908/1391 | 20 | 8 `immcmmmt` | `sccc` | 2/1/0 | 23/178 | 49/47 | -/8 | 0/0 | 12650 |
| 33 | 2359/1819 | 22 | 10 `immcmmmmmt` | `icic` | 4/1/0 | 42/103 | 32/43 | -/8 | 1/0 | 16434 |
| 46 | 2703/2008 | 24 | 9 `igmmmcmmt` | `ikcs` | 2/2/0 | 41/136 | 31/56 | -/8 | 0/0 | 16342 |

### Avanzado · optional

| ID | Words A/R | Min | Sections | Graphics | F/H/C | P/max | Title/H2 | CP/Q | Dates/refs | Quiz y |
|---|---|---|---|---|---|---|---|---|---|---|
| 25 | 2121/1633 | 21 | 11 `imgmmmcmmmt` | `sscd` | 3/2/0 | 47/144 | 27/46 | -/8 | 0/0 | 14041 |
| 26 | 1868/1586 | 20 | 10 `immmcmmomt` | `sdci` | 2/1/0 | 58/125 | 24/47 | 3/8 | 0/0 | 14082 |
| 27 | 2167/1830 | 22 | 11 `immmmcmmmmt` | `dscs` | 4/1/0 | 62/108 | 19/44 | 2/8 | 1/0 | 16063 |

## Regression set

| IDs | Why they belong in the review |
|---|---|
| 1, 13 | Most hands-on visual controls. Test range keyboard input, presets, state labels, alternative explanation and optional return. |
| 2, 5 | Both reach 13 sections. ID 2 combines nine graphics, a checkpoint and counterpoint. ID 5 mixes glossary, comparison, six feature groups and seven highlights. |
| 37, 36 | Shortest by both word counts is 37. Both are estimated at 12 minutes. Check that short practical lessons still work without extra steps. |
| 46, 47 | Maximum authored length and joint longest estimate (46 and 2 at 24 min). ID 47 leads rendered length and scroll, with only two mapped graphics. |
| 45, 7 | Longest paragraph (240 rendered words) and a 206-word beginner case. Interrupt inside the paragraph. |
| 32, 14 | Longest lesson title and longest section title respectively. Also check the three-line phone title on 47. |
| 35, 39 | All three referral placements. Check voluntary exit, disclosure, focus mode and a complete path without purchase. |
| 18, 22, 43, 47 | All fallback comparisons. Check stacked order and whether the green/red treatment implies an unsupported verdict. |
| 5, 10, 25, 46 | All glossary placements. Pilot a link from first use to the existing definition and a return to the exact sentence. |

For future glossary coverage, review repeated technical terms in long paragraphs and diagram labels first. Candidate families include custody versus access, network versus asset, fees versus amounts and voting versus execution. Have an editor verify each distinction and its first occurrence. Bold text alone is a weak index, with 215 strong elements across the scan and none in some lessons. Keep paid definitions within the same authorized lesson.
