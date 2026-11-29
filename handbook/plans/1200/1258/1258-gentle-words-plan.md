# Issue #1258 plan, pull request J2 `gentle-words`, revision 1: fewer words on the Primer's first visit, as ruled

**Revision 1 of `1258-gentle-words-plan.md`** (archived in Issue #1258 comment 7249453185). It folds in Alex's rulings on that plan's menu. Everything it changes follows from ruling 2 ("First lesson only"):
- It drops every lesson ii (The Land) edit.
- It drops T1, the `PK12` re-pin.
- It drops `test/site/primer-hand-note.test.ts` from the files.

The words, the design, IX12's readings and every other part stand as the first plan had them.

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3`, fetched again and unmoved. Issue #1258 read at 34 comments shown, 0 withheld.
- **The readings and stills** were taken on builds in this planner's tree at `0c65096a4c86d83b5d3cb1aa55a48db560314349`. The one commit between, PR #1504, moves no file this plan names and nothing the Primer page draws (`git diff --stat 0c65096a origin/main`).
- **IX12 was read again** on a build of exactly the ruled words. Dropping The Land's trims changes nothing on the first screen: 540.6 px again, as the first plan read.

**Rulings:**
- Ruling 10, second half (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551): "the first lessons' wording is trimmed so the Primer opens gently, more words coming in later lessons".
- The words, Alex, 2026-11-28 (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249474570):
  1. **"Take them all."** Every proposed sentence as shown.
  2. **"First lesson only."** These take the trimmed words:
     - the opening;
     - the Explorer's line;
     - the line under the chart;
     - the first lesson ("A world from a number").

     The Land and every later lesson keep today's words.

## Specs

- `handbook/specs/ui-design.md`:
  - The voice (the period register).
  - Line 272, The chart of lessons. After pull request I (its M1, comment 7249297584), its provisional clause reads `**Provisional until used (Issue #1258 comment 7249018551, ruling 10):** the title and the key line.` That clause already covers the new key line.
  - Line 289: the step under its room's and its lesson's heads.
- `handbook/specs/conventions.md`: The fidelity rule. Build the words exactly as ruled.
- `handbook/specs/check-placement.md`: the bullet opening "A browser check is written". IX12 is neither added nor made longer; only its constant moves, so it owes no ledger line.
- `handbook/specs/development-workflow.md`:
  - step 8 (the archive name);
  - step 10 (bring the branch current with `git merge origin/main`);
  - step 15 (the implementer proves the re-pinned value itself).

## The design

Each sentence has one home, and the ruled words replace today's there:
- `src/site/primer/words.ts`;
- `src/site/shared/primer/explorer.ts`;
- line 29 of `src/pages/primer/index.astro`.

Every braced phrase stays, word for word, in today's order. Each step's `words`, `relies`, `do`, `then`, `at`, `picture` and `kind` stay exactly as they are. Nothing else changes: no markup, no style, no new field, no new test.

A step's `act` is also the sentence in the Explorer's pointing-hand note (`handSteps` copies it into `/primer/steps.json`), so the trim shortens the note too.

**Alternatives rejected:**
- **A second, shorter sentence for the Primer page, with the note keeping today's.** That is two homes for one instruction, and two homes drift.
- **A cap on words as a guard.** No principle gives the number, and the issue body says "No guard of its own".
- **Dropping the lede or merging the two opening lines.** Either changes markup and the selector `.opening p:not(.lede)` in `bindPrimer`.
- **Rewriting IX12 to read the gap under the walk row instead of the chart's top.** That redesigns a check, which a rewording does not owe.

## The words, as ruled

Each item gives the file and line, then the exact new text. Every line J2 edits stands above line 95 of `explorer.ts`, where pull request A's first inserted line goes. So A's merge shifts none of them.

**`src/site/primer/words.ts`**
- `LEDE` (line 17): `Each step is one small thing to do.`
- `WALK_OPENING` (line 14, the value under `export const WALK_OPENING =`): `Press Try it and its room opens, with a hand pointing at what to press. Nothing you do there can spoil a world.`
- `CHART_KEY` (line 26, the value under `export const CHART_KEY =`): `The lit room is the one you are reading; the hand points at your next step, and red marks what you have done.`

**`src/pages/primer/index.astro`, line 29.** The whole line becomes:

```
<p>Press <a class="inline-try" href={`#${first}`}>{TRY}</a> beside any step and its room opens set for it. Nothing you do there can spoil a world.</p>
```

**`src/site/shared/primer/explorer.ts`, lesson i (`number`)**
- `EXPLORER.what` (line 29): `The Explorer draws a whole world from a number.`
- The lesson's `gloss` (line 34): `at the top right`
- `explorer-dice`:
  - `act` (line 38): `Press {⚄}, the dice.`
  - `see` (line 39): `A new world is drawn, its number in the seed box.`
- `explorer-draw`:
  - `see` (line 48): `The Isle of Rahai comes back, line for line.`
  - Its `act`, `Type 42 in the seed box and press {Draw}.`, stays. A's PK32 reads its "42".
- `explorer-enter`:
  - `act` (line 57): `Type any number in the {seed} box and press Enter.`
  - `see` (line 58): `Every number is a world, the same for anyone who types it.`

**Kept as they are:**
- `explorer-draw`'s `act`;
- The Land, The Strand, The Hand, every later lesson and every other room;
- `DESCRIPTION` and the discovery blurb.

Today's words beside these, with word counts, are on the delivery page.

## Files

1. `src/site/primer/words.ts`: the values of `LEDE`, `WALK_OPENING` and `CHART_KEY`, as above. Nothing else in the file changes, `CHART_TITLE` included, which is J1's.
2. `src/site/shared/primer/explorer.ts`: lines 29, 34, 38, 39, 48, 57 and 58, as above. No other line.
3. `src/pages/primer/index.astro`: line 29, as above.
4. `e2e/suites/document-rooms/primer.ts`: IX12's constant.
   - Lines 312 and 313 become:
     ```
     // 2026-11-28: the chart's top at 1280x800 on a first visit under the opening and first-lesson words Alex ruled for Issue #1258 J2 (comment 7249474570), read by IX12's own read on the built page by the J2 planner's probe (593.8 under the earlier words, Issue #1392 comment 7193973389).
     const RULED_CHART_TOP = 540.6;
     ```
   - In line 325's label, `the chart of lessons stands at the ruled a3 still's 593.8 px, a clear gap under the walk's row (Issue #1392 D3, ruling of 2026-11-26)` becomes `the chart of lessons stands at the ruled still's 540.6 px, a clear gap under the walk's row (Issue #1392 D3, ruling of 2026-11-26; Issue #1258 ruling 10)`.
   - In line 333, `A3_CHART_TOP` becomes `RULED_CHART_TOP`.

No file passes 400 lines.

## Tests, in the order they are written

**T1. IX12's constant.**
- File: `e2e/suites/document-rooms/primer.ts`.
- Assertion: `Math.abs(rest.chartTop - RULED_CHART_TOP) <= 1`.
- Red on main's build, because there `rest.chartTop` reads 593.8, against 540.6. This is the plan's one failing test, and no unit test reads these words.
- Mutation once green: put today's `WALK_OPENING` back in `words.ts`.

**The readings,** from the probe `out/1258-dry-run/1258-gentle-words-probe.ts`.
- **How it reads:** it copies IX12's `HEAD` read verbatim and holds it at rest as IX12 does. It runs at 1280 by 800, on the site `npm run build` made in this planner's tree at `0c65096a`.
- **Control,** main's words (`node out/1258-dry-run/1258-gentle-words-probe.ts before stage`, logged to `1258-gentle-words-probe-before.log`): 593.8, IX12's ruled value today.
- **Fixture:** 540.6, read three ways that agree:
  - on main's build, with the words staged by script (`before stage`);
  - on the first plan's spike build (`after mutate`, logged to `1258-gentle-words-probe-after.log`);
  - on a build of exactly the ruled words, The Land at today's (`after mutate`, logged to `1258-gentle-words-probe-ruled.log`).

  That passes the assertion: |540.6 − 540.6| = 0.
- **Mutation:** 593.8, read with today's `WALK_OPENING` put back by script on the ruled build. That fails the assertion, since |53.2| > 1.
  - Putting today's `LEDE` back reads 540.6 and does not red, because both ledes fit one line. So the mutation is `WALK_OPENING`.

**What the step holds and who proves it:**
- One instance, one window. The step holds what it held, so nothing new is counted.
- The prover does not owe this test, since it is not a new or strengthened guard.
- The implementer proves it bites with the mutation above, committed first, after `npm run build`, with `VELLUM_E2E_SUITES=document-rooms npm run test:e2e`.

**The unit tests on the ruled words.** The tests that read this work pass on the ruled words: 52 of 52 in `test/site/primer-ladders.test.ts`, `primer-hand-note.test.ts`, `primer-bind.test.ts`, `primer-page.test.ts` and `primer-hand-steps.test.ts` (`out/1258-dry-run/1258-gentle-words-unit-ruled.log`).

## Order of commits

1. The archived plan at `handbook/plans/1200/1258/` with T1. Red: the document-rooms suite on a build of this commit fails IX12 at 593.8.
2. The words in `words.ts`, `explorer.ts` and `index.astro`. T1 goes green.

## Rosters and doctrine

- The change joins no roster.
- No spec line quotes any of these words.
- The key line's provisional clause on `handbook/specs/ui-design.md` line 272 is pull request I's, ruled as its M1. J2 edits no spec.

## Evidence

- `npm run check`, `npm run lint` and `npm run format:check`.
- `npm test`, then `npm run astro:generate`. These read this work:
  - `test/site/primer-ladders.test.ts`: "every braced phrase in a step's sentence has exactly one words entry, and every words entry is braced";
  - `primer-bind.test.ts` (PB8);
  - `primer-page.test.ts`;
  - `primer-hand-steps.test.ts` (A's PK32);
  - `built-pages.test.ts`.
- `npm run build`, then the e2e suites, one at a time:
  - `VELLUM_E2E_SUITES=document-rooms npm run test:e2e` (IX10, IX11, IX12);
  - `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` (the walk over every Explorer step, and the hand's note).
- `git diff origin/main -- src/site/primer/words.ts src/site/shared/primer/explorer.ts src/pages/primer/index.astro` shows exactly the eleven lines under The words, as ruled, and nothing more.
- `vellum-plate-reader` is not owed (C9).

## Calls made

- **C1. One sentence per step.** A trimmed `act` is also the Explorer's note sentence. Rule: one home per sentence.
- **C2. Everything but the prose stays.** Every braced phrase stays, word for word and in today's order, and so do `words`, `relies`, `do`, `then`, `at`, `picture` and `kind`. Rule: revision 2's stop condition; the braces test in `test/site/primer-ladders.test.ts`; the note's "Next" word, which is the next step's first braced phrase (`phrasesOf` in `hand-steps.ts`).
- **C3. The scripts-off opening is trimmed with the walk's.** Alex ruled it as its own row. Rule: one opening must not say two things.
- **C4. `DESCRIPTION` and the discovery blurb stay as they are.** Neither is read on the page, and `test/site/astro-scaffold.test.ts` line 115 pins `DESCRIPTION`.
- **C5. Kept unchanged:**
  - the lesson titles;
  - the head's tagline and dateline;
  - the Try it line and its marks;
  - the walk row's words.
- **C6. No new guard.** The issue body says "No guard of its own".
- **C7. No spec edit.**
- **C8. IX12's constant is renamed and set from the still Alex ruled from.** `A3_CHART_TOP` named the Issue #1392 still.
- **C9. The plate reader is not owed at step 11.** What was ruled is words. The ruled build's source edits are the build's exactly, and IX12 re-reads the one measured position.

## Finding for pull request E (recon item 6; it does not change J2)

In lesson i under the ruled words, the "what you will see" sentence has more words than its "what to do" sentence on two of the three steps: `explorer-dice` (4 against 11) and `explorer-enter` (10 against 12). Today all three run longer. Revision 2's stop condition for E reads "E finds the done sentence on the first lessons longer than the instruction it replaces", so as worded it fires on most first-lesson steps whatever the wording. How E reads it is E's planner's call.

## Open decisions

none

## Stop conditions

- **A named file moved.** `git diff --stat 522cc59bf76842dfab9f3933dc53b5dcb99d22a3 origin/main -- src/site/primer/words.ts src/site/shared/primer/explorer.ts src/pages/primer/index.astro e2e/suites/document-rooms/primer.ts` prints a change other than pull request A's in `explorer.ts`.
  - A's change is expected: a `kind: "play",` line inserted after lines 95, 157, 167, 181 and 191.
  - The check is `git diff -U0 522cc59bf76842dfab9f3933dc53b5dcb99d22a3 origin/main -- src/site/shared/primer/explorer.ts`. Every hunk must start after line 58. A hunk at or before line 58, or a change in any other named file, is a hand-back.
- **IX12 reads off its value.** On J2's build IX12 reds with `rest.chartTop` other than 540.6 ± 1: hand back with the reading. J1's plan keeps the chart's nav where it stands (its table: 593.8 today and under its title), so a reading off 540.6 means something else moved the page.
- **A unit test reds:** the braces test, A's PK32, PB8, `primer-page.test.ts` or `built-pages.test.ts`.
- **The primer-explorer suite reds** on a words or reach check of a changed step.
- **A changed `act` holds braced phrases** other than today's, or in another order.
- **A line or symbol is not where this plan says**, or a ruled string cannot be placed verbatim.

## Delivery

The ruled words, today beside the new, are in this planner's tree's `out/1258-gentle-words/`:
- `notes.md`, `index.html` and `words.json`;
- `before-first-screen-1280.png` and `after-first-screen-1280.png`;
- `before-key-line-1280.png` and `after-key-line-1280.png`.

The probe, the table scripts and their logs are in `out/1258-dry-run/` (`1258-gentle-words-*`).
