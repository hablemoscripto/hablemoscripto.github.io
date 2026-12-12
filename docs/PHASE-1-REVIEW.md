# Classroom review · First visit and first return

12 December 2026 · Founder approved the shipped implementation at `classroom-after-phase-1` (e309ee9). Chromium screenshots use synthetic accounts. No participant sessions have taken place.

## First visit

![Desktop classroom with the barter question, illustrated first lesson and current module](classroom-evidence/phase-1/new1440.png)

Compare the [previous desktop](classroom-evidence/phase-1/before-new1440.png), [tablet](classroom-evidence/phase-1/new768.png), [phone](classroom-evidence/phase-1/new390.png) and [narrow phone](classroom-evidence/phase-1/new320.png). The first question connects directly to the lesson. The student can start without answering an extra exercise. On desktop the outline covers the current module. All levels remain below.

| Task | Before | Phase 1 |
|---|---|---|
| Find lesson one | <img width="240" alt="Previous introductory banner" src="classroom-evidence/phase-1/before-new390.png"> | <img width="240" alt="First lesson with a question and 18 minute estimate" src="classroom-evidence/phase-1/new390.png"> |
| Continue after lesson three | <img width="220" alt="Daily exercise fills the viewport" src="classroom-evidence/phase-1/before-next320.png"> | <img width="220" alt="Next lesson above the optional review" src="classroom-evidence/phase-1/next320.png"> |
| Find the unfinished attempt | <img width="240" alt="No question number on the old dashboard" src="classroom-evidence/phase-1/before-draft390.png"> | <img width="240" alt="Question two and one tab-local answer" src="classroom-evidence/phase-1/draft390.png"> |
| Reload the lesson | <img width="240" alt="Lesson introduction after reload" src="classroom-evidence/phase-1/before-restore390.png"> | <img width="240" alt="Restored quiz with reading link and answer controls" src="classroom-evidence/phase-1/restore390.png"> |
| Recover from a failed progress read | <img width="240" alt="Error mixed with zero completion counts" src="classroom-evidence/phase-1/before-error390.png"> | <img width="240" alt="Retry with no unconfirmed completion counts" src="classroom-evidence/phase-1/error390.png"> |

### Additional states

- [Personal greeting](classroom-evidence/phase-1/named390.png), [reading place](classroom-evidence/phase-1/reading390.png), [return on desktop](classroom-evidence/phase-1/next1440.png), [expanded practice](classroom-evidence/phase-1/practice320.png) and [restored quiz at 320px](classroom-evidence/phase-1/restore320.png).
- [Loading](classroom-evidence/phase-1/slow390.png), [last confirmed progress](classroom-evidence/phase-1/stale390.png), [unconfirmed paid access](classroom-evidence/phase-1/unknown320.png) and [200% root text size](classroom-evidence/phase-1/text200320.png).
- [Completed free level](classroom-evidence/phase-1/boundary390.png) and [paid continuation](classroom-evidence/phase-1/paid390.png). The milestone leads to the existing certificate. The broader certificate, achievement and optional path work remains on the roadmap.

## What the browser established

The same synthetic learner completed the first three lessons in both variants. Both sampled the inflation question about purchasing power. Coordinates are CSS pixels from the top edge. The old control is a row containing a label, while the new control is an explicit lesson link. The useful comparison is whether the entire action fits in the viewport.

| Viewport | Old next label y | New next button y range | New first lesson button y range |
|---|---:|---:|---:|
| 320 × 844 | 862 | 417–469 | 454–506 |
| 390 × 844 | 756 | 413–465 | 437–489 |
| 768 × 1024 | 608 | 448–500 | 494–546 |
| 1440 × 900 | 582 | 474–526 | 511–563 |

At all four widths the final run verified the first and fourth lesson destinations, opening optional practice by touch or keyboard, progress retry and sheet, no sales prompt on unknown access, the free certificate dialog, the next paid level, search, tutor focus return and mobile menu keyboard containment where applicable.

The interruption sequence opened section two and verified its exact dashboard link, opened an empty quiz, answered question one, advanced, reloaded, entered the lesson without a hash and returned via the dashboard using Enter. It checked quiz focus and position, then verified a checked answer on question one. Explicit section links retained priority. A second synthetic identity started fresh in the same tab. A simulated storage write failure produced a warning. Separate regression tests cover malformed and changed drafts and account-specific keys.

Iteration exposed a section bookmark that drifted one heading backward, a clipped quiz header, a truncated practice heading, the floating assistant covering the outline and a menu pushed offscreen at large text sizes. The final layout aligns the bookmark with the section scroll margin, wraps the controls, docks the dashboard tutor in navigation and drops decorative artwork where text needs the space.

## Reproduction and limits

The [browser runner](../scripts/classroom-browser.mjs) builds a temporary copy with Vite, substitutes local providers for auth, progress, gamification, entitlements and database reads, and blocks external requests and service workers. It writes PNGs and text snapshots to a new temporary directory. No fixture provider is imported by the application. The runner uses an optional external Playwright Core installation. Run from the repository root after installing project dependencies.

```sh
node --test scripts/*.test.mjs
node_modules/.bin/tsc --noEmit
npm run build
PLAYWRIGHT_CORE=/absolute/path/to/playwright-core CHROMIUM=/path/to/chromium CLASSROOM_FONTS=/path/to/fonts node scripts/classroom-browser.mjs
```

Use Node 26.14, Chromium 159 and Playwright Core 1.63 for the recorded environment. The optional font directory contains Latin variable normal WOFF2 files named inter.woff2 and outfit.woff2 from Fontsource Variable 5.3.1. For a matched baseline, run the same script by absolute path from a separate checkout of classroom-before-phase-1 with dependencies installed and append --baseline. Reduced motion was enabled. The enlarged text check changes the root font size and is separate from browser zoom.

The synthetic retry opens a successful fixture. This cannot establish production persistence, account transitions through live authentication, payment or certificate delivery, analytics, real-device performance, full keyboard or screen-reader accessibility, or learner comprehension. Local storage keys now include the account. Older unowned reading places, tab drafts, cached review history and chat messages are ignored. Confirmed course completions are independent of those caches. A quiz draft is only recoverable in the current tab.

## Next experiment

Run the [moderated tasks](CLASSROOM-STRATEGY.md#first-research-round) with Spanish-speaking adults using sample accounts, alternating the first design shown. Ask what was saved before providing a hint. Observe whether the first example makes sense, whether people continue and then find practice, and whether anyone interprets the retry as lost work. The target of four out of five unaided resumptions has not been evaluated. Revisit the concept after 3–7 days with the bicycle repair example.
