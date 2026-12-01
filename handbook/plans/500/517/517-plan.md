# Issue #517 plan: the veil's tagline and status line go up to parchment

**Planned at**: `origin/main` `5e9688da19cc83e92b9a9dd27607db8e73ae3727`; Issue #517 read through `npm run --silent issue -- 517` with 2 comments shown, 0 withheld (6041140071, the 2026-10-07 re-baseline; 7328580339, the rulings).

**Rulings**: https://github.com/ahl-gram/Vellum/issues/517#issuecomment-7328580339 (Alex, 2026-12-01, at the step 6 sitting over the plate reader's stills): Q1, should the two lines change colour, "Parchment cream (Recommended)"; Q2, should anything check these colours automatically, "No automatic check (Recommended)"; calls C1 to C7 relayed and not overruled.

## Specs

The implementer reads these first, on top of what `CLAUDE.md`'s spec table owes for the work it does.

- `handbook/specs/ui-design.md`, Colour, contrast and legibility: the first paragraph ("The floor is 4.5:1, and it is measured, not judged ... the shipped face goes up a step, to parchment on the deep"), which is the rule this change applies, and "Sample the ground UNDER the ink", which is how every reading below was taken.
- `handbook/specs/cascade-traps.md`, its opening (the failing declaration is present and loses; pin the resolved value, read in a browser). The edit is a value swap inside two existing rules, so no specificity changes; the step 11 plate read is what confirms the resolved colour.
- `handbook/specs/check-placement.md`, The unit suite (a unit test does not open a stylesheet and search its text) and The browser lanes and a plate read, its first bullet (a claim of dress alone is measured by `vellum-plate-reader` and checked by eye). These are why this plan writes no test.
- `handbook/specs/conventions.md`, The fidelity rule: the veil was built to the archived `design/atelier-map` mockup, whose `base.css` gives both lines `--line-tan`; this change is a stated deviation, its reason the floor, and the archive is never edited.
- `handbook/specs/development-workflow.md` step 11 (the plate reader is owed again on the build, since step 6 was ruled from stills) and step 12 (the record).

## The design

Two declarations in `src/styles/index.css`, home's own sheet, change value and nothing else:

```
.veil-tagline { ... color: var(--line-tan); ... }   ->   color: var(--parchment);   (line 719)
.veil-status  { ... color: var(--line-tan); ... }   ->   color: var(--parchment);   (line 784)
```

The selectors, their specificity, their order and every other declaration stay as they are. The wordmark stays `--parchment-bright`, the rose's rings, rays and pin stay `--line-tan`, and its needle stays `--parchment`.

**Why, measured on the live page.** Read through CDP on the site `npm run build` made in this tree at `5e9688da`, the veil held by blocking home's bundle as H13 does, each line's ground read UNDER it (the copy made transparent, the line's own box sampled, the median pixel by luminance), with `out/517-dry-run/517-probe.ts` (`node out/517-dry-run/517-probe.ts > out/517-dry-run/517-probe.log`; log `out/517-dry-run/517-probe.log`):

| window | tagline in line-tan | tagline in parchment | status in line-tan | status in parchment |
|---|---|---|---|---|
| 1024x768 | 3.75 | 7.14 | 4.36 | 8.30 |
| 1280x800 | 3.74 | 7.13 | 4.29 | 8.17 |
| 640x800 | 3.86 | 7.36 | 4.36 | 8.30 |
| 1440x900 | 3.74 | 7.13 | 4.24 | 8.08 |
| 1920x1080 | 3.74 | 7.13 | 4.18 | 7.96 |
| 2560x1440 | 3.75 | 7.14 | 4.10 | 7.80 |

Both lines fail the 4.5 floor in line-tan at every window (the tagline sits within a few pixels of the gradient's lightest centre at every window, since the centred stack and the gradient's centre at 40% move together; the status line sits further out but still reads 4.10 to 4.36), and both clear it in parchment by more than 2.5 at every window. The lightest single pixel under the tagline gives 3.58 in line-tan at 1024x768, the issue's 3.63 to within the gradient's own variation. `vellum-plate-reader`'s step 6 read over the spike (`out/517-dry-run/517-spike.patch`, control `/`, candidate `/?arm=parchment`, the veil held the same way) agrees to within 0.03 at every reading: line-tan tagline 3.72 to 3.84 and status 4.15 to 4.33, parchment tagline 7.13 to 7.36 and status 7.96 to 8.30, the wordmark 8.12 to 8.51 in both arms, and both lines' boxes identical in both arms (295x21 and 295x16), so the change moves nothing (`out/517/notes.md`, its probe `out/517/517-veil.ts` and log `out/517/517-veil.log`, in the main checkout's `out/517/`, whose stills Alex ruled from).

**Rejected alternatives**, each with its reason, so none is rediscovered mid-build:

1. *Move the tagline alone.* The status line reads 4.10 to 4.36 in line-tan (table above), under the floor at every window measured, so it moves too.
2. *`--parchment-bright` on either line.* It is the wordmark's ink; the lines would stop reading as quieter than it. The ruled way to make a word quieter is a smaller size, never a fainter ink (ui-design, "Make a word quieter by setting it smaller"), and both lines are already far smaller than the wordmark.
3. *Lighten or darken the veil's ground instead.* The deep is quoted by the OG card (`veil-deep` in `src/render/og-card.ts`, its stops pinned in `test/render/og-card.test.ts`), and the issue's non-goals keep the ceremony as it is apart from the two inks.
4. *The issue's proposed guard, a unit test in `test/site/landfall-ceremony.test.ts` pinning the tokens with the floor computed against the gradient's lightest stop.* Refused by `handbook/specs/check-placement.md` (The unit suite: a unit test does not open a source file and search its text, and over CSS such a search passes on a declaration that is present and loses) and enforced by `test-support/source-read-guard.ts`, which fails a test file reading `src/styles/index.css` for a purpose `SOURCE_READS` does not list. The OG card's pins are possible only because the card is SVG that code writes; the veil's inks are a stylesheet's.
5. *A browser check of the two lines' contrast* (read inside home's dead-bundle window, about 0.15 s, passing in parchment at 7.23 and 7.66 and failing in line-tan at 3.81 and 4.03, `out/517-dry-run/517-check-read.log`). Ruled out by Alex, Q2: "No automatic check (Recommended)", in line with Issue #1273's ruling that a look is checked by eye.
6. *Keep line-tan as the ceremony's own dress*, writing a third exception into `handbook/specs/ui-design.md`'s floor paragraph and recording the card's divergence on Issue #490. Ruled out by Alex, Q1: "Parchment cream (Recommended)".

## Files

- `src/styles/index.css`: line 719, inside `.veil-tagline` (lines 715 to 721), `color: var(--line-tan);` becomes `color: var(--parchment);`; line 784, inside `.veil-status` (lines 780 to 787), the same. No other line. The file stays 831 lines. The two rule bodies as they stand at `5e9688da`, which is what `git show origin/main:src/styles/index.css | sed -n '/^\.veil-tagline {/,/^}/p;/^\.veil-status {/,/^}/p'` printed:

```
.veil-tagline {
  font-family: var(--font-flourish, "Iowan Old Style", "Palatino", Georgia, serif);
  font-style: italic;
  font-size: 1.05rem;
  color: var(--line-tan);
  margin: 0.3rem 0 0;
}
.veil-status {
  font-family: var(--font-display, "Iowan Old Style", "Palatino", Georgia, serif);
  font-size: 0.78rem;
  letter-spacing: 0.3em;
  color: var(--line-tan);
  text-transform: lowercase;
  margin: 0;
}
```
- `handbook/plans/500/517/517-plan.md`: this plan, archived unchanged (workflow step 8).

No other file is created, edited or deleted. No exported function or type changes.

## Tests, in the order they are written

**None written.** The change is a claim of dress alone on a fixed ground: `handbook/specs/check-placement.md` gives it to `vellum-plate-reader` and the eye, a unit test may not read the stylesheet (rejected alternative 4), and Issue #1273's pull request 4 deleted BR24, a 4.5:1 contrast check of the Broadside's footnote heads, on exactly that ground ("a look only", Alex's ruling Q1 "Delete all" there). The issue body asked for an automatic guard and `CLAUDE.md` (Process) asks for the failing test first, so Alex ruled it: Q2, "No automatic check (Recommended)" (Rulings, above). The change ships with no test, and the step 11 plate read is its measurement.

So `vellum-guard-prover` is owed nothing and step 15 leaves the implementer no guard to prove. The existing tests that read the veil read its words and shape, never its colours, and stay green unchanged: `git grep -n -E "veil-(tagline|status)" -- test e2e` prints `e2e/suites/home/ceremony.ts:21` and `:47` (H7a's status text, H7c's shape with the status set aside), `e2e/support/home.ts:26` (the status text) and `test/site/landfall-ceremony.test.ts:99` (the tagline's words), and `test/render/og-card.test.ts:214` names `.veil-status`'s tracking, not its ink.

## Order of commits

1. `#517 The veil's tagline and status line go up to parchment`: this plan archived unchanged at `handbook/plans/500/517/517-plan.md`, with the two-line edit to `src/styles/index.css`. Push at this commit (workflow step 9). Branch: `fix/517-veil-lines-parchment`.

That is the whole build; step 15's fixes, if any, follow as their own commits.

## Rosters and doctrine

- **No roster**: no file is added, moved or renamed.
- **No spec line changes.** `git grep -n -i veil -- handbook/specs` names the veil in `ui-design.md` (z-order of the chart of the atelier at line 261, the desk notice at line 356, the ceremony's once-per-sitting ruling at line 556) and `site-architecture.md` (the pre-paint veil, lines 198 to 202); none names the two lines' ink, and the change is the floor paragraph's own prescribed move, so nothing there contradicts it.
- **The mockup archive is not edited.** `design/atelier-map/base.css` keeps `--line-tan` on `.veil-tagline` and `.veil-status`; the pull request body states the deviation and its reason (the fidelity rule's first consequence): "The veil's tagline and status line deviate from the atelier-map mockup's line-tan: they read 3.74 to 3.86 and 4.10 to 4.36 on the veil's ground, under the 4.5:1 floor, and go up to parchment as `handbook/specs/ui-design.md` prescribes (Issue #517)."
- **The OG card is untouched** and now agrees with the ceremony it quotes: its tagline and hook are `--parchment` (`test/render/og-card.test.ts`, "the ratified sizes and inks (#490 round 2)"), as the veil's two lines will be.
- **No errata row**: nothing is left unfixed. `handbook/errata/site.md` line 16 mentions Issue #517 only inside a search record of PR #325's row, about the dateline's weight, and stays as written.

## Evidence

- `npm run check`, `npm run lint` (the stylesheet lint's `vellum/css-token-by-name` reads the edited lines), `npm run format:check`, `npm test` then `npm run astro:generate`.
- E2e, the suites that load home's sheet: `npm run build`, then `VELLUM_E2E_SUITES=home npm run test:e2e`, then `VELLUM_E2E_SUITES=landfall npm run test:e2e`, one at a time. Neither reads the two colours; they show the ceremony and home's dress still pass. Not run locally: every other suite, which CI runs.
- **`vellum-plate-reader` is owed at step 11** (the deliverable is an appearance, and step 6 was ruled from stills): on the built branch, the veil held by blocking `*app.bundle.js*` as H13 does, at 1024x768, 1280x800 and 640x800, each line's computed colour (parchment, `rgb(239, 230, 207)`) and its contrast against the ground under it, read as this plan's table was. Expected: tagline 7.13 to 7.36, status 8.17 to 8.30, every reading at or above 4.5. Its record goes on the pull request as a comment before the body claims it (Gate 3 item 5).
- The pull request body's "Look for these when you use it" names the veil's two lines in parchment as provisional until Alex has seen the ceremony live, since Q1 was ruled from stills (`handbook/specs/conventions.md`, "Feel decisions are provisional"), and its Rulings section points at comment 7328580339.
- The step 12 comment points at comment 7328580339 for Alex's rulings rather than restating them, carries the calls below, and corrects the body's three stale pointers for the next reader: `public/index.css` is now `src/styles/index.css`; the veil's selector is `.veil` (the element's id is `lf-veil`, set in `src/pages/index.astro`), not `#veil`; and "ruling 24" of "the #465 sitting" is item 24 of Alex's 2026-09-03 sitting ledger on Issue #454, which Issue #465 only records landing.

## Calls made

- **C1. Both lines move, not the tagline alone.** Rule: measured (the table above: the status line reads 4.10 to 4.36 in line-tan) against `handbook/specs/ui-design.md`'s floor.
- **C2. The rose stays line-tan** (rings, rays and pin), and the needle parchment. Rule: the issue's non-goals ("the rose"); the floor binds text, and the card pins its rose's line-tan (`test/render/og-card.test.ts`), so the two keep agreeing.
- **C3. The issue's proposed unit test is rejected in writing** (rejected alternative 4). Rule: `handbook/specs/check-placement.md`, The unit suite; `test-support/source-read-guard.ts`.
- **C4. The deviation from the atelier-map mockup is stated in the pull request body, and the archive is not edited.** Rule: `handbook/specs/conventions.md`, The fidelity rule.
- **C5. The stills and readings are taken at 1024x768, 1280x800 and 640x800, plus taller windows in the probe.** Rule: Alex's re-baseline on this issue (comment 6041140071: 1024, 1280 and one 640 window); the taller windows were added because the status line's ground lightens as the window grows (it reads its lowest, 4.10, at 2560x1440).
- **C6. The body's three stale pointers are corrected in the step 12 comment, not by a separate comment or a body edit.** Rule: `CLAUDE.md` ("the body deliberately left as written"); workflow step 12 is the record a reader finds.
- **C7. No spec edit.** Rule: no spec names these lines' ink (Rosters and doctrine), and the change applies the floor paragraph as written.

## Open decisions

none

## Stop conditions

Hand back, with the command and what it printed, when:

- `git diff --stat 5e9688da origin/main -- src/styles/index.css` prints a change (the implementer's "Check the plan still stands"). A parallel lane, Issue #1552, may edit home's sheet; report with your hand-back what `sed -n '/^\.veil-tagline {/,/^}/p;/^\.veil-status {/,/^}/p' src/styles/index.css` prints in your tree and whether it is byte-identical to the two bodies quoted under Files, since those two bodies are all this plan depends on.
- `git grep -n -E "veil-(tagline|status)" -- test e2e` prints a line not listed under Tests: something now reads the veil's lines and the plan did not account for it.
- Any check named under Evidence reds.
- The step 11 plate read gives either line a computed colour other than parchment, or a contrast under 4.5 at any of the three windows: the edit is present and losing, which is a design question.
