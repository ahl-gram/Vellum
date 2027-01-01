# Issue #1641, pull request 3 of 5: the second revision of its plan

**Revision 2** of `handbook/plans/1600/1641/1641-pr3-plan.md`, over its first, `handbook/plans/1600/1641/1641-pr3-r1-plan.md`. Both stay as they are. It answers the cold review of PR #1646, which said Blocking: yes. It starts at `ffe75d373f797cbfe696420f22da38724b2347ca` on `feat/1641-small-pictures` and adds four commits. **No map, no picture, no pin, no voyage and no committed file the site serves moves by one byte.** The pull request body carries this list:

1. **The copy that blocks is folded.** One function, `chunk` in `src/render/paint/clear-png.ts`, puts a part of a PNG together, for the small pictures and for the preview card's stamp.
2. **A second copy, which neither the hunt nor the review named, is folded too.** `boxOf` and `boundsOf` in `test/render/close-up-name-room.test.ts` both drew the box round a set of points. One `boxOf` now stands in `src/render/geometry.ts`.
3. **The voyage's tour again gives one answer whatever order its places come in.** It had lost that for two places on one spot. No chart's voyage changes.
4. **The units of the names the reeds keep off are tested here**, and no longer left to pull request 5. The plan said no test could see them. An engraved close-up does.
5. **Two comments that said a false thing are put right**, six that said what a test or a signature says are gone, one constant written twice is written once, and the head of `test-support/png-decode.ts` is brought up to date.
6. **One mutation is still owed to the prover**, the changed byte of packing that Issue #1641 asks it to run first. Its one round on this pull request is spent, so pull request 4's runs it.

Where this revision is silent the plan and its first revision stand.

**Planned at:** `origin/main` `68a1cd7536c10a89859623f38605a9b60f53119c`, and the branch at `ffe75d373f797cbfe696420f22da38724b2347ca`. Issue #1641: 25 comments shown, 0 withheld. PR #1646: 2 comments shown, 0 withheld.

**Rulings:** none new, and nothing is asked. What this rests on is Alex's already: a confirmed copy blocks until it is folded or he keeps it (Issue #1580, in `handbook/specs/development-workflow.md`, step 15); each review agent has one round on a pull request (the same step); and the calls on this sub are provisional until he has seen the finished maps, and the build goes on (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123).

**Recon:** no new run of `vellum-spec-recon`, since `origin/main` has not moved since the plan's. Each claim of the hand-back that this revision rests on was checked by command at `ffe75d37`. One figure is out by one (point 6), and one could not be checked, since how it was read was not kept (point 7). The review's list of what it found clear was not run again, and nothing here rests on it.

**Open decisions:** none

## Specs

`handbook/specs/development-workflow.md`, steps 8, 12 and 15. `handbook/specs/rulebook.md`, the entry on the painter's byte pins. `handbook/specs/conventions.md`, The fidelity rule and How code is cited. `handbook/specs/check-placement.md`, The unit suite. `vellum-footguns` Gates 1 and 5.

## What was found, on each point of the hand-back

**1. The copy: it holds.** Both functions write a length, a name, the data and a check sum. Over 24 inputs, four names by six lengths up to 65,537 bytes, no output differs. The plan left `src/render/og-stamp.ts` alone because it uses Node's own check sum. That is a reason for two check sums and not for two functions, and no reason keeps a copy but Alex's word.

**2. A second copy.** The hunt reads functions of six names or more, in pairs at least 0.6 alike. With both floors taken down it lists one more pair that does the same work: `boxOf`, which this pull request added to `src/render/paint/mark-parts.ts`, and `boundsOf` in `test/render/close-up-name-room.test.ts`, which was on main. Over 2,000 sets of points no answer differs. Keeping a copy between the product and its tests is not a reason either. That test reads where a name is drawn, and no name's place is made with `boxOf`, so the test does not check a function by itself.

These were looked at too, and are not the same function: `distance` in the flag test of `test/render/paint/mark-pictures.test.ts` and `deltaE` in `src/render/cvd.ts` (one line each round the language's own `Math.hypot`, over red, green and blue in one and over Lab in the other); `decodePng` in `test-support/png-decode.ts` and `decodeRows` in `e2e/support/pixel.ts` (one refuses a damaged file, the other reads grey ones); `chunks` in `test-support/png-decode.ts` and in `src/render/og-stamp.ts` (one stops at a damaged part, the other hands it on and says so); `reedsAt`, which this revision adds to `test/render/marsh-tufts.test.ts`, and `handed` in `test/render/painted-sheet.test.ts` (one gives the clumps of an engraved close-up with its names or without, the other writes a painted map's as an engraved sheet would); and `drawnPlace` in `test/render/close-up-name-room.test.ts` and `drawnGroup` in `test/render/close-up-names.test.ts`, both on main (one gives the box of a name, the other a mark's tier and its piece of the sheet; this revision changes only the name of a function that the first calls).

**3. The tour: it holds.** At `ffe75d37`, 867 of 2,000 sets of places give another tour when handed over in reverse, and on main none does. Only the order decides: handed over in number order, no tour of 20,000 differs from main's, 4,488 of those sets having two places on one spot. With commit 13 none differs in reverse either. On charts 1 to 200 the places come in number order every time, no two stand on one spot, and every voyage is main's. So the plan's sentence "No behaviour changes" was true of every chart and false of the function.

**4. The units: it holds, and the plan was wrong.** On the close-up that `test/render/marsh-tufts.test.ts` already lays out, chart 42 in antique, the painter is handed 16 clumps at 900, 1500, 2000 and 3000 wide, the same ones each time. With the names in the sheet's own units it is handed 20 at every width but 1500. It is not a law for every close-up: on a tighter one of the same chart, 900 wide, a name stands over a clump that no name covers at 1500, so there are 4 clumps against 5. That is the name's doing and not the units'. So the test reads the one close-up, and says what it reads.

**5. The acceptance item: it holds, and one clause stays open.** The prover's report says of the plan's list, "Your 25 were not re-run". The changed byte of packing, P1, was never its own run. The implementing session ran it at `7f99986b` and at `ffe75d37`, and it went red both times. What is owed, by whom and how is call 19.

**6. The two comments: both are false.** The room round a mark does not hold all of its shade. In the last column of dots a capital's shade is still up to 18 of 255 strong, a realm seat's 6 and a town's 3, and every other kind's is 0. The hand-back's 17 is the whole map's figure, and the second close-up has the 18. And a dab is never under 1.24 dots across: the smallest lays paint up to 1.12 dots from its own middle.

**7. The shade's step, read again.** The review gave at most 7.5 levels of 255 down a capital's east side, and how it read that was not kept. Here the last column of a capital's picture was laid over each of the look's sixteen grounds, at all three sizes. The step is up to 12.1 levels on the plain colour of any ground but snow, and up to 15.5 on lit snow. It is still the round's own (`pad` in `design/the-painted-chart-second-round/second-sitting/mock/dress.ts` is 3.2), so it stays, and it goes before Alex with the finished maps.

**8. The small ones:** all five are true. The comparison lines are posted. The other four are done here.

## The design

**One function, in the painter's folder.** `chunk` keeps its place and its text and is exported. `stampPng` hands it the four letters and the stamp and wraps what comes back in a `Buffer`. The painter may use nothing of Node's (`scripts/lint/paint-bounds.ts`), and `src/render/og-stamp.ts` runs only where Node does, so the shared one has to be the painter's. `src/render/og-stamp.ts` keeps Node's `crc32` for reading, so the card's stamp is written with our check sum and checked with Node's.

**One box, in `src/render/geometry.ts`**, where this pull request already put the hull for the same reason: the painter and something outside it both want it. `edgesOf` goes with it, since `MARK_BOX` rounds each edge before it takes a width.

**The tour puts its own places in number order**, and hands them to the hull that way. The sort is stable, so two places on one spot stay in number order, as on main.

Rejected:

- **Keeping either copy by an entry in `scripts/review/copy-hunt/accepted-copies.ts`.** That needs Alex's word on the pair, and there is nothing to weigh: the fold costs no byte and no speed.
- **A module of its own for `chunk`.** One small function with two readers does not need a file.
- **Giving the hull a second rule for two points on one spot.** The hull draws round a mark's corners too, and those have no number.
- **Leaving `boxOf` in `src/render/paint/mark-parts.ts` and having the names' test read it there.** A test of an engraved sheet's names would lean on the painter's folder.
- **Testing the units on every close-up.** Names stand in other places on a sheet of another width, as point 4 shows, so that test would be false.
- **Widening the room so that the shade fits.** Every pin of the small pictures would move, and so would what Alex ruled from. The fidelity rule says build that.
- **Sending P1 to the CI proof runner.** A local proof is as good (`handbook/specs/development-workflow.md`, step 11), and the runner is not the prover, so it would not close the clause.

## Files

| File | What changes |
|---|---|
| `test/render/voyage-tour.test.ts` | one test more |
| `src/render/voyage-tour.ts` | `orderTour` sorts a copy of its places by number before the hull |
| `src/render/paint/clear-png.ts` | `chunk` is exported, its text unchanged: `(name: ReadonlyArray<number>, data: ArrayLike<number>) => number[]` |
| `src/render/og-stamp.ts` | its own `chunk` goes; `stampPng` calls the painter's |
| `src/render/geometry.ts` | gains `edgesOf(points: ReadonlyArray<Pt>)` and `boxOf(points: ReadonlyArray<Pt>): Box`, word for word as they stood in `src/render/paint/mark-parts.ts` |
| `src/render/paint/mark-parts.ts` | those two go, `edgesOf` is imported; two comments go |
| `src/render/paint/mark-brush.ts`, `src/render/paint/mark-ground.ts` | import `boxOf` from `src/render/geometry.ts` |
| `test/render/close-up-name-room.test.ts` | `boundsOf` goes, its two callers use `boxOf` |
| `handbook/specs/rulebook.md` | one sentence becomes two, on who knows how a picture is packed |
| `test/render/marsh-tufts.test.ts` | one test more |
| `src/render/paint/mark-faces.ts` | `DOWN_THE_SHEET` is exported |
| `src/render/paint/mark-solids.ts` | `STRAIGHT_DOWN` goes, `DOWN_THE_SHEET` is read in its place; one comment goes |
| `src/render/paint/mark-picture.ts` | the comment on `ROOM` is made true; the one on `markPicture` goes |
| `src/render/layers/glyphs.ts` | the comments on `glyphMarks` and `marshTufts` go |
| `test/render/paint/reeds.test.ts` | the comment on `EDGE` is made true |
| `test-support/png-decode.ts` | its first line says what it is used for now |
| `handbook/plans/1600/1641/1641-pr3-r2-plan.md` | created: this revision |

No file passes 400 lines. No file here is one that pull request 2's plan names as standing on a given blob, and its seven patches were applied one at a time over this revision: all seven apply, the two together pass the type check, and the 651 tests under `test/render/` are green.

## The tests

| Test | File | Red before the change | Reds on |
|---|---|---|---|
| two places on one spot are visited lower number first, whatever order the input comes in | `test/render/voyage-tour.test.ts` | yes, at commit 12: `in reverse` | V1, V2 |
| the names the painter's tufts keep off are brought to the 1500 sheet's units, on a sheet of any width | `test/render/marsh-tufts.test.ts` | no: the code was right, and the red is the mutation's | U1 to U4, and R1 and R3 |
| `stampPng` writes one tEXt chunk after IHDR with a valid CRC, which was there and is unchanged | `test/render/og-stamp.test.ts` | no: a fold | K1 to K4 |
| the small pictures' pins and the names' room, which were there | `test/render/paint/mark-pictures.test.ts`, `test/render/close-up-name-room.test.ts` | no: a fold | G1 |

The units' test first asserts that a name keeps a tuft away at 1500, 16 clumps against 20. Without that it would pass on a close-up where no name meets a tuft.

## Order of work

You resume on `feat/1641-small-pictures`, in the tree you built in.

1. `git fetch origin`. Then `git ls-remote --heads origin feat/1641-small-pictures` prints `ffe75d373f797cbfe696420f22da38724b2347ca`, your own `git rev-parse HEAD` prints the same, and `git status --short` prints nothing.
2. Make the four commits below, in order. For each, write the patch to a file, run `git apply --whitespace=error <file>`, run what the step names, and commit. The same four stand in `/private/tmp/claude-501/s/717319452203/scratchpad/1641-pr3-r2-revision-patches/`, and this plan is enough by itself where that folder is gone. Each commit message ends with your three closing lines.
3. Push once, after the fourth, so that CI reads a green head.
4. Run the evidence below at that head.
5. Post the comment on Issue #1641. Then edit the pull request body. Then wait for CI and report.

**No review agent is dispatched.** All three rounds are spent.

### Commit 12, the failing test

First copy this file to `handbook/plans/1600/1641/1641-pr3-r2-plan.md`. It goes in this commit.

```diff
diff --git a/test/render/voyage-tour.test.ts b/test/render/voyage-tour.test.ts
index 2f79b0f1..aafd01d5 100644
--- a/test/render/voyage-tour.test.ts
+++ b/test/render/voyage-tour.test.ts
@@ -97,6 +97,12 @@ test("deterministic and stable under a shuffled input (idx tiebreaks, not array
   assert.deepEqual(orderTour(shuffled, 0), orderTour(diamond, 0));
 });
 
+test("two places on one spot are visited lower number first, whatever order the input comes in (Issue #1641)", () => {
+  const twins = [...diamond, { ...diamond[1]!, idx: 5 }];
+  assert.deepEqual(orderTour(twins, 0), [0, 1, 5, 4, 3, 2], "in number order");
+  assert.deepEqual(orderTour(twins.toReversed(), 0), [0, 1, 5, 4, 3, 2], "in reverse");
+});
+
 test("collinear ports order along the line without a detour", () => {
   const line = [p(0, 0, 0), p(1, 0.1, 0), p(2, 0.3, 0), p(3, 0.2, 0)];
   assert.deepEqual(orderTour(line, 0), [0, 1, 3, 2]);
```

`node --test test/render/voyage-tour.test.ts` prints `tests 17`, `pass 16`, `fail 1`, and the red is `AssertionError [ERR_ASSERTION]: in reverse`. The line before it in the same test, `in number order`, passes.

> #1641 The tour's failing test: two places on one spot
>
> Two places on one spot are visited lower number first, whatever order the input comes in. Red here: the ring round the places lost that rule when it moved to src/render/geometry.ts. With the second revision of this pull request's plan.

### Commit 13, the tour

```diff
diff --git a/src/render/voyage-tour.ts b/src/render/voyage-tour.ts
index a70eb752..a241b8b9 100644
--- a/src/render/voyage-tour.ts
+++ b/src/render/voyage-tour.ts
@@ -14,7 +14,8 @@ export function orderTour(points: ReadonlyArray<TourPoint>, startIdx: number): n
     const other = points.find((p) => p.idx !== start!.idx)!;
     return [start!.idx, other.idx];
   }
-  const cycle = rotateToStart(insertInterior(convexHull(points), points), startIdx);
+  const numbered = [...points].sort((a, b) => a.idx - b.idx);
+  const cycle = rotateToStart(insertInterior(convexHull(numbered), points), startIdx);
   return orientCycle(twoOpt(cycle), (p) => p.idx, dist).map((p) => p.idx);
 }
 
```

`node --test test/render/voyage-tour.test.ts` is green, 17 of 17, and `node out/1641-pr3-evidence/tour.ts .` prints `0 of 2000 point sets give another tour when handed over in reverse`.

> #1641 The tour numbers its places before it draws its ring
>
> The ring is drawn round a painted mark's corners too, and those have no number, so the tour puts its own places in number order. No chart's voyage changes.

### Commit 14, the two copies

```diff
diff --git a/handbook/specs/rulebook.md b/handbook/specs/rulebook.md
index 24ff820c..724df605 100644
--- a/handbook/specs/rulebook.md
+++ b/handbook/specs/rulebook.md
@@ -360,8 +360,10 @@ comment. This is a convenience index, not their home.
   no other. **A picture leaves the paint by one of two doors:** `encodeJpeg` in
   `src/render/paint/jpeg.ts` for the land and the sea, and `markPicture` in
   `src/render/paint/mark-picture.ts` for one settlement's mark on a clear ground, which is a PNG.
-  Nothing outside those two knows how a picture is packed. jpeg-js judges the first in
-  `test/render/paint/jpeg.test.ts`, which holds its size and its closeness to the paint, and is a
+  The rest of the painter knows nothing of how a picture is packed. Outside it, `stampPng` in
+  `src/render/og-stamp.ts` writes the preview card's stamp with the second's own `chunk`
+  (`src/render/paint/clear-png.ts`), so a part of a PNG is put together in one place. jpeg-js judges the
+  first in `test/render/paint/jpeg.test.ts`, which holds its size and its closeness to the paint, and is a
   development dependency for that alone (Alex, 2026-12-26, Issue #1615 comment 8109121953). Node's own
   unpacker judges the second in `test/render/paint/clear-png.test.ts`, where every byte that goes in
   comes out. **A small picture takes no chart number and no position**, so one is the same bytes on
diff --git a/src/render/geometry.ts b/src/render/geometry.ts
index ddfed9f5..b8c92381 100644
--- a/src/render/geometry.ts
+++ b/src/render/geometry.ts
@@ -75,6 +75,20 @@ export type Box = {
   readonly h: number;
 };
 
+type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };
+
+export const edgesOf = (points: ReadonlyArray<Pt>): Edges => ({
+  left: Math.min(...points.map((p) => p.x)),
+  top: Math.min(...points.map((p) => p.y)),
+  right: Math.max(...points.map((p) => p.x)),
+  bottom: Math.max(...points.map((p) => p.y)),
+});
+
+export const boxOf = (points: ReadonlyArray<Pt>): Box => {
+  const { left, top, right, bottom } = edgesOf(points);
+  return { x: left, y: top, w: right - left, h: bottom - top };
+};
+
 export function boxesOverlap(a: Box, b: Box, pad = 0): boolean {
   return a.x - pad < b.x + b.w && a.x + a.w + pad > b.x && a.y - pad < b.y + b.h && a.y + a.h + pad > b.y;
 }
diff --git a/src/render/og-stamp.ts b/src/render/og-stamp.ts
index e1d670f0..470b97a5 100644
--- a/src/render/og-stamp.ts
+++ b/src/render/og-stamp.ts
@@ -1,5 +1,6 @@
 import { createHash } from "node:crypto";
 import { crc32 } from "node:zlib";
+import { chunk } from "./paint/clear-png.ts";
 
 export const OG_STAMP_KEYWORD = "vellum-card";
 const CHART_MARKER = "<chart/>";
@@ -56,15 +57,6 @@ function* chunks(png: Buffer): Generator<Chunk> {
   }
 }
 
-function chunk(type: string, data: Buffer): Buffer {
-  const len = Buffer.alloc(4);
-  len.writeUInt32BE(data.length);
-  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
-  const crc = Buffer.alloc(4);
-  crc.writeUInt32BE(crc32(body));
-  return Buffer.concat([len, body, crc]);
-}
-
 function isStamp(c: Chunk): boolean {
   return c.type === "tEXt" && c.data.subarray(0, c.data.indexOf(0)).toString("latin1") === OG_STAMP_KEYWORD;
 }
@@ -90,9 +82,6 @@ export function stampPng(png: Uint8Array, stamp: string): Buffer {
   const bare = stripStamps(png);
   const [ihdr] = chunks(bare);
   if (ihdr?.type !== "IHDR") throw new Error("PNG does not open with IHDR");
-  const text = chunk(
-    "tEXt",
-    Buffer.concat([Buffer.from(OG_STAMP_KEYWORD, "latin1"), Buffer.from([0]), Buffer.from(stamp, "latin1")]),
-  );
-  return Buffer.concat([bare.subarray(0, ihdr.end), text, bare.subarray(ihdr.end)]);
+  const text = chunk([...Buffer.from("tEXt", "latin1")], Buffer.from(`${OG_STAMP_KEYWORD}\0${stamp}`, "latin1"));
+  return Buffer.concat([bare.subarray(0, ihdr.end), Buffer.from(text), bare.subarray(ihdr.end)]);
 }
diff --git a/src/render/paint/clear-png.ts b/src/render/paint/clear-png.ts
index 4a7e4c1d..8509f894 100644
--- a/src/render/paint/clear-png.ts
+++ b/src/render/paint/clear-png.ts
@@ -24,7 +24,7 @@ const crcOf = (bytes: ReadonlyArray<number>): number => {
 
 const four = (v: number): number[] => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
 
-const chunk = (name: ReadonlyArray<number>, data: ArrayLike<number>): number[] => {
+export const chunk = (name: ReadonlyArray<number>, data: ArrayLike<number>): number[] => {
   const body = [...name, ...Array.from(data)];
   return [...four(data.length), ...body, ...four(crcOf(body))];
 };
diff --git a/src/render/paint/mark-brush.ts b/src/render/paint/mark-brush.ts
index edc317dd..f53b81ea 100644
--- a/src/render/paint/mark-brush.ts
+++ b/src/render/paint/mark-brush.ts
@@ -1,12 +1,12 @@
 import { distanceToPolyline, insideRing } from "../../prospect/town-plan/geom.ts";
-import type { Pt } from "../geometry.ts";
+import { boxOf, type Pt } from "../geometry.ts";
 import type { Rgb } from "./arithmetic.ts";
 import { makeCanvas, type Canvas } from "./canvas.ts";
 import type { Crown, PaintLook } from "./look.ts";
 import { flagRamp, rampOf } from "./mark-colours.ts";
 import type { Face, LoneTree, Material, Part } from "./mark-faces.ts";
 import { layMarkGround, type Stand } from "./mark-ground.ts";
-import { boxOf, markParts } from "./mark-parts.ts";
+import { markParts } from "./mark-parts.ts";
 import { fbm, type Noise } from "./noise.ts";
 import { drawTree, rampTone } from "./tree.ts";
 
diff --git a/src/render/paint/mark-ground.ts b/src/render/paint/mark-ground.ts
index a7d5f859..a81d770b 100644
--- a/src/render/paint/mark-ground.ts
+++ b/src/render/paint/mark-ground.ts
@@ -1,11 +1,11 @@
 import { smoothstep } from "../../core/math.ts";
-import type { Box, Pt } from "../geometry.ts";
+import { boxOf, type Box, type Pt } from "../geometry.ts";
 import { len } from "./arithmetic.ts";
 import { castShadow, type Canvas } from "./canvas.ts";
 import type { PaintLook } from "./look.ts";
 import { rampOf } from "./mark-colours.ts";
 import type { MarkKind } from "./mark-kinds.ts";
-import { boxOf, MARK_BOX, markParts } from "./mark-parts.ts";
+import { MARK_BOX, markParts } from "./mark-parts.ts";
 import type { Noise } from "./noise.ts";
 import { rampTone } from "./tree.ts";
 
diff --git a/src/render/paint/mark-parts.ts b/src/render/paint/mark-parts.ts
index f02606fd..018233f7 100644
--- a/src/render/paint/mark-parts.ts
+++ b/src/render/paint/mark-parts.ts
@@ -1,4 +1,4 @@
-import type { Box, Pt } from "../geometry.ts";
+import { edgesOf, type Box } from "../geometry.ts";
 import { roundTo } from "./arithmetic.ts";
 import type { Part } from "./mark-faces.ts";
 import { FAR_VIEW } from "./mark-far-view.ts";
@@ -17,20 +17,6 @@ export const markParts = (kind: MarkKind, growth: number): ReadonlyArray<Part> =
   return parts.toSorted((a, b) => b.near - a.near);
 };
 
-type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };
-
-const edgesOf = (points: ReadonlyArray<Pt>): Edges => ({
-  left: Math.min(...points.map((p) => p.x)),
-  top: Math.min(...points.map((p) => p.y)),
-  right: Math.max(...points.map((p) => p.x)),
-  bottom: Math.max(...points.map((p) => p.y)),
-});
-
-export const boxOf = (points: ReadonlyArray<Pt>): Box => {
-  const { left, top, right, bottom } = edgesOf(points);
-  return { x: left, y: top, w: right - left, h: bottom - top };
-};
-
 const markBox = (kind: MarkKind): Box => {
   const parts = [1, NEAR_FROM].flatMap((growth) => markParts(kind, growth));
   const { left, top, right, bottom } = edgesOf(parts.flatMap((part) => part.hull));
diff --git a/test/render/close-up-name-room.test.ts b/test/render/close-up-name-room.test.ts
index f24608ff..d0d1b2c8 100644
--- a/test/render/close-up-name-room.test.ts
+++ b/test/render/close-up-name-room.test.ts
@@ -8,14 +8,14 @@ import { createRng } from "../../src/core/rng.ts";
 import { minMax } from "../../src/core/grid.ts";
 import { largestBlob } from "../../src/render/blobs.ts";
 import { createLabelArena, type RenderCtx } from "../../src/render/context.ts";
-import { boxesOverlap, centroidOf, spacedTextBox, WIDTH_FACTOR, type Box } from "../../src/render/geometry.ts";
+import { boxesOverlap, boxOf, centroidOf, spacedTextBox, WIDTH_FACTOR, type Box } from "../../src/render/geometry.ts";
 import { renderSvg } from "../../src/render/svg.ts";
 import { STYLES } from "../../src/render/style.ts";
 import type { Projection } from "../../src/render/transform.ts";
 import { boxMeetsRiver } from "../../src/render/layers/river-clearance.ts";
 import { insideSheet } from "../../src/render/layers/sheet-room.ts";
 import { nameSetting, settlementsLayer } from "../../src/render/layers/settlements.ts";
-import { glyphPoly, textNodes, type Poly } from "../../test-support/label-geometry.ts";
+import { glyphPoly, textNodes } from "../../test-support/label-geometry.ts";
 import { projOf, sheetOf } from "../../test-support/antique-sheet.ts";
 
 const win = (u0: number, v0: number, size: number): UvWindow => ({ u0, v0, u1: u0 + size, v1: v0 + size });
@@ -31,23 +31,12 @@ function closeUp(seed: number, window: UvWindow): World {
   });
 }
 
-function boundsOf(poly: Poly): Box {
-  const xs = poly.map((p) => p.x);
-  const ys = poly.map((p) => p.y);
-  return {
-    x: Math.min(...xs),
-    y: Math.min(...ys),
-    w: Math.max(...xs) - Math.min(...xs),
-    h: Math.max(...ys) - Math.min(...ys),
-  };
-}
-
 function drawnRealm(svg: string, name: string): Box {
   const at = svg.indexOf('<g id="layer-feature-labels"');
   assert.notEqual(at, -1, "the feature-labels layer is drawn");
   const nodes = textNodes(svg.slice(at)).filter((n) => n.text === name.toUpperCase());
   assert.equal(nodes.length, 1, `${name} is drawn once`);
-  return boundsOf(glyphPoly(nodes[0]!));
+  return boxOf(glyphPoly(nodes[0]!));
 }
 
 function drawnPlace(svg: string, name: string): Box {
@@ -59,7 +48,7 @@ function drawnPlace(svg: string, name: string): Box {
   const end = nextGroup !== -1 && nextGroup < labels ? nextGroup : labels;
   const nodes = textNodes(svg.slice(at, end));
   assert.equal(nodes.length, 1, `${name}'s name is drawn once`);
-  return boundsOf(glyphPoly(nodes[0]!));
+  return boxOf(glyphPoly(nodes[0]!));
 }
 
 function centreRung(region: World, name: string): Box {
```

`npm run check` is clean, and `node --test --test-timeout=300000 test/render/og-stamp.test.ts test/render/close-up-name-room.test.ts "test/render/paint/*.test.ts"` is green with no pin edited.

> #1641 One function puts a part of a PNG together, and one draws the box round points
>
> The preview card's stamp is written with the small pictures' own chunk, which the cold review found to be a copy of the card's. boxOf moves to src/render/geometry.ts and the names' test reads it there in place of its own. No byte of a card, a mark or a map moves.

### Commit 15, the units and the comments

```diff
diff --git a/src/render/layers/glyphs.ts b/src/render/layers/glyphs.ts
index 10ca1a11..b42061fd 100644
--- a/src/render/layers/glyphs.ts
+++ b/src/render/layers/glyphs.ts
@@ -225,7 +225,6 @@ function markGround(ctx: RenderCtx, spread: number): MarkGround {
   };
 }
 
-/** Every mark of the land the engine sets on a sheet, whether or not its style draws them, from the furthest north to the nearest. */
 function glyphMarks(ctx: RenderCtx, names: ReadonlyArray<Box>): Mark[] {
   const { world, proj, rng } = ctx;
   const k = proj.widthPx / 1500;
@@ -245,7 +244,6 @@ export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode
   return ctx.style.glyphs ? glyphUses(glyphMarks(ctx, names)) : null;
 }
 
-/** Where a painted sheet has reeds: where an engraved one has its marsh tufts. */
 export function marshTufts(ctx: RenderCtx, names: ReadonlyArray<Box>): Reeds[] {
   return glyphMarks(ctx, names)
     .filter((m) => m.kind === "marsh")
diff --git a/src/render/paint/mark-faces.ts b/src/render/paint/mark-faces.ts
index e693f54e..b56fffb2 100644
--- a/src/render/paint/mark-faces.ts
+++ b/src/render/paint/mark-faces.ts
@@ -25,7 +25,7 @@ const NORTH = 0.46;
 const UP = 0.92;
 const SUN: Spot = [-0.735, -0.33, 0.592];
 export const DOWN: Spot = [0, 0, -1];
-const DOWN_THE_SHEET: Pt = { x: 0, y: 1 };
+export const DOWN_THE_SHEET: Pt = { x: 0, y: 1 };
 
 const EIGHTH = 0.707107;
 const NEAR_AXIS = 0.92388;
diff --git a/src/render/paint/mark-parts.ts b/src/render/paint/mark-parts.ts
index 018233f7..aa3e34b6 100644
--- a/src/render/paint/mark-parts.ts
+++ b/src/render/paint/mark-parts.ts
@@ -5,12 +5,10 @@ import { FAR_VIEW } from "./mark-far-view.ts";
 import type { MarkKind } from "./mark-kinds.ts";
 import { NEAR_VIEW } from "./mark-near-view.ts";
 
-/** From this growth on a place is drawn house by house. It falls between the second depth and the third. */
 const NEAR_FROM = 1.8;
 
 const TENTHS = 10;
 
-/** The parts of a place, from the furthest to the nearest. */
 export const markParts = (kind: MarkKind, growth: number): ReadonlyArray<Part> => {
   const near = growth >= NEAR_FROM;
   const parts = near ? NEAR_VIEW[kind](true) : (FAR_VIEW[kind] ?? NEAR_VIEW[kind](false));
diff --git a/src/render/paint/mark-picture.ts b/src/render/paint/mark-picture.ts
index 5ff44830..3f0d4c92 100644
--- a/src/render/paint/mark-picture.ts
+++ b/src/render/paint/mark-picture.ts
@@ -15,12 +15,11 @@ export type Mark = { readonly growth: number; readonly fineness: number } & (
 /** `box` is where the picture lies, from the settlement's point and in units of a sheet 1500 wide. */
 export type MarkPicture = { readonly png: Uint8Array; readonly box: Box };
 
-/** Room round the mark's own box for its shade. */
+/** The round's own room round a mark's box. The shade a capital, a realm seat or a town throws to the east runs past it and is cut there. */
 const ROOM = 3.2;
 const NOISE = 7;
 const SEED = 3;
 
-/** One place on a clear ground. It takes no chart number and no position, so the same mark is the same bytes on every chart, painted once and laid wherever it stands. */
 export const markPicture = (look: PaintLook, mark: Mark): MarkPicture => {
   const { kind, growth, fineness } = mark;
   const own = MARK_BOX[kind];
diff --git a/src/render/paint/mark-solids.ts b/src/render/paint/mark-solids.ts
index a951ce8b..1d8487a2 100644
--- a/src/render/paint/mark-solids.ts
+++ b/src/render/paint/mark-solids.ts
@@ -1,6 +1,7 @@
 import {
   between,
   DOWN,
+  DOWN_THE_SHEET,
   face,
   onSheet,
   partOf,
@@ -11,7 +12,6 @@ import {
   type Spot,
 } from "./mark-faces.ts";
 
-const STRAIGHT_DOWN = { x: 0, y: 1 };
 const FACING = [1, -1] as const;
 type Facing = (typeof FACING)[number];
 
@@ -154,7 +154,7 @@ export const tower = (t: Tower, fine: boolean): Part => {
     outline: Array.from({ length: SIDES }, (_, i) => onSheet(ringOf(t.r * 1.14 * 0.94)(i, t.high + 0.1))),
     material: "stone",
     light: 0.34,
-    run: STRAIGHT_DOWN,
+    run: DOWN_THE_SHEET,
     even: true,
   };
   const teeth = roundWall(ringOf(t.r * 1.14), 0, SIDES, t.high, (i) => t.high + (i % 2 === 0 ? 0.75 : 0.2));
@@ -189,7 +189,7 @@ export const curtain = ({ from, to, high, near, gate = -1 }: Curtain, fine: bool
     outline: spots.map(onSheet),
     material,
     light,
-    run: STRAIGHT_DOWN,
+    run: DOWN_THE_SHEET,
     even: true,
   });
   const walk = [at(0, high * 0.94), at(1, high * 0.94), at(1, high * 0.86), at(0, high * 0.86)];
@@ -229,7 +229,6 @@ const KEEP_SLITS = [
   [0.5, 0.72],
 ] as const;
 
-/** A square keep with a toothed top. */
 export const keep = (k: Keep, fine: boolean): Part => {
   const [c, s] = turned(k.turn);
   const a = k.wide / 2;
diff --git a/test-support/png-decode.ts b/test-support/png-decode.ts
index a85d0cc9..3e28ec54 100644
--- a/test-support/png-decode.ts
+++ b/test-support/png-decode.ts
@@ -1,4 +1,4 @@
-// A minimal PNG reader for pixel assertions on committed rasters (8-bit RGB or RGBA, non-interlaced); lives outside test/ so node --test does not collect it as a test file.
+// A minimal PNG reader for the tests, of committed rasters and of the painter's small pictures (8-bit RGB or RGBA, non-interlaced); lives outside test/ so node --test does not collect it as a test file.
 
 import { crc32, inflateSync } from "node:zlib";
 
diff --git a/test/render/marsh-tufts.test.ts b/test/render/marsh-tufts.test.ts
index fd693fac..33dac6c2 100644
--- a/test/render/marsh-tufts.test.ts
+++ b/test/render/marsh-tufts.test.ts
@@ -2,6 +2,7 @@ import { test } from "node:test";
 import assert from "node:assert/strict";
 import { glyphsLayer, marshTufts } from "../../src/render/layers/glyphs.ts";
 import { layOut } from "../../src/render/map-renderer.ts";
+import { pictureSource } from "../../src/render/picture.ts";
 import type { StyleName } from "../../src/render/style.ts";
 import { renderSvg } from "../../src/render/svg.ts";
 import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
@@ -45,3 +46,13 @@ test("a style that draws no glyphs of its own hands over the same tufts (Issue #
   assert.equal(glyphsLayer(sheetOf(whole, "nautical").ctx, []), null, "nautical draws glyphs, so this reads nothing");
   assert.deepEqual(handedOver(whole, "nautical"), engraved(whole));
 });
+
+test("the names the painter's tufts keep off are brought to the 1500 sheet's units, on a sheet of any width (Issue #1641)", () => {
+  const reedsAt = (widthPx: number, named = true) => {
+    const { ctx, labelled } = layOut(closeUp, { style: "antique", widthPx });
+    return pictureSource(ctx, named ? labelled.nameBoxes : []).reeds;
+  };
+  const ruled = reedsAt(1500);
+  assert.ok(ruled.length < reedsAt(1500, false).length, "no name keeps a tuft away, so their units go unread");
+  for (const widthPx of [900, 2000, 3000]) assert.deepEqual(reedsAt(widthPx), ruled, `${widthPx} wide`);
+});
diff --git a/test/render/paint/reeds.test.ts b/test/render/paint/reeds.test.ts
index fb01a0fb..0c8bb83f 100644
--- a/test/render/paint/reeds.test.ts
+++ b/test/render/paint/reeds.test.ts
@@ -6,7 +6,7 @@ import { TEST_LOOK } from "../../../test-support/paint-look.ts";
 import { readingOf } from "../../../test-support/paint-sheets.ts";
 
 const SCALE = 0.75;
-/** Two dots, in sheet units: a dab is never under two thirds of a dot across, so a small picture's paint runs that far past the drawing. */
+/** Two dots, in sheet units: even the smallest dab reaches 1.12 dots from its middle, so a small picture's paint runs past the drawing. */
 const EDGE = 2 / SCALE;
 /** The furthest a clump of size 1 is drawn from its foot, out of its own numbers: wet ground 1.5 * 5.4 + 1.9 to a side, a head 9 above, wet ground 3 below. 2026-12-31, 4,067 clumps of charts 1 to 61: 8.9, 8.4 and 1.3 at most. */
 const REACH = { side: 10, above: 9, below: 3 };
```

`node --test --test-timeout=300000 test/render/marsh-tufts.test.ts "test/render/paint/*.test.ts"` is green with no pin edited.

> #1641 The units of the names the reeds keep off are tested, and comments put right
>
> An engraved close-up hands the painter the same reeds at 900, 1500, 2000 and 3000 wide, which it does not when its names stay in the sheet's own units. Two comments said a false thing and are put right, six said what a test or a signature says and are gone, and one constant was written twice.

## The mutations

Write this to `out/1641-pr3-evidence/open.ts` and run `node out/1641-pr3-evidence/open.ts` with everything committed. It ends `every mutation went red where it is named`, 13 of 13 in the planner's run. It carries R1 and R3 of the plan's list again, because the new test goes red under both.

```ts
// Runs each mutation of the revision handbook/plans/1600/1641/1641-pr3-r2-plan.md alone, from the repo root, and says which tests went red. Every file is put back from memory after each one; commit first all the same.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
type Row = { id: string; file: string; find: string; put: string; run: string[]; reds: string[] };
const PNG = "test/render/paint/clear-png.test.ts", MARKS = "test/render/paint/mark-pictures.test.ts", TUFTS = "test/render/marsh-tufts.test.ts", TOUR = "test/render/voyage-tour.test.ts", CARD = "test/render/og-stamp.test.ts", ROOM = "test/render/close-up-name-room.test.ts";
const COMES_OUT = "every byte that goes into a small picture", PINNED = "the small pictures are the same on every machine", BOXES = "each mark's box is the ruled one", HANDED = "the painter is handed every marsh tuft", NO_GLYPHS = "a style that draws no glyphs", UNITS = "the names the painter's tufts keep off", TWINS = "two places on one spot", STAMPED = "stampPng writes one tEXt chunk", SHIPPED = "src/static/og.png carries exactly one";
const PIC = "src/render/picture.ts", GLYPHS = "src/render/layers/glyphs.ts", CLEAR = "src/render/paint/clear-png.ts", STAMP = "src/render/og-stamp.ts", VOYAGE = "src/render/voyage-tour.ts", SHAPES = "src/render/geometry.ts";
const ROWS: Row[] = [
  { id: "U1 the names reach the tufts in the sheet's own units", file: PIC, find: "proj: painted }, clearings)", put: "proj: painted }, names)", run: [TUFTS], reds: [UNITS] },
  { id: "U2 no name reaches the tufts", file: PIC, find: "proj: painted }, clearings)", put: "proj: painted }, [])", run: [TUFTS], reds: [UNITS] },
  { id: "U3 a name's place is brought to the 1500 sheet and its size is not", file: PIC, find: "w: b.w / k, h: b.h / k", put: "w: b.w, h: b.h", run: [TUFTS], reds: [UNITS] },
  { id: "U4 the tufts are set out on the sheet's own map", file: PIC, find: "marshTufts({ ...ctx, proj: painted }, clearings)", put: "marshTufts(ctx, names)", run: [TUFTS], reds: [UNITS] },
  { id: "R1 the dunes are handed over", file: GLYPHS, find: 'm.kind === "marsh"', put: 'm.kind === "dune"', run: [TUFTS], reds: [HANDED, NO_GLYPHS, UNITS] },
  { id: "R3 the tufts keep off no name on a close-up", file: GLYPHS, find: "return glyphMarks(ctx, names)\n    .filter(", put: "return glyphMarks(ctx, [])\n    .filter(", run: [TUFTS], reds: [HANDED, UNITS] },
  { id: "V1 the tour's outer ring is made in the order the places come in", file: VOYAGE, find: "convexHull(numbered)", put: "convexHull(points)", run: [TOUR], reds: [TWINS] },
  { id: "V2 of two places on one spot the higher number goes first", file: VOYAGE, find: "a.idx - b.idx);\n  const cycle", put: "b.idx - a.idx);\n  const cycle", run: [TOUR], reds: [TWINS] },
  { id: "K1 a chunk's check sum is left unturned", file: CLEAR, find: "return ~c;", put: "return c;", run: [PNG, CARD], reds: [COMES_OUT, STAMPED] },
  { id: "K2 a chunk's length counts its name", file: CLEAR, find: "four(data.length)", put: "four(body.length)", run: [PNG, CARD], reds: [COMES_OUT, STAMPED] },
  { id: "K3 the card's stamp has no zero after its keyword", file: STAMP, find: "${OG_STAMP_KEYWORD}\\0${stamp}", put: "${OG_STAMP_KEYWORD}${stamp}", run: [CARD], reds: [STAMPED] },
  { id: "K4 the card's stamp is written under another name", file: STAMP, find: 'Buffer.from("tEXt", "latin1")]', put: 'Buffer.from("zTXt", "latin1")]', run: [CARD], reds: [STAMPED] },
  { id: "G1 a box is as wide as its right edge is far out", file: SHAPES, find: "w: right - left,", put: "w: right,", run: [MARKS, ROOM], reds: ["*"] },
];
const only = process.argv.slice(2);
let faults = 0;
for (const row of ROWS.filter((r) => only.length === 0 || only.includes(r.id.split(" ")[0]!))) {
  const was = readFileSync(row.file, "utf8");
  if (was.split(row.find).length !== 2) { console.log(`NOT APPLIED ${row.id}`); faults++; continue; }
  let out = "";
  try {
    writeFileSync(row.file, was.replace(row.find, () => row.put));
    const r = spawnSync("node", ["--test", "--test-timeout=300000", ...row.run], { encoding: "utf8", maxBuffer: 1 << 28 });
    out = r.stdout + r.stderr;
  } finally { writeFileSync(row.file, was); }
  const red = [...new Set([...out.split("✖ failing tests:")[0]!.matchAll(/^✖ (.+?) \([\d.]+ms\)/gm)].map((m) => m[1]!))];
  const missing = row.reds.filter((name) => (name === "*" ? red.length === 0 : !red.some((r) => r.startsWith(name))));
  const extra = row.reds.includes("*") ? [] : red.filter((r) => !row.reds.some((name) => r.startsWith(name)));
  if (missing.length + extra.length > 0) faults++;
  console.log(`${missing.length + extra.length === 0 ? "BITES" : "LOOK"} ${row.id}\n    red: ${red.map((r) => r.slice(0, 70)).join(" | ") || "none"}${missing.length ? `\n    missing: ${missing.join(" | ")}` : ""}${extra.length ? `\n    not named: ${extra.map((r) => r.slice(0, 70)).join(" | ")}` : ""}`);
  const why = /^\s+(?:AssertionError|Error|TypeError|RangeError)[^\n]*(?:\n(?!\s+at )[^\n]*){0,3}/m.exec(out.split("✖ failing tests:")[1] ?? "")?.[0] ?? "";
  console.log(why.split("\n").slice(0, 3).map((l) => `      ${l.trim().slice(0, 170)}`).join("\n"));
}
console.log(faults === 0 ? "every mutation went red where it is named" : `${faults} rows to look at`);
```

## Evidence

Run these at the new head and quote what they print. What the planner's run printed, over the same four patches, stands beside each.

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`. All clean, `tests 4559`, `pass 4559`, `fail 0`: main's 4547, the ten this pull request had, and two.
2. `node out/1641-pr3-evidence/open.ts`: 13 of 13.
3. `node out/1641-pr3-evidence/close.ts`: 22 of 22.
4. `node out/1641-pr3-evidence/mutate.ts W1 W2 W3 W4 W5 P1 P2 P3 F1 F2 B1 B2 N1 N2 R2 R4 R5 R6 H1 X1 X2 X3 X4`: 23 of 23. The other two of its 25, R1 and R3, are in `open.ts` with the new test named. Run bare it says `2 rows to look at`, those two.
5. `npm run build`, then `VELLUM_E2E_SUITES=render,room-voyage-route npm run test:e2e`: `ALL PASS  (35/35)`. The tour is in the site's bundle, which is why these two are run again.
6. `node out/1641-pr3-evidence/bytes.ts . > out/1641-pr3-evidence/r2.txt`, then `shasum -a 256 out/1641-pr3-evidence/r2.txt`: 244 lines, `4c23b13e0988b0d0e544f0f7b0f4a373f403e43bbf855edded307c7ed9d9ee61`, as on main.
7. The three painted sheets, `node src/cli/main.ts chart --seed 42 --style painted --legend --arms --beasts --out <file>`, the same with `--seed 47`, and the first again with `--theme climate`: the three hashes the body has.
8. The committed card, stamped again with its own stamp, is itself to the byte. This prints `true`:

```
node --input-type=module -e 'import { readFileSync } from "node:fs"; const { readStamps, stampPng } = await import(process.cwd() + "/src/render/og-stamp.ts"); const card = readFileSync("src/static/og.png"); console.log(stampPng(card, readStamps(card)[0]).equals(card));'
```

9. `git diff --stat ffe75d37 -- src/static` prints nothing, and `git diff --stat ffe75d37 -- test/render/paint` names `test/render/paint/reeds.test.ts` alone, one line each way.

**No browser check is added or made longer.** No chart moves, so no regen is owed.

## What the three spent rounds mean

- **`vellum-guard-prover`: spent at `7f99986b`.** You prove what changed since by the three scripts, and the body names it as proven by the implementing session only.
- **`vellum-plate-reader`: spent at `7f99986b`.** Nothing that is drawn changes, which evidence 6 and 7 show, so there is nothing to measure.
- **`vellum-pr-skeptic`: spent at `ffe75d37`.** It does not see these four commits. Whoever merges reads them first (`handbook/specs/orchestration.md`, Merging), so your final report names each of them, and says what became of each of the review's findings.

## For the pull request body

Edit the live body in these places and leave the rest. `<new>` is the new head and `<14>` is commit 14, each in eight characters. `<calls>` is the link of the comment you post first.

**1. The opening.** "built from `handbook/plans/1600/1641/1641-pr3-plan.md` and its revision `handbook/plans/1600/1641/1641-pr3-r1-plan.md`" becomes "built from `handbook/plans/1600/1641/1641-pr3-plan.md` and its two revisions, `handbook/plans/1600/1641/1641-pr3-r1-plan.md` and `handbook/plans/1600/1641/1641-pr3-r2-plan.md`".

**2. The lists of changes.** "**What the revision changes**" becomes "**What the first revision changes**". After its four points:

> **What the second revision changes**, after the cold review (no map, no picture, no pin and no voyage moves):

and under it the six numbered points at the head of this file.

**3. The paragraph "Provisional until Alex has seen the finished maps"** becomes:

> **Provisional until Alex has seen the finished maps:** calls 1 to 12 in the comments under Rulings, and his ruling that the land is the same at every size. He said so of calls 1 to 10, which were in front of him (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123). Calls 11 and 12 came after, and are left open to him in the same way. Calls 13 to 21 are about measurements, tests and code, and not about a look.

**4. Under "For the pull requests after this one"**, the sentence "A mark's box from `markPicture` is wider than that by its shade." becomes:

> A mark's box from `markPicture` is larger than that by 3.2 times the growth on each side, rounded to whole dots. The shade of a capital, a realm seat and a town runs past it to the east and is cut there, as in the round: at most 18 of 255 strong where it ends.

The sentence "`pictureSource` already hands `marshTufts` the names in the 1500 sheet's units, and the test of that is pull request 5's." becomes:

> `pictureSource` already hands `marshTufts` the names in the 1500 sheet's units, and `test/render/marsh-tufts.test.ts` holds that on an engraved close-up, where tufts keep off names today.

And one line is added to that list, as its first:

> - Pull request 4: its `vellum-guard-prover` round runs P1 first, the changed byte of packing in `src/render/paint/deflate.ts`, against `test/render/paint/mark-pictures.test.ts`. Issue #1641 asks the prover to run it, and this pull request's round did not.

**5. Guards.** Four rows are added. Paste each red line from your own run.

| assertion | mutation that reds it | red line (pasted) |
|---|---|---|
| the names the painter's tufts keep off are brought to the 1500 sheet's units (`test/render/marsh-tufts.test.ts`) | U1, the names reach the tufts in the sheet's own units (and U2, U3, U4) | `900 wide` |
| two places on one spot are visited lower number first, whatever order the input comes in (`test/render/voyage-tour.test.ts`) | V1, the tour's outer ring is made in the order the places come in (and V2) | `in reverse` |
| the preview card's stamp is a whole part of a PNG, now written by the small pictures' `chunk` (`test/render/og-stamp.test.ts`, unchanged) | K1, a chunk's check sum is left unturned (and K2, K3, K4) | `Error: vellum-card chunk CRC mismatch` |
| the box round points, now one function (`test/render/close-up-name-room.test.ts`, and the small pictures' pins) | G1, a box is as wide as its right edge is far out | `The Chiefdom of Rekekoa (chart 42, P6 band 5) is drawn inside the map` |

The paragraph under the table that starts "The plan's 25 mutations and the revision's 22" becomes:

> At `<new>` the plan's list, the first revision's and the second's were run, each row alone: 23, 22 and 13 rows, two of the plan's 25 being in the second revision's. Each went red where it is named (`every mutation went red where it is named`, from all three). The three scripts are printed whole in the plans. The mutation in the row on paint outside the box is my own, and was run at `ffe75d37`. One change is known to go unseen: a picture laid less than 0.04 of a unit off its place.
>
> **P1 is the mutation Issue #1641 asks `vellum-guard-prover` to run first, and the prover has not run it.** This session has, at `7f99986b`, `ffe75d37` and `<new>`, and it went red each time. The prover's one round here is spent, so pull request 4's runs it, and that box of the issue stays open until then.

To the paragraph that starts "The failing tests came first" add at its end:

> At commit 12 one red, `in reverse`. The names' units were right already, so the red of their test is the mutation's.

**6. Ran.** The line that starts "On this Mac under Node" becomes "On this Mac under Node `<node --version>`, all at `<new>`, since the last four commits change `src/`.", and in each line of the list and in the paragraph on the painted sheets the commit becomes `<new>` and the figures are your own from Evidence. The unit line ends "which is main's 4547 at `68a1cd75` and twelve". The note that N1 and N2 did not run locally stays. One line is added:

> - The committed preview card, stamped again with its own stamp, is the same file to the byte.

**7. Records.** The three lines become:

> - vellum-guard-prover: one round at `7f99986b`, https://github.com/ahl-gram/Vellum/pull/1646#issuecomment-8270936246: seven mutations of its own, two bit, two went red elsewhere than it named and three went unseen. The three are closed in `ffe75d37`. It did not run P1, which Issue #1641 asks it to run first: owed by pull request 4's round. Guards changed or added after its round, proven by the implementing session only: the size and the place of a small picture's box, the furthest match, no reeds under any theme, the units of the names the reeds keep off, two places on one spot, and the two functions folded in `<14>`
> - vellum-plate-reader: one round at `7f99986b`, https://github.com/ahl-gram/Vellum/pull/1646#issuecomment-8270936246. Its three points on the reeds are calls 11 to 13. Its still judge found today's default style the same to the byte. Presentation fixes after its round: none
> - vellum-pr-skeptic: one round at `ffe75d37`, relayed to the dispatching session 2026-12-31; its verdict: **Blocking: yes**, a copy (`chunk` in `src/render/paint/clear-png.ts` and in `src/render/og-stamp.ts`). Cleared in `<14>`: the two are one function. The planner found a second (`boxOf` and a test's `boundsOf`), folded in the same commit. Its other findings, on the tour, the names' units and two comments, are fixed here, and the one on P1 is answered above. It has not seen the four commits after `ffe75d37`. Not fixed here: P1 by the prover, as above; NITs left: none

**8. Rulings.** `<calls>` is added to the first line, and the second becomes:

> - open decisions still Alex's: none on this plan. Calls 1 to 12 are provisional until he has seen the finished maps, as said above.

**9. The closing lines** carry the version you read from `claude --version` at the edit.

Then `gh pr view 1646 --json closingIssuesReferences` must still come back empty.

## The comment you post on Issue #1641, before you edit the body

With the day you post it as the date:

> **2026-12-31. Pull request 3: seven calls more, after its cold review**
>
> These follow https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8270908295 and come from `handbook/plans/1600/1641/1641-pr3-r2-plan.md` on branch `feat/1641-small-pictures`. The fourteen calls before them stand. The figures are the planner's.

and under it calls 15 to 21 as they stand below, and then:

> None of these is about a look. Three sentences of the archived plans are put right by them. The plan said that `src/render/og-stamp.ts` is left alone, and it changes (call 15). It said of the hull that moved, "No behaviour changes", which was true of every chart and false of the function (call 17). And it said that no test here can see which units the names are in, and that pull request 5 owes that test. One can, and it is here (call 18).

## Calls made

Calls 1 to 14 stand. New:

15. **One function puts a part of a PNG together**, `chunk` in `src/render/paint/clear-png.ts`, and the preview card's stamp is written with it. The cold review found the two to be copies, and they were. The shared one is the painter's, since the painter may use nothing of Node's. Rule: a confirmed copy is folded in the pull request that makes it (`handbook/specs/development-workflow.md`, step 15).
16. **A second copy is folded with it.** `boxOf` moves to `src/render/geometry.ts`, and `test/render/close-up-name-room.test.ts` uses it in place of its own `boundsOf`. Neither the hunt nor the review named the pair: both functions are too short for the hunt. Same rule, which does not ask who finds a copy.
17. **The tour puts its places in number order itself**, before it draws the ring round them. So two places on one spot are visited lower number first, as on main, whatever order they come in. The ring is not given that rule, since it is drawn round a painted mark's corners too, and they have no number. Rule: a helper that is shared keeps only what both its readers have.
18. **The units of the names the reeds keep off are tested here**, on an engraved close-up of chart 42, and pull request 5 no longer owes that test. What pull request 5 still owes is the rule that keeps reeds off names on a whole map. Rule: a gap a test can close in the pull request that opens it is closed there.
19. **P1 is run by the prover in pull request 4's round, as its first row.** Issue #1641 asks that `vellum-guard-prover` be the first to run the red that proves each pull request. For this one that is a small picture with one byte of its packing changed. The plan handed it over as already tried, so the prover did not run it, and the prover has one round on a pull request. The implementing session has run it, and it goes red. The box on the issue stays open until pull request 4's prover has run it: `[0x78, 0x01,` to `[0x78, 0x5e,` in `src/render/paint/deflate.ts`, which must red "the small pictures are the same on every machine" in `test/render/paint/mark-pictures.test.ts`. Rule: one round each (`handbook/specs/development-workflow.md`, step 15).
20. **The room round a mark stays 3.2, and the end of a large mark's shade stays cut.** That is the round's own number. A capital's shade is still up to 18 of 255 strong where the picture ends on its east side, which is a step of up to 12.1 levels of 255 on the plain colour of any ground but snow, and up to 15.5 on lit snow. Rule: build what he saw (`handbook/specs/conventions.md`, The fidelity rule). To be shown to Alex with the finished maps.
21. **Every small point of the review is fixed and none is left.** Six comments go, because a test or a signature says the same, and two are put right. Rule: a small point is fixed where it is cheap (`handbook/specs/development-workflow.md`, step 15).

## Rosters and doctrine

- `handbook/specs/rulebook.md`, the entry on the painter's byte pins. "Nothing outside those two knows how a picture is packed." becomes "The rest of the painter knows nothing of how a picture is packed. Outside it, `stampPng` in `src/render/og-stamp.ts` writes the preview card's stamp with the second's own `chunk` (`src/render/paint/clear-png.ts`), so a part of a PNG is put together in one place." Commit 14 carries it.
- `handbook/specs/chart-dress.md` says that a painted sheet of any width has the 1500 sheet's reeds. It stays true, since on a whole map the reeds keep off no name: charts 1 to 500 at 900, 2000 and 3000 wide differ on none. Pull request 5 changes that rule and then that sentence.
- No list is joined. No new test file, so `scripts/ci/unit-shards.ts` has nothing to learn.
- `handbook/errata/`: no row. All that was found is fixed here or is a call.
- The roadmap and the issue's boxes are not yours. Tick none.

## To show Alex with the finished maps

For the session that holds that sitting, beside what the first revision lists: **the east side of a capital on snow and on grass**, at full size, where its shade ends on a straight edge (call 20). There is no still of it yet, since no map shows a mark until pull request 5.

## Stop conditions

Hand back, and do not adapt, where any of these happens.

- The branch's head on GitHub is not `ffe75d373f797cbfe696420f22da38724b2347ca` at the start, or a patch does not apply.
- Commit 12's red is not one red on `in reverse`, or a later commit's named tests are not green.
- A row of `out/1641-pr3-evidence/open.ts` or of `out/1641-pr3-evidence/close.ts`, or one of the 23 rows of `out/1641-pr3-evidence/mutate.ts` named in Evidence, is not red where it is named, or reds a test it does not name.
- `npm test` has a red, or a total other than 4559.
- A pin, one of the 244 sheets, one of the three painted sheets' hashes or the committed card would have to move.
- Any file but those in the Files table has to change.
- GitHub shows the pull request in conflict with `main`.
- CI goes red at the new head on a check the change can reach. A check that `handbook/specs/settle-doctrine.md` calls a flake is handled as that spec says.

**Comments on Issue #1641 newer than the count above that are no hand-back:** one that opens `Plan archive, not a ruling:`, your own, and one headed `Pull request 2:` after its date. Any other is, as your definition says.

The stop conditions of the plan and of its first revision were for the commits already made, and are met.
