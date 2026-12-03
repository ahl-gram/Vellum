# Issue #733 plan: the design sweep takes a one-screen picture of home and the atlas beside the whole-page one

**Planned at**: `origin/main` `cbb8ead82d6d61003c40ec0b3ccf141bf18ed648`; the issue read through `npm run --silent issue -- 733` with 3 comments shown, 0 withheld (comment 5963528133, Alex's 2026-10-02 ruling: the atlas too, desktop only; comment 7363405800, the standing 2026-12-02 session ruling: no new issues, findings folded in or written as `handbook/errata/` rows; comment 7364179513, Alex's rulings on this plan).

**Rulings**: https://github.com/ahl-gram/Vellum/issues/733#issuecomment-7364179513 (Alex, 2026-12-02). D1: the one-screen shots of home and the atlas are taken at both sweep widths, 1280 and 1024, superseding the "desktop only" half of the 2026-10-02 ruling, which was made when the second width was 390, a phone. D2: the atlas keeps its one-screen shot, as ruled on 2026-10-02. The planner's calls 1 to 13 stand.

**Open decisions**: none.

**Lanes beside this one**: Issue #1370 and Issue #1371 own no file this plan edits. Two files may meet another lane's edits:
- `handbook/specs/settle-doctrine.md`: this plan edits one bullet of its environment section.
- `handbook/errata/guards.md`: this plan adds one row at the end of `## Open`. Issue #1370's plan also edits this file: it deletes one PR #409 row in `## Open` and moves another to `## Ruled and left`. Neither edit touches the other's lines, so whichever pull request lands second keeps both edits when it merges main.

Neither of this plan's edits touches a line outside the spans quoted below. Issue #1371's PR #1575 touches neither file.

## Specs

Read these before building, on top of what `CLAUDE.md`'s spec table owes:

- `handbook/specs/settle-doctrine.md`, The environment: the bullet opening "Two builds are compared by the sweep" (this plan edits it), and the bullet opening "A run deletes its own browser profile only if it is allowed to finish" (the evidence runs launch a browser; let each finish).
- `handbook/specs/check-placement.md`, The unit suite (every test here is a unit test).
- `handbook/specs/conventions.md`, How a spec, and the rest of the house's prose, is written, and How code is cited (the spec edit and the comment edit).
- `handbook/errata/README.md`, A row (the one row this plan adds).
- `handbook/specs/development-workflow.md`, steps 7 to 15.

## The design

The sweep (`planSweep` in `scripts/design/oracle.ts`) keeps every shot it takes today, in today's order, under today's names. It then takes four more: a one-screen (viewport) shot of home and of the atlas at each sweep width, 1280x800 first and then 1024x768, named `home-1280-view.png`, `atlas-1280-view.png`, `home-1024-view.png` and `atlas-1024-view.png`.

Each one-screen shot is planned exactly as a whole page is: the same 2500 ms wait, the caption pin and the layout probe. The one difference is that it is a viewport capture: `full: false` and no clip, so `captureParams` in `scripts/design/shoot.ts` takes the window's viewport and never `captureBeyondViewport`. The manifest records it with `mode: "view"`.

The whole-page shots `home-1280.png`, `home-1024.png`, `atlas-1280.png` and `atlas-1024.png` stay (Issue #706 ruling A, and the 2026-10-02 ruling). `scripts/design/compare.ts` is not changed: it keys every row by its file name and trusts a row only where the two control sweeps matched, so the new rows are compared like any other.

**Measured before planning** (the probe and its logs, below): three sweeps of the unchanged build at `cbb8ead8`, taken in exactly this plan's sequence (today's shots, then the one-screen shots at 1280, then those at 1024). Every one-screen row of home and the atlas read AE 0 in all three pairs. Home's whole-page row was untrusted in two of three pairs at 1280, and in two of three at 1024.

| row | pair a/b | pair a/c | pair b/c |
|---|---|---|---|
| `home-1280.png` (whole) | 584926 | 584926 | 0 |
| `home-1280-view.png` | 0 | 0 | 0 |
| `home-1024.png` (whole) | 420263 | 0 | 420263 |
| `home-1024-view.png` | 0 | 0 | 0 |
| `atlas-1280.png` (whole) | 0 | 0 | 0 |
| `atlas-1280-view.png` | 0 | 0 | 0 |
| `atlas-1024.png` (whole) | 0 | 0 | 0 |
| `atlas-1024-view.png` | 0 | 0 | 0 |
| `faq-1280.png` (whole) | 0 | 204.754 | 204.754 |
| `glossary-1280.png` (whole) | 0 | 509081 | 509081 |
| `specimen-1024.png` (one screen, today) | 3008.21 | 0 | 3008.21 |

Every other row read 0 in all three pairs, `specimen-1280.png` among them.

Where the differences sit, located with a black and white mask under `-fuzz 1%`:
- the FAQ's: a 331 by 11 box at x 473, y 3581 of its 3649 px page, the footer line "Vellum · an atelier of imaginary cartography", below any one-screen shot;
- the Glossary's: spread down the whole 1280 by 13036 page (8027 px);
- the Specimen Book's at 1024: a 939 by 449 box at x 26, y 212, holding the slip's text and the legend row's press labels.

The one-screen shot also differs from the top 1280x800 crop of the whole-page shot taken in the same run:
- home: AE 373744 in run a and 0.0183 in run b, since the whole-page capture moved home's camera in one run and not the other (this fits the PR #802 row in `handbook/errata/guards.md`);
- the atlas: AE 28973.5 in both runs, since the whole-page capture lays the atlas out at its document height, so its first screen is never the one a visitor sees.

So on today's build the atlas's whole page matched itself in all three pairs, and its one-screen row is the only row comparing the first screen a visitor sees. That is the reason the D2 ruling keeps it.

**The order is a rule**: the one-screen shots come after every shot today's sweep takes, so every existing row is still photographed after the same pages as today, and the three planning sweeps measured that exact sequence.

**Rejected alternatives**, so none is rediscovered mid-build as a choice:

- Giving home a second mode in `KEPT_MODES` or making `modeOf` return a list: `modeOf` is the mode of a page's own shot, and its table test pins the archive's framing. The second shot is a separate list.
- Reusing `shotName` with mode `"view"`: it adds no suffix for a view shot, so home's one-screen shot would be named `home-1280.png` and overwrite the whole page. The Specimen Book's one-screen shot is unsuffixed for that reason.
- Renaming the Specimen Book's shot to `specimen-1280-view.png` for consistency: it would break the archive's names, so a sweep taken before this change would no longer compare by name.
- Putting each one-screen shot straight after its whole page: every later row would then be photographed after one more page than today, which no sweep measured.
- Widening the name-collision check in `planSweep` to the whole plan:
  - a `-view` name cannot equal a name `shotName` writes, since those end `-<width>.png` or `-<width>-head.png`;
  - two one-screen names share a page's slug only where the existing check already throws;
  - so no input could make a widened check fire, and no test could prove it bites. The names are pinned by the tests instead.
- Changing `compare.ts`: nothing in it depends on a row's mode.

## Files

**`scripts/design/oracle.ts`** (139 lines, about 150 after):

- The header doc comment (the one `/** ... */` line under the imports) becomes exactly:
  `/** The screenshot sweep (the Issue #465 closing review's oracle, ported by Issue #706): every built page at a desktop window and at 1024, the narrowest the site is laid out for, and home and the atlas once more as one screen at each width (Issue #733), for comparing two builds through `scripts/design/compare.ts`; the method is `handbook/specs/settle-doctrine.md`'s. */`
- New `const slugOf = (route: string): string`: returns `"home"` for `"/"`, otherwise the route with every `/` removed. This is the expression inside today's `shotName`, moved out. `shotName` keeps its signature `(route: string, width: number, mode: Mode): string` and its output, now built on `slugOf`.
- New `const ONE_SCREEN_ROUTES: ReadonlySet<string> = new Set(["/", "/atlas/"]);`, not exported.
- New `const oneScreenName = (route: string, width: number): string`, returning `` `${slugOf(route)}-${width}-view.png` ``.
- New `type Viewport = (typeof VIEWPORTS)[number];`.
- New `const plannedShot = (route: string, mode: Mode, name: string, viewport: Viewport, out: string): PlannedShot`.
  - It returns the object literal today's `planSweep` builds inside its inner `map`, field for field and in the same order: `route`, `mode`, `name`, `url: route`, `width`, `height`, `mobile`, `out: join(out, name)`, `waitMs`, `script: PIN`, `scriptWaitMs: PIN_WAIT_MS`, `probe: PROBE`, `full: mode === "full"`, and the head clip spread.
  - `width`, `height` and `mobile` come from `viewport`.
- `export function planSweep(routes: readonly string[], out: string): PlannedShot[]` keeps its signature, its `ordered` list and its collision loop unchanged. It returns:
  1. today's shots: for each of `VIEWPORTS` in order, for each route of `ordered` in order, `plannedShot(route, modeOf(route), shotName(route, width, modeOf(route)), viewport, out)`;
  2. then the one-screen shots: for each of `VIEWPORTS` in order, for each route of `ordered` in order that `ONE_SCREEN_ROUTES` holds, `plannedShot(route, "view", oneScreenName(route, width), viewport, out)`.

  A route the built tree does not hold gets no one-screen shot, since the routes come from `ordered`.
- Unchanged: `Mode`, `BAND`, `PIN`, `PROBE`, `routesOf`, `modeOf`, `KEPT_MODES`, `MODE_ORDER`, `sweep`, `parseSweepArgs` and the entry check.

**`test/repo/design-kit.test.ts`** (381 lines, about 233 after). It is split because the new test would take it past the 400-line bar and the `max-lines` rule in `eslint.config.ts`.

- The six tests of the sweep move out verbatim: lines 190 to 332 today, from the test titled "the sweep reads its pages from the built tree: every index.html, and nothing else" through the one titled "the caption pin rewrites every timing on every element the archive pinned, in the page itself, and touches nothing else".
- Then drop the imports only they used:
  - the `node:fs` import line;
  - `dirname` and `join` from the `node:path` import, which becomes `import { extname, resolve } from "node:path";`;
  - the `node:vm` import line;
  - the `../../scripts/design/oracle.ts` import line.
- Everything else stays, the kit-code test included, since `handbook/specs/conventions.md` cites this file for it.

**`test/repo/design-kit-sweep.test.ts`** (new, about 195 lines), beside `test/repo/design-kit-compare.test.ts`:

- Imports:
  - `test` from `node:test`;
  - `assert` from `node:assert/strict`;
  - `mkdirSync, rmSync, writeFileSync` from `node:fs`;
  - `dirname, join, resolve` from `node:path`;
  - `vm` from `node:vm`;
  - `captureParams` from `../../scripts/design/shoot.ts`;
  - `BAND, modeOf, parseSweepArgs, PIN, planSweep, PROBE, routesOf` from `../../scripts/design/oracle.ts`.

  Then `const REPO = resolve(import.meta.dirname, "..", "..");`.
- The six moved tests, verbatim, except two edits to the one titled "every page is shot at a desktop window and at 1024, ...":
  - **Its title.** After "under the archive's file names" add ", and home and the atlas once more as one screen at each width under names of their own". Inside its closing parenthesis, after the Issue #764 clause, add "; Issue #733".
  - **Its sorted name list** becomes exactly: `"atlas-1024-view.png"`, `"atlas-1024.png"`, `"atlas-1280-view.png"`, `"atlas-1280.png"`, `"explorer-1024-head.png"`, `"explorer-1280-head.png"`, `"explorerportfolio-1024-head.png"`, `"explorerportfolio-1280-head.png"`, `"home-1024-view.png"`, `"home-1024.png"`, `"home-1280-view.png"`, `"home-1280.png"`, `"specimen-1024.png"`, `"specimen-1280.png"`.

    This is the sort order JavaScript's default sort gives, checked with `node -e`. Nothing else in the test changes: its per-shot loop already holds for the new shots (mobile false, height 800 at 1280 and 768 at 1024, `full` false for mode `"view"`, wait 2500, the pin, the probe, no clip).
- The new test goes last in the file (Tests, test 1).

**`handbook/specs/settle-doctrine.md`**, the bullet opening "Two builds are compared by the sweep": two spans, and nothing else.

- Replace
  ```
    as one screen, every other page whole down to 16000px, with motion reduced unless `--motion` is
    passed; below that cap only the page height the probe records is compared. Shoot the
  ```
  with
  ```
    as one screen, every other page whole down to 16000px, and home and the atlas once more as one
    screen at each width under names of their own (`planSweep` in `scripts/design/oracle.ts`), with
    motion reduced unless `--motion` is passed; below that cap only the page height the probe
    records is compared. Shoot the
  ```
- Replace
  ```
    way; and on home and the atlas at 1280 it varies between runs where a viewport capture of the
    same page does not, so their rows are often untrusted (measured 2026-10-02, cause unverified);
  ```
  with
  ```
    way; and on home, at both widths, it varies between runs where a viewport capture of the same
    page does not, so home's whole-page rows are often untrusted and its one-screen rows are the
    ones the compare can trust (measured 2026-12-02, cause unverified);
  ```
  The numbers behind the measurement go in the PR body and the errata row, not in the spec.

**`handbook/errata/guards.md`**: one row, written once `gh pr create` prints the pull request's number.
- It goes on the last line of `## Open`, straight above the blank line before `## Ruled and left`.
- `<N>` is the pull request's number, and `<date>` the day it opens.
- It is one physical line:

```
- PR #<N> (<date>, medium): the sweep's whole-page shots of the FAQ and the Glossary at 1280 vary between runs of one build as home's do, and no one-screen shot covers them: over three reduced-motion sweeps of `cbb8ead8` on 2026-12-02 one run of the three differed from the other two on each (`faq-1280.png` AE 204.754, its difference a 331 by 11 box at x 473, y 3581 under `-fuzz 1%`, the footer line at the foot of the 3649 px page, below any one-screen shot; `glossary-1280.png` AE 509081, spread down the whole 1280 by 13036 page), every other whole-page row but home's matching in all three pairs; and the Specimen Book's one-screen row at 1024 differed in two of the three pairs (AE 3008.21, a 939 by 449 box at x 26, y 212 holding the slip's text and the legend row's press labels), the text drawn one of two ways that the PR #732 row in `handbook/errata/prose.md` records at 1280 and 390, though `specimen-1280.png` matched in all three pairs that day. No cause is asserted. Searched: this directory for "full-page capture", "untrusted", "glossary-1280" and "faq-1280" (the PR #732 and PR #802 rows only, neither about these pages) and the open issues for "full-page capture", "sweep untrusted" and "oracle sweep glossary": only Issue #733.
```

**`handbook/plans/700/733/733-plan.md`**: this plan, copied unchanged (workflow step 8).

No other file changes. These stay as they are: `scripts/design/compare.ts`, `scripts/design/shoot.ts`, `test/repo/design-kit-compare.test.ts`, the plate reader's role text, and the PR #732 and PR #802 errata rows.

## Tests, in the order they are written

No browser check is added or made longer. The sweep is a script outside the e2e lanes and its plan is unit-tested, so no ledger line and no pair of browser-check readings is owed, and no e2e step is counted. Every test below runs in `npm test`.

**Test 1**, new, in `test/repo/design-kit-sweep.test.ts`, titled exactly:
"home and the atlas are each shot once more as one screen at both widths, after every other shot and beside the whole page they keep, under names of their own (Issue #733: a whole-page capture of home varies between runs of one build where a one-screen capture does not)"

Its assertions, in this order (the messages are the builder's wording):

```ts
const plan = planSweep(["/", "/atlas/", "/explorer/", "/faq/", "/specimen/"], "out/s");
const byName = new Map(plan.map((s) => [s.name, s]));
assert.equal(new Set(plan.map((s) => s.name)).size, plan.length);
assert.deepEqual(
  plan.slice(-4).map((s) => [s.name, s.route, s.width, s.height, s.mode, s.full]),
  [
    ["home-1280-view.png", "/", 1280, 800, "view", false],
    ["atlas-1280-view.png", "/atlas/", 1280, 800, "view", false],
    ["home-1024-view.png", "/", 1024, 768, "view", false],
    ["atlas-1024-view.png", "/atlas/", 1024, 768, "view", false],
  ],
);
for (const s of plan.slice(-4))
  assert.deepEqual(captureParams(s, 10525), {
    format: "png",
    captureBeyondViewport: false,
    clip: { x: 0, y: 0, width: s.width, height: s.height, scale: 1 },
  });
for (const name of ["home-1280.png", "home-1024.png", "atlas-1280.png", "atlas-1024.png"]) {
  const whole = byName.get(name);
  assert.ok(whole);
  assert.equal(whole.mode, "full");
  assert.equal(captureParams(whole, 10525).captureBeyondViewport, true);
}
assert.equal(plan.filter((s) => s.mode === "view" && s.route !== "/specimen/").length, 4);
assert.deepEqual(planSweep(["/faq/"], "out/s").map((s) => s.name), ["faq-1280.png", "faq-1024.png"]);
```

- **Red first.** Written against today's `oracle.ts`, it fails on the `plan.slice(-4)` assertion: today's last four shots are `atlas-1024.png`, `faq-1024.png`, `explorer-1024-head.png` and `specimen-1024.png`. The uniqueness assertion before it passes. Every symbol it imports exists today, so the red is the assertion and not a missing module, and no stub is needed.
- **Mutations that red it once green**, each owed to `vellum-guard-prover`:
  - M1: `ONE_SCREEN_ROUTES` without `"/atlas/"` (the `slice(-4)` assertion);
  - M2: the one-screen `plannedShot` call given mode `"full"` (the `slice(-4)` assertion and the `captureParams` loop);
  - M3: `oneScreenName` returning `shotName(route, width, "full")` (the uniqueness assertion);
  - M4: the one-screen shots taken over `[VIEWPORTS[0]]` alone in place of `VIEWPORTS` (the `slice(-4)` assertion and the count of 4);
  - M5: each one-screen shot placed straight after its own page's shot at that width, not after every other shot (the `slice(-4)` assertion);
  - M6: the one-screen routes taken from `ONE_SCREEN_ROUTES` itself, not from `ordered` (the `["/faq/"]` assertion);
  - M7: `KEPT_MODES` mapping `"/"` to `"view"` (the whole-page loop on `home-1280.png`).

**Test 2**: the moved planSweep test's two edits, to its title and its name list.
- **Red first.** With today's `oracle.ts`, its name list lacks the four new names, so its `deepEqual` on the sorted names fails.
- **Mutations that red it:** M1, M3 and M4 above.
- It is owed to `vellum-guard-prover` with test 1, as one guard set.

The five other moved tests, and everything left in `test/repo/design-kit.test.ts`, move or stay verbatim and are not new guards. Nothing is owed for them but a green run of both files.

Step 15 leaves to the implementer only what a finding changes after the prover's round, proven as workflow step 15 says.

## Order of commits

1. **The plan, the split and the failing tests.**
   - Add `handbook/plans/700/733/733-plan.md` (this plan).
   - Make the split: the six tests moved into `test/repo/design-kit-sweep.test.ts`, the imports trimmed in `test/repo/design-kit.test.ts`.
   - Add test 1 and test 2's two edits.
   - Run `npm test -- test/repo/design-kit-sweep.test.ts` and paste the red lines into the PR body's guard table: test 1's (the `slice(-4)` assertion) and test 2's (the name list).
   - Run `npm test -- test/repo/design-kit.test.ts` green. Push.
2. **`scripts/design/oracle.ts`**: the helpers, the `planSweep` change and the header comment. Both test files green.
3. **`handbook/specs/settle-doctrine.md`**: the two spans.
4. **After `gh pr create` prints the number**: the `handbook/errata/guards.md` row, pushed before the cold review is dispatched.

Commit before dispatching `vellum-guard-prover` and `vellum-pr-skeptic`, as workflow steps 11 and 14 say.

## Rosters and doctrine

- **The new test file** joins `npm test` by its name and place (`SUITE` in `scripts/ci/unit-suite.ts`).
  - It is not added to `UNIT_SECONDS` in `scripts/ci/unit-shards.ts`, which names only files whose CI median is 5 seconds or more.
  - It reads no source file, so `SOURCE_READS` in `test-support/source-read-list.ts` is not touched. The moved `routesOf` test writes and deletes its own fixture under `out/`, as it does today.
- `handbook/specs/settle-doctrine.md`: the two spans under Files, written out.
- The header comment of `scripts/design/oracle.ts`: written out under Files.
- `handbook/specs/conventions.md` keeps citing `test/repo/design-kit.test.ts` for the kit-code test, which stays there.
- The plate reader's role (`handbook/agents/roles/vellum-plate-reader.md`) names the sweep and its compare without their framing, so it is unchanged and `npm run agents:generate` is not run.
- `handbook/errata/guards.md`: the one row under Files.

## Evidence

Each a command of its own, its exit status read directly:

```
npm run check
npm run lint
npm run format:check
npm test -- test/repo/design-kit-sweep.test.ts
npm test -- test/repo/design-kit.test.ts
npm test -- test/repo/design-kit-compare.test.ts
npm test
npm run astro:generate
npm run build
node scripts/design/oracle.ts dist out/733/sweep-a a
node scripts/design/oracle.ts dist out/733/sweep-b b
node scripts/design/oracle.ts dist out/733/sweep-c c
cp -Rp out/733/sweep-b out/733/sweep-b-copy
cp -Rp out/733/sweep-c out/733/sweep-c-copy
node scripts/design/compare.ts out/733/sweep-a out/733/sweep-b out/733/sweep-b-copy
node scripts/design/compare.ts out/733/sweep-a out/733/sweep-c out/733/sweep-c-copy
node scripts/design/compare.ts out/733/sweep-b out/733/sweep-c out/733/sweep-c-copy
```

- **Run the three sweeps one at a time**, only while no other lane's suite or sweep is running, and let each finish.
  - Time each with `time`.
  - Each takes about two and a half minutes: the planning probe's 34 shots, which are this plan's sweep, took 2 minutes 20 seconds, about 4 seconds a shot.
- **Read each pair with a copy.** `compare.ts` refuses a branch directory that is also a control, so each pair is read with a copy as the stand-in branch. Each compare's `control` column is that pair's reading.
- **The acceptance**: `home-1280-view.png`, `atlas-1280-view.png`, `home-1024-view.png` and `atlas-1024-view.png` read `same` with control 0 in all three compares.
  - Report the whole-page rows as they read, whatever they read. A varying whole page matches itself in some pairs, so the PR quotes the readings and claims no contrast the run did not show.
  - Say the atlas's whole-page rows read 0, if they do.
- **The PR body** carries:
  - a table of the control reading per pair for the eight home and atlas rows;
  - the list of every untrusted row;
  - each sweep's seconds;
  - the commit the build was made from.

  The same table goes in a PR comment with the commands above, since `out/` is gitignored (workflow step 10).
- No e2e suite is touched, and the full local e2e lanes are never run. CI runs everything.
- `vellum-guard-prover` is owed (tests 1 and 2, mutations M1 to M7).
- `vellum-plate-reader` is not owed: nothing a visitor sees changes and no world sheet is drawn, so step 11's still-judge comparison is not owed either.

## Calls made

Each is the planner's, taken on the rule named. Alex was shown them and let them stand (the Rulings line). The implementer points at the rulings comment for them in its step 12 comment.

1. **The names are `home-1280-view.png`, `atlas-1280-view.png`, `home-1024-view.png` and `atlas-1024-view.png`**: the shot's mode after the width, as the head shots carry `-head`. Rule: the issue asks only for a distinct name, and the archive's names stay as they are (the moved test "under the archive's file names", Issue #706 ruling A), so the Specimen Book's own one-screen shot keeps its unsuffixed name.
2. **The one-screen shots come after every other shot.** Rule: every existing row is then photographed after the same pages as today, and the three planning sweeps measured that exact sequence.
3. **`compare.ts` is not changed.** Rule: the issue's "treats the new row like any other" already holds, since rows are keyed by name, and the planning compare trusted the new rows unchanged.
4. **The name-collision check is not widened.** Rule: Gate 1 item 1 of `vellum-footguns` (a guard with no input that fires it cannot be proved to bite). The names are pinned exactly instead.
5. **`modeOf` and `KEPT_MODES` are not changed**: home's own shot stays a whole page (Issue #706 ruling A).
6. **A one-screen shot waits, pins and probes as a whole page does** (2500 ms, the caption pin, the layout probe). Rule: that is how the planning sweeps took it, and they read 0.
7. **`test/repo/design-kit.test.ts` is split**, the sweep's six tests moving verbatim to `test/repo/design-kit-sweep.test.ts`. Rule: the planner's 400-line bar and the `max-lines` rule. The kit-code test stays where `handbook/specs/conventions.md` cites it.
8. **The FAQ and Glossary whole-page variance, and the Specimen Book's at 1024, are one errata row, not folded in.** Rule: the standing 2026-12-02 ruling allows either, and:
   - folding in would extend one-screen shots to pages no ruling names;
   - the FAQ's difference is its footer line 3581 px down, which a one-screen shot would never compare at all;
   - the evidence is one odd run of three;
   - the Specimen Book's text is already recorded drawing one of two ways (the PR #732 row in `handbook/errata/prose.md`), so the new row points at it rather than repeating it.
9. **The spec's measurement is retaken** (2026-12-02, three sweeps) in place of the 2026-10-02 one. Today's build no longer shows the atlas varying, and does show home varying at 1024. Rule: `handbook/specs/conventions.md` (a spec states what holds now, with its measurement dated).
10. **The evidence is three sweeps and three pairs, not two sweeps.** Rule: a whole page that varies matches itself in some pairs (home at 1280 matched in one of three), so one pair can fail to show the contrast. Three pairs make the one-screen rows' agreement the claim, not a lucky pair.
11. **The oracle's header comment gains one clause**, so it does not under-describe what the sweep takes. Rule: the comment already exists and states the sweep's scope; the doctrine is "one long line".
12. **The one-screen rows sit beside the whole-page rows, never in their place**, recon's question. Rule: the issue body and the 2026-10-02 ruling both keep the whole-page shot of home and the atlas.
13. **`failed` in `scripts/design/compare.ts` is unchanged**, recon's other question, so an untrusted whole-page row of home is still reported and not failed. Rule: the issue asks only that the new row be treated like any other.

## Open decisions

None. D1 (both widths) and D2 (the atlas keeps its shot) are ruled, and the design above is built to both rulings.

## Stop conditions

Hand back, naming the line and the command, if:

- `git diff --stat cbb8ead82d6d61003c40ec0b3ccf141bf18ed648 origin/main -- scripts/design/oracle.ts scripts/design/shoot.ts scripts/design/compare.ts test/repo/design-kit.test.ts test/repo/design-kit-compare.test.ts` prints a change, or `test/repo/design-kit-sweep.test.ts` exists on `origin/main`.
- `git grep -n planSweep -- scripts test e2e` names a caller other than `sweep` in `scripts/design/oracle.ts` and the tests.
- The six tests to move are not lines 190 to 332 of `test/repo/design-kit.test.ts`, from the `routesOf` test's title through the caption pin test's closing line.
- Test 1, run against today's `oracle.ts`, passes, or fails on an assertion other than the `plan.slice(-4)` one.
- Either test file is over 400 lines after the change, or `npm run lint` reports `max-lines` on either.
- Either settle-doctrine span quoted under Files is not found verbatim in the bullet opening "Two builds are compared by the sweep".
- Any of the four one-screen rows reads anything but `same` with control 0 in any of the three evidence compares. The design's premise is that a one-screen capture of these pages matches itself, and a nonzero reading means it does not.
- Any of the three evidence compares exits nonzero, or any row reads `differs`, `errors`, `gone` or `missing`.

## Probe and readings

- **Probe**: `/Users/ahl/CodeProjects/Vellum/.claude/worktrees/agent-a086eb83777995daa/out/733-dry-run/733-probe.ts`. After the dispatcher retires the planner's tree, it is in the main checkout's `out/733-dry-run/`.
  - It imports `planSweep`, `routesOf`, `PIN` and `PROBE` from `scripts/design/oracle.ts`, and `shootAll` from `scripts/design/shoot.ts`.
  - It takes today's planned sweep unchanged, appends the one-screen shots of home and the atlas at 1280 and then at 1024, and writes a manifest in the sweep's own row shape. That is this plan's sequence.
  - It stages the change without editing source.
- **Build**: `npm run build` at `cbb8ead82d6d61003c40ec0b3ccf141bf18ed648` in the planner's tree (log `out/733-dry-run/733-build.log`, 28 seconds).
- **Sweeps**: `node out/733-dry-run/733-probe.ts run-a`, then `run-b`, then `run-c`, one at a time with no other browser running. Logs `733-run-a.log`, `733-run-b.log` and `733-run-c.log`; 2 minutes 20 seconds each.
- **Compares** (every compare exited 0):
  - `node scripts/design/compare.ts out/733-dry-run/run-a out/733-dry-run/run-b out/733-dry-run/run-c`, taken while `run-c` was still a copy of `run-b` (log `733-compare-ab.log`);
  - after `run-c` was shot afresh, `node scripts/design/compare.ts out/733-dry-run/run-a out/733-dry-run/run-c out/733-dry-run/run-c-copy` (log `733-compare-ac.log`);
  - and `node scripts/design/compare.ts out/733-dry-run/run-b out/733-dry-run/run-c out/733-dry-run/run-c-copy` (log `733-compare-bc.log`).
- **Locating the differences**:
  - `magick compare -fuzz 1% -highlight-color white -lowlight-color black <a> <b> <mask>`, then `magick <mask> -format '%@' info:` for the box;
  - boxes: `faq-1280.png` runs b and c, 331x11+473+3581; `glossary-1280.png` runs b and c, 1280x12979+0+0; `specimen-1024.png` runs a and b, 939x449+26+212;
  - masks are `733-mask-*.png` and crops `733-crop-*.png`.
- **One-screen shot against the top of the whole page**: `magick <whole> -crop 1280x800+0+0 +repage <crop>`, then `magick compare -metric AE <crop> <one-screen> null:`. Home read 373744 in run a and 0.0183 in run b; the atlas read 28973.5 in both.
