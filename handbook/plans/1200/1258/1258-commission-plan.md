# Issue #1258 plan, pull request B (`bug-commission`): the Chart Table's commission opens a plain chart and is sealed once it is made

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3`. The readings below were taken at `0c65096a4c86d83b5d3cb1aa55a48db560314349`. Main moved to `522cc59b` with PR #1504, and `git diff --stat 0c65096a origin/main -- src/site src/pages/explorer src/render src/styles e2e test/site/primer-hand-steps.test.ts test/site/primer-hand-watch.test.ts test-support/hand-steps.ts` prints nothing. Issue #1258 read at 21 comments shown, 0 withheld. Four of them are plan archives: 7248830835, 7248855071, 7249067342 and 7249150581.

**Rulings:** ruling 7 of https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022:

> its Try it opens a plain chart; the sentence keeps its words and ends "Then copy its address from the bar."; it is sealed once the chart shows a polar archipelago of every size in the nautical style. The arms and the island count are asked for and not checked.

Rulings 10 to 12 (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551) do not reach this step. Ruling 10 trims only the first lessons, and the commission is the Explorer ladder's last step. Ruling 11's rings change nothing here, since this step names no control and draws no ring.

**Starts from:**
- `1258-plan.md`, The BUGs, BUG 2. This plan confirms its fix, adds the `do` the walk needs (call C1) and adds a guard on the outcome itself (call C7).
- `1258-r1-plan.md`, row B and call R4. `1258-r2-plan.md` keeps row B as r1 has it.

**Lanes beside it:**
- A (`bug-sliders`) edits `src/site/shared/primer/explorer.ts` and `test/site/primer-hand-steps.test.ts`, and merges first.
- C (`bug-anew`) edits `explorer-sheet.ts` line 74 and adds `PK34` to `test/site/primer-hand-steps.test.ts`, and merges after B. C's plan already expects `explorer-commission` to join its guard's class and pass it.
- B builds on main as it stands and brings its branch current with `git merge origin/main` once the dispatcher reports A merged.
- Some newer comments on Issue #1258 are expected and are no hand-back: the step 12 comments of the implementers of A, C and D, and the dispatcher's posts of Alex's rulings for other rows (I, J1, J2, K, E to H). The dispatcher's brief names them. Read any other newer comment as `.claude/agents/vellum-implementer.md` says.

## Recon

`vellum-spec-recon` was run narrowly over BUG 2 of `1258-plan.md`, table row 8 there, its stop-condition bullet on the pins, and row B and R4 of `1258-r1-plan.md`, at `0c65096a`.

- **Counts:** 20 claims CURRENT, 0 STALE, 0 UNVERIFIABLE. Nothing changed the plan.
- **Not re-measured:** the sitting's survey-draft depths (`n6-b`). They are not needed, since ruling 7 drops the survey.
- **What recon did not read:** the issue's comments. Ruling 7 is quoted here from comment 7248831022 by this planner, from the reader's output.
- **Folded or rejected:**
  - **Recon asked whether the 7 (b) guard is owed.** It is "a step that asks for a survey on the table opens on the antique style". Rejected: the rulings comment says "each the recommended option", so ruling 7 is option (a) alone, and the commission no longer asks for a survey.
  - **Recon noted `handbook/plans/1200/1250/1250-r3-plan.md` line 117,** "`explorer-commission` has no act by design". This plan's `do` supersedes it under ruling 7. The archived plan is history and stays as it is.
  - **Recon noted `handbook/plans/1200/1253/1253-r1-plan.md` line 524,** the commission on use. Superseded by ruling 7, and rewritten in PK6.

## Specs

- `handbook/specs/check-placement.md`:
  - The unit suite: both new tests run the hand's own functions over the ladders' data.
  - The bullet opening "A browser check is written": the walk step this plan makes longer owes the ledger line below.
- `handbook/specs/settle-doctrine.md`, When a check leaves the run: "What a step holds" and "Who finds a slow step", for the walk step's count and its CI seconds.
- `handbook/specs/development-workflow.md`: step 8, archiving the plan as `handbook/plans/1200/1258/1258-commission-plan.md`, and step 11, the prover and the proof runner.
- `vellum-footguns`:
  - Gate 1, items 1 to 6 and 9: the mutations below were written first, and each test names its witness.
  - Gate 2, items 16 and 17: the two readings, then count and time the step.

## The design

The commission's step data in `src/site/shared/primer/explorer-sheet.ts` becomes:

- `at: AT`, a plain chart.
- The act's last sentence becomes "Then copy its address from the bar." Its other words are unchanged.
- `see` becomes R4's second sentence alone.
- A `do` of five acts the walk performs to make the commission.
- A `then` of the four things ruling 7 checks.

`sealWhen` in `src/site/shared/primer/hand-steps.ts` seals a commission that has a `then` by that outcome. `watchOutcome`, which every outcome step already uses, then seals the step at the moment the last of the four holds, and not at the reader's first change of a list.

**Measured on main's built site, with the planned step staged in step data served to the page.**
- The step data was served with `kind` removed. Main's bundled `sealWhen` then reads it as `"outcome"`, which is the mode the new branch gives a commission with a `then`. So the reading shows `watchOutcome` on the planned `then`, not the new `sealWhen` line itself. That line is held by PK33 (seal).
- A press of style, climate, type or islands left the step unsealed. The press of "of every size" sealed it and dropped the key:

```
hand after set #islands {"note":true,"done":false,"search":"?step=explorer-commission","seals":null}
hand after click #isle-varied {"note":true,"done":true,"search":"","seals":"explorer-commission"}
```

**Rejected:**
- **No `do`.** The walk (`walkStep` in `e2e/support/primer-walk.ts`) reads `then` after doing `do`. With a plain `at` and nothing done, `explorer-commission shows what it says once the step is done` would red on every run.
- **Islands in the address.** Ruling 7 says the Try it opens a plain chart.
- **A ring or braced words.** Ruling 7 keeps the sentence's words, and it has no braces.
- **Arms in the `do`.** See call C2.
- **A browser check of the hand's seal.** See call C11.

## Files

**`src/site/shared/primer/explorer-sheet.ts`** (231 lines, about 238 after the change):
- The import from `"./shape.ts"` gains `choose` and `set`. The full list becomes `aria, choose, click, countWord, option, road, roomOf, set, text, wait, type Act, type Lesson, type Words`.
- The `explorer-commission` step, lines 214 to 228, becomes exactly:

```ts
      {
        id: "explorer-commission",
        act: "Your commission: a polar archipelago of about forty islands, of every size, in the nautical style with its arms. Then copy its address from the bar.",
        see: "Whoever opens it sees your world, drawn the same, line for line.",
        at: AT,
        words: [],
        relies: [option("#type", "archipelago"), option("#band", "polar"), option("#style", "nautical")],
        do: [
          choose("#style", "nautical"),
          choose("#band", "polar"),
          choose("#type", "archipelago"),
          set("#islands", "40"),
          click("#isle-varied"),
        ],
        then: [
          chart("data-vellum-map-type", "archipelago"),
          chart("data-vellum-band", "polar"),
          chart("data-vellum-style", "nautical"),
          chart("data-vellum-isle-size", "varied"),
        ],
        kind: "commission",
      },
```

**`src/site/shared/primer/hand-steps.ts`** (130 lines): `sealWhen` keeps its signature `(step: HandStep, device: Device): SealWhen`. It gains one line between the `"never"` line and the `"use"` line:

```ts
  if (step.kind === "commission" && step.then !== null) return "outcome";
```

**`test/site/primer-hand-steps.test.ts`** (241 lines, about 252 after the change):
- **PK6.** In its title, "a commission" becomes "a commission with no outcome". In line 96's list, `"explorer-commission"` becomes `"writing-room-commission"`, so the list reads `["explorer-dice", "explorer-enter", "explorer-theme", "writing-room-commission"]`.
- **PK7.** Lines 140 to 144, the commission's three list watches, become `assert.deepEqual(useWatches(stepOf("writing-room-commission")), [{ event: "change", css: "#wr-line" }]);`.
- **A new test PK33 (address)**, inserted directly after PK30 (it ends at line 235) and before PK8. Its text is under **Tests**.

**`test/site/primer-hand-watch.test.ts`** (100 lines, about 135 after the change):
- The imports gain `readOutcome` from `"../../src/site/shared/primer/hand-watch.ts"` beside `outcomeDone` and `watchUse`, and `sealWhen` from `"../../src/site/shared/primer/hand-steps.ts"`.
- Three module constants and two helpers are added above the new test, then **a new test PK33 (seal)** goes at the end of the file. Its text is under **Tests**.

**`handbook/plans/1200/1258/1258-commission-plan.md`**: this plan, copied unchanged. `git ls-tree -r --name-only origin/main -- handbook/plans/1200/1258/` printed nothing at planning.

`/primer/steps.json` changes with the step data, as built by `scripts/build/primer-steps.ts`. It is not edited by hand.

No file is created or deleted under `src/`, `e2e/` or `scripts/`, and no roster is joined.

## Tests, in the order they are written

Both new tests go in at commit 1, red against main's data, before the fix.

**1. PK33 (address)**, in `test/site/primer-hand-steps.test.ts`:

```ts
test("PK33 every commission's Try it opens a plain chart: its address carries no key but the seed (Issue #1258 ruling 7)", () => {
  const commissions = STEPS.filter((s) => s.kind === "commission");
  assert.ok(
    commissions.some((s) => s.id === "explorer-commission"),
    "the Explorer's commission is among the steps read",
  );
  for (const s of commissions) {
    const cut = s.at.indexOf("#");
    const path = cut === -1 ? s.at : s.at.slice(0, cut);
    const keys = cut === -1 ? [] : [...new URLSearchParams(s.at.slice(cut + 1)).keys()];
    assert.ok(!path.includes("?"), `${s.id} opens with a query: ${s.at}`);
    assert.deepEqual(
      keys.filter((k) => k !== "seed"),
      [],
      s.id,
    );
  }
});
```

- **Red against main:** no stub is needed, since the data under test exists with the wrong value. The test reds on the `deepEqual` for `explorer-commission`, reading `["style","type","band","arms","islands","isleSize"]` where it expects `[]`. `writing-room-commission`, at `/writing-room/`, passes.
- **Mutation M1:** `explorer-commission`'s `at: AT,` goes back to `at: "/explorer/#seed=42&style=nautical&type=archipelago&band=polar&arms=1&islands=40&isleSize=varied",`. This reds PK33 (address).

**2. PK33 (seal)**, in `test/site/primer-hand-watch.test.ts`. These go above it:

```ts
const DESK = { touch: false, motion: true };
const PLAIN_42 = { "data-vellum-map-type": "island", "data-vellum-band": "temperate", "data-vellum-style": "antique" };
const MADE = {
  "data-vellum-map-type": "archipelago",
  "data-vellum-band": "polar",
  "data-vellum-style": "nautical",
  "data-vellum-isle-size": "varied",
  "data-vellum-islands": "38",
};
const SHORT: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "data-vellum-map-type": { ...MADE, "data-vellum-map-type": "island" },
  "data-vellum-band": { ...MADE, "data-vellum-band": "temperate" },
  "data-vellum-style": { ...MADE, "data-vellum-style": "antique" },
  "data-vellum-isle-size": { ...MADE, "data-vellum-isle-size": "equal" },
};
const chartOf = (attrs: Readonly<Record<string, string>>): Document =>
  parseHTML(
    `<!doctype html><html><body><div id="map"><svg ${Object.entries(attrs)
      .map(([k, v]) => `${k}="${v}"`)
      .join(" ")}></svg></div></body></html>`,
  ).document;
const withStyle = (body: () => void): void => {
  const g = globalThis as Record<string, unknown>;
  const had = "getComputedStyle" in g;
  const saved = g.getComputedStyle;
  g.getComputedStyle = () => ({ display: "block", visibility: "visible", clipPath: "" });
  try {
    body();
  } finally {
    if (had) g.getComputedStyle = saved;
    else delete g.getComputedStyle;
  }
};
```

The test itself:

```ts
test("PK33 the Explorer's commission is sealed by its outcome once the chart shows a polar archipelago of every size in the nautical style, whatever its island count, and not while any of the four is missing (Issue #1258 ruling 7)", () => {
  const step = stepOf("explorer-commission");
  assert.equal(sealWhen(step, DESK), "outcome");
  const then = step.then ?? [];
  withStyle(() => {
    const arrival = readOutcome(chartOf(PLAIN_42), then);
    assert.equal(outcomeDone(arrival, readOutcome(chartOf(MADE), then)), true, "the four, at 38 islands");
    for (const [attr, short] of Object.entries(SHORT))
      assert.equal(outcomeDone(arrival, readOutcome(chartOf(short), then)), false, `short of ${attr}`);
  });
});
```

`PLAIN_42` is seed 42's plain chart as the committed `src/static/charts/chart-42-antique.svg` reads it: `island`, `temperate`, `antique`, and no isle size. `withStyle` is the save-and-restore form of `withRoot` in `test/site/sheet-slide.test.ts`. It is needed because `factsOf` calls the global `getComputedStyle`, which Node lacks.

- **Red against main:** no stub is needed. It reds on its first assertion, since `sealWhen` reads `"use"` where the test expects `"outcome"`. Against main's `then` the outcome reads would red as well, on "the four, at 38 islands", since the islands read wants 40, and on "short of data-vellum-isle-size", since main reads no isle size.
- **Mutation M2:** delete the new `sealWhen` line. This reds PK33 (seal) on its first assertion.
- **Mutation M3:** add `chart("data-vellum-islands", "40"),` to the commission's `then`. This reds "the four, at 38 islands" (dry run: `false`).
- **Mutation M4:** delete the commission's `chart("data-vellum-isle-size", "varied"),` line. This reds "short of data-vellum-isle-size" (dry run: `true`).

**3. The two rewritten pins**, at commit 2 with the fix:

- PK6 line 96 now holds `writing-room-commission` on `"use"`.
  - **Mutation M5:** the new `sealWhen` line becomes `if (step.kind === "commission") return "outcome";`. This reds PK6 at `writing-room-commission`. The existing `explorer-enter` entry on that line already reds a branch that sends every step with a `then` to outcome.
- PK7's rewritten line keeps the branch of `useWatches` for a step with no acts pinned on the one step still on it. That branch is the `return` line under `if (step.do.length === 0)` in `src/site/shared/primer/hand-steps.ts`: line 117 on main, and line 118 once the `sealWhen` line is in.
  - **Mutation M6:** on that `return` line in `hand-steps.ts`, `event: "change"` becomes `event: "click"`. This reds PK7.

**The two PK33 tests run as written above**, against main:
- Command: `node --test out/1258-dry-run/1258-commission-pk33.ts`, in this planner's tree at `0c65096a`.
- Log: `out/1258-dry-run/1258-commission-pk33.log`.
- Readings:
  - PK33 (address) reds with `actual: [ 'style', 'type', 'band', 'arms', 'islands', 'isleSize' ]` and `expected: []`.
  - PK33 (seal) reds with `actual: 'use'` and `expected: 'outcome'`.
  - The seal test's outcome half, run alone against main's `then`, reds on "the four, at 38 islands" (`actual: false`).
- The same file type-checks clean under the repo's compiler options.
- Layout in the files is whatever `npm run format` writes. The text above fixes the content, not the line breaks.

**Dry run of every predicate above**, against main:
- Command: `node out/1258-dry-run/1258-commission-units.ts`, in this planner's tree at `0c65096a`.
- Log: `out/1258-dry-run/1258-commission-units.log`.
- Readings:
  - PK33 (address) is red on `explorer-commission` alone.
  - `sealWhen` reads `"use"` for both commissions and for `explorer-enter`.
  - `useWatches(writing-room-commission)` is `[{"event":"change","css":"#wr-line"}]`.
  - With the planned `then`, the outcome reads `true` for the four at 38 islands and `false` for each of the four short charts and for the plain chart.
  - Under M3, "the four, at 38 islands" reads `false`.
  - Under M4, "short of data-vellum-isle-size" reads `true`.

**4. The browser check this plan makes longer:** the Primer walk's step `explorer-commission`, in the `primer-explorer` suite.
- Its three checks are `explorer-commission names every control as it stands, worded as quoted and reachable, held or hidden as the step says`, `explorer-commission keeps every key of its address` and `explorer-commission shows what it says once the step is done`.
- It now performs five acts before the last of them. Nothing in `e2e/` is edited: the walk reads the step data.

**Ledger line:**
- **The journey it serves:** the Primer's Explorer ladder, which is a critical journey (`handbook/specs/settle-doctrine.md`, the bullet opening "A check's coverage is needless": "the Explorer and the Primer are").
- **Why no unit test can hold each claim:**
  - The names check reads each of the three lists by a hit test at its laid-out point.
  - The keys check reads the address after the Explorer's own hash sync.
  - The outcome check reads the chart the Explorer redraws after real input on five controls, including the sizes row that only an islands change reveals (`land-rows.ts` line 67).
  - The two PK33 tests hold when the step seals and what its outcome reads. The walk holds that a reader can make the commission on a plain chart with the room's own controls.
- **Past the first:** nothing. One room (`/explorer/`) and one window (1280 by 800, the desk arm). The step has no `only`, so no other arm walks it.

**The two readings**, taken by `node out/1258-dry-run/1258-commission-probe.ts` on the site `npm run build` made in this planner's tree at `0c65096a`. Log: `out/1258-dry-run/1258-commission-probe.log`. The probe runs the walk's own `walkStep` over a staged `Step`:
- **Control (today's step):** all three checks pass, as on main.
- **Fixture (the planned step):** `PASS  explorer-commission shows what it says once the step is done  — all 4 as quoted`. The chart after reads `{"data-vellum-map-type":"archipelago","data-vellum-band":"polar","data-vellum-style":"nautical","data-vellum-isle-size":"varied","data-vellum-islands":"40","arms":false}`.
- **Same run, the other two checks:** `PASS ... names every control ...  — all 3 as quoted` and `PASS ... keeps every key of its address  — /explorer/#seed=42`.
- **Mutation M7** (the planned step without `click("#isle-varied")`): `FAIL  explorer-commission shows what it says once the step is done  — #map > svg[data-vellum-style] read null, reachable; the step quotes "varied", seen`. The names and keys checks still pass.
- **Reach of each control just before its act, in the planned order from a plain chart:** every one is in view and hit at its own centre. `#style` y 585, `#band` 326, `#type` 289, `#islands` 400, `#isle-varied` 436 (and `#arms` 722 after the five acts).
- Every instance the check asserts on passes on the fixture, and the one read M7 is meant to red fails.

**What the step holds:**
- Three checks, in one room.
- Claims also held elsewhere, each in `src/site/shared/primer/explorer.ts`:
  - the type list offering archipelago and the chart reading it (`explorer-archipelago`, lines 78 to 86);
  - the climate list offering polar and the chart reading it (`explorer-climate`, lines 108 to 116);
  - the chart reading `varied` (`explorer-sizes`, lines 98 to 106);
  - the seed key kept at `AT` (every step at `AT`).
- Claims held nowhere else:
  - the style list offering nautical and the chart drawn nautical, since `explorer-style` reads ink;
  - the commission made from a plain chart.
- That is two claims on one room, so the step is **thin** (settle-doctrine, "Who finds a slow step").
- **Cost:** on this Mac the step took 0.7 s as it stands and 2.8 s as planned (probe log, `seconds`). The CI reading is owed under **Evidence**.

**Who proves what:**
- `vellum-guard-prover` owes M1 to M6, unit only, in its own tree at the head after commit 2.
- The implementer sends M7 to the proof runner after commit 2 is pushed. The list file is `out/1258-commission-proof.json`, holding:

```json
[{ "id": "1258-B-M7-walk-without-every-size", "edits": [{ "file": "src/site/shared/primer/explorer-sheet.ts", "find": "          click(\"#isle-varied\"),\n", "replace": "" }], "e2e": { "suites": "primer-explorer", "expect": ["explorer-commission shows what it says once the step is done"] } }]
```

  It is sent with `npm run proof -- send out/1258-commission-proof.json` and read back with `npm run proof -- read <run>`. The ledger row goes in the PR body's guard table.
- Step 15 leaves nothing else to the implementer unless a finding changes a test.

## Order of commits

1. **Plan and failing tests.** The plan, archived at `handbook/plans/1200/1258/1258-commission-plan.md`, with PK33 (address) and PK33 (seal) and the imports and constants they need.
   - `npm test -- test/site/primer-hand-steps.test.ts test/site/primer-hand-watch.test.ts` reds on exactly those two tests, on the assertions named above. Push.
2. **The fix.** The step in `explorer-sheet.ts`, the `sealWhen` line, PK6's title and line 96, and PK7's rewritten line. Both test files are green, then `npm test`.
3. **After A.** When the dispatcher reports A merged: `git merge origin/main`, then rerun the evidence below on the merged state, then push.
   - On a textual conflict in PK6: keep A's version of every line, then apply this plan's two PK6 edits to it. Those are the title's "a commission" becoming "a commission with no outcome", and `"explorer-commission"` in the `"use"` list becoming `"writing-room-commission"`.
   - On a conflict where both branches insert tests after PK30: keep A's tests first and B's PK33 after them.

## Rosters and doctrine

- **Rosters:** none joined. No new file, suite, page or sheet.
- **No spec line is edited.** No spec says when a Primer step is sealed: `handbook/specs/ui-design.md` line 270 says only "a step the room sees done is sealed", and `grep -n -i commission handbook/specs/*.md` prints nothing. Ruling 7's rule is held by the two PK33 tests and by the rulings comment.
- **No spec line is contradicted.** The archived plans that say the commission seals on use (`handbook/plans/1200/1253/1253-r1-plan.md` line 524, and `handbook/plans/1200/1250/1250-r3-plan.md` line 117, "has no act by design") are history and are never edited.

## Evidence

- `npm test -- test/site/primer-hand-steps.test.ts test/site/primer-hand-watch.test.ts`: red at commit 1 as named, green at commit 2 and on the merged state.
- `npm run check`, `npm run lint`, `npm run format:check`, then `npm test` and after it `npm run astro:generate`.
- `npm run build`, then `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`, the one e2e suite this touches. Its walk prints the three `explorer-commission` checks as PASS, and PH1 to PH9 and PE0 pass. Run it at commit 2 and again on the merged state.
- **The step's CI seconds,** from the pull request's own run, in lane D's job log (`gh api --allow-escape-sequences repos/ahl-gram/Vellum/actions/jobs/<job>/logs`). Measure from the last result line before `explorer-commission names every control ...` to `explorer-commission shows what it says once the step is done`.
  - The step is thin, so a reading under 4 s passes and one over 20 s is too slow.
  - A reading from 4 to 20 s takes two more runs of lane D's job started by hand, `gh run rerun <run-id> --job <job-id>`, one after the other, and the median decides: under 10 s stands. Where the harness refuses the re-run, ask the dispatcher to start the two runs.
  - Quote each reading in the PR body.
- `vellum-guard-prover` on M1 to M6, and the proof runner's row for M7.
- `vellum-plate-reader` is not owed. The deliverable is no appearance: the note and the Primer page lay out as today, and only the commission's sentence and its "what you will see" line change words, as ruling 7 and R4 give them. No world sheet is drawn differently.

## Calls made

- **C1. The `do` holds five acts, in this order: style nautical, climate polar, type archipelago, islands 40, of every size.**
  - The walk reads a step's `then` only after doing its `do` (`e2e/support/primer-walk.ts` lines 147 to 155).
  - The two lists are chosen in the plain chart's layout, where `explorer-style` and `explorer-climate` already choose them. The two rows the archipelago reveals come after it.
  - Each control was measured in view and hit just before its act.
  - Rule: the walk's contract, and the probe's reach readings.
- **C2. Arms are not in the `do`.**
  - No chart attribute carries arms (`grep -rho 'data-vellum-[a-z-]*' src/render/`), and ruling 7 says they are asked for and not checked.
  - A click on arms is a redraw that no check reads, added to a step counted thin.
  - It is a cost choice, not a limit: `#arms` measured reachable (y 722) after the five acts.
  - Rule: settle-doctrine, "What a step costs".
- **C3. The islands value is 40,** for the sentence's "about forty". Nothing reads it (ruling 7).
- **C4. The `see` is "Whoever opens it sees your world, drawn the same, line for line."** Rule: R4. No still argues otherwise, since this pull request changes no appearance.
- **C5. `relies` stays the three lists.** The islands and sizes rows are hidden on a plain chart, and the walk reads `relies` on arrival. Measured: `all 3 as quoted` at `/explorer/#seed=42`.
- **C6. The new `sealWhen` branch is scoped to a commission with a `then`.**
  - `writing-room-commission`, which has none, and every play step stay on use.
  - PK6 and `explorer-enter` hold both edges (M5).
  - Rule: ruling 7 names this commission; keep the branch narrow.
- **C7. The outcome guard runs the hand's own `readOutcome` and `outcomeDone`, in `test/site/primer-hand-watch.test.ts` beside PK9.**
  - It is the only check that reds when the island count is checked again (M3) or "of every size" is dropped (M4). The walk sets exactly 40 and passes either way.
  - Putting it there keeps B's additions to the file A and C share to one test and two pin edits.
  - Rule: `handbook/specs/check-placement.md`, The unit suite; `vellum-footguns` Gate 1 item 3, assert the outcome.
- **C8. PK7's commission pin is moved onto `writing-room-commission`, not deleted.**
  - The commission no longer takes the branch for a step with no acts, and the Writing Room's commission is the one step left on it.
  - Rule: Gate 1 item 21, a pin keeps what it alone sees.
- **C9. No spec line** (Rosters and doctrine above). Rule: `CLAUDE.md`, Process, "A behavior a test pins needs no comment: the test is the record", read for prose.
- **C10. Every new test of B takes the id PK33,** as the dispatcher assigned. PK17 is already shared by two tests in `test/site/primer-hand-note.test.ts`, and nothing checks that ids are unique.
- **C11. No browser check of the hand's seal is added.**
  - The step seals through the shared `watchOutcome`, unchanged. Which mode it takes and what its outcome reads are held by the two PK33 tests.
  - A browser check would hold a claim whose logic a unit test holds.
  - The staged probe reading under **The design** confirms the wiring once.
  - Rule: `handbook/specs/settle-doctrine.md`, the needless-coverage bullet.
- **C12. 1258-plan's guard "every commission's Try it opens on a plain page" is written as "no key but the seed", with no query.** Rule: ruling 7's "plain chart", read as `AT`, the Explorer's own plain address.

## Open decisions

none

## Stop conditions

- **A lands without excepting the commission.** After `git merge origin/main` with A merged, `npm test -- test/site/primer-hand-steps.test.ts` reds A's guard on `explorer-commission #islands=40`.
  - A's draft guard reads outcome steps whose `set` values are missing from their sentence (scratchpad `1258-sliders-guard.ts`). The dry run shows it reds on B's step as planned, and on nothing once a commission is excepted: see the last three lines of `out/1258-dry-run/1258-commission-units.log`.
  - Hand back with the red line. Do not edit A's guard, the act or the `do`.
- **The first commit does not red as named.** At commit 1, PK33 (address) reds on any step but `explorer-commission`, PK33 (seal) reds on anything but its first assertion, or either is green.
- **The walk step reds.** Any of the three `explorer-commission` walk checks reds locally or on CI. The readings above say all three pass. Read a CI red first, as `.claude/agents/vellum-implementer.md` says.
- **The step is too slow.** The CI reading is over 20 s, or the median of three is 10 s or more. Reworking it is a design call.
- **A pin this plan does not name.** `git grep -n -w explorer-commission -- src test test-support e2e scripts` shows one beyond `explorer-sheet.ts`, PK6 line 96, PK7 line 140 and the new PK33 tests.
- **The plan does not still stand.** `git diff --stat 522cc59b origin/main -- src/site/shared/primer/explorer-sheet.ts src/site/shared/primer/hand-steps.ts src/site/shared/primer/hand-watch.ts src/site/shared/primer/judge.ts test/site/primer-hand-steps.test.ts test/site/primer-hand-watch.test.ts e2e/support/primer-walk.ts e2e/support/primer-acts.ts` shows a change other than one by A's merged pull request (a squash commit whose subject starts `#1258`).
