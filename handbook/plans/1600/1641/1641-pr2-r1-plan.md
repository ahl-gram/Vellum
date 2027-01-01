# Issue #1641, pull request 2 of 5: the first revision of its plan after the build

**Revision 1** of `handbook/plans/1600/1641/1641-pr2-plan.md`, which stays as it is. It answers the hand-back of 2027-01-01: the guard prover broke ten things that no test saw. It starts at `a38e11d9ff419ca5797eb0ca351702f1a2d99846` on `feat/1641-lettering-and-open-water` and adds one commit, of tests. **No file of `src/`, `e2e/`, `test-support/` or `handbook/specs/` changes, so nothing is drawn otherwise.** The pull request body carries this list:

1. **The ten holes are closed by nine new tests**, in the two test files this pull request already adds. The drawing was right in all ten, so the tests came after the code, and each one's red is its mutation's.
2. **What the prover named as not proven is settled.** Three of those were held already, two are held by the new tests, and one part of one is left unproven and said so: the arms on the 1500 sheet.
3. **The same faults in their other places are held too**: each side of the frame and not one, each measure of the compass and the curve and not its size alone, and the search for a place as well as the drawing.
4. **One thing is said to Alex that the plan had not said**: a petal's tip may pass the map's frame, where the frame cuts it. It is the ruled sheets' own number.

Where this revision is silent the plan stands.

**Planned at:** `origin/main` `46695da8a0fc9280b8e0bd06f70878a3f08dcf62`, and the branch at `a38e11d9ff419ca5797eb0ca351702f1a2d99846`. Issue #1641: 30 comments shown, 0 withheld. No pull request is open.

**Rulings:** none new, and nothing is asked. What this rests on is ruled already: the same place at every size (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8271112010), the calls on this sub provisional until Alex has seen the finished maps while the build goes on (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123), and one round for each review agent (`handbook/specs/development-workflow.md`, step 15).

**Recon:** no new run of `vellum-spec-recon`. Main has moved since the plan's by PR #1649 alone, which touches the issue reader and its test, and the branch already stands on it. The hand-back's own claims were checked by command at `a38e11d9`: **CURRENT 16, STALE 0, UNVERIFIABLE 1.** The sixteen are the ten holes, the five mutations the prover says bite and I made again from its words, and M3's figure for chart 2. The one is the prover's own run, whose report was not kept: the hand-back is its record.

**Open decisions:** none

## Specs

`handbook/specs/development-workflow.md`, steps 8, 11, 12, 14 and 15. `handbook/specs/check-placement.md`, The unit suite. `handbook/specs/conventions.md`, The fidelity rule, and how a comment is written. `vellum-footguns` Gate 1 before the commit, and Gate 5 before the push and the pull request.

## What was found, on each point of the hand-back

**1. The ten holes: all ten hold.** Each was made again and run alone over the three light painted files and then five more that read a painted sheet, a founding or a small word. Every one read `tests 43 pass 43 fail 0`. That is eight files and not the whole suite.

**2. Nothing is wrong in the drawing today, M3 among them.** The prover called M3 real because its mutation moves something on a real chart, and it does: with no limit at the frame, chart 2's compass goes from 292,28 to 268,4 and stands 17.1 units from the top edge at the full reach of 158. The code has the limit, and there chart 2's reach is 119.7 at 115.5 units from the edge. Over charts 1 to 120 at 900, 1500, 2400, 3000 and 4200 wide, 600 sheets, read on 2027-01-01:

- the sea is named once on every sheet, with its edge under it; a curved name is at its size and in the middle of its curve, and its curve is as wide as the room found for it;
- the compass has its four rings at their shares, and its mask holds all of it;
- its reach is never more than 1.04 times its way to the frame, but for the rounding of a margin to a whole unit on sheets 900 wide, where it is 1.0405, which is a twentieth of a unit;
- a longest petal's tip passes the frame on 58 of the 120 charts at 1500, by 5.8 units at most (chart 26), and the frame cuts it there. That is the ruled round's own number, 1.04 in `seatRose` of `design/the-painted-chart-second-round/second-sitting/mock/lines.ts`, so it is built as drawn. The plan had not said it in words, and call 20 does.

**3. M11: no real chart shows it, and it is tested on the function.** On none of the 600 sheets would a chart with the slanted name find room for a curve at another width. Alex's ruling still says the place is the 1500 sheet's, so the rule is held where it can be seen: `seatOpenWater` is asked twice about chart 42 at 3000 wide, once free to look, where it finds both, and once told that the 1500 sheet has neither.

**4. What the prover listed as not proven.**

| What | Read at `a38e11d9` | Now |
|---|---|---|
| `openWaterFor`'s 1500 sheet losing its options | held: without all of them, without the key and without the beasts, the test of the widths goes red | as it was |
| the same, losing the arms alone | unseen | **left unproven**: call 21 |
| `nameStands` reading `taken` | unseen | held, on chart 36 at 3000 |
| the curved name's letter spacing | unseen | held, its value and its growth with the sheet |
| one id for every compass's mask | held, by the test of two sheets on one page | as it was |
| the other small words: the chart number, KEY, the key's rows, Leagues, the subtitle, the margin | held, each by itself | as it was |

**5. The same faults next door.** The house asks that a guard cover its whole class, so each hole's neighbours were broken as well. Unseen before, and held now: the sea's name past the right of the frame; the compass past the left, the top or the bottom; the lines of its rings and petals, the curve's rise and the name's spacing not growing with the sheet; the mask half as wide, short at its foot, or measured in shares of its own box; the rings round another middle or at another share; the name set from its curve's start; and, in the search itself, the compass's greatest reach and the name's distance from the frame and from other names not growing with the sheet.

**6. Your question on step 15.** You were right to hold: the plan named the prover's hole as a stop. From here on step 15 rules, as **Stop conditions** below says.

## The design

Nine new `test()` blocks, and not one letter of the twenty-two that stand is changed, so the forty-seven rows of `out/1641-pr2-evidence/mutate.ts`, their red lines and the prover's own readings all stand as they were taken. Each test first shows that its sheet reaches the case. They add about half a second.

**A sheet twice as wide is the way the sizes are held.** Every number that the sea's name and the compass write is read at 1000 and at 2000 wide and must double. Those two widths are chosen because their margins, 45 and 90, are whole, so places double too. So one test holds every measure, those a later hand adds among them.

Rejected:

- **Chart 42 at 1500 and 3000, font size and outer ring alone**, as the prover put it. It closes M1 and M2 and leaves the lines, the spacing, the rise and the mask.
- **Chart 2 for the frame.** It sees one side. An open sea whose deepest water lies at one edge sees each of the four, for the name and for the compass.
- **Counting the sea's name alone.** The test holds every name on the map against the engraved sheet's, so a name lost or written over again is seen whatever it names.
- **A test of the arms on the 1500 sheet.** Nothing could make it red: call 21.
- **New rows in the prover's place.** Its round is spent, so you prove these, and the body says so.

No new function does what another does. The copy hunt's own pass over the change finds no exact copy and no pair alike enough to ask about. Two were looked at by eye: `inside` in the frame's test gives how far a box lies within each side, where `insideSheet` in `src/render/layers/sheet-room.ts` says yes or no; and `named` in the names' test lists what a sheet says, where `pairsOf` beside it matches each name to its edge.

## Files

| File | What changes |
|---|---|
| `test/render/painted-open-water.test.ts` | seven tests more, and three names more in its imports: 357 lines |
| `test/render/painted-lettering.test.ts` | two tests more: 224 lines |
| `handbook/plans/1600/1641/1641-pr2-r1-plan.md` | created: this revision |

No production change, no new test file, so `scripts/ci/unit-shards.ts` has nothing to learn.

## The tests

| Test | File | What it asserts | Reds on |
|---|---|---|---|
| a painted sheet writes every name an antique one does, and each of them once, its sea's curved or slanted | `test/render/painted-lettering.test.ts` | the names of a painted chart 42, each counted once with its edge, are the antique sheet's, and so again where the water is too narrow for the curve; the first sheet has the curve and the second has not | M4, S7 |
| the words a painted world was founded on are thickened in their own colour, as its chart number under them is | `test/render/painted-lettering.test.ts` | every line of a founding sentence on chart 42 has a stroke of its own fill, as wide as the chart number's; the sentence runs over a line | M6, N5a |
| no other width looks for a curved name or a great rose where the 1500 sheet has none | `test/render/painted-open-water.test.ts` | `seatOpenWater` on chart 42 at 3000 finds both when it is free to look, and neither when the 1500 sheet has neither | M11 |
| the room kept for the sea's plain name does not move the curved one at another width | `test/render/painted-open-water.test.ts` | on chart 36 at 3000, where the plain name's room lies under the curve, the curved name stands where the 1500 sheet has it | N1, N1c, N2, K6 |
| the sea's name and the great rose keep inside the frame on every side, but for the tip of a long petal | `test/render/painted-open-water.test.ts` | on four open seas, each deepest at one side, the name ends 20 units or more inside that side and the compass's reach is at most 1.04 of its way to it; each goes as near as it may, to one step of the search | M3, S1a, S1b, S1c, S2a, S2b, S2c, S2d |
| a painted sheet's sea name is set out from the middle of a curve as wide as the room found for it, and spaced as that room was reckoned | `test/render/painted-open-water.test.ts` | on chart 42 the name is anchored by its middle at 50% of its curve, its letters are spaced 0.34 of its size, and the curve's two ends are the two sides of `arcBox` | M5, M13, N3, S9 |
| a painted sheet's great rose has the round's four rings about its own middle, and its mask holds the whole of it | `test/render/painted-open-water.test.ts` | on chart 42 the circles stand about the compass's middle at 0.63, 0.59, 0.3 and 0.86 of its reach, with the round's own lines; the mask and its white square both hold the reach on all four sides, in the sheet's own units | M9, M12, S4a, S4b, S4c, S4d, S5, S6 |
| a sheet twice as wide draws its sea's name and its great rose twice as large, every line and letter of them | `test/render/painted-open-water.test.ts` | every number the two write on chart 42, over 200 of them, is at 2000 wide twice what it is at 1000 | M1, M2, M3, N3a, S2d, S3a, S3b, S3c, K5, K6, K7 |
| a sheet twice as wide that looks for itself finds its sea's name and its great rose in the same places, at the same sizes | `test/render/painted-open-water.test.ts` | on an open sea the search finds the same name, the same name beside a box in its way, and the same compass of 158, at 1000 and at 2000 wide | K1, K2, K3, K4, K6 |

None of these was red before its code: the code was right. What proves each is its mutation, run by you.

## Order of work

You resume in the tree you built in, on `feat/1641-lettering-and-open-water`.

1. `git fetch origin`. Then `git ls-remote --heads origin feat/1641-lettering-and-open-water` prints `a38e11d9ff419ca5797eb0ca351702f1a2d99846`, your own `git rev-parse HEAD` prints the same, and `git status --short` prints nothing.
2. Copy this file to `handbook/plans/1600/1641/1641-pr2-r1-plan.md`. Write the patch below to a file, run `git apply --whitespace=error <file>`, run Evidence 1, and commit both as commit 8. The patch also stands at `/private/tmp/claude-501/s/717319452203/scratchpad/1641-pr2-r1-patches/8.patch` (sha256 `f0fcee8047b973a188f262321599b1535eff36a382a24630b373ca179062735f`), and this plan is enough by itself where that folder is gone.
3. Run Evidence 2 to 5 on the committed tree. Then push.
4. Dispatch `vellum-plate-reader`, its one round, with the brief the plan prints under its Evidence, word for word. The sheets it names already stand in your `out/1641-pr2-evidence/`, and nothing in `src/` has changed since they were drawn. Wait for it before you do anything else in that tree.
5. Post the comment on Issue #1641.
6. Open the pull request with the body as edited below.
7. Dispatch `vellum-pr-skeptic` cold, with the pull request's number and nothing else, its one round. Then steps 14 and 15 as they stand. Report when CI is green and the review's findings are answered.

**`vellum-guard-prover` is not dispatched.** Its round was spent at `a38e11d9`.

### Commit 8, the tests of the ten holes

```diff
diff --git a/test/render/painted-lettering.test.ts b/test/render/painted-lettering.test.ts
index 1930b5b6..2cc4e746 100644
--- a/test/render/painted-lettering.test.ts
+++ b/test/render/painted-lettering.test.ts
@@ -155,6 +155,22 @@ test("a painted sheet claims every room an antique one does and no other, so no
   }
 });
 
+test("a painted sheet writes every name an antique one does, and each of them once, its sea's curved or slanted (Issue #1641)", () => {
+  /** Water too near to land for the curve, and not for the plain name. */
+  const shallow: World = { ...world, oceanDist: world.oceanDist.map((d) => Math.min(d, 5)) };
+  const named = (doc: Document): string[] =>
+    all(doc, NAMED)
+      .filter((el) => el.getAttribute("aria-hidden") === null && el.closest("#layer-compass") === null)
+      .map((el) => el.textContent.toUpperCase())
+      .sort();
+  const curves = [world, shallow].map((of) => {
+    const painted = sheetOf(of);
+    assert.deepEqual(named(painted), named(sheetOf(of, { style: "antique" })));
+    return all(painted, "#layer-sea-name textPath").length;
+  });
+  assert.deepEqual(curves, [2, 0], "one sea's name is on its curve and the other's is not");
+});
+
 test("a realm's name on a painted sheet keeps its place, its size and its spacing (Issue #1611 comment 8260566596)", () => {
   const realms = world.names.realms.map((name) => name.toUpperCase());
   const settings = (els: ReadonlyArray<Element>): string[] =>
@@ -190,3 +206,19 @@ test("a small word on a painted sheet's panel or in its margin is thickened in i
       style,
     );
 });
+
+test("the words a painted world was founded on are thickened in their own colour, as its chart number under them is (Issue #1616)", () => {
+  const foundingText = "A cold green sea, and one town that will not say its name.";
+  const founded: World = { ...world, recipe: { ...world.recipe, foundingText } };
+  const words = all(sheetOf(founded), "#layer-cartouche text");
+  const number = words.find((word) => word.textContent === `CHART № ${world.recipe.seed}`)!;
+  const lines = words.filter((word) => word.closest("#cartouche-founding") !== null);
+  assert.ok(lines.length > 1, "they run over a line");
+  const [width, join] = attrsOf(number, ["stroke-width", "stroke-linejoin"]);
+  for (const line of lines)
+    assert.deepEqual(
+      attrsOf(line, ["stroke", "stroke-width", "stroke-linejoin"]),
+      [line.getAttribute("fill"), width, join],
+      line.textContent,
+    );
+});
diff --git a/test/render/painted-open-water.test.ts b/test/render/painted-open-water.test.ts
index 9fc4f13f..7aaa7962 100644
--- a/test/render/painted-open-water.test.ts
+++ b/test/render/painted-open-water.test.ts
@@ -1,6 +1,7 @@
 import { test } from "node:test";
 import assert from "node:assert/strict";
-import { boxesOverlap, pointBoxDistance } from "../../src/render/geometry.ts";
+import { boxesOverlap, pointBoxDistance, type Box } from "../../src/render/geometry.ts";
+import { seatOpenWater, type OpenWater } from "../../src/render/layers/open-water.ts";
 import { arcBox, seatSeaName } from "../../src/render/layers/sea-name.ts";
 import { seatRose } from "../../src/render/layers/sea-rose.ts";
 import { layOut } from "../../src/render/map-renderer.ts";
@@ -219,6 +220,129 @@ test("a sheet of any width has its sea name and its rose where the 1500 one has
   }
 });
 
+test("no other width looks for a curved name or a great rose where the 1500 sheet has none (Issue #1641 comment 8271112010)", () => {
+  const { ctx, plans, labelled } = layOut(chart42, { ...FULL, widthPx: 3000 });
+  const after = (home: OpenWater | null) => seatOpenWater(ctx, labelled.seaSpot, plans.compass, home);
+  const found = after(null);
+  assert.ok(found.name !== null && found.rose !== null, "chart 42 has room for both at 3000");
+  const none: OpenWater = { name: null, rose: null };
+  assert.deepEqual(after(none), none);
+});
+
+test("the room kept for the sea's plain name does not move the curved one at another width (Issue #1641 comment 8271112010)", () => {
+  const world = worldFor(36);
+  const { ctx, labelled } = layOut(world, { ...FULL, widthPx: 3000 });
+  const { name } = layOut(world, FULL).labelled.openWater;
+  assert.ok(boxesOverlap(labelled.seaSpot!.box, arcBox(ctx, name!)), "on chart 36 the one lies over the other");
+  assert.deepEqual(labelled.openWater.name, name);
+});
+
+test("the sea's name and the great rose keep inside the frame on every side, but for the tip of a long petal (Issue #1641)", () => {
+  const { w, h } = chart42.elev;
+  const deepest = {
+    left: (gx: number) => w - gx,
+    right: (gx: number) => gx,
+    top: (_gx: number, gy: number) => ((h - gy) * w) / h,
+    bottom: (_gx: number, gy: number) => (gy * w) / h,
+  };
+  for (const side of ["left", "right", "top", "bottom"] as const) {
+    const sea = overSea((gx, gy) => deepest[side](gx, gy) / 10);
+    const { proj } = sea;
+    const inside = (b: Box) => ({
+      left: b.x - proj.margin,
+      right: proj.widthPx - proj.margin - b.x - b.w,
+      top: b.y - proj.margin,
+      bottom: proj.heightPx - proj.margin - b.y - b.h,
+    });
+    const room = inside(arcBox(sea, seatSeaName(sea, [])!))[side];
+    assert.ok(room >= 20, `${side}: the name ends ${room} units inside the frame`);
+    assert.ok(room < 22 + 3 * proj.scale, `${side}: and goes as near as it may, ${room} units`);
+    const { gx, gy, reach } = seatRose(sea, [])!;
+    const round = inside({ x: proj.px(gx), y: proj.py(gy), w: 0, h: 0 });
+    assert.ok(reach <= round[side] * 1.04, `${side}: a reach of ${reach}, ${round[side]} units inside the frame`);
+    assert.ok(reach > (round[side] - 3 * proj.scale) * 1.04, `${side}: and one step of the search nearer is too near`);
+  }
+});
+
+test("a painted sheet's sea name is set out from the middle of a curve as wide as the room found for it, and spaced as that room was reckoned (Issue #1641)", () => {
+  const sheet = sheetOf(chart42);
+  const { ctx, labelled } = layOut(chart42, FULL);
+  const seat = labelled.openWater.name!;
+  const room = arcBox(ctx, seat);
+  for (const words of all(sheet, "#layer-sea-name text")) {
+    assert.deepEqual(attrsOf(words, ["text-anchor", "letter-spacing"]), ["middle", (seat.size * 0.34).toFixed(1)]);
+    assert.equal(words.querySelector("textPath")!.getAttribute("startOffset"), "50%");
+    const spots = spotsOf(sheet, words);
+    assert.deepEqual(
+      [spots[0]![0], spots.at(-1)![0]],
+      [room.x, room.x + room.w].map((v) => Number(v.toFixed(1))),
+      "the curve's two ends",
+    );
+  }
+});
+
+test("a painted sheet's great rose has the round's four rings about its own middle, and its mask holds the whole of it (Issue #1641)", () => {
+  const sheet = sheetOf(chart42);
+  const { ctx, labelled } = layOut(chart42, FULL);
+  const { gx, gy, reach } = labelled.openWater.rose!;
+  const [x, y] = [ctx.proj.px(gx), ctx.proj.py(gy)];
+  const rings = [
+    { share: 0.63, line: ["1.4", "0.8"] },
+    { share: 0.59, line: ["0.8", "0.6"] },
+    { share: 0.3, line: ["1", "0.6"] },
+    { share: 0.86, line: ["0.9", "0.5"] },
+  ];
+  assert.deepEqual(
+    all(sheet, "#layer-sea-rose circle").map((ring) =>
+      attrsOf(ring, ["cx", "cy", "r", "stroke-width", "stroke-opacity"]),
+    ),
+    rings.map(({ share, line }) => [x.toFixed(1), y.toFixed(1), (reach * share).toFixed(1), ...line]),
+  );
+  const mask = sheet.querySelector("#layer-sea-rose mask")!;
+  assert.equal(mask.getAttribute("maskUnits"), "userSpaceOnUse", "the mask is measured in the sheet's own units");
+  for (const square of [mask, mask.querySelector("rect")!]) {
+    const [left, top, width, height] = attrsOf(square, ["x", "y", "width", "height"]).map(Number) as [
+      number,
+      number,
+      number,
+      number,
+    ];
+    const held = Math.min(x - left, y - top, left + width - x, top + height - y);
+    assert.ok(held >= reach, `the ${square.localName} holds ${held} of a reach of ${reach}`);
+  }
+});
+
+// 2027-01-01: each number is written to a tenth, so one is off by 0.05 and the other, taken twice, by 0.1. At 1000 and 2000 the margins are 45 and 90 to the unit, so every place doubles as well.
+test("a sheet twice as wide draws its sea's name and its great rose twice as large, every line and letter of them (Issue #1641)", () => {
+  const measures = ["x", "y", "width", "height", "cx", "cy", "r", "d", "font-size", "letter-spacing", "stroke-width"];
+  const [small, large] = [1000, 2000].map((widthPx) =>
+    all(sheetOf(chart42, { widthPx }), "#layer-sea-name *, #layer-sea-rose *").flatMap((el) =>
+      attrsOf(el, measures).flatMap((said, i) =>
+        (said?.match(/-?[\d.]+/g) ?? []).map((v) => ({ what: `${el.localName} ${measures[i]}`, v: Number(v) })),
+      ),
+    ),
+  ) as [Array<{ what: string; v: number }>, Array<{ what: string; v: number }>];
+  assert.ok(small.length > 200, `${small.length} numbers to read`);
+  assert.deepEqual(
+    large.map(({ what }) => what),
+    small.map(({ what }) => what),
+  );
+  const off = large.filter(({ v }, i) => Math.abs(v - 2 * small[i]!.v) > 0.15 + 1e-6);
+  assert.deepEqual([...new Set(off.map(({ what }) => what))], [], "what is not twice as large");
+});
+
+test("a sheet twice as wide that looks for itself finds its sea's name and its great rose in the same places, at the same sizes (Issue #1641)", () => {
+  const { world } = overSea((gx, gy) => (gx + gy) / 12);
+  const [small, large] = [1000, 2000].map((widthPx) => {
+    const { ctx } = layOut(world, { ...FULL, widthPx });
+    const corner = { x: ctx.proj.px(150), y: ctx.proj.py(184), w: widthPx, h: widthPx };
+    return { name: seatSeaName(ctx, []), moved: seatSeaName(ctx, [corner]), rose: seatRose(ctx, []) };
+  });
+  assert.ok(small!.moved!.gy < small!.name!.gy, "the corner is in the name's way");
+  assert.equal(small!.rose!.reach.toFixed(1), "158.0", "the widest there is");
+  assert.deepEqual(large, small);
+});
+
 test("two painted sheets on one page share no id that draws a different thing in each (Issue #1482)", () => {
   const drawnBy = (seed: number): Map<string, string> =>
     new Map(
```

> #1641 Nine tests for what the guard prover broke unseen
>
> The prover broke ten things on a painted sheet that no test saw: the sizes of the sea's name and the compass on a wider sheet, the compass's limit at the frame, the sea named twice, where its name starts on its curve and how wide the curve is, the mask's square, a ring, the founding words, and a width looking for what the 1500 sheet has none of. The drawing was right in each, and nothing of it changes. With the first revision of this pull request's plan.

The message ends with your three closing lines.

## The mutations

Write this to `out/1641-pr2-evidence/close.ts` and run `node out/1641-pr2-evidence/close.ts` with commit 8 made. It ends `every mutation went red where it is named`, 48 of 48. It takes about 4 minutes. Every file is put back from memory after each row.

```ts
// Runs each mutation of handbook/plans/1600/1641/1641-pr2-r1-plan.md alone, from the repo root, and says which tests went red. Every file is put back from memory after each one; commit first all the same.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const L = "src/render/layers/", MAP = "src/render/map-renderer.ts";
const ROSE = `${L}sea-rose.ts`, NAME = `${L}sea-name.ts`, WATER = `${L}open-water.ts`, FEATURES = `${L}feature-labels.ts`, KEY = `${L}legend.ts`, BAR = `${L}scalebar.ts`, TITLE = `${L}cartouche.ts`, FOUNDING = `${L}cartouche-founding.ts`, MARGIN = `${L}frame.ts`;
const OPEN = "test/render/painted-open-water.test.ts", LETTERS = "test/render/painted-lettering.test.ts";
const NONE = "no other width looks for a curved name";
const PLAIN = "the room kept for the sea's plain name";
const FRAMED = "the sea's name and the great rose keep inside";
const CURVE = "a painted sheet's sea name is set out";
const RINGS = "a painted sheet's great rose has the round's";
const TWICE = "a sheet twice as wide draws";
const SEARCH = "a sheet twice as wide that looks";
const NAMES = "a painted sheet writes every name";
const FOUNDED = "the words a painted world was founded on";
const WIDTH = "a sheet of any width has";
const STANDS = "a painted sheet's sea name stands in capitals";
const SMALL = "a small word on a painted sheet's";
const IDS = "two painted sheets on one page";
type Row = readonly [id: string, file: string, find: string, put: string, run: string, reds: ReadonlyArray<string>];
const ROWS: ReadonlyArray<Row> = [
  ["M1 the rose's radius not sized with the sheet", ROSE, "r: reach * k };", "r: reach };", OPEN, [TWICE]],
  ["M2 the sea name's size not sized with the sheet", NAME, "const fs = (seat.size * proj.widthPx) / 1500;", "const fs = seat.size;", OPEN, [TWICE]],
  ["M3 the frame limit dropped from the rose", ROSE, "Math.min(shore, frame, LARGEST * k)", "Math.min(shore, LARGEST * k)", OPEN, [FRAMED, TWICE]],
  ["M4 a painted sheet names its sea twice", FEATURES, "sea === null || style.paint !== null ? []", "sea === null ? []", LETTERS, [NAMES]],
  ["M5 the name starts at the curve's left end", NAME, "startOffset: \"50%\"", "startOffset: \"0%\"", OPEN, [CURVE]],
  ["M6 the founding words not thickened", FOUNDING, "...smallPrint(style, style.ink, k),", "fill: style.ink,", LETTERS, [FOUNDED]],
  ["M9 the mask's square at half the radius", ROSE, "const edge = rose.r + 2 * k;", "const edge = rose.r / 2 + 2 * k;", OPEN, [RINGS]],
  ["M11 a width looks for what the 1500 sheet has none of", WATER, "home !== null && (had === null || stands(had))", "home !== null && had !== null && stands(had)", OPEN, [NONE]],
  ["M12 one ring of the rose deleted", ROSE, "  { at: 0.59, width: 0.8, opacity: 0.6 },\n", "", OPEN, [RINGS]],
  ["M13 the curve half as wide as its name", NAME, "[x - w / 2, x, x + w / 2]", "[x - w / 4, x, x + w / 4]", OPEN, [CURVE]],
  ["N1 the 1500 sheet laid out with none of this one's options", MAP, "layOut(ctx.world, { ...opts, widthPx: 1500 })", "layOut(ctx.world, { style: ctx.style.name, widthPx: 1500 })", OPEN, [WIDTH, PLAIN]],
  ["N1a the 1500 sheet laid out without its key", MAP, "layOut(ctx.world, { ...opts, widthPx: 1500 })", "layOut(ctx.world, { ...opts, legend: false, widthPx: 1500 })", OPEN, [WIDTH]],
  ["N1c the 1500 sheet laid out without its beasts", MAP, "layOut(ctx.world, { ...opts, widthPx: 1500 })", "layOut(ctx.world, { ...opts, beasts: false, widthPx: 1500 })", OPEN, [WIDTH, PLAIN]],
  ["N2 the kept name gives way to the plain name's room", WATER, "!but(sea?.box).some((b)", "!taken.some((b)", OPEN, [PLAIN]],
  ["N3 the sea's name spaced as the slanted one is", NAME, "\"letter-spacing\": (fs * 0.34).toFixed(1)", "\"letter-spacing\": (fs * 0.19).toFixed(1)", OPEN, [CURVE]],
  ["N3a the sea's name's spacing not sized with the sheet", NAME, "\"letter-spacing\": (fs * 0.34).toFixed(1)", "\"letter-spacing\": (seat.size * 0.34).toFixed(1)", OPEN, [TWICE]],
  ["N4 one id for every compass's mask", ROSE, "coastId(`${coast} ${square.x} ${square.y} ${side}`, \"open-sea\")", "\"open-sea\"", OPEN, [IDS]],
  ["N5a the chart number not thickened", TITLE, "\"letter-spacing\": (1.8 * k).toFixed(1),\n      ...smallPrint(style, style.inkSoft, k),", "\"letter-spacing\": (1.8 * k).toFixed(1),\n      fill: style.inkSoft,", LETTERS, [SMALL, FOUNDED]],
  ["N5b the word KEY not thickened", KEY, "\"letter-spacing\": (2 * k).toFixed(1),\n        ...smallPrint(style, style.inkSoft, k),", "\"letter-spacing\": (2 * k).toFixed(1),\n        fill: style.inkSoft,", LETTERS, [SMALL]],
  ["N5c the key's rows not thickened", KEY, "...smallPrint(style, style.labelColor, k),", "fill: style.labelColor,", LETTERS, [SMALL]],
  ["N5d the word Leagues not thickened", BAR, "\"font-style\": \"italic\",\n        ...smallPrint(style, style.ink, k),", "\"font-style\": \"italic\",\n        fill: style.ink,", LETTERS, [SMALL]],
  ["N5e the subtitle not thickened", TITLE, "\"font-style\": \"italic\",\n          ...smallPrint(style, style.inkSoft, k),", "\"font-style\": \"italic\",\n          fill: style.inkSoft,", LETTERS, [SMALL]],
  ["N5f the margin's words not thickened", MARGIN, "...smallPrint(style, style.inkSoft, 1),", "fill: style.inkSoft,", LETTERS, [SMALL]],
  ["S1a the sea's name past the left of the frame", NAME, "    b.x >= left &&\n", "", OPEN, [STANDS, FRAMED]],
  ["S1b the sea's name past the right of the frame", NAME, "    b.x + b.w <= proj.widthPx - left &&\n", "", OPEN, [FRAMED]],
  ["S1c the sea's name past the top of the frame", NAME, "    b.y >= top &&\n", "", OPEN, [STANDS, FRAMED]],
  ["S2a the compass past the left of the frame", ROSE, "Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y)", "Math.min(y - m, proj.widthPx - m - x, proj.heightPx - m - y)", OPEN, [FRAMED]],
  ["S2b the compass past the top of the frame", ROSE, "Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y)", "Math.min(x - m, proj.widthPx - m - x, proj.heightPx - m - y)", OPEN, [FRAMED]],
  ["S2c the compass past the right of the frame", ROSE, "Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y)", "Math.min(x - m, y - m, proj.heightPx - m - y)", OPEN, [WIDTH, FRAMED]],
  ["S2d the compass past the bottom of the frame", ROSE, "Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y)", "Math.min(x - m, y - m, proj.widthPx - m - x)", OPEN, [FRAMED, TWICE]],
  ["S3a the rings' lines not sized with the sheet", ROSE, "\"stroke-width\": width * k,", "\"stroke-width\": width,", OPEN, [TWICE]],
  ["S3b the petals' lines not sized with the sheet", ROSE, "\"stroke-width\": 0.8 * k,", "\"stroke-width\": 0.8,", OPEN, [TWICE]],
  ["S3c the curve's rise not sized with the sheet", NAME, "[y, y - 2 * BOW * w]", "[y, y - (2 * BOW * w * 1500) / proj.widthPx]", OPEN, [TWICE]],
  ["S4a the mask's own room at half the compass", ROSE, "maskUnits: \"userSpaceOnUse\", ...square }", "maskUnits: \"userSpaceOnUse\", ...square, width: edge.toFixed(1) }", OPEN, [RINGS]],
  ["S4b the mask measured in shares of its own box", ROSE, " maskUnits: \"userSpaceOnUse\",", "", OPEN, [RINGS]],
  ["S4c the white square short at the foot", ROSE, "el(\"rect\", { ...square, fill: \"#fff\" })", "el(\"rect\", { ...square, height: edge.toFixed(1), fill: \"#fff\" })", OPEN, [RINGS]],
  ["S4d the square moved off the compass's middle", ROSE, "x: (rose.x - edge).toFixed(1), y:", "x: rose.x.toFixed(1), y:", OPEN, [RINGS]],
  ["S5 the rings round another middle", ROSE, "cx: rose.x.toFixed(1),", "cx: (rose.x + rose.r / 4).toFixed(1),", OPEN, [RINGS]],
  ["S6 the outer ring at another share", ROSE, "export const OUTER_RING = 0.86;", "export const OUTER_RING = 0.8;", OPEN, [RINGS]],
  ["S7 a river's name not written on paint", FEATURES, "    if (!place) continue;", "    if (!place || (style.paint !== null && nodes.length > 0)) continue;", LETTERS, [NAMES]],
  ["S9 the sea's name set from its curve's start", NAME, "    \"text-anchor\": \"middle\",\n    \"font-family\": style.fontFamilyTitle,\n    \"font-size\": fs.toFixed(1),\n    \"letter-spacing\"", "    \"text-anchor\": \"start\",\n    \"font-family\": style.fontFamilyTitle,\n    \"font-size\": fs.toFixed(1),\n    \"letter-spacing\"", OPEN, [CURVE]],
  ["K1 a compass's greatest reach not sized with the sheet", ROSE, "LARGEST * k);", "LARGEST);", OPEN, [SEARCH]],
  ["K2 a compass's reach kept in the sheet's own units", ROSE, "best = { gx, gy, reach: clear / k };", "best = { gx, gy, reach: clear };", OPEN, [WIDTH, SEARCH]],
  ["K3 the name's distance from the others not sized with the sheet", NAME, "boxesOverlap(other, b, 9 * k)", "boxesOverlap(other, b, 9)", OPEN, [SEARCH]],
  ["K4 the name's distance from the frame not sized with the sheet", NAME, "[proj.margin + 22 * k, proj.margin + 20 * k]", "[proj.margin + 22, proj.margin + 20]", OPEN, [SEARCH]],
  ["K5 the name's room wider by a width not sized with the sheet", NAME, "{ x: flat.x - 6 * k, y: flat.y - bow, w: flat.w + 12 * k,", "{ x: flat.x - 6, y: flat.y - bow, w: flat.w + 12,", OPEN, [TWICE]],
  ["K6 the name's room reckoned at the 1500 sheet's size", NAME, "const fs = size * k;", "const fs = size;", OPEN, [WIDTH, PLAIN, TWICE, SEARCH]],
  ["K7 a kept compass held to a ring not sized with the sheet", WATER, "> reach * OUTER_RING * k;", "> reach * OUTER_RING;", OPEN, [WIDTH, TWICE]],
];
const only = process.argv.slice(2);
let faults = 0;
for (const [id, file, find, put, run, reds] of ROWS) {
  if (only.length > 0 && !only.includes(id.split(" ")[0]!)) continue;
  const was = readFileSync(file, "utf8");
  if (was.split(find).length !== 2) { console.log(`NOT APPLIED ${id}`); faults++; continue; }
  let out = "";
  try { writeFileSync(file, was.replace(find, () => put)); out = spawnSync("node", ["--test", "--test-timeout=300000", run], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout; } finally { writeFileSync(file, was); }
  const [told, failing = ""] = out.split("✖ failing tests:");
  const red = [...new Set([...told!.matchAll(/^✖ (.+?) \([\d.]+ms\)/gm)].map((m) => m[1]!))];
  const right = reds.every((name) => red.some((r) => r.startsWith(name))) && red.every((r) => reds.some((name) => r.startsWith(name)));
  if (!right) faults++;
  console.log(`${right ? "BITES" : "LOOK"} ${id}: ${red.map((r) => r.slice(0, 50)).join(" | ") || "none"}`);
  const lines = failing.split("\n").map((l) => l.trim());
  const why = lines.findIndex((l) => /Error/.test(l));
  console.log(lines.slice(why).filter((l, i) => i === 0 || /^[+-] {2,}|!==/.test(l)).slice(0, 3).map((l) => `      ${l.slice(0, 170)}`).join("\n"));
}
console.log(faults === 0 ? "every mutation went red where it is named" : `${faults} rows to look at`);
```

The rows M1 to M13 are the prover's ten. The N rows are what it listed as not proven, and the S and K rows are the same faults in their other places. N1, N1a, N1c, N4 and N5a to N5f went red at `a38e11d9` already. N1b, the arms, is not in the list, since nothing goes red on it.

## Evidence

Run these and quote what they print.

1. `npm run check`, `npm run lint`, `npm run format:check`: clean in the planner's tree with the patch on. `node --test --test-timeout=600000 test/render/painted-open-water.test.ts test/render/painted-lettering.test.ts`: `tests 24`, `pass 24`, `fail 0`, in six seconds.
2. `node out/1641-pr2-evidence/close.ts`: 48 of 48.
3. `npm test`, then `npm run astro:generate`. The total is `4592`: the 4583 you read at `a38e11d9`, and nine. The planner did not run the whole suite, so this figure is a sum and not a reading.
4. `git diff --stat a38e11d9 HEAD -- src e2e scripts test-support handbook/specs` prints nothing. That is why `bytes.ts`, `draw.ts`, `mutate.ts`, the build and the two browser suites are not run again: what they read has not changed. The body keeps their figures at `a38e11d9`.
5. `git diff a38e11d9 HEAD -- test` has no line that starts with one `-` but the import of `src/render/geometry.ts`, so no test that stood has changed.

**No browser check is added or made longer.** No chart moves, so no regen is owed.

## The comment you post on Issue #1641, before the pull request opens

Your draft stands, with these changes. Its date is the day you post it.

**Its two opening paragraphs** become:

> These are the calls of pull request 2's plan and of its revision, `handbook/plans/1600/1641/1641-pr2-plan.md` and `handbook/plans/1600/1641/1641-pr2-r1-plan.md` on branch `feat/1641-lettering-and-open-water`, numbered as they are there and in their words. The figures are the planner's. Calls 1 to 18 are the plan's. Calls 19 to 22 came after the guard prover's round, which broke ten things that no test saw.
>
> **The first fourteen and call 20 are provisional.** Alex will rule on them with the finished maps in front of him (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123). The others are about the code and the proof, and no map looks otherwise for them.

**After call 18** come calls 19 to 22, as they stand under Calls made below.

## Calls made

Calls 1 to 18 stand. New:

19. **The ten holes the guard prover found are closed by nine tests, and nothing that is drawn changes.** Each thing it broke was right on the map: on 600 sheets, charts 1 to 120 at five widths, nine of the ten faults are nowhere. The tenth, the founding words, needs a world founded on words, which no numbered chart is, and the new test reads one. The tests hold each fault in its other places too: every side of the frame, and every measure of the compass and the curve. Rule: zero red is a hole and not a pass (`CLAUDE.md`, Process), and a guard covers the class.
20. **The tip of a long petal may pass the map's frame, where the frame cuts it.** The compass may reach 4 in a hundred further than its way to the frame. So on 58 of charts 1 to 120 a tip is cut, by 5.8 units at most on a sheet 1500 wide, on chart 26. The sheets Alex ruled have the same number. Rule: the fidelity rule (`handbook/specs/conventions.md`). To be shown to Alex with the finished maps.
21. **One thing is left unproven, and has no test.** A sheet of another width asks the 1500 sheet where its sea name and compass stand, and it asks with the same key, arms and beasts. The key and the beasts are held. Leaving out the arms changes the place of neither on any of charts 1 to 200, so no test over a real chart could go red, and none is written. Rule: a guard that cannot bite is not shipped (`CLAUDE.md`, Process).
22. **That no width looks for what the 1500 sheet has none of is tested on the function, and not on a map.** No chart of 1 to 120 shows it at 900, 2400, 3000 or 4200 wide. Rule: the ruling in comment 8271112010 covers it all the same, so it is held where it can be seen to break.

## For the pull request body

Your draft stands, with these changes. `<new>` is commit 8 in eight characters.

**1. The build's paragraph.** "The build follows `handbook/plans/1600/1641/1641-pr2-plan.md` on this branch, its seven patches one commit each, and nothing was built that it does not name." becomes "The build follows `handbook/plans/1600/1641/1641-pr2-plan.md` and its revision `handbook/plans/1600/1641/1641-pr2-r1-plan.md` on this branch, their eight patches one commit each, and nothing was built that they do not name."

**2. The plan's own history.** "The plan is the first revision of an earlier finished plan of the same file name" becomes "The plan took the place of an earlier finished plan of the same file name". After its six points comes:

> **What the revision changes**, after the guard prover's round (only tests, so nothing is drawn otherwise):

and under it the four numbered points at the head of this file.

**3. Guards.** The sentence above the table gains at its end: "The last nine rows are rows of `out/1641-pr2-evidence/close.ts` (printed in the revision), run at `<new>`." Nine rows are added under the twenty-two. Paste each red line from your own run.

| assertion | mutation that reds it | red line (the planner's run) |
|---|---|---|
| a painted sheet writes every name an antique one does, and each of them once, its sea's curved or slanted | M4: a painted sheet names its sea twice | `+   'THE GREAT WOAKU',` |
| the words a painted world was founded on are thickened in their own colour, as its chart number under them is | M6: the founding words not thickened | `AssertionError [ERR_ASSERTION]: “A cold green sea, and one town that will not` |
| no other width looks for a curved name or a great rose where the 1500 sheet has none | M11: a width looks for what the 1500 sheet has none of | `+   name: {` `+     gx: 59,` |
| the room kept for the sea's plain name does not move the curved one at another width | N2: the kept name gives way to the plain name's room | `+   gx: 71,` `+   gy: 221,` |
| the sea's name and the great rose keep inside the frame on every side, but for the tip of a long petal | M3: the frame limit dropped from the compass | `AssertionError [ERR_ASSERTION]: left: a reach of 151.33131034482759, 17.103448275862064 units inside the frame` |
| a painted sheet's sea name is set out from the middle of a curve as wide as the room found for it, and spaced as that room was reckoned | M5: the name starts at the curve's left end | `'0%' !== '50%'` |
| a painted sheet's great rose has the round's four rings about its own middle, and its mask holds the whole of it | M12: one ring of the compass deleted | `-     '65.0',` `-     '0.8',` |
| a sheet twice as wide draws its sea's name and its great rose twice as large, every line and letter of them | M1: the compass's size not growing with the sheet | `AssertionError [ERR_ASSERTION]: what is not twice as large` |
| a sheet twice as wide that looks for itself finds its sea's name and its great rose in the same places, at the same sizes | K3: the name's distance from the others not growing with the sheet | `+     gy: 179,` `+     offshore: 34.083333333333336,` |

The line under the table becomes:

> `every mutation went red where it is named`, the last line of both scripts: 47 of 47 at `a38e11d9`, and 48 of 48 at `<new>`. Commit 8 changes no file of `src/` and no test that stood, so the first reading stands. The last nine tests came after their code, which was right, so the red of each is its mutation's. One thing is unproven: the 1500 sheet laid out without its arms, which changes nothing on charts 1 to 200 (call 21).

**4. Ran.** The unit line reads `ℹ tests 4592`, `ℹ pass 4592`, `ℹ fail 0`, at `<new>`, main's 4561 and the thirty-one of this pull request. `check`, `lint` and `format:check` are at `<new>`. The other lines gain "at `a38e11d9`; commit 8 changes no file they read".

**5. Records.** `RECORDS` becomes these three. In the second and the third, `<...>` is what the round gives you.

> - vellum-guard-prover: one round at `a38e11d9`, relayed to the dispatching session 2027-01-01 and not posted: 18 mutations. It ran the red Issue #1641 names, a name's edge left out, first and by itself, and all three forms of it bit. Of its own fifteen, five bit and ten went unseen: the compass's size and the sea name's not growing with the sheet, no limit at the frame, the sea named twice, its name starting at the curve's end, the founding words not thickened, the mask's square at half, a width looking for what the 1500 sheet has none of, a ring gone, and the curve at half its width. All ten are closed in `<new>`. Guards added after its one round, proven by this session only: the last nine rows of the table
> - vellum-plate-reader: one round at `<new>`, `<what it read, and the link or "relayed in chat" with the date>`; presentation fixes after its one round, measured by this session only: `<each, or none>`
> - vellum-pr-skeptic: one round at `<the sha it read>`, relayed in chat `<date>`; its verdict: `<Blocking: yes / no>`; not fixed here: `<each, or none>`; NITs left: `<each, or none>`

**6. Calls that are provisional.** In Rulings and in Look for these, "Calls 1 to 14 are provisional" and "calls 1 to 14" become "Calls 1 to 14 and 20 are provisional" and "calls 1 to 14 and 20".

**7. The closing lines** carry the version `claude --version` prints when you open it, and the same session.

After it is open, `gh pr view <N> --json closingIssuesReferences` must come back empty.

## Rosters and doctrine

- No list is joined and no spec changes. `handbook/specs/chart-dress.md`, as commit 7 leaves it, is true of what is drawn.
- `handbook/errata/`: no row. What was found is closed here, or is call 21.
- Issue #1647 stands as the body draft names it: open, and its eight functions are untouched here.
- The roadmap and the issue's boxes are not yours. Tick none.

## Stop conditions

Hand back, and do not adapt, where any of these happens.

- The branch's head on GitHub is not `a38e11d9ff419ca5797eb0ca351702f1a2d99846` at the start, or the patch does not apply.
- A new test is red with nothing broken, or a row of `out/1641-pr2-evidence/close.ts` is not red where it is named, or reds a test it does not name.
- `npm test` has a red, or a total other than 4592.
- A file of `src/`, or any file but the three in the Files table, has to change to make commit 8 green.
- The cold review confirms a copy.
- The plate reader finds what the plan's own stop on it names.
- CI is red on a check this branch can reach. A check that `handbook/specs/settle-doctrine.md` calls a flake is handled as that spec says.
- GitHub shows the pull request in conflict with `main`.

**What is no longer a stop.** The plan's line "A mutation goes unseen, or the prover finds a hole" is met and spent. A hole in a test that the cold review finds is this pull request's own work and yours under step 15, where a new assertion in the two test files above closes it and nothing of `src/` changes: you write it, you break the thing and watch it go red, and the body names it with the nine as proven by this session only. Where it needs a change to `src/`, or a choice of what should be drawn, it comes back.

**Comments on Issue #1641 newer than the count above that are no hand-back:** one that opens `Plan archive, not a ruling:`, and your own. Any other is, as your definition says.
