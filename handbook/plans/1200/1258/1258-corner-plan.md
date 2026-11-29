# Issue #1258 pull request D, `corner`: the turned-up corner is ringed on both corner steps

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3`. Issue #1258 was read at 21 comments shown, 0 withheld. The dispatcher's merge order, relayed during planning: A before D, D before K, and test id PK36 for D. The newest of them, 7249150581, is pull request C's plan archive. It adds `EAR_OPEN` beside `DOG_EAR` in `src/site/shared/primer/explorer-sheet.ts` and changes no step's `first`, so nothing this plan reads moves. The readings below were taken at `0c65096a`; `git diff --stat 0c65096a 522cc59b` touches none of this plan's files and no Primer or Explorer file (the README, the FAQ and home pages, `test/site/built-pages.test.ts`, `test-support/built-reads/home.ts`, a rulebook line, an errata row, Issue #1503's plan), so they stand.

**Rulings this plan builds:**
- Ruling 6: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022, "The turned-up corner is ringed on both corner steps (the Chart Table's and the Portfolio lesson's) once it shows".
- Ruling 12: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551, which keeps the new behaviour provisional until used.
- The sitting's plans: `1258-plan.md`, row 8 (Issue #1258 comment 7248830835); `1258-r1-plan.md`, row D and R3 (comment 7248855071); `1258-r2-plan.md`, "What D's planner must know" (comment 7249067342).

**Branch:** `feat/1258-corner-ring`. The pull request leaves Issue #1258 open, using the template's form for that.

## Recon

`vellum-spec-recon` ran over Issue #1258, scoped to this pull request, at `0c65096a`. Its claims file is `out/1258-corner-recon/claims.jsonl`, 13 claims. Its verdicts:
- 1 STALE, blocking: row 8's literal "stops skipping a `wait`". It rings a thumbnail on `print-room-turn` and `print-room-keep` during a second bind, against P2 a. This is call C1, and the design below avoids it.
- Every other claim CURRENT. The thumbnails standing through a second bind are CURRENT by reading `bindAtlas`, with no browser run.
- 0 UNVERIFIABLE.
- No open decision for this pull request.

What recon confirmed:
- PK11's pin is the only test pinning the corner steps' ring.
- No spec line or e2e check pins it. Issue #1253's archived plans do, and they are frozen history.
- The corner is never greyed: a full table only relabels it. So the corner stays ringed whatever the table holds.

Recon also offered a variant of the fix: count a `wait` only when `first` holds no other kind of act. It picks the same targets on all 81 steps. It is rejected for the one-expression form below, which says the same rule as "the act that opens the step".

## Specs

- `handbook/specs/ui-design.md`, The Primer's pointing hand (the paragraph opening "**The Primer's pointing hand**", line 270 at the planned-at sha). This pull request adds one sentence to it.
- `handbook/specs/check-placement.md`: The unit suite; the bullet opening "A claim goes to a unit test wherever one can hold it alone"; and the bullet opening "A browser check is written". Together they are the ground of call C2.
- `handbook/specs/settle-doctrine.md`, When a check leaves the run, the bullet opening "A check's coverage is needless". It is the second ground of call C2.
- `handbook/specs/conventions.md`, "Do not state a provisional ruling in the same voice as a ratified one".
- `handbook/specs/development-workflow.md`, steps 8 and 11 (the archive name, and the plate read owed).

## The design

**Today.** `ringTargets` in `src/site/shared/primer/hand-geometry.ts` works in two stages:
1. It rings the controls a step names in braces (`words`) that stand.
2. Where none stands, it falls back to the first of the step's opening acts (`first`) whose control stands, skipping every `wait` act:

```ts
const first = step.first.find((a) => a.kind !== "wait" && stands(a.css));
```

The two corner steps name no control in braces. Their only opening act is `wait(DOG_EAR)`:
- `explorer-dog-ear` in `src/site/shared/primer/explorer-sheet.ts`;
- `explorer-portfolio-turn-down` in `src/site/shared/primer/portfolio.ts`.

So nothing rings them today.

**The change: one line.** A `wait` counts in the fallback only where it is the first of the opening acts:

```ts
const first = step.first.find((a, i) => (i === 0 || a.kind !== "wait") && stands(a.css));
```

- Each corner step now rings the corner (`#map .region-inset .dog-ear`) once it stands. `stands` in `place` (`src/site/shared/primer-hand.ts`) asks for a box at least 2 px each way and no grey, so "once it shows" is the existing rule.
- Before the Glass drafts the survey, nothing stands, and the ring and the hand stay hidden as they do today.
- `place`, `ringBox`, `handSpot` and the ring element are untouched. Pull request K (ruling 11) owns them, and D merges before K. D returns one target, so it keeps one ring under K.

**Which steps it moves, measured.** The census over all 81 steps (`out/1258-corner-dry-run/1258-corner-census.ts`, log beside it) found 14 steps with opening acts.
- Under the planned rule, the fallback list changes on exactly the two corner steps.
- Every step whose opening acts do not begin with a wait keeps its list byte for byte. For such a step, `i === 0 || a.kind !== "wait"` reads the same as `a.kind !== "wait"`.

**Rejected: dropping the wait filter outright** (the sitting plan's row 8). The census shows it also adds `wait("#pr-contents .thumb")` to the fallback of `print-room-turn` and `print-room-keep`, whose opening acts are `BOUND = [click("#pr-bind"), wait(THUMB)]`. On a second bind:
- `bindAtlas` in `src/site/print-room/bound-atlas.ts` greys Bind, Print and Download.
- It keeps the earlier atlas's Contents, so its thumbnails still stand.
- The ring would then jump to a thumbnail.

Issue #1253 ruling P2 a (comment 6879653457) has the ring step away while the atlas binds, and its call C56 keeps the turn step's ring on Bind. The sitting plan's own stop condition guards against exactly this. In the unit probe (`1258-corner-unit.log`), that variant reads `["#pr-contents .thumb"]` for the turn step binding again, where the planned rule reads `[]`.

**Rejected: the other ways to ring the corner.**
- Falling back to `relies` would ring `explorer-look-about`'s whole `#map-viewport`, and the commission's three lists, which pull request B is reshaping.
- Falling back to `do` would ring Draw nearer on `explorer-look-about` ("Drag the chart").
- Bracing the corner in the sentence would change the ruled words the Primer page shows, and the corner's accessible name is "lay this survey on the table", not "turned-up corner".

**What the change looks like**, read on the spike of this exact line at `0c65096a`. The spike is uncommitted, and its `?arm` address serves main's line beside it as the control. The readings are from `out/1258-corner-dry-run/1258-corner-probe.ts`, both widths, motion reduced, the corner pressed with a real click inside its clipped triangle:
- The ring is 66.39 px square around the corner's 54.39 px box on both steps at 1280 by 800 and 1024 by 768. It stands on arrival, as soon as the Glass's draft lands (about 1.5 s after the load), and still once done.
- The hand stands 44 px to the ring's left, over the survey's own drawing.
- The ring's walnut line clears the note's box by 7.38 px at 1280 and 6.03 px at 1024. The soft glow overlaps the note's tan outline by 4.62 and 5.97 px, which is the ring's ratified dress (call C5).
- The corner is still what a click at it hits, so pressing it seals the step.
- Nothing scrolls sideways, and there is no console error and no 4xx.

## Files

| file | change |
|---|---|
| `src/site/shared/primer/hand-geometry.ts` | In `ringTargets` (signature unchanged: `(step: HandStep, stands: (css: string) => boolean): readonly string[]`), the fallback line becomes the second code block of The design, character for character. No comment: PK36 pins it. The file stays 34 lines. |
| `test/site/primer-hand-note.test.ts` | A new import line, `import { DOG_EAR } from "../../src/site/shared/primer/explorer-sheet.ts";`, directly after the `EXPLORER` import (line 4), so it touches neither line 7 nor line 11, which pull request A edits. Rewrite PK11's last assertion. Add PK36 directly after PK11's closing `});` (Tests below). That makes 330 lines about 352 on its own, and about 372 with A's PK35 (A's plan puts it at about 350), under 400. |
| `handbook/specs/ui-design.md` | One sentence on line 270 (Rosters and doctrine below). |
| `handbook/plans/1200/1258/1258-corner-plan.md` | This plan, archived unchanged (new file). |

Nothing else changes:
- `HandStep` is untouched, so `/primer/steps.json` is unchanged.
- No roster gains a member.
- No browser check is added or lengthened.

## Tests, in the order they are written

Both go in `test/site/primer-hand-note.test.ts` and are written first, against main's `ringTargets`, which is the right shape with the wrong behaviour, so no stub is needed. Each red is on its assertion: the function exists and returns `[]`.

**1. PK11's last assertion, rewritten.** Find it by its text, not its line number, since pull request A's imports shift the lines. At `522cc59b` it is lines 48 to 51 and reads:

```ts
  assert.deepEqual(
    ringTargets(stepOf("explorer-dog-ear"), () => true),
    [],
  );
```

They become:

```ts
  assert.deepEqual(ringTargets(stepOf("explorer-dog-ear"), () => true), [DOG_EAR]);
```

PK11's name stays as it is.
- Red today: it returns `[]`.
- Mutation M1 (below) reds it.

**2. PK36, new, directly after PK11.** PK32 to PK35 are taken by pull requests A, B and C (A holds PK32 and PK35; that is the dispatcher's assignment), so this one is PK36.

```ts
test("PK36 a step whose opening act waits for a control rings it once it shows and only then, the turned-up corner on both corner steps, and a wait after another act is never ringed, so the Print Room's ring steps away from its thumbnails while the atlas binds again (Issue #1258 ruling 6)", () => {
  const opening = STEPS.filter((s) => s.first[0]?.kind === "wait");
  assert.deepEqual(
    opening.map((s) => s.id),
    ["explorer-dog-ear", "explorer-portfolio-turn-down"],
  );
  for (const s of opening) {
    const waited = s.first[0]!.css;
    assert.equal(waited, DOG_EAR, s.id);
    assert.deepEqual(ringTargets(s, (c) => c === waited), [waited], `${s.id}: the corner has shown`);
    assert.deepEqual(ringTargets(s, () => false), [], `${s.id}: the corner has not shown`);
  }
  for (const id of ["print-room-turn", "print-room-keep"]) {
    const step = stepOf(id);
    assert.ok(step.first.some((a, i) => i > 0 && a.kind === "wait"), `${id} waits after another act`);
    assert.deepEqual(
      ringTargets(step, (c) => !["#pr-bind", "#pr-print", "#pr-download"].includes(c)),
      [],
      `${id}: Bind, Print and Download greyed, the earlier atlas's thumbnails standing`,
    );
  }
});
```

`npm run format` may relay it out, and its layout wins. Each list has a witness that keeps it from passing empty: `opening` against the two ids, and each Print Room step's `some`.

**The mutations, each one line of `ringTargets`, each reading taken in this plan.** Source: `out/1258-corner-dry-run/1258-corner-unit.ts`, run as `node out/1258-corner-dry-run/1258-corner-unit.ts` in this tree at `0c65096a` plus the spike, log `1258-corner-unit.log` beside it. It runs these assertions against the planned line and each mutation:

Each mutation replaces the fallback line's `step.first.find(...)` call:

- **M1, main restored.** The call becomes `step.first.find((a) => a.kind !== "wait" && stands(a.css))`.
  - Reds PK11's pin and PK36's "the corner has shown".
  - Probe: `M1 main  FAIL  PK11 pin` and `FAIL  each opening-wait step rings its wait once it stands`.
- **M2, every wait counted.** The call becomes `step.first.find((a) => stands(a.css))`.
  - Reds PK36's Print Room assertion.
  - Probe: `M2 waits kept  FAIL  print-room-turn and -keep ring nothing while ...`, reading `["#pr-contents .thumb"]`.
- **M3, an opening wait counted before it stands.** The call becomes `step.first.find((a, i) => (i === 0 && a.kind === "wait") || (a.kind !== "wait" && stands(a.css)))`.
  - Reds PK36's "the corner has not shown".
  - Probe: `M3 opening wait unstood  FAIL  each opening-wait step rings nothing before it stands`.

`vellum-guard-prover` owes all three. Under the planned line every assertion passes (`planned  pass`, six rows).

**No browser check** (call C2). There is no ledger line, no fixture reading, and no step to count.

## Order of commits

1. `#1258 The turned-up corner's ring: the archived plan and its failing pins`. This commit carries `handbook/plans/1200/1258/1258-corner-plan.md` and the two tests, red on PK11 and PK36's "has shown". Push it.
2. `#1258 The hand rings what a step's opening act waits for, once it shows`: the one line in `hand-geometry.ts`, after which both tests pass.
3. `#1258 The pointing hand's spec: the turned-up corner, provisional until used`: the `ui-design.md` sentence.

**Merge order (the dispatcher's).** Pull request A merges before D, since A also edits `test/site/primer-hand-note.test.ts` (its imports at lines 7 and 11, and its PK35), and D merges before K. Once A has landed, D brings its branch current with `git merge origin/main`, never a rebase. Where the merge conflicts on an import line or on a whole test, it keeps both sides. It then reruns `npm test -- test/site/primer-hand-note.test.ts` and puts the combined result in the body. This holds whether D's build starts before A lands or after.

Then:
- Step 12's dated comment, which points at the rulings comments and copies the calls below.
- The pull request, with its body naming this plan.
- The prover on M1 to M3.
- The plate reader.
- The cold skeptic.

## Rosters and doctrine

- **`handbook/specs/ui-design.md` line 270.** After the sentence ending "a step that cannot apply on this device carries its mark." insert, as part of the same line:

  > Where no control the step names stands, the ring holds the first of the step's opening acts whose control stands, a wait counting only where it is the first of them: so on the Chart Table's first step and the Portfolio lesson's second, which open by waiting for the survey's turned-up corner, the corner is ringed once it shows (`ringTargets` in `src/site/shared/primer/hand-geometry.ts`). **Provisional until used (Issue #1258 comment 7249018551):** the ring on the turned-up corner.

  The same line is edited by pull requests I, K, E, F, G and H. Whichever merges second brings its branch current with `git merge origin/main` and keeps both edits; that includes this one if I lands first.
- **Nothing else contradicts the change.** `git grep -n -i "rings nothing\|note alone\|turned-up corner\|ringTargets" -- handbook/specs .claude CLAUDE.md` finds no line saying a corner step rings nothing. The "shows its note alone" wording lives only in Issue #1253's archived plans, which are frozen.
- **No roster gains a member.** There is no new file under `src/`, `test/` or `e2e/`, and no new export.

## Evidence

- `npm test -- test/site/primer-hand-note.test.ts`: red at commit 1 on PK11 and PK36, green at commit 2.
- Then `npm test`, followed by `npm run astro:generate`.
- `npm run check`, `npm run lint`, `npm run format:check`.
- The e2e suite the change touches: `primer-explorer` (PH1 to PH9, PH6 being the fallback through opening acts), run after `npm run build` as `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`. No other suite boots the hand: `git grep -n "stepAddress(\|?step=" -- e2e` hits only `e2e/suites/primer-explorer/hand.ts`, and the walks open each step at its plain `at`.
- **`vellum-plate-reader` is owed at step 11.** Ruling 6 was made from the stills `n5-*`, and the deliverable is where the hand stands. Its dispatch names:
  - both corner steps, opened from their Try it addresses;
  - 1280 by 800 and 1024 by 768;
  - arrive and done;
  - this plan's readings to hold against: ring 66.39 px square around a 54.39 px corner; walnut line 7.38 and 6.03 px clear of the note's box; no sideways scroll.
  - It reads the `.primer-ring` whose box encloses the corner's box, never the first `.primer-ring` in the page, since pull request K will mount several.

## Calls made

- **C1.** The fallback counts a `wait` only where it is the first opening act. It does not drop the filter as the sitting plan's row 8 wrote. Rule: ruling 6 names the two corner steps. Dropping the filter would also ring a thumbnail on `print-room-turn` and `print-room-keep` while the atlas binds again (census and unit probe), against Issue #1253 P2 a and C56, and the sitting plan's stop condition forbids that.
- **C2.** No browser check: the one claim this pull request changes (which control the fallback picks) goes to the unit test, which holds it alone.
  - That test reds under the claim's mutation M1 (probe reading above).
  - What a browser check would add is the page's wiring of the fallback, which PH6 (a) reads, and this pull request does not change `place`. The holder is confirmed by its mutation. `place` in `src/site/shared/primer-hand.ts` had its `ringTargets(step, stands)` replaced by `step.words.map((w) => w.css).filter(stands)`, which drops the fallback. On that build `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` printed `FAIL  PH6 a step whose control waits on a town's card rings the town first and the card's press once the card is open never reached its assertion  — settle timeout PH6 town: the ring comes to rest: {"present":true,"up":false,"ring":null,"inside":[false]}`, with `SOME FAILED  (131/132)` (log `out/1258-corner-dry-run/1258-corner-ph6-mutation.log`). The mutation was reverted afterwards.
  - Rules: `handbook/specs/check-placement.md`, "A claim goes to a unit test wherever one can hold it alone"; `handbook/specs/settle-doctrine.md`, the needless ground "a claim whose logic a unit test holds and whose path another check that stays reads".
- **C3.** Once the step is done, the ring stays on the corner. The corner moves when the Chart Table slides out, and the ring follows it; it now reads "this survey is already on the table". Every step's ring stays on its control once done, since `place` keeps running after `finish`. Rule: ruling 12 ratified the hand as built, and `place` is K's.
- **C4.** The ring wraps the corner's square box, not its clipped triangle. Rule: the ring takes boxes (`boxesOf`, `ringBox`), and those are K's under ruling 11; ruling 12 ratified the ring's dress.
- **C5.** At 1024 the ring's glow overlaps the note's tan outline by 5.97 px, and its walnut line clears that outline by 0.03 px. Nothing is changed for it. Rule: ruling 12 ratified the ring's 6 px pad and halo as built (the docket's ring-pad items), and K owns the ring's drawing.
- **C6.** The spec sentence states the fallback rule and the two corner steps, and marks only the corner ring provisional, citing comment 7249018551. Rule: the dispatcher's relay of `1258-r2-plan.md` item 6; R3 of `1258-r1-plan.md`.
- **C7.** The new test is PK36 in `test/site/primer-hand-note.test.ts`, beside PK11, where `ringTargets` is already tested. Rule: `handbook/specs/check-placement.md`, The unit suite; the file stays under 400 lines.

## Open decisions

none

## Stop conditions

- **The planned-at code has moved.** Run `git diff 522cc59b origin/main -- <file>` when the build starts, and again before the merge with main.
  - `src/site/shared/primer/hand-geometry.ts` differs in any way. K, or another pull request, may have landed first; D was planned to merge before K, so hand back.
  - `test/site/primer-hand-note.test.ts` differs by anything beyond pull request A's edits (its imports and its PK35 test). Hand back.
- **PK11's pin is not as the plan quotes it.** PK11's last assertion is not the four lines quoted under Tests, wherever they now stand, or the fallback line in `ringTargets` is not the one quoted.
- **The witness lists other steps.** PK36's witness lists any step other than `explorer-dog-ear` and `explorer-portfolio-turn-down`, for example because pull request A, B or C changed a step's `first`. Ruling 6 named two steps, so hand back.
- **Another test reds.** The one-line change reds any unit test other than PK11's pin, or any PH check in `primer-explorer`.
- **The spec anchor is gone.** The sentence "a step that cannot apply on this device carries its mark." is no longer on `handbook/specs/ui-design.md` line 270 when the edit is made, so the insertion point needs a planner.
- **The plate read fails at step 11.** That is any of these, on either corner step at either width:
  - no `.primer-ring` encloses the corner, on arrival or once done;
  - the walnut line stands over the note's box (a negative gap);
  - the page scrolls sideways;
  - a click at the corner no longer seals the step.

## Readings and probes

All of these are in this planner's tree, under `out/1258-corner-dry-run/`, and reach the main checkout's `out/` when the tree is retired:
- the census: `1258-corner-census.ts` and `.log`;
- the unit probe: `1258-corner-unit.ts` and `.log`, beside `main-hand-geometry.ts`, main's file copied;
- the browser probe: `1258-corner-probe.ts` and `.log`, run as `node out/1258-corner-dry-run/1258-corner-probe.ts` after `npm run build` at `0c65096a` plus the uncommitted spike;
- PH6's holder read under the wiring mutation: `1258-corner-ph6-mutation.log`, with that build's `build-ph6-mutation.log`;
- `build.log`.

The stills and their page are in `out/1258-corner/`.
