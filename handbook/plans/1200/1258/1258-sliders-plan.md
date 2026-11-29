# Issue #1258, pull request A (`bug-sliders`): the slider steps seal when let go, whatever the value, and wear the play mark

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3` (PR #1504 moved main from `0c65096a` after the readings; `git diff --stat 0c65096a 522cc59b` touches no file this plan names). Issue #1258 read at 21 comments shown, 0 withheld; the two newest, 7249067342 and 7249150581, are plan archives, not rulings.

**Rulings:** https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022, ruling 8: "islands, coast, ragged and looseness, with sea level under the same rule, are sealed when the slider is let go, whatever the value, and wear the "play: no wrong answer" mark." Ruling 12 (comment 7249018551) adds that behaviour a ruling changes is provisional until used; this pull request writes no spec line, so it carries no such clause.

**Where this comes from.** The sitting's plan (archived in Issue #1258 comment 7248830835, section "The BUGs", BUG 1) and its revisions r1 (comment 7248855071, row A) and r2 (comment 7249067342, row A "as r1") set this pull request's fix and guard. This plan confirms them by measurement, settles what they left to it, and is the only plan the build is made to.

## The bug, as measured

`explorer-islands`, `explorer-sea-level`, `explorer-coast`, `explorer-ragged` and `explorer-looseness` (`src/site/shared/primer/explorer.ts` lines 88, 150, 160, 170, 184) each carry a `do` of one `set` act and a `then`, and no `kind`, so `sealWhen` in `src/site/shared/primer/hand-steps.ts` (line 95 to 96) gives them `"outcome"`: the room seals each only when its readout and chart show the one value the walk sets (20, 300, 95, 70, 70), a value the step's sentence never names. A real drag of the islands slider to 79 and to 100 on main left the step unsealed at both widths (the sitting's probe, `/Users/ahl/CodeProjects/Vellum/out/1258-dry-run/1258-probe-done-islands.log` lines 10, 12, 15, 17, `"seals":null`); the walk's own 20 sealed it (lines 13, 18).

## Specs

- `handbook/specs/check-placement.md`, The unit suite: assert the outcome, never the declaration; a unit test reaches a check on every path (`vellum/test-unskippable-check`); what a unit test may read. Every guard below is a unit test.
- `handbook/specs/conventions.md`, How code is cited (each new test names Issue #1258), and the comment rule in `CLAUDE.md`'s Process: no comment is owed, since each behaviour below is pinned by a test.
- `handbook/specs/ui-design.md`, The Primer's pointing hand (line 270): read, not edited. It says "a step the room sees done is sealed" and names no step's seal rule; `grep -n -i -e "play" -e "no wrong" -e "outcome" handbook/specs/ui-design.md` finds only "display" and "plays", no play mark or seal rule to amend.
- `handbook/specs/settle-doctrine.md`, The environment: binds the one local suite and the one probe run under Evidence.
- `handbook/specs/development-workflow.md`, steps 8 (the archive), 10, 11, 12 and 13.

## The design

Add `kind: "play"` to the five steps, each keeping its `do`, `then` and `picture`, as `explorer-enter` (line 67) already carries the mark with a `then`. Then:

- `sealWhen` returns `"use"` for any step whose `kind` is not null (`hand-steps.ts` line 95), so each step is armed by `watchUse` (`src/site/shared/primer/hand-watch.ts` line 103) on the event `useWatches` maps a `set` act to, `change` (`WATCH_OF`, `hand-steps.ts` line 108). A range input fires `change` once, at release, whatever value it is let go at: that is ruling 8's "when the slider is let go, whatever the value". `watchUse` tests no value on a `change` (its value test is only on a form's `submit`).
- The Primer's sheet marks the five "play: no wrong answer": `marksOf` in `src/site/primer/page.ts` (line 70) adds `MARKS.play` for a play step. Each of the five Try it lines then reads exactly as `explorer-dice`'s does today (`opens the Explorer at this step` and the one play mark; `/private/tmp/claude-501/-Users-ahl-CodeProjects-Vellum/e10e446a-b083-40ae-ac4b-613c7de8cec2/scratchpad/1258-sliders-marks.log`, run as `node <that scratchpad>/1258-sliders-marks.ts` at `0c65096a`). The room's note shows no play mark: `buildNote` marks only a device step that can never seal (`hand-note.ts` line 51).
- The walk (`e2e/support/primer-walk.ts`, `primer-judge.ts`) reads `do`, `then` and `picture` and never `kind`, so each step's "shows what it says once the step is done" and "leaves the chart its picture shows" checks run as today.
- The real drag fires `change` on the same element the hand watches: the five sliders are authored once in `src/pages/explorer/index.astro` (lines 81, 102, 109, 116, 123); their `input` listeners (`controls.ts` lines 37 and 83, `shape-controls.ts` line 58) only write readouts, `aria-valuetext`, the track fill and a class, and nothing in `src/site/explorer` replaces them (`git grep -n -e "replaceWith\|innerHTML\|replaceChildren\|outerHTML" -- src/site/explorer` hits only the chart and its finer sheets, the verso, the drawer, the held note, the place list, the portfolio and a readout's text). On main the real drag to 79 redrew the chart at 79 (`"chart":"79"`, the log's line 10), which only the slider's `change` listener does (`shape-controls.ts` line 65). And nothing in `src/site` dispatches an event of its own (`git grep -n dispatchEvent -- src/site` prints nothing), so no step seals on arrival.

**Rejected:**
- Naming the value in each sentence and keeping the outcome seal ("drag islands to 20"): ruling 8 says whatever the value.
- Dropping each step's `then`, so the rule "an act and no outcome" in `sealWhen` makes it `"use"`: it loses the walk's outcome and picture checks, and wears no mark.
- A `seal: "use"` field on `Step` with no mark: menu 8 (b), not chosen.
- The sitting's guard written with a bare substring (`act.includes(value)`): a short value matches inside a longer number ("20" in "1200"). A word-set match fails the other way, on the Writing Room's multi-word values (it reds `writing-room-write` and `writing-room-shape-of`, whose sentences quote them). The padded word sequence below has neither fault.

## Files

| file | change |
|---|---|
| `src/site/shared/primer/explorer.ts` | A line `kind: "play",` after the `picture:` line of each of the five steps, after lines 95 (`explorer-islands`), 157 (`explorer-sea-level`), 167 (`explorer-coast`), 181 (`explorer-ragged`) and 191 (`explorer-looseness`). 260 lines become 265. Nothing else in the file changes. |
| `test-support/hand-steps.ts` | `export const SLIDER_STEPS: readonly string[] = ["explorer-islands", "explorer-sea-level", "explorer-coast", "explorer-ragged", "explorer-looseness"];` after `stepOf`, before `HAND_ROOMS`. |
| `test/site/primer-hand-steps.test.ts` | Line 14's import gains `SLIDER_STEPS`. Line 98 is replaced by two lines (T2). PK32 (T1) is inserted after PK6's closing `});` (line 99), before PK7, with a blank line on each side. |
| `test/site/primer-hand-note.test.ts` | Line 7 becomes `import { stepAddress, type HandStep } from "../../src/site/shared/primer/hand-steps.ts";`. Line 11's import gains `SLIDER_STEPS`. PK35 (T3) is inserted after PK31's closing `});` (line 211), before `const rect`. 330 lines become about 350. |
| `test/site/primer-page.test.ts` | Two imports: `import { MARKS } from "../../src/site/shared/primer/hand-words.ts";` and `import { SLIDER_STEPS } from "../../test-support/hand-steps.ts";`. PP5 (T4) appended after PP4, the file's last test. |
| `handbook/plans/1200/1258/1258-sliders-plan.md` | This plan, copied unchanged (workflow step 8). |

No source file gains an export, a function or a type.

## Tests, in the order they are written

All four are written first, in one commit, and all four are red on main on their assertion; none needs a stub, since the feature is the ladder's data and every module they import exists. Readings are from the probes named, run at `0c65096a` with `node <scratchpad>/<probe>` from this tree, `<scratchpad>` being `/private/tmp/claude-501/-Users-ahl-CodeProjects-Vellum/e10e446a-b083-40ae-ac4b-613c7de8cec2/scratchpad`.

**T1, `test/site/primer-hand-steps.test.ts`, "PK32 every step the room seals by its outcome names in its sentence each value its acts set, so a reader who does what it says can seal it (Issue #1258)".** The class guard (Gate 1 item 6): it sweeps every step of every ladder, so a slider step added later as an outcome step reds it.

```ts
const wordsOf = (t: string): string => ` ${t.split(/[^\p{L}\p{N}]+/u).filter((w) => w !== "").join(" ")} `;
const swept = STEPS.filter((s) => sealWhen(s, DESK) === "outcome" && s.do.some((a) => a.kind === "set"));
assert.ok(swept.some((s) => s.id === "explorer-draw"), "the sweep reads explorer-draw, whose sentence names the 42 it sets");
const unnamed = swept.flatMap((s) =>
  s.do.flatMap((a) =>
    a.kind === "set" && !wordsOf(s.act).includes(wordsOf(a.value)) ? [`${s.id} sets ${a.css} to ${a.value}`] : [],
  ),
);
assert.deepEqual(unnamed, []);
```

The anchor keeps a `sealWhen` that answered `"use"` for everything from passing it empty (Gate 1 item 4). Red on main: `unnamed` holds exactly the five, `explorer-islands sets #islands to 20`, `explorer-sea-level sets #land to 300`, `explorer-coast sets #coast to 95`, `explorer-ragged sets #ragged to 70`, `explorer-looseness sets #looseness to 70`, of 26 outcome steps and 10 `set` acts; green with the fix staged; under mutation M1 red on `explorer-coast` alone (`1258-sliders-guard.ts`, log `1258-sliders-guard.log`). The steps it reads green after the fix: `explorer-draw`, `prospect-year`, `print-room-pull`, `writing-room-write`, `writing-room-shape-of`.

**T2, the same file, line 98 of PK6, the pin of today's behaviour, rewritten.** Line 98 pins `explorer-islands` and `explorer-sea-level` as `"outcome"`, which is the bug. It becomes:

```ts
  for (const id of SLIDER_STEPS) assert.equal(sealWhen(stepOf(id), DESK), "use", id);
  for (const id of ["explorer-draw", "explorer-archipelago"]) assert.equal(sealWhen(stepOf(id), DESK), "outcome", id);
```

Five siblings, five pins (Gate 1 item 5); the second line keeps PK6's own "any other step on its outcome" witnessed, by two steps pull requests A, B and C all leave outcome-sealed. PK6's title is unchanged. Red on main on `explorer-islands` (`'outcome' !== 'use'`).

**T3, `test/site/primer-hand-note.test.ts`, "PK35 bootHand seals a slider step when the slider is let go at a value other than the one its act sets, as ruling 8 has it (Issue #1258)".** The driving check (Gate 1 item 20): it runs the hand's own boot through the file's `booted` harness, released at a value the old seal refused (Gate 1 item 3).

```ts
for (const id of SLIDER_STEPS) {
  const step = stepOf(id);
  const [set] = step.do.flatMap((a) => (a.kind === "set" ? [a] : []));
  assert.ok(set !== undefined && set.css.startsWith("#"), `${id} sets no slider by its id`);
  const at = String(Number(set.value) + 9);
  const b = booted(stepAddress(id, step.at), STEPS, true, {
    body: `<input type="range" id="${set.css.slice(1)}" value="${at}">`,
  });
  await b.run();
  b.document.querySelector(set.css)?.dispatchEvent(new b.Event("change", { bubbles: true }));
  assert.equal(b.store.held[PRIMER_STORE_KEY], id, `${id} let go at ${at}`);
}
```

The released value stands in the markup and only `change` is fired, never a `.value` written: linkedom's value setter writes the attribute, which wakes the outcome watcher's observer on main, and that calls `requestAnimationFrame`, which linkedom's window lacks, so main threw `TypeError: view.requestAnimationFrame is not a function` outside the test instead of failing on the assertion (first run of `1258-sliders-boot.ts`). In the form above, main is red on the assertion and exits clean: each of the five let go at 29, 309, 104, 79 and 79 is `sealed null`; with the fix staged each is sealed with its own id (`1258-sliders-boot.ts`, log `1258-sliders-boot.log`).

**T4, `test/site/primer-page.test.ts`, "PP5 the Primer's sheet marks each slider step play: no wrong answer, as ruling 8 has it (Issue #1258)".** The mark half of the ruling, read from what the page draws, not from the `kind` field (Gate 1 item 3).

```ts
const steps = primerPage().rooms.flatMap((r) => r.lessons.flatMap((l) => l.steps));
for (const id of SLIDER_STEPS)
  assert.deepEqual(
    steps.filter((s) => s.id === id).map((s) => s.marks),
    [[{ text: MARKS.play, comm: false }]],
    id,
  );
```

Filtering asserts each step stands on the sheet once. Red on main: each of the five is `[[]]`; with the fix staged each is `[[{"text":"play: no wrong answer","comm":false}]]` (`1258-sliders-marks.ts`, log `1258-sliders-marks.log`).

**Why the five ids are listed once in `test-support/hand-steps.ts`.** They are the ruling's own instances, not a roster the code holds (Gate 1 item 16): a slider step added later is caught by T1, which reads the ladders. The list sits in `test-support/` because three test files read it (Gate 1 item 8).

**Mutations, each by line, all owed to `vellum-guard-prover` in its one round (step 11); step 15 leaves the implementer only a guard changed after that round.**

| | mutation | must red |
|---|---|---|
| M1 | delete the `kind: "play",` line of `explorer-coast` in `src/site/shared/primer/explorer.ts` | T1 (`explorer-coast sets #coast to 95`), T2 (`explorer-coast`), T3 (`explorer-coast let go at 104`), T4 (`explorer-coast`): files `test/site/primer-hand-steps.test.ts`, `test/site/primer-hand-note.test.ts`, `test/site/primer-page.test.ts` |
| M2 | in `src/site/shared/primer/hand-steps.ts` `WATCH_OF`, `set: "change",` becomes `set: "input",` | T3 on all five (the release is what seals); it also reds PK7's own `set` case and PK20's `reading-room-ages` watch in `test/site/primer-hand-steps.test.ts`, and by reading PK19 in `test/site/primer-hand-watch.test.ts` (UNVERIFIABLE until run; the prover's ledger names every red) |
| M3 | the `kind: "play",` line of `explorer-ragged` becomes `kind: "commission",` | T4 alone (`explorer-ragged`): a commission still seals on use, so T1, T2 and T3 stay green, which shows T4 holds the mark apart from the seal |

**Browser checks.** None is added or made longer, so no ledger line and no readings are owed (`handbook/specs/check-placement.md`, the bullet opening "A browser check is written"). The existing ones that read these steps, PH1, PH2 and PH7 in `e2e/suites/primer-explorer/hand.ts` (lines 125, 153, 220) and the walk's checks of the five, are run under Evidence. PH2's seal under the fix rests on the walk's `set` firing `change`: on main's CI (run 45939089694, job 140308991537, lane D) PH2 (a) passed with the hash gaining `islands=20`, so the walk moved the slider and released it, and `SET_VALUE` in `e2e/support/primer-reads.ts` line 90 dispatches `change` whenever the act does not say `release: false`, which none of the five does.

## Order of commits

1. `#1258 The slider steps' failing tests, and the plan they are built to`: `handbook/plans/1200/1258/1258-sliders-plan.md`, `test-support/hand-steps.ts`, and T1 to T4 in the three test files. `npm test -- test/site/primer-hand-steps.test.ts test/site/primer-hand-note.test.ts test/site/primer-page.test.ts` is red on PK6, PK32, PK35 and PP5 alone, each on its assertion; paste each red line. Push (step 9).
2. `#1258 The slider steps seal when let go, whatever the value, and wear the play mark`: `src/site/shared/primer/explorer.ts`. The same command is green.

CI on commit 1 is red on PK6, PK32, PK35 and PP5 and on nothing else. That red is the failing test this plan asks for, not a red on CI to hand back: commit 2 follows without waiting on CI. Any other red on commit 1, or any red on commit 2, is read as `.claude/agents/vellum-implementer.md` says.

Branch: `fix/1258-slider-seals`. Pull request title: `#1258 The slider steps seal when let go, whatever the value, and wear the play mark`. Its closing line: `Issue: #1258, stays open because the post-use sitting's other rulings ship in pull requests of their own.`, so `closingIssuesReferences` reads `[]` by intent. Its "Look for these when you use it" section reads: drag each of the five sliders (islands, sea level, coast, ragged, looseness) anywhere and let go, and the note says done; the play mark stands beside each of their Try it lines on the Primer's sheet. Both are provisional until used (ruling 12, Issue #1258 comment 7249018551).

## Rosters and doctrine

None. No list gains a member, and no spec, gate or agent line states a seal rule for these steps: the `ui-design.md` grep above, and `grep -rn -i -e "play step" -e "sealWhen" -e "on its outcome" handbook/specs/ .claude/skills/vellum-footguns/SKILL.md` prints nothing. `/primer/steps.json` is written at build from the ladders (`scripts/build/primer-steps.ts`) and PK15 compares it with `handSteps(LADDERS)`, so it follows with no edit. No chart, picture, seed or golden moves: `picture` is untouched and no picture build reads `kind`.

## Evidence

- `npm test -- test/site/primer-hand-steps.test.ts test/site/primer-hand-note.test.ts test/site/primer-page.test.ts`, red at commit 1 and green at commit 2.
- `npm test` (then `npm run astro:generate`), `npm run check`, `npm run lint`, `npm run format:check`.
- `npm run build`, then `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`: PH1 (a) to (d), PH2 (a) to (c), PH7 (a) to (c) and every walk check of the five slider steps pass. Run it alone, only while no other lane runs a suite.
- The real drag, on the same build: copy `/Users/ahl/CodeProjects/Vellum/out/1258-dry-run/1258-probe.ts` to this tree's `out/1258-dry-run/1258-probe.ts` (a read of the main checkout, nothing run there), then `node out/1258-dry-run/1258-probe.ts islands > out/1258-dry-run/1258-sliders-islands.log`. Each of its four `N3 islands drag ...` lines (three quarters and the end, at 1280 and 1024) reads `"seals":"explorer-islands"` with the note's `"done":true`, where main's read `"seals":null`. Quote them in the pull request body with the command and the commit. The probe writes stills into this tree's `out/1258/`; they are not a delivery.
- `document-rooms`, which draws the Primer's sheet, is left to CI: no browser check reads a step's marks (`git grep -n -e "\.try\b" -e "\.mark\b" -e "span.mark" -- e2e` hits only the room note's device mark in `e2e/suites/primer-explorer/hand.ts` and two unrelated `.mark` fields in `e2e/suites/stage/zoomed.ts` and `e2e/suites/survey/beat.ts`).
- `vellum-guard-prover`: owed for T1 to T4, mutations M1 to M3. `vellum-plate-reader`: not owed (see call S6).

## Calls made

- S1. The guard matches a set value as a whole run of words in the sentence (the padded form in T1). Rule: Gate 1 items 2 and 3, a guard that neither passes on a number inside a longer one nor reds on a quoted phrase; the five reds are those the sitting measured.
- S2. A driving test (T3) stands beside the two data reads, released away from the act's value, with the value in the markup and `change` alone fired. Rule: Gate 1 items 3 and 20; the fixture's shape is measured (T3).
- S3. The mark is pinned through `primerPage()` (T4), not through `kind`. Rule: Gate 1 item 3, and `handbook/specs/check-placement.md`'s "assert the outcome, never the declaration".
- S4. The five ids live once, as `SLIDER_STEPS` in `test-support/hand-steps.ts`. Rule: Gate 1 items 8 and 16, as argued under Tests.
- S5. Each step keeps its `then` and `picture`, as `explorer-enter` does, so the walk still checks what each slider shows. Rule: the sitting plan's BUG 1 and its call C2.
- S6. No `vellum-plate-reader`: the deliverable is a seal; the only thing drawn differently is the ruled mark, drawn by unchanged code, each of the five Try it lines reading as `explorer-dice`'s already ships (T4's log). Rule: workflow step 11, "when the deliverable is an appearance"; ruling 8 was taken from stills of the fault (`n3-a-*`, `n3-b-*`), not of a look.
- S7. `reading-room-ages` ("Drag {The ages} to any year."), a slider step that already seals at its release and wears no mark, is left as it is. Rule: `handbook/specs/conventions.md`, The fidelity rule: ruling 8 names five steps.
- S8. The one local suite is `primer-explorer`; `document-rooms` goes to CI. Rule: workflow step 10 (a targeted local run), with the grep under Evidence.
- S9. Test ids PK32 and PK35 in the `PK` family and PP5 in the `PP` family, beside pull request B's PK33 and C's PK34 (the orchestrator's message). Rule: the next free id in each family; nothing checks ids are unique.
- S10. The branch is `fix/1258-slider-seals`, and the pull request leaves Issue #1258 open. Rule: workflow step 7; the template's form for a pull request that has an issue and leaves it open.

## Open decisions

none

## Stop conditions

- `git diff --stat 522cc59bf76842dfab9f3933dc53b5dcb99d22a3 origin/main -- src/site/shared/primer/explorer.ts src/site/shared/primer/hand-steps.ts src/site/shared/primer/hand-watch.ts src/site/shared/primer-hand.ts src/site/primer/page.ts test/site/primer-hand-steps.test.ts test/site/primer-hand-note.test.ts test/site/primer-page.test.ts test-support/hand-steps.ts` prints a change: hand back. Pull requests B and C merge after this one, and J2 (`gentle-words`, r2) edits `explorer.ts` after it too, so a change there means the merge order moved.
- At commit 1, PK32 reds on any id beyond the five, or any of PK6, PK32, PK35 and PP5 reds on anything but its assertion (a throw, such as `requestAnimationFrame is not a function`), or any other test reds: hand back.
- At commit 2, any test reds, a pin of the old seal included that `git grep -n -w -e explorer-islands -e explorer-sea-level -e explorer-coast -e explorer-ragged -e explorer-looseness -- test e2e test-support` finds beyond those this plan rewrites: hand back.
- The `primer-explorer` run: PH1 (c) finds the islands step sealed on arrival, PH2 (a) finds it unsealed, or a walk check of the five fails: hand back with the run's `FAIL` lines.
- The real-drag probe: any of its four `N3 islands drag ...` lines reads `"seals":null` under the fix: hand back with the log, since the design rests on a real release firing `change` on the watched element.
