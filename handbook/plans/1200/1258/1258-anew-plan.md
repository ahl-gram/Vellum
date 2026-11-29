# Issue #1258 plan, pull request C (`bug-anew`): the "keep pressing Draw nearer" step reads done whatever the turned-up corner says

**Planned at:** origin/main `0c65096a4c86d83b5d3cb1aa55a48db560314349` (fetched 2026-11-28); Issue #1258 read at 18 comments shown, 0 withheld (two of them, 7248830835 and 7248855071, are plan archives); Issue #1452 read at 1 comment shown, 0 withheld.

**Rulings:** Issue #1258 comment https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022, ruling 9 ("the 'keep pressing Draw nearer' step is sealed once the turned-up corner shows, whatever it says"), posted on Issue #1452 as https://github.com/ahl-gram/Vellum/issues/1452#issuecomment-7248831338. This pull request closes Issue #1452.

**Starts from:** `1258-plan.md` (The BUGs, BUG 3) and `1258-r1-plan.md` (row C: merges after A and B). This plan confirms BUG 3's fix and replaces its guard with a stronger one (call C1).

**Lanes beside it:** A (`bug-sliders`) and B (`bug-commission`) edit `test/site/primer-hand-steps.test.ts`, B also `explorer-sheet.ts` and `hand-steps.ts`, and both merge before C (`handbook/specs/orchestration.md`, "Merge in the stated order"). Their merged changes to the files this plan names, and the step 12 comments their implementers and D's post on Issue #1258, are expected; the dispatcher's brief names them, and anything else newer is read as `.claude/agents/vellum-implementer.md` says.

## Recon

`vellum-spec-recon` over Issue #1452 and `1258-plan.md` BUG 3, at `0c65096a`: 12 CURRENT, 0 STALE, 4 UNVERIFIABLE (the Issue #1425 probe's path, not in this tree; the browser measurement and the "already on the table" branch, with which survey commits at the address, read from code only). It ran without `npm run recon-triage`, because this planner's brief barred it from writing under the tree, which the triage's `out/1452-recon/` needs; every claim was still checked by command. Folded: the class is 25 steps today and only `explorer-anew` breaks Issue #1452's rule; nothing outside `explorer-sheet.ts` names `explorer-anew`. Rejected: call C7.

## Specs

- `handbook/specs/check-placement.md`, The unit suite: the guard is a unit test over the ladders' data, run through the function the page calls (`wordsHold`).
- `handbook/specs/development-workflow.md`, step 8 (archive, failing test first, commit before you mutate) and step 10 (bring the branch current with `git merge origin/main`).
- `vellum-footguns` Gate 1, items 2, 3, 4, 6 and 16, which the guard's design answers (calls C1 to C3).
- Nothing in `handbook/specs/ui-design.md` describes how this step reads done, so no spec line moves (checked with `grep -n -i "sealed\|seals\|outcome" handbook/specs/ui-design.md`).

## The design

The step `explorer-anew` (`src/site/shared/primer/explorer-sheet.ts` line 68, address `/explorer/#seed=42`, no `table` key) reads done by its outcome: `then: [aria(DOG_EAR, "lay this survey on the table")]`. The corner's name comes from `earLabel` in `src/site/explorer/app.ts` (lines 134 to 139) and depends on the reader's own table, which the address does not fix: "lay this survey on the table", `refusalLine("already")` = "this survey is already on the table", or `refusalLine("full")` = "the table is full: six sheets lie on it". So a reader with a full table, or with this survey already laid, never sees the step done (measured for the full table by the sitting's probe: `I explorer-anew, six other surveys on the table {"shown":true,"ear":"the table is full: six sheets lie on it","sealed":false,...}`, `/Users/ahl/CodeProjects/Vellum/out/1258-dry-run/1258-probe-roadtags-anew-ribbon.log`).

The fix: the step's outcome reads the corner's name for the one word all three names share.

```ts
then: [{ ...aria(DOG_EAR, "table"), match: "contains" }],
```

`wordsHold` in `src/site/shared/primer/judge.ts` matches `contains` with `got.includes(says)`; the hand's watcher (`readOutcome` in `src/site/shared/primer/hand-watch.ts`) and the walk (`e2e/support/primer-walk.ts`) both call it. On arrival the corner is absent (read `null`), so `outcomeDone` sees the read change once the corner mounts with any of its names, and seals.

**Rejected:**

- An existence read (`says: ""` with `match: "starts"`): it holds for any name, but the walk then quotes an empty string, and the guard below could not red a rename that drops the corner's subject. The three names all say "table" (recon, CURRENT).
- Sealing at the press of Draw nearer, or an empty table in the step's address: Issue #1452's other two options, not ruled.
- Moving the corner's open name out of `earLabel` into an exported function: `src/site/explorer/app.ts` is 436 lines, so touching it owes a split this bug fix does not need (call C3).

## Files

1. `src/site/shared/primer/explorer-sheet.ts` (231 lines, about 232 after):
   - after line 24 (`export const DOG_EAR = ...`), add `export const EAR_OPEN = "lay this survey on the table";`
   - line 74 (`explorer-anew`'s `then`): `then: [{ ...aria(DOG_EAR, "table"), match: "contains" }],`
   - line 194 (`explorer-dog-ear`'s `relies`): `relies: [aria(DOG_EAR, EAR_OPEN)],` (the same string, so the walk reads it as today; it makes the guard's open name the copy the walk checks against the page).
2. `test/site/primer-hand-steps.test.ts` (241 lines, about 262 after): three imports and one new test, below.

No other file changes. `src/site/shared/primer/portfolio.ts` line 37 keeps its own copy of the literal (call C3). `/primer/steps.json` changes by that one `then` entry, which `test/site/primer-steps-file.test.ts` compares against `handSteps(LADDERS)` and so follows.

## Tests, in the order they are written

**PK34**, in `test/site/primer-hand-steps.test.ts`, inserted directly after `PK30` (ends line 235) and before `PK8`. Imports added at the top: `refusalLine` from `"../../src/site/explorer/chart-drawer.ts"`, `DOG_EAR` and `EAR_OPEN` from `"../../src/site/shared/primer/explorer-sheet.ts"`, `wordsHold` from `"../../src/site/shared/primer/judge.ts"` (`parseTable`, `sealWhen`, `STEPS` are already imported).

```ts
test("PK34 a step sealed by its outcome at an address that carries no table reads done whatever the reader's own table holds: it reads neither the Drawer's tab nor its count, and its read of the turned-up corner holds for every name the corner carries (Issue #1452)", () => {
  const every = { touch: true, motion: true };
  const hashOf = (at: string): string => (at.includes("#") ? at.slice(at.indexOf("#")) : "");
  const free = STEPS.filter((s) => sealWhen(s, every) === "outcome" && parseTable(hashOf(s.at)) === null);
  assert.ok(free.some((s) => s.id === "explorer-anew"), "the anew step is among the steps read");
  const names = [EAR_OPEN, refusalLine("already"), refusalLine("full")];
  for (const s of free)
    for (const w of s.then ?? []) {
      assert.ok(
        w.css !== "#chart-drawer-tab" && w.css !== "#chart-drawer-count",
        `${s.id} reads ${w.css}, whose words count the reader's table`,
      );
      if (w.css === DOG_EAR)
        for (const name of names) assert.ok(wordsHold(name, w), `${s.id} does not read done on the corner named "${name}"`);
    }
});
```

The message wording and local names are the implementer's; the assertions, the class and the three names are not.

- **The stub that makes it red on the assertion:** commit 1 adds `EAR_OPEN` (the right shape, behaviour unchanged) and leaves `explorer-anew`'s `then` as today. Red: `explorer-anew does not read done on the corner named "this survey is already on the table"`. Not a missing module: every import resolves at commit 1.
- **Dry run, taken while planning** (`node out/1258-dry-run/1258-anew-guard.ts` in this planner's tree at `0c65096a`, log `out/1258-dry-run/1258-anew-guard.log` beside it; the dispatcher copies both to the main checkout's `out/1258-dry-run/`): the class holds 25 steps today, `explorer-anew` among them; main reds on `explorer-anew` alone, on the two refusal names; with the fix staged, 0 red.
- **Mutations, all owed by `vellum-guard-prover`** (unit only, the file above), each from the fixed state, by line:
  - M1: `explorer-sheet.ts` line 74 back to `then: [aria(DOG_EAR, "lay this survey on the table")],`. Reds PK34 on `explorer-anew` (dry run: 2 red).
  - M2: `explorer-sheet.ts` line 201 (`explorer-drawer`'s `at: LAID`) to `at: SURVEYED,`. Reds PK34: `explorer-drawer reads #chart-drawer-count` (dry run: 1 red).
  - M3: line 74 to `then: [{ ...aria(DOG_EAR, "lay this"), match: "contains" }],`, a loosened read that still depends on the table. Reds PK34 (dry run: 2 red), which the "exact match" guard of `1258-plan.md` would pass.
  - M4: delete line 74. `explorer-anew` leaves the class (`sealWhen` gives "use"), and the anchor reds: `the anew step is among the steps read`.
- Step 15 leaves nothing to the implementer to prove, unless a finding changes PK34.
- **No browser check is added or made longer**, so no ledger line and no readings are owed. The existing walk in `primer-explorer` (`walkLadder` in `e2e/suites/primer-explorer.ts`, `walkStep` in `e2e/support/primer-walk.ts`) reads `explorer-anew`'s `then` on the harness's empty table in its check `explorer-anew shows what it says once the step is done`, where the name "lay this survey on the table" holds "table", and reads `explorer-dog-ear`'s `relies` in `explorer-dog-ear names every control as it stands, ...`, the same string as today.

## Order of commits

1. The plan archived at `handbook/plans/1200/1258/1258-anew-plan.md`, `EAR_OPEN` with its use at line 194, and PK34. `npm test -- test/site/primer-hand-steps.test.ts` red on PK34 alone, the line above. Push.
2. The fix at line 74. PK34 green.
3. The pull request opens after commit 2 (workflow steps 10 to 14). When the dispatcher reports A (`bug-sliders`) and B (`bug-commission`) merged: `git merge origin/main`, then `npm test -- test/site/primer-hand-steps.test.ts`, `npm run check` and the `primer-explorer` run below on the merged state, then push.

## Rosters and doctrine

None. No new file, page, bundle or roster member; no spec, gate or agent line states how this step reads done.

## Evidence

- `npm test -- test/site/primer-hand-steps.test.ts`: red at commit 1 (paste the line), green at commit 2.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`.
- `npm run build`, then `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`: no `FAIL` line, and the two walk checks named under Tests print `PASS`.
- Issue #1452 item 4, the measurement repeated on the branch's build: `mkdir -p out/1258 out/1258-dry-run`, copy `/Users/ahl/CodeProjects/Vellum/out/1258-dry-run/1258-probe.ts` into this tree's `out/1258-dry-run/`, then after `npm run build`, `node out/1258-dry-run/1258-probe.ts anew`. Both `I explorer-anew` lines read `"shown":true` and `"sealed":true,"seals":"explorer-anew"`; the second reads `"ear":"the table is full: six sheets lie on it","tableItems":6`. (Its still keeps the name `n8-issue-1452-anew-full-table-not-sealed-1280.png`; ignore the name.) Quote both lines and the commit in the PR body.
- `vellum-plate-reader` is not owed: nothing changes how anything looks, and no world sheet is drawn differently.
- Each check is run alone, only while no other lane is running a build or suite.

## Calls made

- C1. The guard asserts the outcome: each corner read on a step of the class holds, through `wordsHold`, for every name the corner carries. This departs from Issue #1452 item 3's wording, "no `then` entry reads the corner", because the ruled fix keeps a corner read and that wording would red on it. It also departs from `1258-plan.md`'s "with an exact match", which M3's loosened read passes while still failing on a full table (dry run). Rule: `vellum-footguns` Gate 1 item 3 (assert the outcome, never the declaration) and item 6 (guard the class).
- C2. The Drawer's tab and count stay in the guard as Issue #1452 wrote them, a plain ban: their words are `tabLine` and `countLine` of the reader's table. Today no step of the class reads either, so that arm holds nothing until a step would, and M2 proves it bites. Rule: Gate 1 item 6.
- C3. The open name is exported once as `EAR_OPEN` and used by `explorer-dog-ear`'s `relies`, which the walk checks against the page, so the guard imports a checked copy rather than restating it. `earLabel` in `app.ts` keeps its literal (436 lines; touching it owes a split), and `portfolio.ts` line 37 keeps its own. Blind spot, named: a fourth name added to `earLabel` that the guard does not list. Direction: the guard passes while the step fails to read done on that name. Rule: Gate 1 item 16, and the planner bar on files over 400 lines.
- C4. The fix reads `contains "table"`, as `1258-plan.md` BUG 3 wrote it, over an existence read (rejected above). Rule: confirm the sitting's fix; the boring solution.
- C5. The class is read on a device where every step applies (`{ touch: true, motion: true }`), so a step marked for touch or motion cannot slip out of it. Rule: Gate 1 item 6.
- C6. The "already on the table" branch is not measured in a browser: UNVERIFIABLE, because which survey commits at `/explorer/#seed=42` needs a browser read that no check here needs. The guard holds the step to that name through `refusalLine("already")`, the string `earLabel` gives that branch. Rule: no browser check is added, so no readings are owed; Issue #1452 item 4 names only the full-table measurement.
- C7. Recon flagged `explorer-dog-ear` and `explorer-portfolio-turn-down`, which quote the open name exactly in `relies`. Rejected as a sibling defect: the hand reads `relies` only for a step with no `do` (`useWatches`, `hand-steps.ts` lines 116 and 117), and both have a `do` and are sealed at their press. Rule: workflow step 5.
- C8. The test is `PK34`, placed after `PK30`, so A and B, planned in parallel into the same file, can take `PK32` and `PK33`. At the merge, if main already carries a `PK34`, rename it to the lowest PK number no file under `test/` or `e2e/` carries (`git grep -h -o -E '"PK[0-9]+' -- test e2e`). Rule: a local name.
- C9. At the merge of step 3, a conflict in `test/site/primer-hand-steps.test.ts` is expected only in the import block or where both sides added whole tests at one place: keep both sides. Rule: rows A to C of `1258-r1-plan.md` (B touches `explorer-sheet.ts` lines 215 to 228; C touches 24, 74 and 194).

## Open decisions

none

## Stop conditions

- The plan-still-stands check, `git diff 0c65096a origin/main -- src/site/shared/primer/explorer-sheet.ts test/site/primer-hand-steps.test.ts src/site/shared/primer/hand-steps.ts src/site/shared/primer/judge.ts src/site/explorer/chart-drawer.ts src/site/explorer/app.ts`, is read this way: a change made by A's or B's merged pull request (its squash commit's subject starts `#1258`) is expected, is not a hand-back, and the build goes on from main as it stands, every edit above being anchored by what it edits, not by its line number. Any other change to those files is a hand-back, and so is any change by anyone to the `explorer-anew`, `explorer-dog-ear` or `explorer-drawer` entries, `DOG_EAR`, `PK30`, `refusalLine`, `earLabel` or `wordsHold`. (B's change to `sealWhen` is expected; PK34's anchor reds if it ever moves `explorer-anew` out of the outcome seal, which M4 proves.)
- PK34 at commit 1 reds on anything but `explorer-anew`, or is green.
- After `git merge origin/main`, PK34 reds on any step id: the class grew a step that reads the corner or the Drawer (B's `explorer-commission` joins the class and reads neither, so it passes). Hand back with the red line.
- A merge conflict anywhere other than C9's two places.
- `git grep -n -w explorer-anew -- ':!design' ':!handbook/plans'` finds a hit beyond `explorer-sheet.ts`.
- The probe's full-table line on the branch's build reads `"shown":false` or `"sealed":false`, or the `primer-explorer` walk reds on `explorer-anew` or `explorer-dog-ear`.
