# Issue #1641, pull request 3 of 5: the small pictures

**The first revision of this plan, finished before anything was built to it.** So it keeps the plan's name (`handbook/specs/development-workflow.md`, step 8). The plan it replaces has sha256 `0bb0247ae39f12b1bdbe9ad683584706da4a24fd74edf2f91280627e8e178377` and stands archived on Issue #1641 in three comments, from https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8264129402. This one is whole: you need nothing of that one. What changed, which the pull request body carries:

1. **It is built over pull request 1 as that one's own revision left it, and starts once that one has merged.** The first plan let the two be built side by side.
2. **A sheet of any width has the reeds of the 1500 one.** Call 9 said each sheet has the reeds of its own width, as the land under them had. Alex has since ruled that a painted map keeps the same mountains at every size, and the land no longer changes with the width.
3. **The test of the wire is another one.** It reads four widths, 900 among them, and a chart whose tufts differ from one width to the next. Its mutations are four and were three.
4. **Patches 9 and 10 are cut again, and patch 6 gains one line**, so that the types hold at every commit. Patches 1 to 5, 7 and 8 are the first plan's to the byte.
5. **Evidence 5 names one browser suite more**, `render`, since the marks of today's maps are now drawn through `glyphMarks`.

**Planned at:** `origin/main` `5a6aa821362fac6a88d19b1f5c014baced860c8b`, and pull request 1's branch `feat/1641-painted-style-and-paint` at `4419a626a2518b974d40dd9e542933c3caf6f421`. That head is `feb2efe43424cbf4d89dc662ca2462f26249f025` with the two patches of `handbook/plans/1600/1641/1641-r1-plan.md`, file for file. Issue #1641: 12 comments shown, 0 withheld. The newest two are pull request 1's record, https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8266674317, which says what this plan already builds on, and the first ruling below. The change was built whole over that head in the planner's tree, the ten patches below in order with `git apply`. Each step was checked by format, types, lint and the tests it names, and the whole unit suite passed at the end.

**Rulings:** two are new since the first plan. **Every call on this sub is provisional until Alex has seen the finished maps, and the build goes on as planned** (Alex, 2026-12-31, https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123). He was shown call 9 as it now reads and has neither overruled nor confirmed any of the ten. The other is why call 9 changed: **a painted map keeps the same mountains at every size** (Alex, 2026-12-31, https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8266453187), provisional until he has used the build. Nothing was asked on this plan. The others it is built to are his too and already on the issues: Issue #1616 comments 8238075017 and 8252656200 (rulings 1 to 26), and Issue #1611 comments 8257315520 (the house writes its own small pictures and takes no library) and 8261095187 (the capital's and each realm seat's flag in its realm's colour). Issue #1641 comment 8263347827, on road edges, touches nothing here.

**Recon:** no new run of `vellum-spec-recon`. The one of 2026-12-31 at `0596f67c` stands: `git diff --stat 0596f67c 5a6aa821 -- src test test-support` prints one file, `test/e2e/stage-waits.test.ts`, which nothing here names, and `origin/main` has not moved since. What the first plan claims was checked again by building it over pull request 1's branch and running it.

**Open decisions:** none

## What it stands on

**Pull request 1 has to be on main first.** It brings the painted style and `pictureSource` in `src/render/picture.ts`, which is the engine's one call to the painter, and the reeds reach a map through that function. Before anything else run `git fetch origin`, then `git ls-tree origin/main -- src/render/picture.ts`. Where that prints nothing, report that you are waiting on pull request 1 of Issue #1641, and stop. That is a wait and not a hand-back. Where it prints a line, your branch starts from that `origin/main`. Run `git rev-parse origin/main:src` as well and keep what it prints, which Evidence 3 asks for.

**Three files are in both pull requests.** Pull request 1 is PR #1645, and this plan was cut over the three as they stood on its branch at the head above:

| File | Pull request 1 | This one | `git hash-object` there |
|---|---|---|---|
| `src/render/picture.ts` | creates it | the reeds in `pictureSource` | `101d033653342aca4c03bd12dbd486708b3a9d91` |
| `test/render/painted-sheet.test.ts` | creates it | one test more | `6167f8732d31dee27a414bbf34a2506cbd84e0e6` |
| `handbook/specs/chart-dress.md` | several paragraphs | "reeds" in two of them, and one sentence | `62cf2efba7738d4ee3122787c0572735abf4d5ed` |

- **The first two are not on main at `5a6aa821`**, so your check before the first commit shows them as new. That is no hand-back.
- **Pull request 1 had a small second revision in hand when this plan was finished**, after its cold review. The dispatcher expected it to change the mountains test in `test/render/painted-sheet.test.ts`, the list of styles in `test/society/renames.test.ts`, and test titles in `test/site/chart-drawer.test.ts` and `test/site/built-pages.test.ts`. So the second blob on main is most likely another than the table's. `9.patch` has one hunk there, at the end of the file and after the close-up test, clear of the mountains test. The other three files are not touched here.
- **Where `git ls-tree origin/main -- <file>` prints another blob than the table's**, pull request 1 changed that file at its review. That is no hand-back either, as long as `6.patch`, `9.patch` and `10.patch` apply to the first two and every step's reds and greens read as printed. Where one of these fails, hand back.
- **Where `10.patch` fails on `handbook/specs/chart-dress.md` alone**, look for the sentences it takes out. Where each still stands there word for word, line breaks aside, apply the patch with `--exclude=handbook/specs/chart-dress.md` and put its sentences in their place by hand. Where one does not, hand back.

Nothing else is shared. `src/render/painted-style.ts`, `src/render/style.ts` and `src/render/data-uri.ts` are not touched here. In `handbook/plans/1600/1641/` this one adds a file of its own beside pull request 1's.

**Two kinds of comment on Issue #1641 newer than the count above are no hand-back:** one that opens `Plan archive, not a ruling:`, for this plan or for pull request 1's second revision, and one that is pull request 1's own record of its calls, headed `Pull request 1:` after its date. Any other is, as your definition says.

## What this pull request is

Three things the painted map needs and does not have:

1. **A writer of small pictures with a clear ground**, in our own code, so that a castle can lie over a road and the land show round it.
2. **The eight kinds of place, painted**: capital, realm seat, town, village, hamlet, farmstead, mill and ruin, each as one small mark for the whole map and again house by house for a close-up from the third on. A capital and a realm seat fly their realm's colour.
3. **Reeds in the marsh**, painted into the land wherever today's map draws a marsh tuft, and the same ones at every size.

After it `node src/cli/main.ts chart --style painted` shows the reeds. No map shows a mark yet, and today's four styles do not change by one byte.

**This pull request closes no issue.** In the body, the line where the closing line goes reads `Issue: #1641, stays open because more of its pull requests follow`, with no closing word anywhere beside the number, and `gh pr view <N> --json closingIssuesReferences` must come back empty.

## For the builder

**Your text.** No em-dash in an issue, a pull request, a comment on either, a commit message or the repo's markdown.

**Cite a file by its full path from the repo root, never by its bare name**, in every markdown file and every comment you write. `test/repo/prose-paths.test.ts` goes red on tracked markdown that cites a bare name two tracked files share, and `src/render/paint/reeds.ts` is such a file: `design/the-painted-chart-second-round/second-sitting/mock/reeds.ts` has the same name.

**Attribution.** Every commit ends with the three lines `CLAUDE.md` (Process) gives, the last being `Agent-Session: https://claude.ai/code/session_01DktzEuri9Bf1cWWGZ6yQDf`, and with no `Co-Authored-By` or `Claude-Session` line. The pull request body ends with that section's three-line slip and the same session.

**Branch.** `feat/1641-small-pictures`. **Pull request title.** `#1641 The marks as small pictures on a clear ground, and reeds in the marsh, part 3 of 5`.

**The patches.** Each commit below prints its whole change as a patch. The same ten stand in `/private/tmp/claude-501/s/717319452203/scratchpad/1641-pr3-r1-patches/`, `1.patch` to `10.patch`, and this plan is enough by itself where that folder is gone. Leave the folder `1641-pr3-patches` beside it alone: it is the first plan's, and its ninth and tenth do not apply. Apply one with `git apply --whitespace=error <patch>`, look at what it did, run what the step names, then commit.

**One suite at a time**, and none while another lane's is running. Bound a run of test files with `NODE_OPTIONS=--max-old-space-size=2048` and `--test-timeout=600000`.

## Specs

- `handbook/specs/rulebook.md`: "Painter byte pins", which commit 8 rewords, and the golden and committed-chart discipline.
- `handbook/specs/chart-dress.md`: the paragraphs opening "A painted sheet is one picture with lines over it", "A painted sheet is drawn in two parts" and "A painted sheet of any width has the 1500 sheet's mountains and hills".
- `handbook/specs/engine-invariants.md`: "Identity versus view", before commit 3, and the paragraph opening "Never re-derive the grid from a surface's own output size", before commit 9.
- `handbook/specs/conventions.md`: "The fidelity rule", which calls 1 and 9 rest on, and how a spec and a comment are written.
- `handbook/specs/check-placement.md`: "The unit suite". No browser check is planned: everything here is a pure function of its arguments.
- `vellum-footguns` Gate 1 before the tests, Gate 6 before commits 3 and 10, Gate 5 before the push and the pull request.
- The round it is held to: `design/the-painted-chart-second-round/README.md`, `design/the-painted-chart-second-round/second-sitting/mock/places.ts`, `design/the-painted-chart-second-round/second-sitting/mock/solids.ts`, `design/the-painted-chart-second-round/second-sitting/mock/brush.ts` and `design/the-painted-chart-second-round/second-sitting/mock/reeds.ts`.

## The design

### The writer

`encodeClear` in `src/render/paint/clear-png.ts` writes a PNG: eight bits each of red, green, blue and clearness, one block, no table of its own. `zlibOf` in `src/render/paint/deflate.ts` packs it with matches as far back as the format allows. Whole-number arithmetic only, and no built-in the painter does not already read, so `PAINT_GLOBALS` in `scripts/lint/paint-bounds.ts` stays as it is.

`makeClearCanvas` in `src/render/paint/clear-canvas.ts` is the painter's own canvas with its cover kept beside it. `makeCanvas` is not changed, so the land's pins cannot move by it.

It costs weight against a full packer. Over all eight kinds in three looks at ten sizes its packing is 1.20 times what Node's makes of the same rows, 1.23 at worst. A whole map's set, for the places alone at 4 dots a unit:

| Chart | Places | Pictures | Bytes | As written into a sheet |
|---|---|---|---|---|
| 42 and 34 | 26 | 6 | 69,906 | 93,208 |
| 47 | 26 | 5 | 56,005 | 74,676 |
| 61 and 119 | 26 | 7 | 83,766 | 111,688 |

Charts that wear the same kinds and colours carry the same bytes, which is the point. A set takes a quarter of a second or less.

### The marks

`markPicture` in `src/render/paint/mark-picture.ts` is their one door. It is handed the look, the kind, the growth, the fineness in dots, and a realm's colour for the two kinds that fly one. It is handed **no chart number and no place**, so a mark can be painted once and laid wherever it stands. It returns the picture and the box to lay it in, from the settlement's own point and in units of a 1500 sheet.

The type refuses a colour on a kind that flies none, and a capital or a seat without one. Every capital of charts 1 to 61 has a realm, so nothing needs a flag with no colour.

`MARK_BOX` in `src/render/paint/mark-parts.ts` is what a name keeps out of at a growth of 1. It is worked out from the drawings and equals the round's own table, which every name on the ruled sheets was placed round.

### The reeds

The engine shakes every mark of the land out of one stream, mountains first and marsh near the end, so a tuft's place cannot be had alone. `glyphMarks` in `src/render/layers/glyphs.ts` now holds the whole list, `glyphsLayer` draws it where the style has glyphs, and `marshTufts` hands over the marsh's part of it whether the style draws glyphs or not. Every row of today's four styles stays the same to the byte.

`readSheet` takes the tufts and rounds them to what the engine prints: a tenth of a unit for a place, a hundredth for a size. The round's own pictures were painted from those printed numbers, and with a finer step the land differed from them by up to 25 levels of 255.

The painter lays them last, over the trees and before the light goes on.

**A sheet of any width has the 1500 sheet's reeds.** The picture is the 1500 sheet's at every width, and pull request 1 lays it on a wider or a narrower one by the map inside the margin. So `pictureSource` asks `marshTufts` for the tufts as the 1500 sheet sets them, by handing it that sheet's projection in place of the sheet's own. Over charts 1 to 61, at 900, 1500, 2400, 3000, 3300 and 4200 across, the painter is handed the 4,067 clumps of the antique sheet 1500 wide, to the last digit.

The names go to `marshTufts` in the 1500 sheet's units, as the painter has them. On a whole map they do nothing, since only a close-up's marks keep off names (`marksClearOf` in `src/render/layers/glyph-clearance.ts`), and a painted close-up is refused. So no test here can see which units they are in, and pull request 5, which makes the reeds keep off names on a whole map, owes that test.

### What was compared with the pictures Alex ruled from

By the planner, with the round's own mock run in a copy:

- **The marks:** all eight kinds at nine sizes, 72 pictures, laid on a land colour. The worst dot differs by 0.56 of one level in 255, and none of 2,242,575 values by more than 0.75. Sizes and boxes are equal.
- **The reeds:** the painted land of charts 42, 61, 47 and 34 and the close-up of 34, in the deep look. 0 of 11,724,750 values differ on each.

The pins in commits 4 and 6 were taken from that same code, so a green pin carries the comparison. Copy these two lines into a comment on the pull request, since `out/` is not kept.

### Rejected, so you do not reach for them

- **A library, or Node's own packer.** Ruled out by Alex, and Node's packer is not in a browser. `src/render/og-stamp.ts` writes PNG pieces with Node's for a file made at build time, and is left alone.
- **All five of the format's row filters.** Three came out lighter over the marks, 62,239 bytes against 63,172, and are less code.
- **Codes of the picture's own.** They would save about a fifth and cost a table builder.
- **Drawing a mark into the land's picture.** The roads and the coast would cross it, and the chronicle hides towns as the years run.
- **An `image` element or a sheet's once-written copy here.** That is pull request 5's, and nothing here would call it.
- **Tufts picked by a second stream.** They would stand where today's map has none.
- **Each sheet's own tufts, brought to the 1500 sheet as the coast is**, which was the first plan's call 9. The engine draws a tuft's size out of one stream, after the mountains, hills and trees it kept. At another width it may keep one more or fewer of those, and then every tuft after it has another size. So the reeds would change with the size, under a ruling that the land does not. Over charts 1 to 61, a poster would have 3 of the 4,067 clumps out of place, 6 new ones and 532 at another size, by up to a quarter. The small proof would have 4 out of place and 233 at another size.

## Files

No code file ends over 400 lines, and `handbook/specs/rulebook.md`, which is over it today, is a spec. The longest are `test/render/painted-sheet.test.ts`, 339, and `src/render/paint/mark-solids.ts`, 273.

| Commit | File | What changes |
|---|---|---|
| 1 | `handbook/plans/1600/1641/1641-pr3-plan.md` | created: this plan |
| 1, 2 | `src/render/paint/clear-png.ts` | created: `type ClearPicture = { w: number; h: number; rgba: Uint8Array }` (all read-only), `encodeClear(picture: ClearPicture): Uint8Array`; a stub in commit 1 |
| 1 | `test-support/png-decode.ts` | `DecodedPng` gains `bytes: Uint8Array` and `channels: number`, and a damaged chunk is refused |
| 1 | `test/render/paint/clear-png.test.ts` | created: 1 test |
| 2 | `src/render/paint/deflate.ts` | created: `zlibOf(data: Uint8Array): Uint8Array` |
| 3 | `src/render/geometry.ts` | gains `convexHull<T extends Pt>(points: ReadonlyArray<T>): T[]`, moved here |
| 3 | `src/render/voyage-tour.ts` | loses its own hull and imports that one |
| 3 | `src/render/paint/tree.ts` | `crownTone` is renamed `rampTone` and exported |
| 3, 6, 7 | `src/render/layers/glyphs.ts` | `glyphMarks` taken out of `glyphsLayer`; then `marshTufts(ctx: RenderCtx, names: ReadonlyArray<Box>): Reeds[]`, a stub in commit 6 |
| 4 | `src/render/paint/mark-kinds.ts` | created: `MarkKind`, `FlaggedKind` |
| 4, 5 | `src/render/paint/mark-parts.ts` | created: `markParts(kind: MarkKind, growth: number): ReadonlyArray<Part>`, `boxOf(points: ReadonlyArray<Pt>): Box`, `MARK_BOX: Readonly<Record<MarkKind, Box>>`; a stub in commit 4 |
| 4, 5 | `src/render/paint/mark-picture.ts` | created: `Mark`, `MarkPicture`, `markPicture(look: PaintLook, mark: Mark): MarkPicture`; a stub in commit 4 |
| 4 | `test/render/paint/mark-pictures.test.ts` | created: 5 tests and the 16 pins |
| 5 | `src/render/paint/clear-canvas.ts`, `src/render/paint/mark-brush.ts`, `src/render/paint/mark-colours.ts`, `src/render/paint/mark-faces.ts`, `src/render/paint/mark-far-view.ts`, `src/render/paint/mark-ground.ts`, `src/render/paint/mark-near-view.ts`, `src/render/paint/mark-pieces.ts`, `src/render/paint/mark-solids.ts` | created: the clear canvas, the brush, the shapes and the two views |
| 6 | `src/render/paint/reading.ts` | `READING_STEPS` gains `reeds` and `reedSizes`; `PaintSource` gains `reeds: ReadonlyArray<Reeds>`; `readSheet` returns them |
| 6 | `src/render/paint/paint.ts` | lays the reeds after the last tree |
| 6, 7 | `src/render/paint/reeds.ts` | created: `Reeds = Pt & { size: number }`, `drawReeds(canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds): void`; a stub in commit 6 |
| 6 | `test-support/paint-sheets.ts` | hands the painter each sheet's tufts |
| 6 | `test/render/marsh-tufts.test.ts`, `test/render/paint/reeds.test.ts` | created: 2 tests and 1 |
| 6 | `test/render/paint/bytes.test.ts` | the reading has a ninth part, and three columns of pins are taken again |
| 6, 10 | `src/render/picture.ts` | `pictureSource` hands over `reeds`: an empty hand in commit 6, the 1500 sheet's tufts in commit 10. Its signature stays |
| 8 | `handbook/specs/rulebook.md` | "Painter byte pins", as printed |
| 9 | `test/render/painted-sheet.test.ts` | one test, at the end |
| 10 | `handbook/specs/chart-dress.md` | "reeds" in two paragraphs, and one sentence |

## The commits, in order

Link the dependencies first, as step 7 of `handbook/specs/development-workflow.md` says. Then take the baseline for Evidence 2: `mkdir -p out/1641-pr3-evidence`, write the script under Evidence 2 to `out/1641-pr3-evidence/bytes.ts`, and run `node out/1641-pr3-evidence/bytes.ts . > out/1641-pr3-evidence/base.txt`. It has 244 rows, and on this Mac under Node v26.15.1 its `shasum -a 256` is `4c23b13e0988b0d0e544f0f7b0f4a373f403e43bbf855edded307c7ed9d9ee61`, which pull request 1 does not change.

**The format, the types and the lint hold at every commit.** The planner read all three at each.

### 1. The plan, and the first failing test

Copy this plan to `handbook/plans/1600/1641/1641-pr3-plan.md`, apply the patch, and run `node --test --test-timeout=120000 test/render/paint/clear-png.test.ts`. The stub hands back the smallest picture there is, whatever it is given. **One red**, on the second picture: `one colour all over, for the longest matches: its size or its clearness`. Commit and push.

```diff
diff --git a/src/render/paint/clear-png.ts b/src/render/paint/clear-png.ts
new file mode 100644
index 00000000..05453035
--- /dev/null
+++ b/src/render/paint/clear-png.ts
@@ -0,0 +1,10 @@
+/** Eight bits each of red, green, blue and clearness a dot, the colour not dimmed by the clearness. */
+export type ClearPicture = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+
+const ONE_CLEAR_DOT = [
+  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137,
+  0, 0, 0, 10, 73, 68, 65, 84, 120, 1, 99, 0, 1, 0, 0, 5, 0, 1, 54, 208, 136, 221, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66,
+  96, 130,
+];
+
+export const encodeClear: (picture: ClearPicture) => Uint8Array = () => Uint8Array.from(ONE_CLEAR_DOT);
diff --git a/test/render/paint/clear-png.test.ts b/test/render/paint/clear-png.test.ts
new file mode 100644
index 00000000..11d64c1e
--- /dev/null
+++ b/test/render/paint/clear-png.test.ts
@@ -0,0 +1,35 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { fmix32 } from "../../../src/core/rng.ts";
+import { encodeClear, type ClearPicture } from "../../../src/render/paint/clear-png.ts";
+import { decodePng } from "../../../test-support/png-decode.ts";
+
+const drawnBy = (w: number, h: number, byteAt: (x: number, y: number, channel: number) => number): ClearPicture => ({
+  w,
+  h,
+  rgba: Uint8Array.from({ length: w * h * 4 }, (_, i) => byteAt((i >> 2) % w, Math.floor((i >> 2) / w), i & 3)),
+});
+const chance = (x: number, y: number, channel: number): number => fmix32(x + 71 * y + 9973 * channel) & 255;
+
+/** A row of 64 dots packs as 257 bytes, so 127 rows back is 32,639, just inside the 32,768 a match may reach, and 128 rows back is just outside it. */
+const LONG = { w: 64, h: 200 };
+const PICTURES: ReadonlyArray<readonly [string, ClearPicture]> = [
+  ["one clear dot", drawnBy(1, 1, () => 0)],
+  ["one colour all over, for the longest matches", drawnBy(130, 9, (_x, _y, channel) => [212, 85, 63, 255][channel]!)],
+  ["chance, which has no match and holds every byte", drawnBy(40, 40, chance)],
+  ["a slope each way", drawnBy(60, 60, (x, y, channel) => (channel < 2 ? x * 4 : y * 4) & 255)],
+  [
+    "a repeat as far back as a match may reach",
+    drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 127, channel)),
+  ],
+  ["a repeat too far back to match", drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 128, channel))],
+];
+
+test("every byte that goes into a small picture comes out of it again, read by a decoder that is not ours (Issue #1641)", () => {
+  for (const [name, { w, h, rgba }] of PICTURES) {
+    const read = decodePng(Buffer.from(encodeClear({ w, h, rgba })));
+    assert.deepEqual([read.width, read.height, read.channels], [w, h, 4], `${name}: its size or its clearness`);
+    const wrong = rgba.findIndex((v, i) => v !== read.bytes[i]);
+    assert.equal(wrong, -1, `${name}: byte ${wrong} went in as ${rgba[wrong]} and came out as ${read.bytes[wrong]}`);
+  }
+});
diff --git a/test-support/png-decode.ts b/test-support/png-decode.ts
index dd1e78a2..a85d0cc9 100644
--- a/test-support/png-decode.ts
+++ b/test-support/png-decode.ts
@@ -1,6 +1,6 @@
 // A minimal PNG reader for pixel assertions on committed rasters (8-bit RGB or RGBA, non-interlaced); lives outside test/ so node --test does not collect it as a test file.
 
-import { inflateSync } from "node:zlib";
+import { crc32, inflateSync } from "node:zlib";
 
 export type Rgb = readonly [number, number, number];
 
@@ -8,6 +8,9 @@ export type DecodedPng = {
   readonly width: number;
   readonly height: number;
   readonly pixel: (x: number, y: number) => Rgb;
+  /** Row by row, `channels` bytes a dot: red, green, blue and, where there are four, clearness. */
+  readonly bytes: Uint8Array;
+  readonly channels: number;
 };
 
 const SIGNATURE = "89504e470d0a1a0a";
@@ -21,6 +24,8 @@ function chunks(bytes: Buffer): ReadonlyArray<Chunk> {
   while (offset + 12 <= bytes.length) {
     const length = bytes.readUInt32BE(offset);
     const type = bytes.subarray(offset + 4, offset + 8).toString("latin1");
+    const sum = bytes.readUInt32BE(offset + 8 + length);
+    if (crc32(bytes.subarray(offset + 4, offset + 8 + length)) !== sum) throw new Error(`the PNG's ${type} is damaged`);
     out.push({ type, data: bytes.subarray(offset + 8, offset + 8 + length) });
     offset += 12 + length;
     if (type === "IEND") break;
@@ -92,7 +97,7 @@ export function decodePng(bytes: Buffer): DecodedPng {
     const i = (y * width + x) * bpp;
     return [pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0];
   };
-  return { width, height, pixel };
+  return { width, height, pixel, bytes: pixels, channels: bpp };
 }
 
 export function hexOf([r, g, b]: Rgb): string {
```

### 2. The writer

The same test goes green.

```diff
diff --git a/src/render/paint/clear-png.ts b/src/render/paint/clear-png.ts
index 05453035..4a7e4c1d 100644
--- a/src/render/paint/clear-png.ts
+++ b/src/render/paint/clear-png.ts
@@ -1,10 +1,61 @@
+import { zlibOf } from "./deflate.ts";
+
 /** Eight bits each of red, green, blue and clearness a dot, the colour not dimmed by the clearness. */
 export type ClearPicture = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
 
-const ONE_CLEAR_DOT = [
-  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137,
-  0, 0, 0, 10, 73, 68, 65, 84, 120, 1, 99, 0, 1, 0, 0, 5, 0, 1, 54, 208, 136, 221, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66,
-  96, 130,
-];
+const SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
+const IHDR = [73, 72, 68, 82];
+const IDAT = [73, 68, 65, 84];
+const IEND = [73, 69, 78, 68];
+const EIGHT_BITS_WITH_CLEARNESS = [8, 6, 0, 0, 0];
+const CHANNELS = 4;
+
+const CRC = Int32Array.from({ length: 256 }, (_, n) => {
+  let c = n;
+  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
+  return c;
+});
+
+const crcOf = (bytes: ReadonlyArray<number>): number => {
+  let c = -1;
+  for (const v of bytes) c = CRC[(c ^ v) & 255]! ^ (c >>> 8);
+  return ~c;
+};
+
+const four = (v: number): number[] => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
+
+const chunk = (name: ReadonlyArray<number>, data: ArrayLike<number>): number[] => {
+  const body = [...name, ...Array.from(data)];
+  return [...four(data.length), ...body, ...four(crcOf(body))];
+};
+
+type Filter = { readonly id: number; readonly from: (i: number, x: number, y: number) => number };
+
+const rowsOf = ({ w, h, rgba }: ClearPicture): Uint8Array => {
+  const row = w * CHANNELS;
+  const filters: ReadonlyArray<Filter> = [
+    { id: 0, from: () => 0 },
+    { id: 1, from: (i, x) => (x < CHANNELS ? 0 : rgba[i - CHANNELS]!) },
+    { id: 2, from: (i, _x, y) => (y === 0 ? 0 : rgba[i - row]!) },
+  ];
+  const out = new Uint8Array(h * (row + 1));
+  for (let y = 0; y < h; y++) {
+    const tried = filters.map(({ id, from }) => {
+      const line = Uint8Array.from({ length: row }, (_, x) => rgba[y * row + x]! - from(y * row + x, x, y));
+      return { id, line, weight: line.reduce((sum, v) => sum + Math.min(v, 256 - v), 0) };
+    });
+    const best = tried.reduce((a, b) => (b.weight < a.weight ? b : a));
+    out[y * (row + 1)] = best.id;
+    out.set(best.line, y * (row + 1) + 1);
+  }
+  return out;
+};
 
-export const encodeClear: (picture: ClearPicture) => Uint8Array = () => Uint8Array.from(ONE_CLEAR_DOT);
+/** A PNG with a clear ground. Its rows take the lightest of three filters: with the format's other two as well, a map's marks came out no lighter (2026-12-31, all eight marks at both views). */
+export const encodeClear = (picture: ClearPicture): Uint8Array =>
+  Uint8Array.from([
+    ...SIGNATURE,
+    ...chunk(IHDR, [...four(picture.w), ...four(picture.h), ...EIGHT_BITS_WITH_CLEARNESS]),
+    ...chunk(IDAT, zlibOf(rowsOf(picture))),
+    ...chunk(IEND, []),
+  ]);
diff --git a/src/render/paint/deflate.ts b/src/render/paint/deflate.ts
new file mode 100644
index 00000000..cb80c875
--- /dev/null
+++ b/src/render/paint/deflate.ts
@@ -0,0 +1,129 @@
+type Step = { readonly base: number; readonly extra: number };
+
+const WINDOW = 32768;
+const CHAIN = 64;
+const SHORTEST = 3;
+const LONGEST = 258;
+const KEYS = 1 << 15;
+const END = 256;
+const ADLER = 65521;
+
+const stepsFrom = (first: number, extras: ReadonlyArray<number>): Step[] => {
+  let next = first;
+  return extras.map((extra) => {
+    const base = next;
+    next += 1 << extra;
+    return { base, extra };
+  });
+};
+const doubling = (count: number, each: number): number[] =>
+  Array.from({ length: count }, (_, i) => Math.max(0, Math.floor(i / each) - 1));
+
+const LENGTHS = [...stepsFrom(SHORTEST, doubling(28, 4)), { base: LONGEST, extra: 0 }];
+const DISTANCES = stepsFrom(1, doubling(30, 2));
+
+const lastAtMost = (steps: ReadonlyArray<Step>, value: number): number => steps.findLastIndex((s) => s.base <= value);
+
+const mirrored = (code: number, bits: number): number => {
+  let out = 0;
+  for (let i = 0; i < bits; i++) out = (out << 1) | ((code >> i) & 1);
+  return out;
+};
+
+const makeStream = () => {
+  const out: number[] = [];
+  let waiting = 0;
+  let held = 0;
+  const bits = (value: number, count: number): void => {
+    waiting |= value << held;
+    held += count;
+    while (held >= 8) {
+      out.push(waiting & 255);
+      waiting >>>= 8;
+      held -= 8;
+    }
+  };
+  const code = (value: number, count: number): void => bits(mirrored(value, count), count);
+  return {
+    bits,
+    code,
+    symbol(s: number): void {
+      if (s < 144) code(48 + s, 8);
+      else if (s < 256) code(256 + s, 9);
+      else if (s < 280) code(s - 256, 7);
+      else code(s - 88, 8);
+    },
+    finish(): number[] {
+      if (held > 0) out.push(waiting & 255);
+      return out;
+    },
+  };
+};
+
+type Match = { readonly length: number; readonly back: number };
+
+const makeMatcher = (data: Uint8Array) => {
+  const newest = new Int32Array(KEYS).fill(-1);
+  const older = new Int32Array(data.length).fill(-1);
+  const keyAt = (i: number): number => ((data[i]! << 10) ^ (data[i + 1]! << 5) ^ data[i + 2]!) & (KEYS - 1);
+  const agreeing = (i: number, j: number, most: number): number => {
+    let n = 0;
+    while (n < most && data[j + n] === data[i + n]) n++;
+    return n;
+  };
+  return {
+    enter(i: number): void {
+      if (i + SHORTEST > data.length) return;
+      const key = keyAt(i);
+      older[i] = newest[key]!;
+      newest[key] = i;
+    },
+    longest(i: number): Match {
+      let best: Match = { length: 0, back: 0 };
+      const most = Math.min(LONGEST, data.length - i);
+      if (most < SHORTEST) return best;
+      let j = newest[keyAt(i)]!;
+      for (let left = CHAIN; left > 0 && j >= 0 && i - j <= WINDOW && best.length < most; left--) {
+        const length = agreeing(i, j, most);
+        if (length > best.length) best = { length, back: i - j };
+        j = older[j]!;
+      }
+      return best;
+    },
+  };
+};
+
+const adlerOf = (data: Uint8Array): readonly [number, number] => {
+  let a = 1;
+  let b = 0;
+  for (const v of data) {
+    a = (a + v) % ADLER;
+    b = (b + a) % ADLER;
+  }
+  return [b, a];
+};
+
+/** RFC 1950 round one RFC 1951 block in its fixed codes: no table of our own is sent, which costs a fifth in weight and spares building one. */
+export const zlibOf = (data: Uint8Array): Uint8Array => {
+  const stream = makeStream();
+  const matcher = makeMatcher(data);
+  stream.bits(0b011, 3);
+  for (let i = 0; i < data.length;) {
+    const { length, back } = matcher.longest(i);
+    const taken = length < SHORTEST ? 1 : length;
+    if (taken === 1) stream.symbol(data[i]!);
+    else {
+      const l = lastAtMost(LENGTHS, length);
+      const d = lastAtMost(DISTANCES, back);
+      stream.symbol(END + 1 + l);
+      stream.bits(length - LENGTHS[l]!.base, LENGTHS[l]!.extra);
+      stream.code(d, 5);
+      stream.bits(back - DISTANCES[d]!.base, DISTANCES[d]!.extra);
+    }
+    for (let n = 0; n < taken; n++) matcher.enter(i + n);
+    i += taken;
+  }
+  stream.symbol(END);
+  const sums = adlerOf(data).flatMap((v) => [v >> 8, v & 255]);
+  return Uint8Array.from([0x78, 0x01, ...stream.finish(), ...sums]);
+};
```

### 3. Three pieces taken out of where they stood

No behaviour changes. The hull lost a rule for two places on one spot, taking the lower-numbered first: settlements reach it in number order (`buildVoyagePlan` in `src/render/voyage.ts`) and the sort is stable, so it did nothing. Run `node --test --test-timeout=600000 test/render/voyage-tour.test.ts test/render/glyph-*.test.ts test/render/close-up-names.test.ts test/site/hero-charts.test.ts test/world/golden-seed42.test.ts test/render/paint/bytes.test.ts`: all green, no pin touched.

```diff
diff --git a/src/render/geometry.ts b/src/render/geometry.ts
index 4b7dbce7..ddfed9f5 100644
--- a/src/render/geometry.ts
+++ b/src/render/geometry.ts
@@ -25,6 +25,21 @@ export function clearOfCircles(
   return (px, py, extra) => avoid.every((a) => Math.hypot(px - a.x, py - a.y) > a.r + extra);
 }
 
+const turn = (o: Pt, a: Pt, b: Pt): number => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
+
+export function convexHull<T extends Pt>(points: ReadonlyArray<T>): T[] {
+  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
+  const half = (src: ReadonlyArray<T>): T[] => {
+    const h: T[] = [];
+    for (const p of src) {
+      while (h.length >= 2 && turn(h[h.length - 2]!, h[h.length - 1]!, p) <= 0) h.pop();
+      h.push(p);
+    }
+    return h.slice(0, -1);
+  };
+  return [...half(pts), ...half([...pts].reverse())];
+}
+
 export function centroidOf(points: ReadonlyArray<Pt>): Pt {
   let sx = 0;
   let sy = 0;
diff --git a/src/render/layers/glyphs.ts b/src/render/layers/glyphs.ts
index f2177bcb..029b9126 100644
--- a/src/render/layers/glyphs.ts
+++ b/src/render/layers/glyphs.ts
@@ -194,16 +194,14 @@ function glyphUses(glyphs: ReadonlyArray<Mark>): SvgNode {
   return el(
     "g",
     { id: "layer-glyphs" },
-    [...glyphs]
-      .sort((a, b) => a.y - b.y)
-      .map((g) =>
-        el("use", {
-          href: `#${g.symbol}`,
-          x: 0,
-          y: 0,
-          transform: `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) scale(${g.scale.toFixed(2)})`,
-        }),
-      ),
+    glyphs.map((g) =>
+      el("use", {
+        href: `#${g.symbol}`,
+        x: 0,
+        y: 0,
+        transform: `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) scale(${g.scale.toFixed(2)})`,
+      }),
+    ),
   );
 }
 
@@ -226,10 +224,9 @@ function markGround(ctx: RenderCtx, spread: number): MarkGround {
   };
 }
 
-export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode | null {
-  const { style, world, proj, rng } = ctx;
-  if (!style.glyphs) return null;
-
+/** Every mark of the land the engine sets on a sheet, whether or not its style draws them, from the furthest north to the nearest. */
+function glyphMarks(ctx: RenderCtx, names: ReadonlyArray<Box>): Mark[] {
+  const { world, proj, rng } = ctx;
   const k = proj.widthPx / 1500;
   const { zoom, capScale } = glyphDensity(world.elev.w, world.region);
   const spread = k * zoom;
@@ -239,5 +236,10 @@ export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode
   const picked = pickGlyphSpots(proj, jrng, glyphCandidates(ctx), spread, capScale);
   const grng = jrng.fork("variants");
   const marks = glyphVariants(world, grng, picked, size);
-  return glyphUses(world.region === undefined ? marks : marksClearOf(marks, names, markGround(ctx, spread)));
+  const clear = world.region === undefined ? marks : marksClearOf(marks, names, markGround(ctx, spread));
+  return [...clear].sort((a, b) => a.y - b.y);
+}
+
+export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode | null {
+  return ctx.style.glyphs ? glyphUses(glyphMarks(ctx, names)) : null;
 }
diff --git a/src/render/paint/tree.ts b/src/render/paint/tree.ts
index 3d8dfee5..1c89bbdc 100644
--- a/src/render/paint/tree.ts
+++ b/src/render/paint/tree.ts
@@ -6,7 +6,7 @@ import type { Tree } from "./seat.ts";
 
 type Leaf = { readonly cov: number; readonly k: number };
 
-const crownTone = (crown: Crown, k: number, tone: number): Rgb => {
+export const rampTone = (crown: Crown, k: number, tone: number): Rgb => {
   const t = clamp01(k + tone);
   return t > 0.5 ? mixRgb(crown.mid, crown.lit, t * 2 - 1) : mixRgb(crown.dark, crown.mid, t * 2);
 };
@@ -47,7 +47,7 @@ export const drawTree = (canvas: Canvas, look: PaintLook, n: Noise, tree: Tree):
           ? pineLeaf(u, (y - py / s) / (rad * up), rad, s)
           : roundLeaf(n, u, (py / s - (y - rad * 0.82)) / (rad * 0.9), seed, rad, s);
       if (leaf === null || leaf.cov <= 0) continue;
-      canvas.lay(px + py * w, crownTone(crown, leaf.k, tone), leaf.cov);
+      canvas.lay(px + py * w, rampTone(crown, leaf.k, tone), leaf.cov);
     }
   }
 };
diff --git a/src/render/voyage-tour.ts b/src/render/voyage-tour.ts
index 610f0746..a70eb752 100644
--- a/src/render/voyage-tour.ts
+++ b/src/render/voyage-tour.ts
@@ -1,11 +1,11 @@
 /** Client-runtime only, no baked SVG: the Euclidean float math faces the same-input-same-output bar, not the cross-engine drift guard. */
 
+import { convexHull } from "./geometry.ts";
+
 export type TourPoint = { readonly idx: number; readonly x: number; readonly y: number };
 
 const EPS = 1e-9;
 const dist = (a: TourPoint, b: TourPoint): number => Math.hypot(a.x - b.x, a.y - b.y);
-const cross = (o: TourPoint, a: TourPoint, b: TourPoint): number =>
-  (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
 
 export function orderTour(points: ReadonlyArray<TourPoint>, startIdx: number): number[] {
   if (points.length <= 1) return points.map((p) => p.idx);
@@ -18,20 +18,6 @@ export function orderTour(points: ReadonlyArray<TourPoint>, startIdx: number): n
   return orientCycle(twoOpt(cycle), (p) => p.idx, dist).map((p) => p.idx);
 }
 
-function convexHull(points: ReadonlyArray<TourPoint>): TourPoint[] {
-  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y || a.idx - b.idx);
-  const half = (src: TourPoint[]): TourPoint[] => {
-    const h: TourPoint[] = [];
-    for (const p of src) {
-      while (h.length >= 2 && cross(h[h.length - 2]!, h[h.length - 1]!, p) <= 0) h.pop();
-      h.push(p);
-    }
-    h.pop(); // drop the endpoint; it opens the other half
-    return h;
-  };
-  return [...half(pts), ...half([...pts].reverse())];
-}
-
 function insertInterior(hull: TourPoint[], all: ReadonlyArray<TourPoint>): TourPoint[] {
   const onHull = new Set(hull.map((p) => p.idx));
   const pending = all.filter((p) => !onHull.has(p.idx));
```

### 4. The marks' tests, over stubs

Run `node --test --test-timeout=120000 test/render/paint/mark-pictures.test.ts`. **Four red, one green:**

| Test | Its red |
|---|---|
| the small pictures are the same on every machine | `small pictures, sheet capital-far: dots is df3f6198 here and 5cfa4917 in the pin` |
| each mark's box is the ruled one | the ruled table against boxes of nothing |
| a capital's and a realm seat's flag | `capital far: only 0 dots change with the realm's colour` |
| every place is drawn house by house | `capital: one drawing at both depths` |

The weight test passes over a stub. Mutation W4 is what bites it.

```diff
diff --git a/src/render/paint/mark-kinds.ts b/src/render/paint/mark-kinds.ts
new file mode 100644
index 00000000..c2ec3761
--- /dev/null
+++ b/src/render/paint/mark-kinds.ts
@@ -0,0 +1,5 @@
+import type { SettlementTier } from "../layers/settlement-marks.ts";
+
+/** The eight kinds of settlement a painted map tells apart: the engine's own tiers, and a ruin of any of them. */
+export type MarkKind = SettlementTier | "ruin";
+export type FlaggedKind = "capital" | "seat";
diff --git a/src/render/paint/mark-parts.ts b/src/render/paint/mark-parts.ts
new file mode 100644
index 00000000..e8a73dea
--- /dev/null
+++ b/src/render/paint/mark-parts.ts
@@ -0,0 +1,16 @@
+import type { Box } from "../geometry.ts";
+import type { MarkKind } from "./mark-kinds.ts";
+
+const NOTHING: Box = { x: 0, y: 0, w: 0, h: 0 };
+
+export const markParts: (kind: MarkKind, growth: number) => ReadonlyArray<never> = () => [];
+export const MARK_BOX: Readonly<Record<MarkKind, Box>> = {
+  capital: NOTHING,
+  seat: NOTHING,
+  town: NOTHING,
+  village: NOTHING,
+  hamlet: NOTHING,
+  farmstead: NOTHING,
+  mill: NOTHING,
+  ruin: NOTHING,
+};
diff --git a/src/render/paint/mark-picture.ts b/src/render/paint/mark-picture.ts
new file mode 100644
index 00000000..9e091dd1
--- /dev/null
+++ b/src/render/paint/mark-picture.ts
@@ -0,0 +1,17 @@
+import type { Box } from "../geometry.ts";
+import type { Rgb } from "./arithmetic.ts";
+import { encodeClear } from "./clear-png.ts";
+import type { PaintLook } from "./look.ts";
+import type { FlaggedKind, MarkKind } from "./mark-kinds.ts";
+
+/** One kind as a map wears it. `growth` is its size against the whole map's; `fineness` is dots to a unit of a sheet 1500 wide. A capital and a realm seat fly their realm's colour, and no other kind has one. */
+export type Mark = { readonly growth: number; readonly fineness: number } & (
+  { readonly kind: FlaggedKind; readonly tint: Rgb } | { readonly kind: Exclude<MarkKind, FlaggedKind> }
+);
+/** `box` is where the picture lies, from the settlement's point and in units of a sheet 1500 wide. */
+export type MarkPicture = { readonly png: Uint8Array; readonly box: Box };
+
+export const markPicture: (look: PaintLook, mark: Mark) => MarkPicture = () => ({
+  png: encodeClear({ w: 1, h: 1, rgba: new Uint8Array(4) }),
+  box: { x: 0, y: 0, w: 1, h: 1 },
+});
diff --git a/test/render/paint/mark-pictures.test.ts b/test/render/paint/mark-pictures.test.ts
new file mode 100644
index 00000000..a2892e8e
--- /dev/null
+++ b/test/render/paint/mark-pictures.test.ts
@@ -0,0 +1,161 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { deflateSync, inflateSync } from "node:zlib";
+import type { Rgb } from "../../../src/render/paint/arithmetic.ts";
+import type { MarkKind } from "../../../src/render/paint/mark-kinds.ts";
+import { MARK_BOX, markParts } from "../../../src/render/paint/mark-parts.ts";
+import { markPicture, type Mark } from "../../../src/render/paint/mark-picture.ts";
+import { TEST_LOOK } from "../../../test-support/paint-look.ts";
+import { faultsOf, rowOf, shortHash, totalsOf, type MeasuredSheet } from "../../../test-support/paint-pins.ts";
+import { decodePng } from "../../../test-support/png-decode.ts";
+
+const KINDS = Object.keys(MARK_BOX) as MarkKind[];
+/** The whole map, and the fourth close-up, where a place is drawn house by house. */
+const VIEWS = { far: { growth: 1, fineness: 4 }, near: { growth: 2.52, fineness: 2 } } as const;
+type View = keyof typeof VIEWS;
+const RED: Rgb = [212, 85, 63];
+const BLUE: Rgb = [63, 115, 181];
+
+const markOf = (kind: MarkKind, view: View, tint: Rgb = RED): Mark =>
+  kind === "capital" || kind === "seat" ? { kind, tint, ...VIEWS[view] } : { kind, ...VIEWS[view] };
+const pictured = (kind: MarkKind, view: View, tint?: Rgb) => {
+  const { png, box } = markPicture(TEST_LOOK, markOf(kind, view, tint));
+  return { png, box, read: decodePng(Buffer.from(png)) };
+};
+const EVERY = KINDS.flatMap((kind) => (Object.keys(VIEWS) as View[]).map((view) => ({ kind, view })));
+
+const PINS = [
+  "capital-far 5cfa4917 e0c16d85",
+  "capital-near 3a4a5df0 63f16944",
+  "seat-far da40fc54 df62a495",
+  "seat-near 9377f87b 1132b186",
+  "town-far a8c5c984 c3e9195c",
+  "town-near 194c8f64 cb5081b9",
+  "village-far 24a1925c ac6175ec",
+  "village-near ec3e2a46 acb8dc4e",
+  "hamlet-far 974235d1 a616111c",
+  "hamlet-near c3acbd10 471d4f76",
+  "farmstead-far 1737f493 05943c7a",
+  "farmstead-near 5e90c9eb 5cabedfc",
+  "mill-far 1e377f38 15acf231",
+  "mill-near 1d5ddc89 70bc03bb",
+  "ruin-far 9eab15ac 7e86ef84",
+  "ruin-near a5375fe7 4a57bc01",
+];
+
+test("the small pictures are the same on every machine, in their dots and in their packing (Issue #1641)", () => {
+  assert.deepEqual(
+    PINS.map((row) => row.split(" ")[0]),
+    EVERY.map(({ kind, view }) => `${kind}-${view}`),
+    "a small picture has no row, or a row has no picture",
+  );
+  const measured = EVERY.map(({ kind, view }): MeasuredSheet => {
+    const { png, read } = pictured(kind, view);
+    const parts = [
+      { name: "dots", hash: shortHash(read.bytes), reads: totalsOf(read.bytes) },
+      { name: "png", hash: shortHash(png), reads: totalsOf(png) },
+    ];
+    return { sheet: `${kind}-${view}`, parts };
+  });
+  const faults = faultsOf("small pictures", PINS, measured);
+  assert.ok(
+    faults.length === 0,
+    [
+      `${process.platform} ${process.arch}, Node ${process.version}`,
+      ...faults,
+      "The rows as read here, to paste only where the change is meant:",
+      ...measured.map(rowOf),
+    ].join("\n"),
+  );
+});
+
+/** Read off the round Alex ruled from, `MARK_BOX` in `design/the-painted-chart-second-round/second-sitting/mock/places.ts`: every name on its sheets was placed round these. */
+const RULED = {
+  capital: { x: -13.6, y: -26, w: 27.1, h: 28.4 },
+  seat: { x: -10, y: -19.1, w: 20, h: 21.2 },
+  town: { x: -8.4, y: -12.7, w: 17, h: 14.6 },
+  village: { x: -7, y: -5.7, w: 14.5, h: 6.8 },
+  hamlet: { x: -3.6, y: -3.9, w: 7.9, h: 4.6 },
+  farmstead: { x: -4.1, y: -3.1, w: 8.8, h: 4.2 },
+  mill: { x: -3.6, y: -4.5, w: 6.3, h: 5.8 },
+  ruin: { x: -4.3, y: -10.5, w: 8.9, h: 11.6 },
+};
+const SOLID = 230;
+
+test("each mark's box is the ruled one, and its picture laid by its own box puts no solid paint outside it (Issue #1641)", () => {
+  assert.deepEqual(MARK_BOX, RULED);
+  for (const { kind, view } of EVERY) {
+    const { growth, fineness } = VIEWS[view];
+    const { read, box } = pictured(kind, view);
+    const own = MARK_BOX[kind];
+    let solid = 0;
+    const strays: string[] = [];
+    for (let i = 0; i < read.width * read.height; i++) {
+      if (read.bytes[i * 4 + 3]! < SOLID) continue;
+      solid++;
+      const x = box.x + ((i % read.width) + 0.5) / fineness;
+      const y = box.y + (Math.floor(i / read.width) + 0.5) / fineness;
+      const inside =
+        x > own.x * growth && x < (own.x + own.w) * growth && y > own.y * growth && y < (own.y + own.h) * growth;
+      if (!inside) strays.push(`${x} ${y}`);
+    }
+    assert.ok(solid > 0, `${kind} ${view} has no solid paint, so this reads nothing`);
+    assert.deepEqual(strays, [], `${kind} ${view} has solid paint outside its box`);
+  }
+});
+
+/** Swept 2026-12-31 over both kinds at four sizes: 124 dots change at fewest, 0.935 of them nearer their own colour at worst, the lowest at 0.221 of the height. */
+const FLAG = { fewest: 100, own: 0.9, lowest: 0.25 };
+
+test("a capital's and a realm seat's flag is in its realm's colour, and nothing else of the mark is (Issue #1641)", () => {
+  const distance = (a: ReadonlyArray<number>, b: Rgb): number => Math.hypot(...b.map((v, q) => v - a[q]!));
+  for (const kind of ["capital", "seat"] as const)
+    for (const view of ["far", "near"] as const) {
+      const [red, blue] = [RED, BLUE].map((tint) => pictured(kind, view, tint).read);
+      const rows: number[] = [];
+      let nearer = 0;
+      for (let i = 0; i < red!.width * red!.height; i++) {
+        const [inRed, inBlue] = [red!, blue!].map(({ bytes }) => [...bytes.subarray(i * 4, i * 4 + 4)]);
+        if (inRed!.join() === inBlue!.join()) continue;
+        rows.push(Math.floor(i / red!.width));
+        if (distance(inRed!, RED) < distance(inRed!, BLUE) && distance(inBlue!, BLUE) < distance(inBlue!, RED))
+          nearer++;
+      }
+      assert.ok(rows.length > FLAG.fewest, `${kind} ${view}: only ${rows.length} dots change with the realm's colour`);
+      assert.ok(
+        nearer > rows.length * FLAG.own,
+        `${kind} ${view}: ${nearer} of ${rows.length} dots take the realm's own colour`,
+      );
+      assert.ok(
+        Math.max(...rows) < red!.height * FLAG.lowest,
+        `${kind} ${view}: a dot in row ${Math.max(...rows)} of ${red!.height} changes with the realm, below its flag`,
+      );
+    }
+});
+
+/** A place's growth at each depth of a close-up, from the whole map in. */
+const DEPTHS = { whole: 1, first: 1.26, second: 1.587, third: 2, fourth: 2.52 };
+
+test("every place is drawn house by house from the third close-up in, and as one small mark before it (Issue #1616)", () => {
+  for (const kind of KINDS) {
+    const { whole, first, second, third, fourth } = DEPTHS;
+    assert.notDeepEqual(markParts(kind, third), markParts(kind, whole), `${kind}: one drawing at both depths`);
+    for (const depth of [first, second]) assert.deepEqual(markParts(kind, depth), markParts(kind, whole), kind);
+    assert.deepEqual(markParts(kind, fourth), markParts(kind, third), kind);
+  }
+});
+
+const packedOf = (png: Buffer): Buffer => {
+  const at = png.indexOf("IDAT");
+  return png.subarray(at + 4, at + 4 + png.readUInt32BE(at - 4));
+};
+/** 2026-12-31, all eight kinds in three looks at ten growths and finenesses: 1.23 at worst, on a capital at eight dots a unit. The fixed codes cost about a fifth. */
+const HEAVIEST = 1.35;
+
+test("a small picture weighs little more than Node's own packer makes of the same rows (Issue #1641)", () => {
+  for (const { kind, view } of EVERY) {
+    const packed = packedOf(Buffer.from(markPicture(TEST_LOOK, markOf(kind, view)).png));
+    const ratio = packed.length / deflateSync(inflateSync(packed), { level: 9 }).length;
+    assert.ok(ratio < HEAVIEST, `${kind} ${view}: ${packed.length} bytes, ${ratio.toFixed(2)} of Node's`);
+  }
+});
```

### 5. The marks

All five go green, **with the pins as printed in commit 4**. You do not take a pin again: they were taken by the planner, and your green is the second reading of them.

```diff
diff --git a/src/render/paint/clear-canvas.ts b/src/render/paint/clear-canvas.ts
new file mode 100644
index 00000000..1cc06414
--- /dev/null
+++ b/src/render/paint/clear-canvas.ts
@@ -0,0 +1,30 @@
+import { clamp, lerp } from "../../core/math.ts";
+import { makeCanvas, type Canvas } from "./canvas.ts";
+import type { ClearPicture } from "./clear-png.ts";
+import type { Raster } from "./view.ts";
+
+type ClearCanvas = Canvas & { picture(): ClearPicture };
+
+const byte = (v: number): number => clamp(Math.round(v), 0, 255);
+
+/** A canvas with nothing under the paint. It is laid over black and its cover kept beside it, so a dot's own colour is what stands on the black divided by its cover. */
+export const makeClearCanvas = (raster: Raster): ClearCanvas => {
+  const { w, h } = raster;
+  const canvas = makeCanvas(raster);
+  const cover = new Float32Array(w * h);
+  return {
+    ...canvas,
+    lay(i, colour, share) {
+      canvas.lay(i, colour, share);
+      cover[i] = lerp(cover[i]!, 1, share);
+    },
+    picture() {
+      const rgba = new Uint8Array(w * h * 4);
+      for (let i = 0; i < w * h; i++) {
+        const clearness = byte(cover[i]! * 255);
+        if (clearness > 0) rgba.set([...canvas.at(i).map((v) => byte(v / cover[i]!)), clearness], i * 4);
+      }
+      return { w, h, rgba };
+    },
+  };
+};
diff --git a/src/render/paint/mark-brush.ts b/src/render/paint/mark-brush.ts
new file mode 100644
index 00000000..edc317dd
--- /dev/null
+++ b/src/render/paint/mark-brush.ts
@@ -0,0 +1,178 @@
+import { distanceToPolyline, insideRing } from "../../prospect/town-plan/geom.ts";
+import type { Pt } from "../geometry.ts";
+import type { Rgb } from "./arithmetic.ts";
+import { makeCanvas, type Canvas } from "./canvas.ts";
+import type { Crown, PaintLook } from "./look.ts";
+import { flagRamp, rampOf } from "./mark-colours.ts";
+import type { Face, LoneTree, Material, Part } from "./mark-faces.ts";
+import { layMarkGround, type Stand } from "./mark-ground.ts";
+import { boxOf, markParts } from "./mark-parts.ts";
+import { fbm, type Noise } from "./noise.ts";
+import { drawTree, rampTone } from "./tree.ts";
+
+/** Samples across one dot of the picture, each way. */
+const SAMPLES = 3;
+/** Each sample's weight in the dot it is laid down in, by its distance from the dot's middle: a tent a little over a dot wide, so a wall's edge is as soft as a crag's and no softer. */
+const TENT = [1, 1, 0.3];
+const SOFT = 0.75;
+const ROOFS: ReadonlyArray<Material> = ["tile", "brown", "slate", "thatch"];
+
+type Sampled = { readonly o: number; readonly at: Pt };
+type Samples = {
+  readonly w: number;
+  readonly h: number;
+  readonly colours: Canvas;
+  readonly covered: (o: number) => boolean;
+  readonly cover: (o: number, colour: Rgb) => void;
+  readonly clear: () => void;
+  readonly within: (outline: ReadonlyArray<Pt>, grow: number, visit: (sample: Sampled) => void) => void;
+};
+
+const samplesOver = ({ raster }: Canvas, { foot, growth }: Stand): Samples => {
+  const w = raster.w * SAMPLES;
+  const h = raster.h * SAMPLES;
+  const step = 1 / (raster.scale * SAMPLES * growth);
+  const left = -foot.x / growth;
+  const top = -foot.y / growth;
+  const colours = makeCanvas({ ...raster, w, h });
+  const held = new Uint8Array(w * h);
+  return {
+    w,
+    h,
+    colours,
+    covered: (o) => held[o] === 1,
+    cover(o, colour) {
+      colours.set(o, colour);
+      held[o] = 1;
+    },
+    clear: () => void held.fill(0),
+    within(outline, grow, visit) {
+      const box = boxOf(outline);
+      const i0 = Math.max(0, Math.floor((box.x - grow - left) / step));
+      const i1 = Math.min(w - 1, Math.ceil((box.x + box.w + grow - left) / step));
+      const j0 = Math.max(0, Math.floor((box.y - grow - top) / step));
+      const j1 = Math.min(h - 1, Math.ceil((box.y + box.h + grow - top) / step));
+      for (let j = j0; j <= j1; j++)
+        for (let i = i0; i <= i1; i++)
+          visit({ o: i + j * w, at: { x: left + (i + 0.5) * step, y: top + (j + 0.5) * step } });
+    },
+  };
+};
+
+/** What stands behind falls a little into shade beside a nearer wall: that, and no line, parts one house from the next. */
+const shadeBehind = ({ within, covered, colours }: Samples, { hull }: Part, dusk: Rgb): void =>
+  within(hull, SOFT, ({ o, at }) => {
+    if (!covered(o)) return;
+    const d = insideRing(at, hull) ? 0 : distanceToPolyline(at, hull, true);
+    if (d < SOFT) colours.lay(o, dusk, 0.42 * (1 - d / SOFT));
+  });
+
+type Hand = {
+  readonly n: Noise;
+  readonly seed: number;
+  readonly wobble: number;
+  readonly grain: number;
+  readonly keen: number;
+};
+
+/** The smaller a place, the further apart its light and shade are set, or they would melt together. */
+const handFor = (n: Noise, { growth, seed }: Stand, scale: number): Hand => ({
+  n,
+  seed,
+  wobble: 0.1 / Math.sqrt(growth),
+  grain: Math.min(2.2, 0.36 * scale * growth),
+  keen: 1 + 0.45 / growth,
+});
+
+/** Slate, tile and straw are laid in strokes down the roof; stone and plaster are dabbed. */
+const toneAt = (face: Face, tone: number, id: number, { n, seed, grain, keen }: Hand): ((at: Pt) => number) => {
+  if (face.even) return () => face.light;
+  const { run, light, outline, material } = face;
+  const { y: top, h } = boxOf(outline);
+  const tall = Math.max(0.2, h);
+  const roof = ROOFS.includes(material);
+  const base = 0.5 + (light - 0.5) * keen + tone;
+  return ({ x, y }) => {
+    const down = (y - top) / tall;
+    const along = x * run.x + y * run.y;
+    const across = x * run.y - y * run.x;
+    const stroke = roof
+      ? fbm(n, across * grain + seed * 3 + id * 5.1, along * grain * 0.38 + id, 2)
+      : 1.25 * fbm(n, across * grain * 0.5 + seed * 3 + id * 5.1, along * grain * 0.62 + id, 2);
+    return base + 0.15 * stroke + (roof ? 0.1 - 0.2 * down : 0.08 - 0.12 * (1 - down));
+  };
+};
+
+const layFace = (samples: Samples, face: Face, ramp: Crown, tone: number, id: number, hand: Hand): void => {
+  const { n, seed, wobble } = hand;
+  const lit = toneAt(face, tone, id, hand);
+  samples.within(face.outline, 0.3, ({ o, at }) => {
+    const x = at.x + wobble * n(at.x * 1.4 + seed + id, at.y * 1.4);
+    const y = at.y + wobble * n(at.x * 1.4 + 31.7, at.y * 1.4 + seed + id);
+    if (!insideRing({ x, y }, face.outline)) return;
+    samples.cover(o, rampTone(ramp, lit(at), 0));
+  });
+};
+
+const REACH = TENT.length - 1;
+const TENT_SUM = TENT.reduce((sum, q, i) => sum + (i === 0 ? q : 2 * q), 0);
+
+const layDot = (canvas: Canvas, { w, h, colours, covered }: Samples, px: number, py: number): void => {
+  const ci = px * SAMPLES + 1;
+  const cj = py * SAMPLES + 1;
+  let red = 0;
+  let green = 0;
+  let blue = 0;
+  let sum = 0;
+  for (let j = Math.max(0, cj - REACH); j <= Math.min(h - 1, cj + REACH); j++) {
+    for (let i = Math.max(0, ci - REACH); i <= Math.min(w - 1, ci + REACH); i++) {
+      if (!covered(i + j * w)) continue;
+      const q = TENT[Math.abs(i - ci)]! * TENT[Math.abs(j - cj)]!;
+      const [r, g, b] = colours.at(i + j * w);
+      red += r * q;
+      green += g * q;
+      blue += b * q;
+      sum += q;
+    }
+  }
+  if (sum > 0) canvas.lay(px + py * canvas.raster.w, [red / sum, green / sum, blue / sum], sum / (TENT_SUM * TENT_SUM));
+};
+
+const layDown = (canvas: Canvas, samples: Samples): void => {
+  const { w, h } = canvas.raster;
+  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) layDot(canvas, samples, px, py);
+  samples.clear();
+};
+
+/** One place, painted: worked at SAMPLES samples a dot, then laid down softened, so that no edge is harder than the painter's own. */
+export const paintMark = (canvas: Canvas, look: PaintLook, n: Noise, stand: Stand, tint: Rgb | null): void => {
+  const { kind, foot, growth, seed } = stand;
+  layMarkGround(canvas, look, n, stand);
+  const samples = samplesOver(canvas, stand);
+  const hand = handFor(n, stand, canvas.raster.scale);
+  const flag = tint === null ? rampOf("dark", look) : flagRamp(tint);
+  const plant = ({ x, y, r }: LoneTree, id: number): void => {
+    layDown(canvas, samples);
+    drawTree(canvas, look, n, {
+      kind: "tree",
+      x: foot.x + x * growth,
+      y: foot.y + y * growth,
+      r: r * growth,
+      form: "round",
+      tone: -0.12 + 0.05 * ((id % 3) - 1),
+      seed: seed + id * 7.3,
+    });
+  };
+  markParts(kind, growth).forEach((part, id) => {
+    if (part.tree !== null) {
+      plant(part.tree, id);
+      return;
+    }
+    shadeBehind(samples, part, look.dusk);
+    for (const face of part.faces) {
+      const ramp = face.material === "realm" ? flag : rampOf(face.material, look);
+      layFace(samples, face, ramp, part.tone, id, hand);
+    }
+  });
+  layDown(canvas, samples);
+};
diff --git a/src/render/paint/mark-colours.ts b/src/render/paint/mark-colours.ts
new file mode 100644
index 00000000..d337fd2c
--- /dev/null
+++ b/src/render/paint/mark-colours.ts
@@ -0,0 +1,39 @@
+import { mixRgb, type Rgb } from "./arithmetic.ts";
+import type { Crown, PaintLook } from "./look.ts";
+import type { Material } from "./mark-faces.ts";
+
+type OwnMaterial = Exclude<Material, "realm">;
+
+const OWN: Readonly<Record<OwnMaterial, Crown>> = {
+  wall: { dark: [112, 90, 78], mid: [206, 180, 146], lit: [252, 240, 212] },
+  tile: { dark: [88, 40, 34], mid: [158, 78, 55], lit: [208, 126, 92] },
+  brown: { dark: [72, 50, 40], mid: [134, 96, 68], lit: [186, 146, 104] },
+  slate: { dark: [46, 56, 74], mid: [92, 110, 130], lit: [160, 180, 192] },
+  thatch: { dark: [84, 62, 36], mid: [164, 128, 72], lit: [230, 200, 130] },
+  stone: { dark: [90, 82, 82], mid: [192, 178, 158], lit: [252, 242, 218] },
+  timber: { dark: [44, 30, 22], mid: [92, 64, 42], lit: [150, 112, 74] },
+  dark: { dark: [38, 28, 26], mid: [44, 33, 30], lit: [54, 42, 36] },
+  earth: { dark: [74, 52, 36], mid: [122, 92, 60], lit: [168, 138, 94] },
+  leaf: { dark: [42, 62, 28], mid: [84, 108, 44], lit: [136, 156, 70] },
+  water: { dark: [38, 78, 88], mid: [74, 124, 132], lit: [140, 184, 186] },
+};
+/** How far each colour leans toward the sheet's own rock, so that a town belongs to its hills. */
+const LEAN = 0.08;
+const FLAG_SHADE: Rgb = [20, 14, 12];
+const FLAG_LIGHT: Rgb = [255, 240, 214];
+
+export const rampOf = (material: OwnMaterial, { rock }: PaintLook): Crown => {
+  const own = OWN[material];
+  if (material === "dark") return own;
+  return {
+    dark: mixRgb(own.dark, rock.shade, LEAN),
+    mid: mixRgb(own.mid, rock.mid, LEAN),
+    lit: mixRgb(own.lit, rock.lit, LEAN),
+  };
+};
+
+export const flagRamp = (tint: Rgb): Crown => ({
+  dark: mixRgb(tint, FLAG_SHADE, 0.5),
+  mid: mixRgb(tint, FLAG_LIGHT, 0.16),
+  lit: mixRgb(tint, FLAG_LIGHT, 0.42),
+});
diff --git a/src/render/paint/mark-faces.ts b/src/render/paint/mark-faces.ts
new file mode 100644
index 00000000..e693f54e
--- /dev/null
+++ b/src/render/paint/mark-faces.ts
@@ -0,0 +1,119 @@
+import { convexHull, type Pt } from "../geometry.ts";
+
+/** East, north and up, in sheet units from the settlement's own point. */
+export type Spot = readonly [number, number, number];
+export type Material =
+  "wall" | "tile" | "brown" | "slate" | "thatch" | "stone" | "timber" | "dark" | "earth" | "leaf" | "water" | "realm";
+/** `run` is the way a stroke follows the face: down a roof, down a wall. An `even` face takes no stroke and no shading of its own. */
+export type Face = {
+  readonly outline: ReadonlyArray<Pt>;
+  readonly material: Material;
+  readonly light: number;
+  readonly run: Pt;
+  readonly even: boolean;
+};
+export type LoneTree = Pt & { readonly r: number };
+export type Part = {
+  readonly near: number;
+  readonly tone: number;
+  readonly faces: ReadonlyArray<Face>;
+  readonly hull: ReadonlyArray<Pt>;
+  readonly tree: LoneTree | null;
+};
+
+const NORTH = 0.46;
+const UP = 0.92;
+const SUN: Spot = [-0.735, -0.33, 0.592];
+export const DOWN: Spot = [0, 0, -1];
+const DOWN_THE_SHEET: Pt = { x: 0, y: 1 };
+
+const EIGHTH = 0.707107;
+const NEAR_AXIS = 0.92388;
+const OFF_AXIS = 0.382683;
+const TURNS: ReadonlyArray<readonly [number, number]> = [
+  [1, 0],
+  [NEAR_AXIS, OFF_AXIS],
+  [EIGHTH, EIGHTH],
+  [OFF_AXIS, NEAR_AXIS],
+  [0, 1],
+  [-OFF_AXIS, NEAR_AXIS],
+  [-EIGHTH, EIGHTH],
+  [-NEAR_AXIS, OFF_AXIS],
+  [-1, 0],
+  [-NEAR_AXIS, -OFF_AXIS],
+  [-EIGHTH, -EIGHTH],
+  [-OFF_AXIS, -NEAR_AXIS],
+  [0, -1],
+  [OFF_AXIS, -NEAR_AXIS],
+  [EIGHTH, -EIGHTH],
+  [NEAR_AXIS, -OFF_AXIS],
+];
+
+/** The cosine and the sine of a turn counted in sixteenths of a circle from due east. */
+export const turned = (sixteenths: number): readonly [number, number] => TURNS[((sixteenths % 16) + 16) % 16]!;
+
+export const onSheet = ([x, y, z]: Spot): Pt => ({ x, y: -y * NORTH - z * UP });
+export const between = (from: Spot, to: Spot): Spot => [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
+const cross = (a: Spot, b: Spot): Spot => [
+  a[1] * b[2] - a[2] * b[1],
+  a[2] * b[0] - a[0] * b[2],
+  a[0] * b[1] - a[1] * b[0],
+];
+const dot = (a: Spot, b: Spot): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
+const unit = (v: Spot): Spot => {
+  const l = Math.sqrt(dot(v, v)) || 1;
+  return [v[0] / l, v[1] / l, v[2] / l];
+};
+const SIGHT = unit([0, -UP, NORTH]);
+const EDGE_ON = 0.02;
+
+const lightOf = (n: Spot): number => Math.min(1, 0.2 + 0.78 * Math.max(0, dot(n, SUN)) + 0.1 * Math.max(0, n[2]));
+
+/** A flat face, its corners in order as seen from outside; none where it looks away. */
+export const face = (corners: ReadonlyArray<Spot>, material: Material, fall: Spot = DOWN, even = false): Face[] => {
+  const n = unit(cross(between(corners[0]!, corners[1]!), between(corners[1]!, corners[2]!)));
+  if (dot(n, SIGHT) <= EDGE_ON) return [];
+  const { x, y } = onSheet(fall);
+  const l = Math.sqrt(x * x + y * y) || 1;
+  return [{ outline: corners.map(onSheet), material, light: lightOf(n), run: { x: x / l, y: y / l }, even }];
+};
+
+export const partOf = (near: number, faces: ReadonlyArray<Face>, tone = 0): Part => ({
+  near,
+  tone,
+  faces,
+  hull: convexHull(faces.flatMap((f) => f.outline)),
+  tree: null,
+});
+
+export type Shape = {
+  readonly at: ReadonlyArray<readonly [number, number]>;
+  readonly material: Material;
+  readonly light: number;
+  readonly even?: boolean;
+};
+
+/** A thing drawn straight on the sheet and not stood on the ground: broken stone, a wheel, a flag. */
+export const drawnFlat = (near: number, shapes: ReadonlyArray<Shape>): Part =>
+  partOf(
+    near,
+    shapes.map(({ at, material, light, even = false }) => ({
+      outline: at.map(([x, y]) => ({ x, y })),
+      material,
+      light,
+      run: DOWN_THE_SHEET,
+      even,
+    })),
+  );
+
+export const loneTree = (x: number, north: number, r: number): Part => {
+  const foot = onSheet([x, north, 0]);
+  const hull = convexHull([
+    { x: foot.x - r, y: foot.y - r },
+    { x: foot.x + r, y: foot.y - r },
+    { x: foot.x + r * 0.7, y: foot.y },
+    { x: foot.x - r * 0.7, y: foot.y },
+    { x: foot.x, y: foot.y - r * 1.7 },
+  ]);
+  return { near: north, tone: 0, faces: [], hull, tree: { ...foot, r } };
+};
diff --git a/src/render/paint/mark-far-view.ts b/src/render/paint/mark-far-view.ts
new file mode 100644
index 00000000..cd51868d
--- /dev/null
+++ b/src/render/paint/mark-far-view.ts
@@ -0,0 +1,63 @@
+import { loneTree, type Part } from "./mark-faces.ts";
+import type { MarkKind } from "./mark-kinds.ts";
+import { pennant } from "./mark-pieces.ts";
+import { curtain, house, keep, tower } from "./mark-solids.ts";
+
+const fine = false;
+
+/** What stands where a place is a few dots across: the near view's outline, held by fewer and larger houses. The three kinds that are missing look the same from afar. */
+export const FAR_VIEW: Readonly<Partial<Record<MarkKind, ReadonlyArray<Part>>>> = {
+  capital: [
+    keep({ x: -1.6, y: 6.2, wide: 6, deep: 5.4, high: 13.2, turn: 1 }, fine),
+    tower({ x: 3.4, y: 6, r: 1.8, high: 16.6, roof: 5.6 }, fine),
+    tower({ x: -6.2, y: 6.6, r: 1.6, high: 10.4, roof: 4.2 }, fine),
+    house({ x: -5.4, y: 2, long: 4.6, deep: 3, high: 3.4, roof: 2.4, turn: 1, tone: 0.06 }, fine),
+    house({ x: 0.4, y: 1.6, long: 3.4, deep: 3, high: 3.4, roof: 2.5, turn: 4 }, fine),
+    house({ x: 6, y: 2.4, long: 4.8, deep: 3, high: 3.2, roof: 2.4, turn: 15, tone: -0.04 }, fine),
+    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.6, near: -1.5 }, fine),
+    curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.6, near: -1.5 }, fine),
+    curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.6, gate: 0.44, near: -3.4 }, fine),
+    tower({ x: -11.7, y: 2.7, r: 1.6, high: 5.6 }, fine),
+    tower({ x: 11.6, y: 2.2, r: 1.6, high: 5.4 }, fine),
+    tower({ x: -6.8, y: -2.7, r: 1.8, high: 6, roof: 3.4, tone: 0.02 }, fine),
+    tower({ x: 5.9, y: -3.4, r: 1.8, high: 5.8 }, fine),
+    pennant(3.4, -25.6, 6, 1.7),
+  ],
+  seat: [
+    keep({ x: -1.6, y: 3.8, wide: 5.2, deep: 4.8, high: 9, turn: 1 }, fine),
+    tower({ x: 3.1, y: 3.4, r: 1.65, high: 11.4, roof: 4.6 }, fine),
+    house({ x: 5.6, y: 1.8, long: 3.2, deep: 2.6, high: 2.4, roof: 2, turn: 4 }, fine),
+    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, fine),
+    curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, fine),
+    curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, fine),
+    tower({ x: -8.4, y: 2.1, r: 1.4, high: 4.8 }, fine),
+    tower({ x: 8.4, y: 1.7, r: 1.4, high: 4.6 }, fine),
+    tower({ x: -4.8, y: -2.1, r: 1.6, high: 5, roof: 3 }, fine),
+    tower({ x: 4.2, y: -2.8, r: 1.6, high: 4.8 }, fine),
+    pennant(3.1, -18.7, 5.4, 1.7),
+  ],
+  town: [
+    house(
+      { x: 1.6, y: 4.6, long: 4.4, deep: 2.6, high: 3, roof: 2.2, turn: 0, material: "slate", walls: "stone" },
+      fine,
+    ),
+    tower({ x: -1.4, y: 4.4, r: 1.1, high: 6.2, roof: 5.2 }, fine),
+    house({ x: -5.4, y: 3.6, long: 4.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 1, material: "brown" }, fine),
+    house({ x: 6, y: 3.2, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 4 }, fine),
+    house({ x: -5.7, y: -0.7, long: 3.2, deep: 2.8, high: 2.1, roof: 2.2, turn: 4, tone: 0.03 }, fine),
+    house({ x: -0.6, y: -1.6, long: 4.3, deep: 2.8, high: 2.2, roof: 2.3, turn: 0, tone: 0.06 }, fine),
+    house({ x: 5, y: -1.1, long: 4, deep: 2.8, high: 2, roof: 2.2, turn: 15, tone: -0.02 }, fine),
+  ],
+  village: [
+    loneTree(-0.6, 3.6, 1.3),
+    house({ x: -4.1, y: 2.9, long: 4.2, deep: 2.7, high: 1.8, roof: 2.1, turn: 1, material: "brown" }, fine),
+    house({ x: 4.2, y: 2.7, long: 3.2, deep: 2.7, high: 1.8, roof: 2.1, turn: 4 }, fine),
+    house({ x: -0.5, y: -1, long: 4.3, deep: 2.7, high: 1.9, roof: 2.2, turn: 0, tone: 0.05 }, fine),
+    loneTree(6, -0.2, 1.15),
+  ],
+  hamlet: [
+    house({ x: 2, y: 1.8, long: 3, deep: 2.1, high: 1.3, roof: 1.7, turn: 15, material: "brown" }, fine),
+    loneTree(-0.5, 2.4, 1.1),
+    house({ x: -2.1, y: -0.1, long: 2.6, deep: 2.2, high: 1.3, roof: 1.7, turn: 4 }, fine),
+  ],
+};
diff --git a/src/render/paint/mark-ground.ts b/src/render/paint/mark-ground.ts
new file mode 100644
index 00000000..a7d5f859
--- /dev/null
+++ b/src/render/paint/mark-ground.ts
@@ -0,0 +1,75 @@
+import { smoothstep } from "../../core/math.ts";
+import type { Box, Pt } from "../geometry.ts";
+import { len } from "./arithmetic.ts";
+import { castShadow, type Canvas } from "./canvas.ts";
+import type { PaintLook } from "./look.ts";
+import { rampOf } from "./mark-colours.ts";
+import type { MarkKind } from "./mark-kinds.ts";
+import { boxOf, MARK_BOX, markParts } from "./mark-parts.ts";
+import type { Noise } from "./noise.ts";
+import { rampTone } from "./tree.ts";
+
+export type Stand = { readonly kind: MarkKind; readonly foot: Pt; readonly growth: number; readonly seed: number };
+type Clump = { readonly box: Box; readonly mid: number; readonly low: number };
+
+const clumpOf = (box: Box): Clump => ({ box, mid: box.x + box.w / 2, low: box.y + box.h });
+/** A hamlet's cottages and a farm's barn stand each in a shade of their own: one shade would join them into one shape on a small sheet. */
+const standsApart = (kind: MarkKind): boolean => kind === "hamlet" || kind === "farmstead";
+const clumpsOf = (kind: MarkKind, growth: number): Clump[] =>
+  standsApart(kind)
+    ? markParts(kind, growth)
+        .filter((part) => part.faces.some((f) => f.material === "wall"))
+        .map((part) => clumpOf(boxOf(part.hull)))
+    : [clumpOf(MARK_BOX[kind])];
+
+const treadBare = (canvas: Canvas, look: PaintLook, n: Noise, { foot, growth, seed }: Stand, clump: Clump): void => {
+  const { w, h, scale: s } = canvas.raster;
+  const earth = rampOf("earth", look);
+  const wide = clump.box.w;
+  for (let py = 0; py < h; py++) {
+    const v = ((py / s - foot.y) / growth - (clump.low - wide * 0.13)) / (wide * 0.21);
+    for (let px = 0; px < w; px++) {
+      const u = ((px / s - foot.x) / growth - clump.mid) / (wide * 0.56);
+      const x = px / s / growth;
+      const y = py / s / growth;
+      const d = len(u, v) + 0.22 * n(x / 2.6 + seed, y / 2.6);
+      if (d >= 1) continue;
+      canvas.lay(px + py * w, rampTone(earth, 0.56, 0.2 * n(x + seed, y * 1.7)), 0.5 * smoothstep(1, 0.55, d));
+    }
+  }
+};
+
+const shade = (canvas: Canvas, look: PaintLook, { kind, foot, growth }: Stand, { box, mid, low }: Clump): void => {
+  const [wide, tall] = standsApart(kind) ? [0.9, 0.8] : [2.4, 2.2];
+  castShadow(
+    canvas,
+    {
+      x: foot.x + mid * growth,
+      y: foot.y + (box.y + box.h * 0.52) * growth,
+      rx: (box.w * 0.5 + wide) * growth,
+      ry: (box.h * 0.5 + tall) * growth,
+    },
+    look.dusk,
+    0.62 / Math.sqrt(growth),
+  );
+  castShadow(
+    canvas,
+    {
+      x: foot.x + (mid + box.w * 0.13) * growth,
+      y: foot.y + (low - box.w * 0.07) * growth,
+      rx: box.w * 0.58 * growth,
+      ry: box.w * 0.17 * growth,
+    },
+    look.dusk,
+    0.62,
+  );
+};
+
+/** What lies under a place: the ground it has trodden bare, a breath of shade all round, and the shade it throws east. */
+export const layMarkGround = (canvas: Canvas, look: PaintLook, n: Noise, stand: Stand): void => {
+  const bare = !standsApart(stand.kind) && stand.kind !== "ruin";
+  for (const clump of clumpsOf(stand.kind, stand.growth)) {
+    if (bare) treadBare(canvas, look, n, stand, clump);
+    shade(canvas, look, stand, clump);
+  }
+};
diff --git a/src/render/paint/mark-near-view.ts b/src/render/paint/mark-near-view.ts
new file mode 100644
index 00000000..58bddfaf
--- /dev/null
+++ b/src/render/paint/mark-near-view.ts
@@ -0,0 +1,217 @@
+import { drawnFlat, loneTree, type Part } from "./mark-faces.ts";
+import type { MarkKind } from "./mark-kinds.ts";
+import { furrows, pennant, wheel } from "./mark-pieces.ts";
+import { curtain, house, keep, tower } from "./mark-solids.ts";
+
+/** Each place house by house. `fine` cuts its doors, windows and slits. */
+export const NEAR_VIEW: Readonly<Record<MarkKind, (fine: boolean) => ReadonlyArray<Part>>> = {
+  capital: (fine) => [
+    keep({ x: -1.6, y: 6.2, wide: 5.6, deep: 5.2, high: 13.4, turn: 1 }, fine),
+    tower({ x: 3, y: 6, r: 1.5, high: 17.4, roof: 4.8 }, fine),
+    tower({ x: -5.6, y: 6.6, r: 1.3, high: 10.6, roof: 3.6 }, fine),
+    tower({ x: 6, y: 7, r: 1.2, high: 9.4 }, fine),
+    house({ x: 8.6, y: 5.6, long: 3.6, deep: 2.4, high: 3, roof: 1.8, turn: 15, tone: -0.05 }, fine),
+    house({ x: -9, y: 5, long: 3.2, deep: 2.4, high: 3, roof: 1.7, turn: 1, material: "brown" }, fine),
+    house({ x: -6.4, y: 2.6, long: 3.2, deep: 2.2, high: 3.4, roof: 1.7, turn: 15, tone: 0.06 }, fine),
+    house(
+      { x: -3.2, y: 1.6, long: 2.6, deep: 2.2, high: 3.5, roof: 1.8, turn: 4, material: "brown", tone: 0.04 },
+      fine,
+    ),
+    house({ x: 0.2, y: 2, long: 3.2, deep: 2.2, high: 3.5, roof: 1.7, turn: 1, tone: 0.02 }, fine),
+    house({ x: 3.7, y: 1.4, long: 2.7, deep: 2.2, high: 3.4, roof: 1.8, turn: 4, tone: -0.05 }, fine),
+    house(
+      { x: 7.2, y: 2.2, long: 3.3, deep: 2.2, high: 3.2, roof: 1.7, turn: 1, material: "brown", tone: -0.03 },
+      fine,
+    ),
+    curtain({ from: [-12, 2.8], to: [-6.9, -2.8], high: 3.7, near: -1.5 }, fine),
+    curtain({ from: [5.9, -3.5], to: [12, 2.2], high: 3.7, near: -1.5 }, fine),
+    curtain({ from: [-6.9, -2.8], to: [5.9, -3.5], high: 3.7, gate: 0.44, near: -3.4 }, fine),
+    tower({ x: -11.8, y: 2.7, r: 1.3, high: 5.4 }, fine),
+    tower({ x: 11.8, y: 2.2, r: 1.35, high: 5.2 }, fine),
+    tower({ x: -6.8, y: -2.7, r: 1.45, high: 6.2, roof: 2.7, tone: 0.02 }, fine),
+    tower({ x: 5.9, y: -3.4, r: 1.5, high: 5.6 }, fine),
+    pennant(3, -25.4, 4.4),
+  ],
+  seat: (fine) => [
+    keep({ x: -1.3, y: 3.8, wide: 5, deep: 4.6, high: 9.2, turn: 2 }, fine),
+    tower({ x: 3, y: 3.4, r: 1.3, high: 12, roof: 3.8 }, fine),
+    house({ x: -5.6, y: 2.4, long: 2.9, deep: 2.1, high: 2.5, roof: 1.6, turn: 1, material: "brown" }, fine),
+    house({ x: 6, y: 1.8, long: 2.6, deep: 2, high: 2.4, roof: 1.6, turn: 4 }, fine),
+    curtain({ from: [-8.8, 2.2], to: [-4.9, -2.2], high: 3, near: -1 }, fine),
+    curtain({ from: [4.2, -2.9], to: [8.8, 1.7], high: 3, near: -1 }, fine),
+    curtain({ from: [-4.9, -2.2], to: [4.2, -2.9], high: 3, gate: 0.46, near: -2.9 }, fine),
+    tower({ x: -8.6, y: 2.1, r: 1.15, high: 4.5 }, fine),
+    tower({ x: 8.6, y: 1.7, r: 1.15, high: 4.3 }, fine),
+    tower({ x: -4.8, y: -2.1, r: 1.25, high: 5, roof: 2.3 }, fine),
+    tower({ x: 4.2, y: -2.8, r: 1.3, high: 4.6 }, fine),
+    pennant(3, -18.4, 3.9),
+  ],
+  town: (fine) => [
+    house(
+      { x: 1, y: 4.8, long: 3.9, deep: 2.1, high: 2.8, roof: 1.9, turn: 0, material: "slate", walls: "stone" },
+      fine,
+    ),
+    tower({ x: -1.4, y: 4.6, r: 0.86, high: 6.4, roof: 5 }, fine),
+    house({ x: -5.3, y: 5, long: 3, deep: 2, high: 1.8, roof: 1.5, turn: 1, tone: -0.04 }, fine),
+    house({ x: 5.6, y: 5.3, long: 2.8, deep: 2, high: 1.8, roof: 1.5, turn: 15, material: "brown" }, fine),
+    house({ x: -7, y: 1.6, long: 2.5, deep: 1.9, high: 1.7, roof: 1.5, turn: 3, material: "brown" }, fine),
+    house({ x: -3.6, y: 1.9, long: 2.9, deep: 1.9, high: 1.9, roof: 1.5, turn: 0, tone: 0.07 }, fine),
+    house({ x: 0.2, y: 1.3, long: 2.4, deep: 1.9, high: 2, roof: 1.6, turn: 4, tone: -0.02 }, fine),
+    house({ x: 3.3, y: 2.1, long: 2.7, deep: 1.9, high: 1.9, roof: 1.5, turn: 1, material: "brown", tone: 0.03 }, fine),
+    house({ x: 6.8, y: 1.9, long: 2.5, deep: 1.9, high: 1.6, roof: 1.4, turn: 14, tone: 0.02 }, fine),
+    house({ x: -5, y: -1.7, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turn: 15, tone: 0.03 }, fine),
+    house(
+      { x: -1.7, y: -2.4, long: 2.4, deep: 1.9, high: 1.7, roof: 1.5, turn: 2, material: "brown", tone: 0.05 },
+      fine,
+    ),
+    house({ x: 1.6, y: -2, long: 2.3, deep: 1.9, high: 1.7, roof: 1.5, turn: 4 }, fine),
+    house({ x: 4.7, y: -1.5, long: 2.8, deep: 1.9, high: 1.6, roof: 1.4, turn: 0, tone: -0.04 }, fine),
+    loneTree(7.8, -0.9, 0.75),
+    loneTree(-7.6, -0.6, 0.7),
+  ],
+  village: (fine) => [
+    loneTree(-5.9, 4.2, 0.85),
+    loneTree(2.2, 4.6, 0.9),
+    house({ x: -3.6, y: 3.9, long: 2.8, deep: 1.9, high: 1.2, roof: 1.3, turn: 1 }, fine),
+    house({ x: 0.3, y: 2.7, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 4, material: "brown" }, fine),
+    house({ x: 4.6, y: 3.7, long: 2.6, deep: 1.8, high: 1.2, roof: 1.3, turn: 15, tone: -0.04 }, fine),
+    house(
+      { x: -5.7, y: 0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 3, material: "brown", tone: 0.05 },
+      fine,
+    ),
+    house({ x: -1.6, y: -0.9, long: 2.9, deep: 1.9, high: 1.3, roof: 1.4, turn: 0, tone: 0.05 }, fine),
+    house({ x: 2.9, y: -0.4, long: 2.3, deep: 1.8, high: 1.2, roof: 1.3, turn: 14 }, fine),
+    loneTree(5.6, 0.1, 0.85),
+    loneTree(6.8, 0.7, 0.65),
+  ],
+  hamlet: (fine) => [
+    house({ x: 2.5, y: 2.3, long: 2.5, deep: 1.8, high: 1.1, roof: 1.3, turn: 15, material: "brown" }, fine),
+    loneTree(3.7, 0.2, 0.6),
+    house({ x: -2.3, y: -0.1, long: 2.3, deep: 1.8, high: 1.1, roof: 1.3, turn: 3, material: "tile" }, fine),
+  ],
+  farmstead: (fine) => [
+    furrows,
+    loneTree(-3.4, 2.1, 0.7),
+    house(
+      { x: -1.7, y: 0.6, long: 3.2, deep: 2.2, high: 1.1, roof: 1.6, turn: 1, material: "thatch", windows: 2 },
+      fine,
+    ),
+  ],
+  mill: (fine) => [
+    drawnFlat(-1, [
+      {
+        at: [
+          [-3.6, 0.75],
+          [-0.6, 0.6],
+          [0.5, 0.92],
+          [-2.6, 1.25],
+        ],
+        material: "water",
+        light: 0.7,
+        even: true,
+      },
+    ]),
+    house({ x: 1.3, y: 1, long: 2.5, deep: 2.3, high: 2, roof: 1.6, turn: 4, material: "tile" }, fine),
+    wheel(-1.45, -1.45, 2.15, fine),
+  ],
+  ruin: (fine) => [
+    drawnFlat(3, [
+      {
+        at: [
+          [0.7, 0.3],
+          [0.7, -4.3],
+          [1.4, -5.2],
+          [2.2, -4.5],
+          [3.1, -5.4],
+          [3.7, -4.2],
+          [4.5, -3.8],
+          [4.6, 0.3],
+          [3.7, 0.3],
+          [3.7, -1.7],
+          [2.75, -3.1],
+          [1.8, -1.7],
+          [1.8, 0.3],
+        ],
+        material: "stone",
+        light: 0.5,
+      },
+    ]),
+    drawnFlat(2, [
+      {
+        at: [
+          [-3.5, 0.5],
+          [-3.5, -8.7],
+          [-3, -10.5],
+          [-2.3, -9.1],
+          [-1.5, -9.8],
+          [-1.1, -7.6],
+          [-0.5, -7],
+          [-0.5, 0.6],
+        ],
+        material: "stone",
+        light: 0.8,
+      },
+      {
+        at: [
+          [-0.5, 0.6],
+          [-0.5, -7],
+          [0.1, -5.6],
+          [0.9, -4.9],
+          [0.9, 0.3],
+        ],
+        material: "stone",
+        light: 0.2,
+      },
+      {
+        at: [
+          [-2.5, -6.2],
+          [-1.7, -6.2],
+          [-1.7, -4.6],
+          [-2.1, -5.1],
+          [-2.5, -4.6],
+        ],
+        material: "dark",
+        light: 0,
+        even: true,
+      },
+      ...(fine
+        ? [
+            {
+              at: [
+                [-2.6, 0.5],
+                [-2.6, -1.5],
+                [-2.05, -2.3],
+                [-1.5, -1.5],
+                [-1.5, 0.5],
+              ] as const,
+              material: "dark" as const,
+              light: 0,
+              even: true,
+            },
+          ]
+        : []),
+    ]),
+    drawnFlat(-3, [
+      {
+        at: [
+          [-4.3, 0.9],
+          [-4, 0.1],
+          [-3.3, 0.2],
+          [-3.1, 0.9],
+        ],
+        material: "stone",
+        light: 0.66,
+      },
+      {
+        at: [
+          [1.2, 1],
+          [1.5, 0.3],
+          [2.4, 0.4],
+          [2.5, 1.05],
+        ],
+        material: "stone",
+        light: 0.6,
+      },
+    ]),
+  ],
+};
diff --git a/src/render/paint/mark-parts.ts b/src/render/paint/mark-parts.ts
index e8a73dea..f02606fd 100644
--- a/src/render/paint/mark-parts.ts
+++ b/src/render/paint/mark-parts.ts
@@ -1,16 +1,57 @@
-import type { Box } from "../geometry.ts";
+import type { Box, Pt } from "../geometry.ts";
+import { roundTo } from "./arithmetic.ts";
+import type { Part } from "./mark-faces.ts";
+import { FAR_VIEW } from "./mark-far-view.ts";
 import type { MarkKind } from "./mark-kinds.ts";
+import { NEAR_VIEW } from "./mark-near-view.ts";
 
-const NOTHING: Box = { x: 0, y: 0, w: 0, h: 0 };
+/** From this growth on a place is drawn house by house. It falls between the second depth and the third. */
+const NEAR_FROM = 1.8;
 
-export const markParts: (kind: MarkKind, growth: number) => ReadonlyArray<never> = () => [];
+const TENTHS = 10;
+
+/** The parts of a place, from the furthest to the nearest. */
+export const markParts = (kind: MarkKind, growth: number): ReadonlyArray<Part> => {
+  const near = growth >= NEAR_FROM;
+  const parts = near ? NEAR_VIEW[kind](true) : (FAR_VIEW[kind] ?? NEAR_VIEW[kind](false));
+  return parts.toSorted((a, b) => b.near - a.near);
+};
+
+type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };
+
+const edgesOf = (points: ReadonlyArray<Pt>): Edges => ({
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
+const markBox = (kind: MarkKind): Box => {
+  const parts = [1, NEAR_FROM].flatMap((growth) => markParts(kind, growth));
+  const { left, top, right, bottom } = edgesOf(parts.flatMap((part) => part.hull));
+  const x = Math.floor(left * TENTHS) / TENTHS;
+  const y = Math.floor(top * TENTHS) / TENTHS;
+  return {
+    x,
+    y,
+    w: roundTo(Math.ceil(right * TENTHS) / TENTHS - x, TENTHS),
+    h: roundTo(Math.ceil(bottom * TENTHS) / TENTHS - y, TENTHS),
+  };
+};
+
+/** What a name keeps out of, at a growth of 1 and from the settlement's point: the whole drawing with its flag, near view and far, out to the next tenth. */
 export const MARK_BOX: Readonly<Record<MarkKind, Box>> = {
-  capital: NOTHING,
-  seat: NOTHING,
-  town: NOTHING,
-  village: NOTHING,
-  hamlet: NOTHING,
-  farmstead: NOTHING,
-  mill: NOTHING,
-  ruin: NOTHING,
+  capital: markBox("capital"),
+  seat: markBox("seat"),
+  town: markBox("town"),
+  village: markBox("village"),
+  hamlet: markBox("hamlet"),
+  farmstead: markBox("farmstead"),
+  mill: markBox("mill"),
+  ruin: markBox("ruin"),
 };
diff --git a/src/render/paint/mark-picture.ts b/src/render/paint/mark-picture.ts
index 9e091dd1..5ff44830 100644
--- a/src/render/paint/mark-picture.ts
+++ b/src/render/paint/mark-picture.ts
@@ -1,8 +1,12 @@
 import type { Box } from "../geometry.ts";
 import type { Rgb } from "./arithmetic.ts";
+import { makeClearCanvas } from "./clear-canvas.ts";
 import { encodeClear } from "./clear-png.ts";
 import type { PaintLook } from "./look.ts";
+import { paintMark } from "./mark-brush.ts";
 import type { FlaggedKind, MarkKind } from "./mark-kinds.ts";
+import { MARK_BOX } from "./mark-parts.ts";
+import { noisesFor } from "./noise.ts";
 
 /** One kind as a map wears it. `growth` is its size against the whole map's; `fineness` is dots to a unit of a sheet 1500 wide. A capital and a realm seat fly their realm's colour, and no other kind has one. */
 export type Mark = { readonly growth: number; readonly fineness: number } & (
@@ -11,7 +15,22 @@ export type Mark = { readonly growth: number; readonly fineness: number } & (
 /** `box` is where the picture lies, from the settlement's point and in units of a sheet 1500 wide. */
 export type MarkPicture = { readonly png: Uint8Array; readonly box: Box };
 
-export const markPicture: (look: PaintLook, mark: Mark) => MarkPicture = () => ({
-  png: encodeClear({ w: 1, h: 1, rgba: new Uint8Array(4) }),
-  box: { x: 0, y: 0, w: 1, h: 1 },
-});
+/** Room round the mark's own box for its shade. */
+const ROOM = 3.2;
+const NOISE = 7;
+const SEED = 3;
+
+/** One place on a clear ground. It takes no chart number and no position, so the same mark is the same bytes on every chart, painted once and laid wherever it stands. */
+export const markPicture = (look: PaintLook, mark: Mark): MarkPicture => {
+  const { kind, growth, fineness } = mark;
+  const own = MARK_BOX[kind];
+  const foot = { x: (ROOM - own.x) * growth, y: (ROOM - own.y) * growth };
+  const w = Math.round((own.w + 2 * ROOM) * growth * fineness);
+  const h = Math.round((own.h + 2 * ROOM) * growth * fineness);
+  const canvas = makeClearCanvas({ w, h, scale: fineness, zoom: 1 });
+  paintMark(canvas, look, noisesFor(NOISE).a, { kind, foot, growth, seed: SEED }, "tint" in mark ? mark.tint : null);
+  return {
+    png: encodeClear(canvas.picture()),
+    box: { x: -foot.x, y: -foot.y, w: w / fineness, h: h / fineness },
+  };
+};
diff --git a/src/render/paint/mark-pieces.ts b/src/render/paint/mark-pieces.ts
new file mode 100644
index 00000000..31c1f7b4
--- /dev/null
+++ b/src/render/paint/mark-pieces.ts
@@ -0,0 +1,93 @@
+import { drawnFlat, type Part, type Shape } from "./mark-faces.ts";
+
+type Corner = readonly [number, number];
+
+const FLAG_NEAR = -90;
+const WHEEL_NEAR = -80;
+const FURROWS_NEAR = 9;
+
+export const pennant = (x: number, top: number, long: number, deep = 1): Part =>
+  drawnFlat(FLAG_NEAR, [
+    {
+      at: [
+        [x - 0.11, top + 3],
+        [x + 0.11, top + 3],
+        [x + 0.11, top - 0.3],
+        [x - 0.11, top - 0.3],
+      ],
+      material: "dark",
+      light: 0.2,
+    },
+    {
+      at: [
+        [x + 0.11, top],
+        [x + long * 0.3, top - 0.18 * deep],
+        [x + long * 0.62, top + 0.22 * deep],
+        [x + long, top + 0.5 * deep],
+        [x + long * 0.6, top + 0.98 * deep],
+        [x + long * 0.3, top + 1.12 * deep],
+        [x + 0.11, top + 1.5 * deep],
+      ],
+      material: "realm",
+      light: 0.86,
+    },
+  ]);
+
+const HALF_ROOT_THREE = 0.866;
+const TWELFTHS: ReadonlyArray<Corner> = [
+  [1, 0],
+  [HALF_ROOT_THREE, 0.5],
+  [0.5, HALF_ROOT_THREE],
+  [0, 1],
+  [-0.5, HALF_ROOT_THREE],
+  [-HALF_ROOT_THREE, 0.5],
+  [-1, 0],
+  [-HALF_ROOT_THREE, -0.5],
+  [-0.5, -HALF_ROOT_THREE],
+  [0, -1],
+  [0.5, -HALF_ROOT_THREE],
+  [HALF_ROOT_THREE, -0.5],
+];
+
+export const wheel = (cx: number, cy: number, r: number, fine: boolean): Part => {
+  const ring = (radius: number): Corner[] => TWELFTHS.map(([a, b]) => [cx + a * radius, cy + b * radius]);
+  const spoke = (i: number): Corner[] => {
+    const ends = ring(r * 0.9);
+    const [ax, ay] = ends[i]!;
+    const [bx, by] = ends[i + 6]!;
+    const half = 0.11 * r * 0.5;
+    const dx = ((by - ay) / (2 * r)) * half;
+    const dy = ((ax - bx) / (2 * r)) * half;
+    return [
+      [ax + dx, ay + dy],
+      [bx + dx, by + dy],
+      [bx - dx, by - dy],
+      [ax - dx, ay - dy],
+    ];
+  };
+  const outer = ring(r);
+  const inner = ring(r * 0.7).reverse();
+  return drawnFlat(WHEEL_NEAR, [
+    { at: ring(r * 0.86), material: "dark", light: 0.3, even: true },
+    { at: [...outer, outer[0]!, inner.at(-1)!, ...inner], material: "timber", light: 0.78 },
+    ...(fine ? [0, 1, 2, 3, 4, 5] : [0, 3]).map((i): Shape => ({ at: spoke(i), material: "timber", light: 0.66 })),
+  ]);
+};
+
+const STRIPS = 5;
+const inField = (u: number, v: number): Corner => [-0.4 + u * 4.2 + v * 0.9, 1.1 - v * 1.5 - u * 0.25];
+
+export const furrows: Part = drawnFlat(
+  FURROWS_NEAR,
+  Array.from({ length: STRIPS }, (_, i): Shape => {
+    const a = i / STRIPS;
+    const b = (i + 1) / STRIPS;
+    const green = i % 2 === 1;
+    return {
+      at: [inField(0.16 * (1 - a), a), inField(1, a), inField(1, b), inField(0.16 * (1 - b), b)],
+      material: green ? "leaf" : "earth",
+      light: green ? 0.86 : 0.7,
+      even: true,
+    };
+  }),
+);
diff --git a/src/render/paint/mark-solids.ts b/src/render/paint/mark-solids.ts
new file mode 100644
index 00000000..a951ce8b
--- /dev/null
+++ b/src/render/paint/mark-solids.ts
@@ -0,0 +1,273 @@
+import {
+  between,
+  DOWN,
+  face,
+  onSheet,
+  partOf,
+  turned,
+  type Face,
+  type Material,
+  type Part,
+  type Spot,
+} from "./mark-faces.ts";
+
+const STRAIGHT_DOWN = { x: 0, y: 1 };
+const FACING = [1, -1] as const;
+type Facing = (typeof FACING)[number];
+
+type House = {
+  readonly x: number;
+  readonly y: number;
+  readonly long: number;
+  readonly deep: number;
+  readonly high: number;
+  readonly roof: number;
+  readonly turn: number;
+  readonly material?: Material;
+  readonly walls?: Material;
+  readonly tone?: number;
+  readonly windows?: number;
+};
+
+/** A house with its ridge along its length. Doors and windows are cut in the near view alone. */
+export const house = (h: House, fine: boolean): Part => {
+  const { material = "tile", walls = "wall", tone = 0, windows = Math.max(1, Math.round(h.long / 1.5)) } = h;
+  const [c, s] = turned(h.turn);
+  const hl = h.long / 2;
+  const hd = h.deep / 2;
+  const eave = 0.1 * h.deep;
+  const at = (a: number, b: number, z: number): Spot => [h.x + a * c - b * s, h.y + a * s + b * c, z];
+  const ridge = h.high + h.roof;
+  const lip = h.high - (eave * h.roof) / hd;
+  const over = hl + eave;
+  const upright = (a: number, b: number, z0: number, z1: number, d: Facing): Spot[] => [
+    at(-a * d, b, z0),
+    at(a * d, b, z0),
+    at(a * d, b, z1),
+    at(-a * d, b, z1),
+  ];
+  const gable = (a: number, d: Facing): Spot[] => [
+    at(a, -hd * d, 0),
+    at(a, hd * d, 0),
+    at(a, hd * d, h.high),
+    at(a, 0, ridge),
+    at(a, -hd * d, h.high),
+  ];
+  const slope = (d: Facing): Spot[] => [
+    at(-over * d, -hd * d - eave * d, lip),
+    at(over * d, -hd * d - eave * d, lip),
+    at(over * d, 0, ridge),
+    at(-over * d, 0, ridge),
+  ];
+  const fall = (d: Facing): Spot => between(at(0, 0, ridge), at(0, -d * hd, h.high));
+  const windowAt = (i: number, d: Facing): Spot[] => {
+    const a = -hl + (h.long * (i + 0.5)) / windows;
+    const half = 0.17 * d;
+    const [low, high] = [h.high * 0.42, h.high * 0.76];
+    return [
+      at(a - half, -hd * d, low),
+      at(a + half, -hd * d, low),
+      at(a + half, -hd * d, high),
+      at(a - half, -hd * d, high),
+    ];
+  };
+  const doorAt = (d: Facing): Spot[] => {
+    const half = 0.22 * d;
+    const high = h.high * 0.66;
+    return [at(hl * d, -half, 0), at(hl * d, half, 0), at(hl * d, half, high), at(hl * d, -half, high)];
+  };
+  const openings = [
+    ...Array.from({ length: windows }, (_, i) => FACING.map((d) => windowAt(i, d))).flat(),
+    ...FACING.map(doorAt),
+  ];
+  return partOf(
+    h.y - 0.3 * hd,
+    [
+      ...FACING.flatMap((d) => face(upright(hl, -hd * d, 0, h.high, d), walls)),
+      ...FACING.flatMap((d) => face(gable(hl * d, d), walls)),
+      ...(fine ? openings.flatMap((o) => face(o, "dark", DOWN, true)) : []),
+      ...FACING.flatMap((d) => face(slope(d), material, fall(d))),
+    ],
+    tone,
+  );
+};
+
+type Tower = {
+  readonly x: number;
+  readonly y: number;
+  readonly r: number;
+  readonly high: number;
+  readonly roof?: number;
+  readonly tone?: number;
+};
+
+const SIDES = 16;
+const FIRST_SEEN = 8;
+const SLITS = [
+  { side: 11, up: 0.38, shift: -0.175 },
+  { side: 12, up: 0.68, shift: 0.075 },
+];
+
+const roundWall = (
+  ring: (i: number, z: number) => Spot,
+  from: number,
+  count: number,
+  foot: number,
+  top: (i: number) => number,
+) =>
+  Array.from({ length: count }, (_, n) => from + n).flatMap((i) =>
+    face([ring(i, foot), ring(i + 1, foot), ring(i + 1, top(i)), ring(i, top(i))], "stone"),
+  );
+
+/** A round tower under a cone, or open and toothed where it has no roof. */
+export const tower = (t: Tower, fine: boolean): Part => {
+  const { roof = 0, tone = 0 } = t;
+  const ringOf =
+    (r: number) =>
+    (i: number, z: number): Spot => {
+      const [c, s] = turned(i);
+      return [t.x + c * r, t.y + s * r, z];
+    };
+  const slit = ({ side, up, shift }: (typeof SLITS)[number]): Face[] => {
+    const ring = ringOf(t.r * 1.01);
+    const [low, high] = [t.high * up, t.high * up + 0.62];
+    const narrowed = ([x, y, z]: Spot): Spot => [t.x + (x - t.x) * 0.42 + shift * t.r, y, z];
+    return face(
+      [ring(side, low), ring(side + 1, low), ring(side + 1, high), ring(side, high)].map(narrowed),
+      "dark",
+      DOWN,
+      true,
+    );
+  };
+  const shaft = roundWall(ringOf(t.r), FIRST_SEEN, SIDES - FIRST_SEEN, 0, () => t.high);
+  const slits = fine ? SLITS.flatMap(slit) : [];
+  const near = t.y - 0.5 * t.r;
+  if (roof > 0) {
+    const eaves = ringOf(t.r * 1.22);
+    const tip: Spot = [t.x, t.y, t.high + roof];
+    const cone = Array.from({ length: 10 }, (_, n) => FIRST_SEEN - 1 + n).flatMap((i) =>
+      face([eaves(i, t.high - 0.1), eaves(i + 1, t.high - 0.1), tip], "slate", between(tip, eaves(i, t.high))),
+    );
+    return partOf(near, [...shaft, ...slits, ...cone], tone);
+  }
+  const floor: Face = {
+    outline: Array.from({ length: SIDES }, (_, i) => onSheet(ringOf(t.r * 1.14 * 0.94)(i, t.high + 0.1))),
+    material: "stone",
+    light: 0.34,
+    run: STRAIGHT_DOWN,
+    even: true,
+  };
+  const teeth = roundWall(ringOf(t.r * 1.14), 0, SIDES, t.high, (i) => t.high + (i % 2 === 0 ? 0.75 : 0.2));
+  return partOf(near, [...shaft, floor, ...slits, ...teeth], tone);
+};
+
+type Curtain = {
+  readonly from: readonly [number, number];
+  readonly to: readonly [number, number];
+  readonly high: number;
+  readonly near: number;
+  readonly gate?: number;
+};
+
+/** A stretch of toothed wall between two points on the ground, seen from outside; `gate` is how far along it an archway stands. */
+export const curtain = ({ from, to, high, near, gate = -1 }: Curtain, fine: boolean): Part => {
+  const [x0, y0] = from;
+  const dx = to[0] - x0;
+  const dy = to[1] - y0;
+  const l = Math.sqrt(dx * dx + dy * dy);
+  const at = (v: number, z: number): Spot => [x0 + dx * v, y0 + dy * v, z];
+  const teeth = Math.max(2, Math.round(l / (fine ? 1.5 : 2.3)));
+  const tooth = high + (fine ? 0.62 : 0.8);
+  const top = Array.from({ length: teeth }, (_, n) => teeth - 1 - n).flatMap((i) => [
+    at((i + 1) / teeth, high),
+    at((i + 0.56) / teeth, high),
+    at((i + 0.56) / teeth, tooth),
+    at(i / teeth, tooth),
+  ]);
+  const front = face([at(0, 0), at(1, 0), ...top, at(0, high)], "stone");
+  const flatOn = (spots: ReadonlyArray<Spot>, material: Material, light: number): Face => ({
+    outline: spots.map(onSheet),
+    material,
+    light,
+    run: STRAIGHT_DOWN,
+    even: true,
+  });
+  const walk = [at(0, high * 0.94), at(1, high * 0.94), at(1, high * 0.86), at(0, high * 0.86)];
+  const arch = (g: number): Spot[] => {
+    const w = 0.95 / l;
+    const hh = high * 0.72;
+    return [
+      at(g - w, 0),
+      at(g + w, 0),
+      at(g + w, hh * 0.62),
+      at(g + w * 0.7, hh * 0.9),
+      at(g, hh),
+      at(g - w * 0.7, hh * 0.9),
+      at(g - w, hh * 0.62),
+    ];
+  };
+  return partOf(near, [
+    ...front,
+    ...(fine ? [flatOn(walk, "stone", (front[0]?.light ?? 0.5) * 0.7)] : []),
+    ...(gate < 0 ? [] : [flatOn(arch(gate), "dark", 0)]),
+  ]);
+};
+
+type Keep = {
+  readonly x: number;
+  readonly y: number;
+  readonly wide: number;
+  readonly deep: number;
+  readonly high: number;
+  readonly turn: number;
+};
+
+const KEEP_TEETH = 3;
+const KEEP_SLITS = [
+  [0.3, 0.42],
+  [0.7, 0.42],
+  [0.5, 0.72],
+] as const;
+
+/** A square keep with a toothed top. */
+export const keep = (k: Keep, fine: boolean): Part => {
+  const [c, s] = turned(k.turn);
+  const a = k.wide / 2;
+  const b = k.deep / 2;
+  const corners = [
+    [-a, -b],
+    [a, -b],
+    [a, b],
+    [-a, b],
+  ] as const;
+  const sideFaces = (i: number): Face[] => {
+    const [u0, v0] = corners[i]!;
+    const [u1, v1] = corners[(i + 1) % corners.length]!;
+    const on = (t: number, z: number): Spot => {
+      const u = u0 + (u1 - u0) * t;
+      const v = v0 + (v1 - v0) * t;
+      return [k.x + u * c - v * s, k.y + u * s + v * c, z];
+    };
+    const tooth = (j: number): Spot[] => {
+      const q0 = j / (KEEP_TEETH - 0.45);
+      const q1 = Math.min(1, (j + 0.55) / (KEEP_TEETH - 0.45));
+      const crest = [on(q1, k.high), on(q1, k.high + 0.7), on(q0, k.high + 0.7)];
+      return j > 0 ? [...crest, on(q0, k.high)] : crest;
+    };
+    const teeth = Array.from({ length: KEEP_TEETH }, (_, n) => tooth(KEEP_TEETH - 1 - n)).flat();
+    const slits = KEEP_SLITS.flatMap(([t, up]) => {
+      const [low, high] = [k.high * up, k.high * up + 0.8];
+      return face(
+        [on(t - 0.035, low), on(t + 0.035, low), on(t + 0.035, high), on(t - 0.035, high)],
+        "dark",
+        DOWN,
+        true,
+      );
+    });
+    return [...face([on(0, 0), on(1, 0), ...teeth], "stone"), ...(fine ? slits : [])];
+  };
+  return partOf(
+    k.y - b,
+    corners.flatMap((_, i) => sideFaces(i)),
+  );
+};
```

### 6. The reeds' tests, over stubs

The stub hands over the hills and paints nothing, and `pictureSource` hands over no reeds until commit 10. Run `node --test --test-timeout=600000 test/render/marsh-tufts.test.ts test/render/paint/reeds.test.ts test/render/paint/bytes.test.ts`. **Six red, one green:**

| Test | Its red |
|---|---|
| the painter is handed every marsh tuft | `chart 42 whole`, the hills against the tufts |
| a style that draws no glyphs of its own | the hills against the tufts |
| a clump of reeds is painted where the reading has one | `a clump in the reading is not painted` |
| stage one | `reeds` on every sheet, and no other part |
| stage two | `colours` on the five sheets, and no other part |
| stage three | `jpeg` on the five sheets |

The one that stays green is the rounding test.

```diff
diff --git a/src/render/layers/glyphs.ts b/src/render/layers/glyphs.ts
index 029b9126..ad6ce6dd 100644
--- a/src/render/layers/glyphs.ts
+++ b/src/render/layers/glyphs.ts
@@ -6,6 +6,7 @@ import type { Projection } from "../transform.ts";
 import type { Rng } from "../../core/rng.ts";
 import type { UvWindow } from "../../terrain/heightfield.ts";
 import type { World } from "../../world/types.ts";
+import type { Reeds } from "../paint/reeds.ts";
 import {
   MARK_NAME_PAD,
   marksClearOf,
@@ -243,3 +244,10 @@ function glyphMarks(ctx: RenderCtx, names: ReadonlyArray<Box>): Mark[] {
 export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode | null {
   return ctx.style.glyphs ? glyphUses(glyphMarks(ctx, names)) : null;
 }
+
+/** Where a painted sheet has reeds: where an engraved one has its marsh tufts. */
+export function marshTufts(ctx: RenderCtx, names: ReadonlyArray<Box>): Reeds[] {
+  return glyphMarks(ctx, names)
+    .filter((m) => m.kind === "hill")
+    .map(({ x, y, scale }) => ({ x, y, size: scale }));
+}
diff --git a/src/render/paint/paint.ts b/src/render/paint/paint.ts
index 22e934d5..a69137b2 100644
--- a/src/render/paint/paint.ts
+++ b/src/render/paint/paint.ts
@@ -8,6 +8,7 @@ import { noisesFor, type Noise } from "./noise.ts";
 import { drawPeak } from "./peak.ts";
 import { layPlanes } from "./planes.ts";
 import type { PaintReading } from "./reading.ts";
+import { drawReeds } from "./reeds.ts";
 import { risePlane } from "./rise.ts";
 import { seaColour } from "./sea.ts";
 import type { Seat } from "./seat.ts";
@@ -41,5 +42,6 @@ export const paint = (reading: PaintReading, look: PaintLook, view: PaintView):
   const seats = seatStamps(reading, planes);
   const grounds = seats.map((seat) => canvas.at(pixelAt(raster, seat.x, seat.y)));
   seats.forEach((seat, i) => stamp(canvas, look, noises.a, seat, grounds[i]!));
+  for (const reeds of reading.reeds) drawReeds(canvas, look, noises.a, reeds);
   return { w, h, rgb: finish(canvas, reading.sheet, shore, look, noises) };
 };
diff --git a/src/render/paint/reading.ts b/src/render/paint/reading.ts
index e5491804..71de9f20 100644
--- a/src/render/paint/reading.ts
+++ b/src/render/paint/reading.ts
@@ -3,8 +3,18 @@ import type { World } from "../../world/types.ts";
 import type { Box } from "../geometry.ts";
 import type { Projection } from "../transform.ts";
 import { roundTo } from "./arithmetic.ts";
+import type { Reeds } from "./reeds.ts";
 
-export const READING_STEPS = { land: 1e6, temperature: 1e6, rivers: 1000, coast: 100, towns: 64, names: 64 } as const;
+export const READING_STEPS = {
+  land: 1e6,
+  temperature: 1e6,
+  rivers: 1000,
+  coast: 100,
+  towns: 64,
+  names: 64,
+  reeds: 10,
+  reedSizes: 100,
+} as const;
 export type RoundedPart = keyof typeof READING_STEPS;
 export type Rounding = (part: RoundedPart, value: number) => number;
 export type PaintSource = {
@@ -12,10 +22,11 @@ export type PaintSource = {
   readonly proj: Projection;
   readonly coast: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
   readonly names: ReadonlyArray<Box>;
+  readonly reeds: ReadonlyArray<Reeds>;
 };
 export const toStep: Rounding = (part, value) => roundTo(value, READING_STEPS[part]);
 
-export function readSheet({ world, proj, coast, names }: PaintSource, round: Rounding = toStep) {
+export function readSheet({ world, proj, coast, names, reeds }: PaintSource, round: Rounding = toStep) {
   const { elev, seaLevel: sea } = world;
   const { min, max } = minMax(elev);
   return {
@@ -47,6 +58,11 @@ export function readSheet({ world, proj, coast, names }: PaintSource, round: Rou
       w: round("names", b.w),
       h: round("names", b.h),
     })),
+    reeds: reeds.map(({ x, y, size }) => ({
+      x: round("reeds", x),
+      y: round("reeds", y),
+      size: round("reedSizes", size),
+    })),
   };
 }
 export type PaintReading = ReturnType<typeof readSheet>;
diff --git a/src/render/paint/reeds.ts b/src/render/paint/reeds.ts
new file mode 100644
index 00000000..529c2143
--- /dev/null
+++ b/src/render/paint/reeds.ts
@@ -0,0 +1,9 @@
+import type { Pt } from "../geometry.ts";
+import type { Canvas } from "./canvas.ts";
+import type { PaintLook } from "./look.ts";
+import type { Noise } from "./noise.ts";
+
+/** A clump of reeds by its foot; a `size` of 1 is fourteen units across. */
+export type Reeds = Pt & { readonly size: number };
+
+export const drawReeds: (canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds) => void = () => {};
diff --git a/src/render/picture.ts b/src/render/picture.ts
index 101d0336..4511273d 100644
--- a/src/render/picture.ts
+++ b/src/render/picture.ts
@@ -44,6 +44,7 @@ export function pictureSource(ctx: RenderCtx, names: ReadonlyArray<Box>): PaintS
     proj: painted,
     coast: ctx.coastRings.map((ring) => ring.map(([x, y]) => [at(x), at(y)] as const)),
     names: names.map((b) => ({ x: at(b.x), y: at(b.y), w: b.w / k, h: b.h / k })),
+    reeds: [],
   };
 }
 
diff --git a/test-support/paint-sheets.ts b/test-support/paint-sheets.ts
index 529ccf14..7918d1b7 100644
--- a/test-support/paint-sheets.ts
+++ b/test-support/paint-sheets.ts
@@ -1,3 +1,4 @@
+import { marshTufts } from "../src/render/layers/glyphs.ts";
 import { layOut } from "../src/render/map-renderer.ts";
 import { paint, type Painting } from "../src/render/paint/paint.ts";
 import {
@@ -35,7 +36,13 @@ const closeUpWorld = (): World => {
 export const sourceOf = (sheet: string): PaintSource => {
   const world = sheet === CLOSE_UP ? closeUpWorld() : generateWorld(defaultRecipe(Number(sheet)));
   const { ctx, labelled } = layOut(world, { style: "antique", widthPx: 1500 });
-  return { world, proj: ctx.proj, coast: ctx.coastRings, names: labelled.nameBoxes };
+  return {
+    world,
+    proj: ctx.proj,
+    coast: ctx.coastRings,
+    names: labelled.nameBoxes,
+    reeds: marshTufts(ctx, labelled.nameBoxes),
+  };
 };
 
 export type Nearest = {
@@ -51,7 +58,16 @@ export type SheetReading = {
 };
 
 const read = (sheet: string): SheetReading => {
-  const raw: Record<RoundedPart, number[]> = { land: [], temperature: [], rivers: [], coast: [], towns: [], names: [] };
+  const raw: Record<RoundedPart, number[]> = {
+    land: [],
+    temperature: [],
+    rivers: [],
+    coast: [],
+    towns: [],
+    names: [],
+    reeds: [],
+    reedSizes: [],
+  };
   const nearest = new Map<RoundedPart, Nearest>();
   const reading = readSheet(sourceOf(sheet), (part, value) => {
     const index = raw[part].push(value) - 1;
diff --git a/test/render/marsh-tufts.test.ts b/test/render/marsh-tufts.test.ts
new file mode 100644
index 00000000..fd693fac
--- /dev/null
+++ b/test/render/marsh-tufts.test.ts
@@ -0,0 +1,47 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { glyphsLayer, marshTufts } from "../../src/render/layers/glyphs.ts";
+import { layOut } from "../../src/render/map-renderer.ts";
+import type { StyleName } from "../../src/render/style.ts";
+import { renderSvg } from "../../src/render/svg.ts";
+import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
+import { generateRegionWorld } from "../../src/world/region.ts";
+import type { World } from "../../src/world/types.ts";
+
+const whole = generateWorld(defaultRecipe(42));
+const closeUp = generateRegionWorld(whole, {
+  window: { u0: 0.25, v0: 0.25, u1: 0.75, v1: 0.75 },
+  gridW: 320,
+  gridH: 240,
+  title: "A close-up",
+});
+const TUFT = /href="#gl-marsh"[^>]*translate\((\S+) (\S+)\) scale\((\S+)\)/g;
+
+const sheetOf = (world: World, style: StyleName) => {
+  const { ctx, labelled } = layOut(world, { style, widthPx: 1500 });
+  return { ctx, names: labelled.nameBoxes };
+};
+const engraved = (world: World): string[] => {
+  const { ctx, names } = sheetOf(world, "antique");
+  return [...renderSvg(glyphsLayer(ctx, names)!).matchAll(TUFT)].map(([, x, y, size]) => `${x} ${y} ${size}`);
+};
+const handedOver = (world: World, style: StyleName): string[] => {
+  const { ctx, names } = sheetOf(world, style);
+  return marshTufts(ctx, names).map(({ x, y, size }) => `${x.toFixed(1)} ${y.toFixed(1)} ${size.toFixed(2)}`);
+};
+
+test("the painter is handed every marsh tuft the engraved sheet draws, in its place and at its size and in the order it is drawn, and nothing else (Issue #1641)", () => {
+  for (const [name, world] of [
+    ["whole", whole],
+    ["close-up", closeUp],
+  ] as const) {
+    const drawn = engraved(world);
+    assert.ok(drawn.length > 0, `chart 42 ${name} draws no tuft, so this reads nothing`);
+    assert.deepEqual(handedOver(world, "antique"), drawn, `chart 42 ${name}`);
+  }
+});
+
+test("a style that draws no glyphs of its own hands over the same tufts (Issue #1641)", () => {
+  assert.equal(glyphsLayer(sheetOf(whole, "nautical").ctx, []), null, "nautical draws glyphs, so this reads nothing");
+  assert.deepEqual(handedOver(whole, "nautical"), engraved(whole));
+});
diff --git a/test/render/paint/bytes.test.ts b/test/render/paint/bytes.test.ts
index 9c471964..3342071d 100644
--- a/test/render/paint/bytes.test.ts
+++ b/test/render/paint/bytes.test.ts
@@ -16,71 +16,71 @@ import {
   type SheetReading,
 } from "../../../test-support/paint-sheets.ts";
 
-const STAGE_ONE_PARTS = ["sheet", "land", "temperature", "growth", "rivers", "coast", "towns", "names"];
+const STAGE_ONE_PARTS = ["sheet", "land", "temperature", "growth", "rivers", "coast", "towns", "names", "reeds"];
 const ROUNDED = Object.keys(READING_STEPS) as RoundedPart[];
 const STAGE_ONE = [
-  "1 91b0b433 f8c4a4c7 adc2e349 9f965079 756d4416 53f87f9f bd089313 baef263f",
-  "2 2ba84861 34f270a6 9eee7189 768588b4 65c8ad85 259e509e b66af978 130a1ef9",
-  "3 5988f265 56abf03e a8a317d7 61d6016c ef51f59e 5271b381 e8af69e9 55058c48",
-  "4 2b954382 b097e8c8 62c5fb83 7469d5fc f46c922c 85c7d74e fb73a095 04d5a21d",
-  "5 4a5ab8e9 115e3346 88735292 5b8445b5 3ca66548 68364f14 8f710083 1ca98ef9",
-  "6 aca013dd d8fe8f6f d169989b 67860dbd ad45c098 3eaa5778 fc065048 10a88061",
-  "7 a6d11949 0bd84a73 3b3d68fc 0e9c0c6d f753542f 21ee4552 c3a80a95 944a5cc8",
-  "8 cc4123ae 163261fb 2cbe961e 75e85da3 b2bd6523 517361de b746cf89 f2cabe14",
-  "9 661a1a0f af5bbb3b d584c3fd ffdfd895 63bf9346 4e654a99 205070e3 cd5be304",
-  "10 a72cfc6b 49a1d8b2 0d5df2e0 3d41ed96 c9924f8f f42a0db7 c58221f3 3b8075c4",
-  "11 cf676fdb f3e34ce8 a190f825 7cc81244 f5b0674f 41bcd951 31a51953 6867d28d",
-  "12 6f536a41 04c96c91 f1fae90c 59f1ac87 ebb60c9e d9110163 239ecc06 29b5d660",
-  "13 9cad09ca 2df6d87a 1800b0b7 68754e2f 005ab245 034b5f9b c2566dab ee40bc24",
-  "14 0660c66d 387feccb cf90e584 97591083 0fdbcfe9 96f39685 311f0c7a 403e177f",
-  "15 69ea4115 af8a43dc a8e39d54 34326808 44926631 4d0961ca a897a9ef 4892956d",
-  "16 f6eb623e 83074034 9d6a93a3 563efbaf c1939bd6 1a995997 136931ca ba38c4b3",
-  "17 12553940 affaead3 cbecb370 a11ae020 4312f5a8 6bc49bb2 4def6ea8 3d3197c9",
-  "18 13a56e80 070abe35 83aedd7a a4e76bb7 7022c973 9cf33e5f 8e63e93c 7c253e7a",
-  "19 2f04fb81 9c506038 b5e4e9dc 518d7d1f e3718135 02160cb4 ea4b22c3 dfebf912",
-  "20 05e870e5 a2295f03 3681a24a 2c37848f b8d7817a ce5ee9a7 af36b8f9 c09dfc9b",
-  "21 04df1fa5 d4a9076b 5bc6f25d b78faf3d 9609bf86 98064ae2 ba8b5cb0 105679df",
-  "22 d432c878 bc5d25ee a70eeff5 e38284b9 63418073 ac0069eb 2aee9630 060a863f",
-  "23 a83d6dd0 8cd1b4a2 ee833c06 dce4b44a 52042e49 5f428f47 b450d736 0d7af668",
-  "24 e8078405 113c3c36 a3c9e785 2d08cd69 12c59b40 977859cd 893b05dd 3ada5841",
-  "25 567bb060 ac10c6bd eb303d98 0aaac283 067d286c 38fd861b 22d68a47 f07bb4dc",
-  "26 0e6c17fb b3b04c1d b9add485 021d371d 35b33f28 2340ce5f 3cf105a6 c7761343",
-  "27 060f75f0 0e8533c3 36e2b7e4 cf9005c2 718490d4 bb183917 0f187b02 2a915049",
-  "28 a711c25e b7eefa96 1a42f9c1 7b5bc5df 6d52be87 68cb9d63 3bcde136 247dee04",
-  "29 c3ac57d3 d6676dc2 b245d2d1 624d4587 cd7e8039 0b10af2b ae65d98d e2506c88",
-  "30 a044561c 19737996 01493428 313d35ae ab429791 04cb65f6 b54548b2 edecf7a7",
-  "31 02ddab3d da456391 439ba956 718b49fa bc5fba11 af154da4 3fd5e9f7 81d765e7",
-  "32 ebbd3675 315f0582 f85139bf de4cb06a 720f7bc7 109982f7 8a520b55 741017c7",
-  "33 afd08b9c 9a3d455c 7b1a86b6 0e73481f deb0d4d2 edcaa7da b43704a7 a18b4f88",
-  "34 a9cb45e0 4fba95d9 ac51a63d c70ee4be fa1dfcf5 57cc9e10 b20d2157 04311779",
-  "35 c113d624 532c7007 9e52afcc 032f0959 254fa45c 45c14341 57251ef6 5f124093",
-  "36 d4d794ee 4730c084 e14a44f2 c7493088 14a464f1 70710df4 abf07b7a 8259297b",
-  "37 b6505538 331f6820 79c0e421 f84aa8a4 54d8e75d fc9f80a6 97fc2b23 7903bc65",
-  "38 6a0e9204 3e2fd2d3 71501039 f07422d2 3a2d83af bf9a75a6 33b4f25f ce991a42",
-  "39 d9866860 6abd2e3b 233b0304 951ebfa2 affba617 757f3ab1 a5b7f0cd 969e84fc",
-  "40 fc2f9e5e 8330927e 9d26b9a5 359759b3 686157af 3edd4d11 8cc310a0 78531d12",
-  "41 3d5218ea 386e8ea9 820fb534 04e8e2eb b326fddd 5529a2be 82c08b26 1e902ae2",
-  "42 a5b9156a 7b97a596 4ce3b253 30800e03 ac6b56a9 8e19d5cb 6230406d ac60944c",
-  "43 7c3176fc c1571bde bff7e643 b8c0a6ac 60751b32 a3401592 92ccd708 34f1455b",
-  "44 f5fcfe0b 1dcb4ead 433918fc 60846b79 084dd597 eef458ac ec4250a4 6517ff92",
-  "45 78beb971 e781fee3 bf9bf51f 48b9d46f 6b4647b8 dad37a95 fc6a9969 8a0e725a",
-  "46 1cb28648 8a2c546a 19613937 febad8c7 c10aac92 46743805 5318baaf bdf688b6",
-  "47 63b629b5 677d5f19 5969d619 02922437 10b00bf5 154e0e45 5da14667 9a122546",
-  "48 cd535498 df50a85c f245ba2a fbc5fa60 bc372cc4 237dcea0 22d61adb db699141",
-  "49 afe1fa19 08e8bc1c eefe59bc 1d4642e6 9de14b75 505a7a23 ff6c9037 18d82e5a",
-  "50 52e18333 45a8f456 2449fc8c 694317b8 2478f113 2b9cc003 a1c96006 b0838c82",
-  "51 7986fc93 32533026 12448c19 fe5e519d f9086350 48e57e9f c0f2d7d8 843de37e",
-  "52 3380cc31 f56b1db9 ca191f43 eab708ad ade89e65 f79751b8 918a334a c98085ee",
-  "53 ddfea0e2 6cb4fff8 c098eee4 c134cfa7 dd3f0099 dd17d9f7 fdca9931 3c70de68",
-  "54 2faf7dcd 0fe5eb6c afe12e53 eec18f47 d60b63db d3dd46c9 1d8f8788 247263f1",
-  "55 0f22eb79 c273f611 6ed34ee4 bfe1e8ff 779e83ff 71c76a2d 842f35bb 4858e97c",
-  "56 1c2f6591 3c02adcf 6911d36a 883183e5 c5d8a618 556f96e4 b9b6439a 667071c3",
-  "57 012a8da2 650a271c 582bf3cb b87d7e93 cd0dd387 f87ace03 a9aad05f e2073c91",
-  "58 3f79cf15 8fbb19c4 a3eab7ad ecc93a07 5604fc76 69e9c67a 7ac2462c 3f930ac1",
-  "59 4d3758e9 72ce35a3 e74d91ad fe29b3d4 bc89ab35 2fdd5ea6 7a60fde3 b5f0aa51",
-  "60 1459fb93 77d3da56 d2aacd6a fe7c5dfd 7014cd6d ecff8bbb f8ccbddc 411eedcd",
-  "61 5590de48 a1cccf41 abc0c8ff e208b25c a572c472 dec39dfc 62e57fc3 1ce0e357",
-  "close-up-34 a9cb45e0 b62f8dd8 a5b4f3f1 306b5565 8504aee3 7b2ddb41 8ce5ebb5 a8989e7a",
+  "1 91b0b433 f8c4a4c7 adc2e349 9f965079 756d4416 53f87f9f bd089313 baef263f c5099b48",
+  "2 2ba84861 34f270a6 9eee7189 768588b4 65c8ad85 259e509e b66af978 130a1ef9 3502a6a2",
+  "3 5988f265 56abf03e a8a317d7 61d6016c ef51f59e 5271b381 e8af69e9 55058c48 9ec1bd62",
+  "4 2b954382 b097e8c8 62c5fb83 7469d5fc f46c922c 85c7d74e fb73a095 04d5a21d 22af4ff0",
+  "5 4a5ab8e9 115e3346 88735292 5b8445b5 3ca66548 68364f14 8f710083 1ca98ef9 2626e9d1",
+  "6 aca013dd d8fe8f6f d169989b 67860dbd ad45c098 3eaa5778 fc065048 10a88061 099df154",
+  "7 a6d11949 0bd84a73 3b3d68fc 0e9c0c6d f753542f 21ee4552 c3a80a95 944a5cc8 d666f166",
+  "8 cc4123ae 163261fb 2cbe961e 75e85da3 b2bd6523 517361de b746cf89 f2cabe14 e09eb6fc",
+  "9 661a1a0f af5bbb3b d584c3fd ffdfd895 63bf9346 4e654a99 205070e3 cd5be304 3e0b4d0b",
+  "10 a72cfc6b 49a1d8b2 0d5df2e0 3d41ed96 c9924f8f f42a0db7 c58221f3 3b8075c4 0584c917",
+  "11 cf676fdb f3e34ce8 a190f825 7cc81244 f5b0674f 41bcd951 31a51953 6867d28d 162310b2",
+  "12 6f536a41 04c96c91 f1fae90c 59f1ac87 ebb60c9e d9110163 239ecc06 29b5d660 80af92d2",
+  "13 9cad09ca 2df6d87a 1800b0b7 68754e2f 005ab245 034b5f9b c2566dab ee40bc24 0b499a74",
+  "14 0660c66d 387feccb cf90e584 97591083 0fdbcfe9 96f39685 311f0c7a 403e177f 24137a71",
+  "15 69ea4115 af8a43dc a8e39d54 34326808 44926631 4d0961ca a897a9ef 4892956d 61d4ccac",
+  "16 f6eb623e 83074034 9d6a93a3 563efbaf c1939bd6 1a995997 136931ca ba38c4b3 0d19b8f5",
+  "17 12553940 affaead3 cbecb370 a11ae020 4312f5a8 6bc49bb2 4def6ea8 3d3197c9 f4e242e0",
+  "18 13a56e80 070abe35 83aedd7a a4e76bb7 7022c973 9cf33e5f 8e63e93c 7c253e7a 446be404",
+  "19 2f04fb81 9c506038 b5e4e9dc 518d7d1f e3718135 02160cb4 ea4b22c3 dfebf912 4d5d9f96",
+  "20 05e870e5 a2295f03 3681a24a 2c37848f b8d7817a ce5ee9a7 af36b8f9 c09dfc9b b8a18c45",
+  "21 04df1fa5 d4a9076b 5bc6f25d b78faf3d 9609bf86 98064ae2 ba8b5cb0 105679df debcc4b8",
+  "22 d432c878 bc5d25ee a70eeff5 e38284b9 63418073 ac0069eb 2aee9630 060a863f f7b40f80",
+  "23 a83d6dd0 8cd1b4a2 ee833c06 dce4b44a 52042e49 5f428f47 b450d736 0d7af668 e1383512",
+  "24 e8078405 113c3c36 a3c9e785 2d08cd69 12c59b40 977859cd 893b05dd 3ada5841 62f4ac65",
+  "25 567bb060 ac10c6bd eb303d98 0aaac283 067d286c 38fd861b 22d68a47 f07bb4dc 9aa6e8d8",
+  "26 0e6c17fb b3b04c1d b9add485 021d371d 35b33f28 2340ce5f 3cf105a6 c7761343 2e64af97",
+  "27 060f75f0 0e8533c3 36e2b7e4 cf9005c2 718490d4 bb183917 0f187b02 2a915049 c87175de",
+  "28 a711c25e b7eefa96 1a42f9c1 7b5bc5df 6d52be87 68cb9d63 3bcde136 247dee04 1eac71e4",
+  "29 c3ac57d3 d6676dc2 b245d2d1 624d4587 cd7e8039 0b10af2b ae65d98d e2506c88 1c011ad5",
+  "30 a044561c 19737996 01493428 313d35ae ab429791 04cb65f6 b54548b2 edecf7a7 a4e38853",
+  "31 02ddab3d da456391 439ba956 718b49fa bc5fba11 af154da4 3fd5e9f7 81d765e7 b88bf11f",
+  "32 ebbd3675 315f0582 f85139bf de4cb06a 720f7bc7 109982f7 8a520b55 741017c7 693188c7",
+  "33 afd08b9c 9a3d455c 7b1a86b6 0e73481f deb0d4d2 edcaa7da b43704a7 a18b4f88 a616b998",
+  "34 a9cb45e0 4fba95d9 ac51a63d c70ee4be fa1dfcf5 57cc9e10 b20d2157 04311779 1632f5b1",
+  "35 c113d624 532c7007 9e52afcc 032f0959 254fa45c 45c14341 57251ef6 5f124093 bcaf19e8",
+  "36 d4d794ee 4730c084 e14a44f2 c7493088 14a464f1 70710df4 abf07b7a 8259297b 96064c51",
+  "37 b6505538 331f6820 79c0e421 f84aa8a4 54d8e75d fc9f80a6 97fc2b23 7903bc65 4479c287",
+  "38 6a0e9204 3e2fd2d3 71501039 f07422d2 3a2d83af bf9a75a6 33b4f25f ce991a42 d8b10e82",
+  "39 d9866860 6abd2e3b 233b0304 951ebfa2 affba617 757f3ab1 a5b7f0cd 969e84fc deaa739b",
+  "40 fc2f9e5e 8330927e 9d26b9a5 359759b3 686157af 3edd4d11 8cc310a0 78531d12 e8db9d57",
+  "41 3d5218ea 386e8ea9 820fb534 04e8e2eb b326fddd 5529a2be 82c08b26 1e902ae2 8c0928ec",
+  "42 a5b9156a 7b97a596 4ce3b253 30800e03 ac6b56a9 8e19d5cb 6230406d ac60944c bd2877c8",
+  "43 7c3176fc c1571bde bff7e643 b8c0a6ac 60751b32 a3401592 92ccd708 34f1455b 52b605de",
+  "44 f5fcfe0b 1dcb4ead 433918fc 60846b79 084dd597 eef458ac ec4250a4 6517ff92 780ace71",
+  "45 78beb971 e781fee3 bf9bf51f 48b9d46f 6b4647b8 dad37a95 fc6a9969 8a0e725a d2cf6491",
+  "46 1cb28648 8a2c546a 19613937 febad8c7 c10aac92 46743805 5318baaf bdf688b6 b77ac2ae",
+  "47 63b629b5 677d5f19 5969d619 02922437 10b00bf5 154e0e45 5da14667 9a122546 300ce307",
+  "48 cd535498 df50a85c f245ba2a fbc5fa60 bc372cc4 237dcea0 22d61adb db699141 f20c1903",
+  "49 afe1fa19 08e8bc1c eefe59bc 1d4642e6 9de14b75 505a7a23 ff6c9037 18d82e5a bea214c6",
+  "50 52e18333 45a8f456 2449fc8c 694317b8 2478f113 2b9cc003 a1c96006 b0838c82 5a07360c",
+  "51 7986fc93 32533026 12448c19 fe5e519d f9086350 48e57e9f c0f2d7d8 843de37e 8ec32e94",
+  "52 3380cc31 f56b1db9 ca191f43 eab708ad ade89e65 f79751b8 918a334a c98085ee 4d78a370",
+  "53 ddfea0e2 6cb4fff8 c098eee4 c134cfa7 dd3f0099 dd17d9f7 fdca9931 3c70de68 36756f76",
+  "54 2faf7dcd 0fe5eb6c afe12e53 eec18f47 d60b63db d3dd46c9 1d8f8788 247263f1 14c24936",
+  "55 0f22eb79 c273f611 6ed34ee4 bfe1e8ff 779e83ff 71c76a2d 842f35bb 4858e97c 9b8736c3",
+  "56 1c2f6591 3c02adcf 6911d36a 883183e5 c5d8a618 556f96e4 b9b6439a 667071c3 950c221b",
+  "57 012a8da2 650a271c 582bf3cb b87d7e93 cd0dd387 f87ace03 a9aad05f e2073c91 f6656455",
+  "58 3f79cf15 8fbb19c4 a3eab7ad ecc93a07 5604fc76 69e9c67a 7ac2462c 3f930ac1 dd2c5f7d",
+  "59 4d3758e9 72ce35a3 e74d91ad fe29b3d4 bc89ab35 2fdd5ea6 7a60fde3 b5f0aa51 1fcbd1cf",
+  "60 1459fb93 77d3da56 d2aacd6a fe7c5dfd 7014cd6d ecff8bbb f8ccbddc 411eedcd 877667b4",
+  "61 5590de48 a1cccf41 abc0c8ff e208b25c a572c472 dec39dfc 62e57fc3 1ce0e357 518dabba",
+  "close-up-34 a9cb45e0 b62f8dd8 a5b4f3f1 306b5565 8504aee3 7b2ddb41 8ce5ebb5 a8989e7a 1e7a47ad",
 ];
 
 const readsOf = (name: string, part: unknown, { nearest }: SheetReading): string => {
@@ -162,11 +162,11 @@ test("every number the reading takes from a world passes through the one roundin
 
 const STAGE_TWO_PARTS = ["cover", "shore", "relief", "warmth", "growth", "woods", "sand", "rivers", "seats", "colours"];
 const STAGE_TWO = [
-  "42 0306f896 7bc57a7d 9502d2b7 dca7d51e b1f59050 ab78b646 798e8455 46082b5f 5fdc91ac 8e3cec5a",
-  "61 83f6fcae 2369ce87 06de5f8a dc781e9b d9dbfa0b 773026c8 b914787a 9f73a3af 59ce7aff 17adcb2c",
-  "47 92d7cf2e 55512776 81ba2d15 592aeef4 3589c5e2 531809e6 c9bc123c 7bc88d0e de62a004 99db507d",
-  "34 cf1978d4 c7fc0fb7 964f4eb5 c6bc2f3a 683c87de 51d387e4 798e8455 98a1c984 a11d3a75 927f0b4a",
-  "close-up-34 3e1eeb04 cf1f89c2 dd132be3 f80b6fe4 5ef87ea2 a2a7778d 798e8455 b3df2f5d 00ac5a99 cfd93cec",
+  "42 0306f896 7bc57a7d 9502d2b7 dca7d51e b1f59050 ab78b646 798e8455 46082b5f 5fdc91ac e1fa7777",
+  "61 83f6fcae 2369ce87 06de5f8a dc781e9b d9dbfa0b 773026c8 b914787a 9f73a3af 59ce7aff da9a5e35",
+  "47 92d7cf2e 55512776 81ba2d15 592aeef4 3589c5e2 531809e6 c9bc123c 7bc88d0e de62a004 a50420ac",
+  "34 cf1978d4 c7fc0fb7 964f4eb5 c6bc2f3a 683c87de 51d387e4 798e8455 98a1c984 a11d3a75 edfcaf0c",
+  "close-up-34 3e1eeb04 cf1f89c2 dd132be3 f80b6fe4 5ef87ea2 a2a7778d 798e8455 b3df2f5d 00ac5a99 e789ec2d",
 ];
 
 const seatsRead = (seats: ReturnType<typeof seatStamps>): string =>
@@ -216,7 +216,7 @@ test("stage two: five painted sheets are the same on every machine, plane by pla
 });
 
 const QUALITY = 80;
-const STAGE_THREE = ["42 089c922b", "61 488386fa", "47 21348f12", "34 4d4d022b", "close-up-34 e102e9b3"];
+const STAGE_THREE = ["42 d0196844", "61 32c08ce8", "47 d0287213", "34 5202ed6d", "close-up-34 d534cb65"];
 
 test("stage three: the pictures our encoder writes of the five painted sheets are the same on every machine (Issue #1615)", () => {
   assert.deepEqual(
diff --git a/test/render/paint/reeds.test.ts b/test/render/paint/reeds.test.ts
new file mode 100644
index 00000000..fb01a0fb
--- /dev/null
+++ b/test/render/paint/reeds.test.ts
@@ -0,0 +1,43 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { paint } from "../../../src/render/paint/paint.ts";
+import type { PaintReading } from "../../../src/render/paint/reading.ts";
+import { TEST_LOOK } from "../../../test-support/paint-look.ts";
+import { readingOf } from "../../../test-support/paint-sheets.ts";
+
+const SCALE = 0.75;
+/** Two dots, in sheet units: a dab is never under two thirds of a dot across, so a small picture's paint runs that far past the drawing. */
+const EDGE = 2 / SCALE;
+/** The furthest a clump of size 1 is drawn from its foot, out of its own numbers: wet ground 1.5 * 5.4 + 1.9 to a side, a head 9 above, wet ground 3 below. 2026-12-31, 4,067 clumps of charts 1 to 61: 8.9, 8.4 and 1.3 at most. */
+const REACH = { side: 10, above: 9, below: 3 };
+/** Inside every clump, and out of its neighbours' reach. */
+const HEART = { side: 2, above: 6, below: 0 };
+
+type Clump = PaintReading["reeds"][number];
+const within = ({ side, above, below }: typeof REACH, edge: number, x: number, y: number) => {
+  return ({ x: cx, y: cy, size }: Clump): boolean =>
+    Math.abs(x - cx) < side * size + edge && y > cy - above * size - edge && y < cy + below * size + edge;
+};
+
+test("a clump of reeds is painted where the reading has one, and nowhere else (Issue #1641)", () => {
+  const { reading } = readingOf("42");
+  assert.ok(reading.reeds.length > 0, "chart 42 has no marsh, so this reads nothing");
+  const view = { scale: SCALE, zoom: 1 };
+  const { w, rgb } = paint(reading, TEST_LOOK, view);
+  const bare = paint({ ...reading, reeds: [] }, TEST_LOOK, view).rgb;
+  const painted = new Set<Clump>();
+  const strays: string[] = [];
+  for (let i = 0; i < rgb.length; i += 3) {
+    if (rgb[i] === bare[i] && rgb[i + 1] === bare[i + 1] && rgb[i + 2] === bare[i + 2]) continue;
+    const x = ((i / 3) % w) / SCALE;
+    const y = Math.floor(i / 3 / w) / SCALE;
+    if (!reading.reeds.some(within(REACH, EDGE, x, y))) strays.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
+    for (const clump of reading.reeds.filter(within(HEART, 0, x, y))) painted.add(clump);
+  }
+  assert.deepEqual(strays, [], "the reeds change dots away from every clump");
+  assert.deepEqual(
+    reading.reeds.filter((clump) => !painted.has(clump)),
+    [],
+    "a clump in the reading is not painted",
+  );
+});
```

### 7. The reeds

All seven go green with the pins as printed. The planner also painted the five sheets with the reeds taken out, and all five read main's own pins again, colours and JPEG, so the reeds are the whole of the move.

```diff
diff --git a/src/render/layers/glyphs.ts b/src/render/layers/glyphs.ts
index ad6ce6dd..10ca1a11 100644
--- a/src/render/layers/glyphs.ts
+++ b/src/render/layers/glyphs.ts
@@ -248,6 +248,6 @@ export function glyphsLayer(ctx: RenderCtx, names: ReadonlyArray<Box>): SvgNode
 /** Where a painted sheet has reeds: where an engraved one has its marsh tufts. */
 export function marshTufts(ctx: RenderCtx, names: ReadonlyArray<Box>): Reeds[] {
   return glyphMarks(ctx, names)
-    .filter((m) => m.kind === "hill")
+    .filter((m) => m.kind === "marsh")
     .map(({ x, y, scale }) => ({ x, y, size: scale }));
 }
diff --git a/src/render/paint/reeds.ts b/src/render/paint/reeds.ts
index 529c2143..33619d64 100644
--- a/src/render/paint/reeds.ts
+++ b/src/render/paint/reeds.ts
@@ -1,4 +1,5 @@
 import type { Pt } from "../geometry.ts";
+import { clamp01, len, mixRgb, type Rgb } from "./arithmetic.ts";
 import type { Canvas } from "./canvas.ts";
 import type { PaintLook } from "./look.ts";
 import type { Noise } from "./noise.ts";
@@ -6,4 +7,99 @@ import type { Noise } from "./noise.ts";
 /** A clump of reeds by its foot; a `size` of 1 is fourteen units across. */
 export type Reeds = Pt & { readonly size: number };
 
-export const drawReeds: (canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds) => void = () => {};
+/** Where a blade stands, how far its tip leans, how tall it is, how wide at the foot, and how pale. */
+type Blade = readonly [x: number, y: number, lean: number, tall: number, wide: number, pale: number];
+const BLADES: ReadonlyArray<Blade> = [
+  [-5.2, -0.5, -1.5, 3.1, 0.4, 0.45],
+  [-4.3, 0.3, 0.6, 4.6, 0.42, 0.7],
+  [-3.4, -0.7, -1.1, 5.4, 0.44, 0.35],
+  [-2.7, 0.2, -0.3, 6.6, 0.46, 0.8],
+  [-1.9, -0.6, 1.2, 5.6, 0.42, 0.5],
+  [-1.1, 0.4, -0.6, 7.3, 0.46, 0.6],
+  [-0.4, -0.5, 0.8, 6.2, 0.44, 0.9],
+  [0.5, 0.2, 0.5, 7.8, 0.46, 0.4],
+  [1.2, -0.6, 1.7, 6.1, 0.42, 0.75],
+  [2, 0.4, -0.4, 5.2, 0.42, 0.55],
+  [2.8, -0.4, 1.4, 6.4, 0.44, 0.65],
+  [3.6, 0.2, 0.9, 4.4, 0.4, 0.4],
+  [4.4, -0.5, 1.9, 4.9, 0.4, 0.8],
+  [5.2, 0.1, 1.2, 3, 0.36, 0.5],
+];
+const HEADED: ReadonlyArray<number> = [3, 7, 10];
+const GLINTS: ReadonlyArray<readonly [x: number, y: number, long: number]> = [
+  [-6.4, 0.9, 4.2],
+  [-1.4, 1.35, 5.2],
+  [3, 0.8, 3.6],
+  [-4, 1.8, 3],
+  [1.6, 1.95, 2.6],
+];
+const WET_DABS = 26;
+const LEAST_RADIUS = 0.62;
+
+const alongBlade = ([x, y, lean, tall]: Blade, t: number): Pt => ({
+  x: x + lean * (0.25 * t + 0.75 * t * t),
+  y: y - tall * t * (1.12 - 0.12 * t),
+});
+
+const inksOf = ({ river, riverLit, wood, rock }: PaintLook) => ({
+  wet: mixRgb(river, wood.under, 0.35),
+  glint: mixRgb(riverLit, river, 0.3),
+  dark: mixRgb(wood.under, [38, 52, 26], 0.5),
+  green: mixRgb(wood.round.mid, [112, 122, 62], 0.6),
+  straw: mixRgb(wood.round.lit, [196, 182, 112], 0.7),
+  head: mixRgb([92, 60, 36], rock.shade, 0.15),
+});
+
+type Dab = (cx: number, cy: number, rx: number, ry: number, colour: Rgb, share: number) => void;
+
+const dabber =
+  ({ raster, lay }: Pick<Canvas, "raster" | "lay">, { x, y, size }: Reeds): Dab =>
+  (cx, cy, rx, ry, colour, share) => {
+    const { w, h, scale: s } = raster;
+    const mx = (x + cx * size) * s;
+    const my = (y + cy * size) * s;
+    const wide = Math.max(LEAST_RADIUS, rx * size * s);
+    const tall = Math.max(LEAST_RADIUS, ry * size * s);
+    const x1 = Math.min(w - 1, Math.ceil(mx + wide + 1));
+    const y1 = Math.min(h - 1, Math.ceil(my + tall + 1));
+    for (let py = Math.max(0, Math.floor(my - tall - 1)); py <= y1; py++) {
+      const v = (py + 0.5 - my) / tall;
+      for (let px = Math.max(0, Math.floor(mx - wide - 1)); px <= x1; px++) {
+        const d = len((px + 0.5 - mx) / wide, v);
+        const cover = clamp01((1 - d) * Math.min(wide, tall) + 0.5);
+        if (cover > 0) lay(px + py * w, colour, cover * share);
+      }
+    }
+  };
+
+/** Wet ground, then each blade as a run of soft dabs, its shade before it and its head after, from the back ones to the front. */
+export const drawReeds = (canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds): void => {
+  const dab = dabber(canvas, reeds);
+  const { wet, glint, dark, green, straw, head } = inksOf(look);
+  const seed = reeds.x % 97;
+  for (let i = 0; i < WET_DABS; i++) {
+    const a = n(i * 1.7 + seed, 3.3) * 1.5;
+    const b = n(i * 2.3, seed + 9.1) * 1.5;
+    dab(a * 5.4, 0.7 + b * 1.1, 1.9, 0.62, wet, 0.3);
+  }
+  for (const [x, y, long] of GLINTS) dab(x + long / 2, y - 0.2, long / 2, 0.16, glint, 0.45);
+  BLADES.forEach((blade, id) => {
+    const [, , lean, tall, wide, pale] = blade;
+    const steps = Math.max(5, Math.ceil(tall * reeds.size * canvas.raster.scale * 1.3));
+    const run = Array.from({ length: steps + 1 }, (_, j) => {
+      const t = j / steps;
+      return { t, at: alongBlade(blade, t), r: wide * (1 - 0.82 * t) };
+    });
+    for (const { at, r } of run) dab(at.x + 0.2, at.y + 0.12, r * 0.7, r * 0.7, dark, 0.24);
+    for (const { t, at, r } of run) {
+      const stem = mixRgb(dark, green, clamp01(0.45 + t * 1.6));
+      dab(at.x, at.y, r * 0.52, r * 0.52, mixRgb(stem, straw, clamp01((t - 0.18) * 1.5) * (0.35 + 0.65 * pale)), 0.86);
+    }
+    if (!HEADED.includes(id)) return;
+    const tip = alongBlade(blade, 0.98);
+    for (let j = 0; j < 4; j++) {
+      const colour = j > 2 ? mixRgb(head, straw, 0.35) : head;
+      dab(tip.x + lean * 0.03 * j, tip.y - 0.1 - j * 0.34, 0.3, 0.34, colour, 0.85);
+    }
+  });
+};
```

### 8. The rulebook

Run `node --test test/repo/prose-paths.test.ts`.

```diff
diff --git a/handbook/specs/rulebook.md b/handbook/specs/rulebook.md
index cbc8f367..24ff820c 100644
--- a/handbook/specs/rulebook.md
+++ b/handbook/specs/rulebook.md
@@ -344,7 +344,8 @@ comment. This is a convenience index, not their home.
   rounds the town in plan's the same way, for the pins in `test/prospect/plan-view.test.ts`.
 - **Painter byte pins:** everything in `src/render/paint/` stays **libm-free, clock-free and free of
   the house noise**, since what it makes is pinned to the byte on the Mac and on Linux
-  (`test/render/paint/bytes.test.ts`). `vellum/paint-libm-clock-free` and `vellum/paint-no-house-noise`
+  (`test/render/paint/bytes.test.ts`, and `test/render/paint/mark-pictures.test.ts` for the small
+  pictures). `vellum/paint-libm-clock-free` and `vellum/paint-no-house-noise`
   (`scripts/lint/paint-bounds.ts`) refuse the rest at lint time. `EXACT_MATH` is shared with the
   prospect rule; `PAINT_GLOBALS` is the painter's own list, and a built-in joins it only with its
   reason, in the pull request that needs it. Both rules read that folder alone, never a module it
@@ -353,12 +354,20 @@ comment. This is a convenience index, not their home.
   in the folder takes a world or a projection. The pins stand in stages, so a red says which it was:
   stage one is the reading, stage two the planes, the seats and the colours, stage three the JPEG made
   of those colours. A change to the painter re-pins stages two and three on purpose, a change to the
-  encoder stage three alone, and its pull request says so; a red at stage one in a pull request that
-  meant to change no world is a defect. A pin proves the worlds it pins and no other. **`encodeJpeg`
-  in `src/render/paint/jpeg.ts` is the one door from the paint to a picture:** the rest of the painter
-  knows that function and nothing behind it. jpeg-js judges it in `test/render/paint/jpeg.test.ts`,
-  which holds its size and its closeness to the paint, and is a development dependency for that alone
-  (Alex, 2026-12-26, Issue #1615 comment 8109121953).
+  encoder stage three alone, a change to where the engine sets a marsh tuft (`marshTufts` in
+  `src/render/layers/glyphs.ts`) all three, and its pull request says so; a red at stage one in a pull
+  request that meant to change no world and no tuft is a defect. A pin proves the worlds it pins and
+  no other. **A picture leaves the paint by one of two doors:** `encodeJpeg` in
+  `src/render/paint/jpeg.ts` for the land and the sea, and `markPicture` in
+  `src/render/paint/mark-picture.ts` for one settlement's mark on a clear ground, which is a PNG.
+  Nothing outside those two knows how a picture is packed. jpeg-js judges the first in
+  `test/render/paint/jpeg.test.ts`, which holds its size and its closeness to the paint, and is a
+  development dependency for that alone (Alex, 2026-12-26, Issue #1615 comment 8109121953). Node's own
+  unpacker judges the second in `test/render/paint/clear-png.test.ts`, where every byte that goes in
+  comes out. **A small picture takes no chart number and no position**, so one is the same bytes on
+  every chart that wears it. A change to a mark or to its packing re-pins
+  `test/render/paint/mark-pictures.test.ts` alone, whose two columns say whether the dots moved or
+  only the packing.
 - **Borders (#158):** the border attribute-order invariant is commented at its line; keep it.
 - **The comment citation convention** is `handbook/specs/conventions.md`'s, under how code is cited.
 - **A parameter property is refused by the type check, not by Node.** Node's type stripping accepts
```

### 9. The wire's failing test

Run `node --test --test-timeout=300000 test/render/painted-sheet.test.ts`. **One red, and the rest of the file green, fifteen when this was cut:** "a sheet of any width has the reeds of the 1500 one", on the line `1500 wide`, no clump against twenty-three.

```diff
diff --git a/test/render/painted-sheet.test.ts b/test/render/painted-sheet.test.ts
index 6167f873..cff31a47 100644
--- a/test/render/painted-sheet.test.ts
+++ b/test/render/painted-sheet.test.ts
@@ -310,3 +310,30 @@ test("a close-up is refused in the painted style with a sentence, until one can
   });
   assert.match(renderMap(closeUp, { style: "antique" }), /^<svg/, "another style still draws it");
 });
+
+test("a sheet of any width has the reeds of the 1500 one, which are an engraved sheet's marsh tufts, and none under a theme (Issue #1641)", () => {
+  const marshy = generateWorld(defaultRecipe(19, { gridW: 160, gridH: 120 }));
+  const engraved = (widthPx: number): string[] => {
+    const tufts = all(sheetOf(marshy, { style: "antique", widthPx }), '#layer-glyphs use[href="#gl-marsh"]');
+    return tufts.map((tuft) => tuft.getAttribute("transform")!);
+  };
+  const handed = (opts: RenderOptions): string[] => {
+    const { ctx, labelled } = layOut(marshy, { ...FULL, ...opts });
+    return pictureSource(ctx, labelled.nameBoxes).reeds.map(
+      ({ x, y, size }) => `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size.toFixed(2)})`,
+    );
+  };
+  const sizeOf = (tuft: string): number => Number(/scale\((.+)\)/.exec(tuft)![1]);
+  const plain = engraved(1500);
+  assert.ok(plain.length > 0, "chart 19 has a marsh");
+  assert.deepEqual(handed({ widthPx: 1500 }), plain, "1500 wide");
+  for (const widthPx of [900, 2000, 3000]) {
+    const k = widthPx / 1500;
+    assert.ok(
+      engraved(widthPx).some((tuft, i) => Math.abs(sizeOf(tuft) / k / sizeOf(plain[i]!) - 1) > 0.1),
+      `${widthPx} wide, the engraved sheet has a tuft a tenth larger or smaller, which the painted one must not follow`,
+    );
+    assert.deepEqual(handed({ widthPx }), plain, `${widthPx} wide`);
+  }
+  assert.deepEqual(handed({ theme: "climate" }), [], "a theme lies on plain ground");
+});
```

Chart 19 is there because its tufts differ. At 900, 2000 and 3000 across, today's engine sets 22 of the 23 at another size, by up to 19 in a hundred, and the test asks for that before it asks for anything else. On chart 42 nothing differs by more than a tenth of one in a hundred, so a sheet that handed over its own width's tufts would be caught there by rounding alone.

Then draw three sheets as they stand here, with no reeds. They are the control of Evidence 3 and of the plate reader:

```
node src/cli/main.ts chart --seed 42 --style painted --legend --arms --beasts --out out/1641-pr3-evidence/42-bare.svg
node src/cli/main.ts chart --seed 47 --style painted --legend --arms --beasts --out out/1641-pr3-evidence/47-bare.svg
node src/cli/main.ts chart --seed 42 --style painted --theme climate --legend --arms --beasts --out out/1641-pr3-evidence/42-climate-bare.svg
```

### 10. The wire

The test goes green, and so does the rest of that file.

```diff
diff --git a/handbook/specs/chart-dress.md b/handbook/specs/chart-dress.md
index 62cf2efb..49d9481c 100644
--- a/handbook/specs/chart-dress.md
+++ b/handbook/specs/chart-dress.md
@@ -28,8 +28,8 @@ Issue #1611).
 town in antique or the Ribbon in antique, is hand-coloured.
 
 **A painted sheet is one picture with lines over it.** A style that carries the `paint` group
-(`PaintDress` in `src/render/painted-style.ts`) has its land, relief, woods, rivers and sea made by
-the painter in `src/render/paint/`, as one picture under everything else and out to the sheet's edge;
+(`PaintDress` in `src/render/painted-style.ts`) has its land, relief, woods, reeds, rivers and sea made
+by the painter in `src/render/paint/`, as one picture under everything else and out to the sheet's edge;
 every other style carries `paint: null`. **No layer may hide the picture.** `mapLayersFor` in
 `src/render/map-renderer.ts` gives every layer its answer on a painted sheet, with a theme and with
 none, and `test/render/painted-sheet.test.ts` holds the list, so a new layer turns it red until it has
@@ -42,11 +42,12 @@ settled once, before both, and the painter is handed their boxes, so its trees k
 parts joined are the whole sheet to the byte, which is what `renderMap` returns. The picture is one and
 a half dots to a unit of a 1500 sheet (`PICTURE_VIEW` in `src/render/picture.ts`).
 
-**A painted sheet of any width has the 1500 sheet's mountains and hills**, each in its place and at its
-size for that sheet; only its trees differ, by the few that keep off names standing elsewhere. The
+**A painted sheet of any width has the 1500 sheet's mountains, hills and reeds**, each in its place and
+at its size for that sheet; only its trees differ, by the few that keep off names standing elsewhere. The
 picture is painted at 1500, with all its dots, and laid by the map inside the margin, not by the
 sheet's edges, because a margin is a whole number of units and two widths are not quite one scale apart
-(`pictureFrame` in `src/render/picture.ts`).
+(`pictureFrame` in `src/render/picture.ts`). Its reeds are the marsh tufts of an engraved sheet 1500
+wide (`marshTufts` in `src/render/layers/glyphs.ts`), and a sheet under a theme has none.
 
 **A part of a painted sheet that lies off the land wears inks of its own**: the open water, the panels,
 the compass, the margin and a theme's rivers, each a row of `inks` in the `paint` group.
diff --git a/src/render/picture.ts b/src/render/picture.ts
index 4511273d..4b256502 100644
--- a/src/render/picture.ts
+++ b/src/render/picture.ts
@@ -1,6 +1,7 @@
 import type { RenderCtx } from "./context.ts";
 import { dataUri } from "./data-uri.ts";
 import type { Box } from "./geometry.ts";
+import { marshTufts } from "./layers/glyphs.ts";
 import { encodeJpeg } from "./paint/jpeg.ts";
 import type { PaintLook } from "./paint/look.ts";
 import { paint } from "./paint/paint.ts";
@@ -39,12 +40,13 @@ export const joinPicture = (lines: string, picture: string): string =>
 export function pictureSource(ctx: RenderCtx, names: ReadonlyArray<Box>): PaintSource {
   const { painted, k, corner } = seatOf(ctx);
   const at = (v: number): number => (v - corner) / k;
+  const clearings = names.map((b) => ({ x: at(b.x), y: at(b.y), w: b.w / k, h: b.h / k }));
   return {
     world: ctx.world,
     proj: painted,
     coast: ctx.coastRings.map((ring) => ring.map(([x, y]) => [at(x), at(y)] as const)),
-    names: names.map((b) => ({ x: at(b.x), y: at(b.y), w: b.w / k, h: b.h / k })),
-    reeds: [],
+    names: clearings,
+    reeds: ctx.theme === undefined ? marshTufts({ ...ctx, proj: painted }, clearings) : [],
   };
 }
 
```

## The tests

| Test | File | What it holds | Reds on |
|---|---|---|---|
| every byte that goes into a small picture comes out of it again, read by a decoder that is not ours | `test/render/paint/clear-png.test.ts` | six pictures through Node's own unpacker, with a repeat just inside the furthest match and one just past it | W1, W2, W3, W5 |
| the small pictures are the same on every machine, in their dots and in their packing | `test/render/paint/mark-pictures.test.ts` | sixteen pictures, two pins each | P1, P2, P3, and four more |
| each mark's box is the ruled one, and its picture laid by its own box puts no solid paint outside it | same | the round's table, and where the paint lands | B1, B2 |
| a capital's and a realm seat's flag is in its realm's colour, and nothing else of the mark is | same | the same mark in two colours differs in its top quarter alone, on a hundred dots or more, nine in ten of them nearer their own colour | F1, F2, P3 |
| every place is drawn house by house from the third close-up in, and as one small mark before it | same | five depths of each kind | N1, N2 |
| a small picture weighs little more than Node's own packer makes of the same rows | same | under 1.35, the sweep's worst being 1.23 | W4 |
| the painter is handed every marsh tuft the engraved sheet draws, in its place and at its size and in the order it is drawn, and nothing else | `test/render/marsh-tufts.test.ts` | against the marks today's own sheet draws, whole and close up | R1, R3 |
| a style that draws no glyphs of its own hands over the same tufts | same | nautical against antique | R1, R2 |
| a clump of reeds is painted where the reading has one, and nowhere else | `test/render/paint/reeds.test.ts` | the land with and without reeds | R4, R5 |
| stages one, two and three, and the one rounding | `test/render/paint/bytes.test.ts` | the ninth part, and the pins | R4, R6 |
| a sheet of any width has the reeds of the 1500 one, which are an engraved sheet's marsh tufts, and none under a theme | `test/render/painted-sheet.test.ts` | chart 19 at 900, 1500, 2000 and 3000 wide, against the engraved sheet at 1500, and under climate | X1, X2, X3, X4 |

The hull that moved is held by the tests it had, in `test/render/voyage-tour.test.ts`, and by the small pictures' pins: H1 reds both.

**The mutations.** Write this script to `out/1641-pr3-evidence/mutate.ts` and run it at commit 10 with everything committed: `node out/1641-pr3-evidence/mutate.ts`. It runs each mutation alone, puts the file back, and ends `every mutation went red where it is named`. The planner's run over all ten patches did, 25 of 25, in 145 seconds. The four of the wire read `1500 wide` (X1), `900 wide` (X2 and X4) and `a theme lies on plain ground` (X3). **P1 is the one Issue #1641 names for this pull request**: a small picture with one byte of its packing changed. Its stream still unpacks and its dots do not move, and the pin still goes red.

```ts
// Runs each mutation of Issue #1641's pull request 3 alone, from the repo root, and says which tests went red. Every file is put back from memory after each one; commit first all the same.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
type Row = { id: string; file: string; find: string; put: string; run: string[]; reds: string[] };
const P = "src/render/paint/", T = "test/render/paint/";
const PNG = `${T}clear-png.test.ts`, MARKS = `${T}mark-pictures.test.ts`, REEDS = `${T}reeds.test.ts`, BYTES = `${T}bytes.test.ts`, TUFTS = "test/render/marsh-tufts.test.ts";
const COMES_OUT = "every byte that goes into a small picture", PINNED = "the small pictures are the same on every machine", BOXES = "each mark's box is the ruled one", FLAG = "a capital's and a realm seat's flag", NEAR = "every place is drawn house by house", LIGHT = "a small picture weighs little more";
const HANDED = "the painter is handed every marsh tuft", NO_GLYPHS = "a style that draws no glyphs", CLUMP = "a clump of reeds is painted where", ONE = "stage one", ROUNDING = "every number the reading takes", TWO = "stage two", THREE = "stage three";
const ROWS: Row[] = [
  { id: "W1 the row above is read one dot along", file: `${P}clear-png.ts`, find: "rgba[i - row]!", put: "rgba[i - row + CHANNELS]!", run: [PNG], reds: [COMES_OUT] },
  { id: "W2 a match may reach twice as far back as the format allows", file: `${P}deflate.ts`, find: "const WINDOW = 32768;", put: "const WINDOW = 65536;", run: [PNG], reds: [COMES_OUT] },
  { id: "W3 a chunk's check sum is left unturned", file: `${P}clear-png.ts`, find: "return ~c;", put: "return c;", run: [PNG], reds: [COMES_OUT] },
  { id: "W4 the packer never looks back", file: `${P}deflate.ts`, find: "const CHAIN = 64;", put: "const CHAIN = 0;", run: [PNG, MARKS], reds: [LIGHT, PINNED] },
  { id: "W5 clearness is written as solid", file: `${P}clear-png.ts`, find: "Uint8Array.from({ length: row }, (_, x) => rgba[y * row + x]!", put: "Uint8Array.from({ length: row }, (_, x) => (x % 4 === 3 ? 255 : rgba[y * row + x]!)", run: [PNG], reds: [COMES_OUT] },
  { id: "P1 one byte of the packing changes and the dots do not", file: `${P}deflate.ts`, find: "[0x78, 0x01,", put: "[0x78, 0x5e,", run: [PNG, MARKS], reds: [PINNED] },
  { id: "P2 the marks are dabbed from another seed", file: `${P}mark-picture.ts`, find: "const SEED = 3;", put: "const SEED = 4;", run: [MARKS], reds: [PINNED] },
  { id: "P3 a colour is not divided by its cover", file: `${P}clear-canvas.ts`, find: "byte(v / cover[i]!)", put: "byte(v)", run: [MARKS], reds: [PINNED, FLAG] },
  { id: "F1 every flag is one realm's red", file: `${P}mark-brush.ts`, find: "flagRamp(tint)", put: "flagRamp([212, 85, 63])", run: [MARKS], reds: [FLAG] },
  { id: "F2 the roofs take the realm's colour too", file: `${P}mark-brush.ts`, find: 'face.material === "realm" ? flag', put: 'face.material === "realm" || face.material === "slate" || face.material === "tile" ? flag', run: [MARKS], reds: [FLAG, PINNED] },
  { id: "B1 the picture is laid without its room", file: `${P}mark-picture.ts`, find: "box: { x: -foot.x, y: -foot.y,", put: "box: { x: own.x * growth, y: own.y * growth,", run: [MARKS], reds: [BOXES] },
  { id: "B2 a box is cut to the nearest tenth, not out to it", file: `${P}mark-parts.ts`, find: "Math.floor(left * TENTHS)", put: "Math.round(left * TENTHS)", run: [MARKS], reds: [BOXES, PINNED] },
  { id: "N1 the near view starts one close-up early", file: `${P}mark-parts.ts`, find: "NEAR_FROM = 1.8", put: "NEAR_FROM = 1.5", run: [MARKS], reds: [NEAR] },
  { id: "N2 the near view starts one close-up late", file: `${P}mark-parts.ts`, find: "NEAR_FROM = 1.8", put: "NEAR_FROM = 2.3", run: [MARKS], reds: [NEAR] },
  { id: "R1 the dunes are handed over", file: "src/render/layers/glyphs.ts", find: 'm.kind === "marsh"', put: 'm.kind === "dune"', run: [TUFTS], reds: [HANDED, NO_GLYPHS] },
  { id: "R2 a style with no glyphs hands over nothing", file: "src/render/layers/glyphs.ts", find: "return glyphMarks(ctx, names)\n    .filter(", put: "return (ctx.style.glyphs ? glyphMarks(ctx, names) : [])\n    .filter(", run: [TUFTS], reds: [NO_GLYPHS] },
  { id: "R3 the tufts keep off no name on a close-up", file: "src/render/layers/glyphs.ts", find: "return glyphMarks(ctx, names)\n    .filter(", put: "return glyphMarks(ctx, [])\n    .filter(", run: [TUFTS], reds: [HANDED] },
  { id: "R4 the painter forgets the reeds", file: `${P}paint.ts`, find: "for (const reeds of reading.reeds) ", put: "for (const reeds of []) ", run: [REEDS, BYTES], reds: [CLUMP, TWO, THREE] },
  { id: "R5 the reeds are painted a clump's width off", file: `${P}reeds.ts`, find: "(x + cx * size) * s", put: "(x + 12 + cx * size) * s", run: [REEDS], reds: [CLUMP] },
  { id: "R6 a clump's place is not rounded", file: `${P}reading.ts`, find: 'x: round("reeds", x)', put: "x", run: [BYTES], reds: [ONE, ROUNDING, TWO, THREE] },
  { id: "H1 the hull keeps every point", file: "src/render/geometry.ts", find: "h[h.length - 1]!, p) <= 0) h.pop();", put: "h[h.length - 1]!, p) <= -1e9) h.pop();", run: ["test/render/voyage-tour.test.ts", MARKS], reds: ["*"] },
];
const PIC = "src/render/picture.ts", SHEET = "test/render/painted-sheet.test.ts", WIRE = "a sheet of any width has the reeds of the 1500 one";
const HAND = "reeds: ctx.theme === undefined ? marshTufts({ ...ctx, proj: painted }, clearings) : [],";
ROWS.push(
  { id: "X1 a painted sheet hands over no reeds", file: PIC, find: HAND, put: "reeds: [],", run: [SHEET], reds: [WIRE] },
  { id: "X2 a sheet of another width hands over its own tufts where it draws them", file: PIC, find: HAND, put: "reeds: ctx.theme === undefined ? marshTufts(ctx, names) : [],", run: [SHEET], reds: [WIRE] },
  { id: "X3 a theme's plain ground has reeds", file: PIC, find: HAND, put: "reeds: marshTufts({ ...ctx, proj: painted }, clearings),", run: [SHEET], reds: [WIRE] },
  { id: "X4 a sheet of another width hands over its own tufts, brought to the 1500 one", file: PIC, find: HAND, put: "reeds: ctx.theme === undefined ? marshTufts(ctx, names).map(({ x, y, size }) => ({ x: at(x), y: at(y), size: size / k })) : [],", run: [SHEET], reds: [WIRE] },
);
const only = process.argv.slice(2);
let faults = 0;
for (const row of ROWS.filter((r) => only.length === 0 || only.includes(r.id.split(" ")[0]!))) {
  const was = readFileSync(row.file, "utf8");
  if (was.split(row.find).length !== 2) { console.log(`NOT APPLIED ${row.id}`); faults++; continue; }
  writeFileSync(row.file, was.replace(row.find, () => row.put));
  let out = "";
  try { const r = spawnSync("node", ["--test", "--test-timeout=300000", ...row.run], { encoding: "utf8", maxBuffer: 1 << 28 }); out = r.stdout + r.stderr; } finally { writeFileSync(row.file, was); }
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

**`vellum-guard-prover` is owed, once, at commit 10**, for every test in the table. Hand it the mutations above as tried, P1 first, and ask for its own. Tell it of the one change that goes unseen and why, which The reeds gives: the names handed to `marshTufts` in the sheet's own units.

**No browser check is added or made longer**, so no reading of one is printed.

## If Linux disagrees

Every number here is made with adding, multiplying, dividing, square roots and whole-number steps, which are exact on both. The red prints what it read.

- **`dots` red:** the painting differs. **`png` alone:** the packing does.
- **Stage one `reeds` alone:** the engine set its tufts otherwise there. The line names the number nearest a rounding edge.

In each case report the lines as printed. Never paste a pin read on Linux over one read here.

## Rosters and doctrine

- **`handbook/specs/rulebook.md`**, in `8.patch`: a picture leaves the paint by one of two doors and not one; the small pictures' pins and their judge; a change to where the engine sets a tuft moves all three stages; a small picture takes no chart number and no place.
- **`handbook/specs/chart-dress.md`**, in `10.patch`: "reeds" joins what the painter makes, and joins the mountains and hills that are the same at every width. One sentence says where they stand, and that a theme has none.
- **`scripts/lint/paint-bounds.ts`**: nothing joins `PAINT_GLOBALS`. The issue lists the file for a built-in the writer might need, and it needs none.
- **`scripts/ci/unit-shards.ts`**: no row. That table is read from CI's logs by hand, and no pull request re-times a file (`handbook/specs/site-architecture.md`).
- **`handbook/errata/`**: no row.
- **New exports with no reader under `src/` yet:** `markPicture` and its types `Mark` and `MarkPicture`, all in `src/render/paint/mark-picture.ts`, which pull requests 4 and 5 call. The painter stood on main the same way. Say so in the body.

## Evidence

Run these at commit 10 and quote their output.

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`, since the suite deletes what `generated/` holds. The planner's run with all ten patches over pull request 1's branch: 4557 of 4557, in 150 seconds. Ten tests are this pull request's, so where main's own count is no longer 4547 the total is main's and ten.
2. `node out/1641-pr3-evidence/bytes.ts . > out/1641-pr3-evidence/final.txt`, then `diff out/1641-pr3-evidence/base.txt out/1641-pr3-evidence/final.txt` prints nothing: 244 sheets of today's four styles, whole and close up, are the same to the byte. The planner's run at both ends gave the hash above. The script, which is pull request 1's own:

```ts
// usage: node out/1641-evidence/bytes.ts <tree root> : one "key sha256" line per sheet of the four styles that must not move, so two trees can be compared on one machine.
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(process.argv[2] ?? ".");
const load = (p: string) => import(pathToFileURL(`${root}/${p}`).href);
const { renderMap } = await load("src/render/map-renderer.ts");
const { defaultRecipe, generateWorld } = await load("src/world/generate.ts");
const { generateRegionWorld } = await load("src/world/region.ts");
const { svgToDataUri } = await load("src/atlas/document.ts");
const say = (key: string, body: string): void =>
  void process.stdout.write(`${key} ${createHash("sha256").update(body).digest("hex")}\n`);

const STYLES = ["antique", "topographic", "ink", "nautical"];
const FULL = { legend: true, arms: true, beasts: true };
const windows = [
  { u0: 0.25, v0: 0.25, u1: 0.5, v1: 0.5 },
  { u0: 0.5, v0: 0.4, u1: 0.625, v1: 0.525 },
  { u0: 0.05, v0: 0.05, u1: 0.3, v1: 0.3 },
];
const closeUp = (world: unknown, i: number) =>
  generateRegionWorld(world, { window: windows[i], gridW: 320, gridH: 240, title: `r${i}`, detail: true });

for (const seed of [1, 7, 42, 61, 84, 119]) {
  const world = generateWorld(defaultRecipe(seed));
  const closeUps = windows.map((_, i) => closeUp(world, i));
  for (const style of STYLES) {
    const at = `${seed}/${style}`;
    say(`${at}/full`, renderMap(world, { style, ...FULL }));
    say(`${at}/800`, renderMap(world, { style, widthPx: 800 }));
    for (const theme of ["vegetation", "climate", "moisture", "population"])
      say(`${at}/${theme}`, renderMap(world, { style, theme, legend: true }));
    closeUps.forEach((c, i) => say(`${at}/close-${i}`, renderMap(c, { style, legend: true, arms: true })));
    say(`${at}/close-0-climate`, renderMap(closeUps[0], { style, theme: "climate" }));
  }
}
const lone = generateWorld(defaultRecipe(5, { mapType: "citystate" }));
for (const style of ["antique", "ink"]) say(`one-realm/${style}`, renderMap(lone, { style, legend: true }));
const w42 = generateWorld(defaultRecipe(42));
const near = closeUp(w42, 1);
const alone = { ...near, realms: { ...near.realms, seats: near.realms.seats.slice(0, 1) } };
say("one-realm/close-up", renderMap(alone, { style: "antique" }));
say("data-uri", svgToDataUri(`${renderMap(w42, { style: "antique" })}Ærø №`));
```

3. Draw the same three sheets at commit 10, to `42-with.svg`, `47-with.svg` and `42-climate-with.svg` in the same folder. **The climate pair is the same to the byte, and the two plain pairs are not.** The planner read, on this Mac under Node v26.15.1:

| Sheet | Without reeds | With | `shasum -a 256` with them |
|---|---|---|---|
| 42 | 1,543,626 bytes | 1,546,866 | `70a43bad4fd634454d9ef329310f8b6699a5894118614917b6ffa9fb81536d71` |
| 47 | 1,488,138 | 1,493,502 | `33f60ec1740b6bc7f6a214ab2d38771bb599fbdf708b740f7ea38ad966a1824f` |
| 42, climate | 2,555,919 | 2,555,919 | `209c9c0e7699eff826f819cddfac470fb230de831b1de60610b246bf68ce8c02` |

**The rule in bold holds whatever main holds.** The figures were read over one source. Where the `git rev-parse` you ran at the start printed `56299dfc0f91786ca43030f19720e293c9855096`, that was it, and a figure or a hash other than these is a hand-back. Where it printed another, `src/` has changed since: give your own figures in the body, and a difference from these is no hand-back.
4. `git diff --stat origin/main -- src/static` prints nothing: no committed chart moved.
5. `npm run build`, then `VELLUM_E2E_SUITES=render,room-voyage-route npm run test:e2e`. The hull moved inside what the tour's worker loads, and today's maps are drawn through `glyphMarks`, in the drawing worker as well. Count the leftover `vellum-e2e-*` profiles first, let the run finish, and name every other suite as not run here. The planner's run: 35 checks of 35, in 12 seconds.

**`vellum-plate-reader` is owed, once, after Evidence 3.** Give it this:

> Two readings, on this tree's own charts.
>
> First, the reeds: `out/1641-pr3-evidence/42-with.svg` and `out/1641-pr3-evidence/47-with.svg`. The control for each has none and stands beside it: `out/1641-pr3-evidence/42-bare.svg` and `out/1641-pr3-evidence/47-bare.svg`. At full size and as 1:1 crops of the wettest shore: do the reeds read as reeds and not as grass or noise, does any stand where the antique sheet of the same chart has no marsh tuft, and does anything else differ from the control? Marks, names and panels still wear today's shapes on this style, and some names stand over reeds, as on the pictures Alex ruled from. Later pull requests change both: do not report those.
>
> Second, the still judge's comparison for today's default style, from this branch's merge base with `origin/main`. Every still should be identical to today's, so nothing should be sent to be judged.

No sitting is owed: the reeds and the marks are built to pictures Alex has ruled.

## The comment you post on Issue #1641, before the pull request opens

One comment, with the ten calls. Until then they stand on the issue only inside the archived plans, and in the first of those call 9 reads otherwise. These words, with the day you post it as the date, and under them the ten calls below, numbered and worded as they are there:

> **2026-12-31. Pull request 3: calls made that the issue did not rule on**
>
> These are the calls of pull request 3's plan, `handbook/plans/1600/1641/1641-pr3-plan.md` on branch `feat/1641-small-pictures`, numbered as they are there and in its words. The figures are the planner's.
>
> **Call 9 is not the one in the first plan archived here** (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8264129402). That one gave a sheet of another width the reeds of its own width, since the land under them was that width's own too. Alex then ruled that a painted map keeps the same mountains at every size (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8266453187), and the land no longer changes with the width. The other nine calls stand as they were.
>
> **All ten are provisional.** Alex will rule on them with the finished maps in front of him (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123).

## Calls made

1. **A small picture is laid at its true size.** The round stretched each one by a fraction of a dot to fit its box. Here the box follows the dots, so nothing is resampled. A deviation from the mock under "The fidelity rule", too small to see: put it in the pull request body.
2. **How large a place is drawn and how finely are two numbers, and neither is the paper's width.** So a poster (Sub 7) wears the same castle painted finer, and not the close-up's.
3. **The caller chooses the fineness.** The round's rule, for pull requests 4 and 5 and Sub 8: 4 dots to a unit under a growth of 1.2, 3 under 2.2, 2 from there.
4. **"Painted once and used wherever it stands" is held here by what the painter is not told**, the chart's number and the place. Writing each once into a sheet is pull request 5's.
5. **Our packing is about a fifth heavier than a full packer's.** Taken for less code. About 15 KB on a sheet of 1.5 MB.
6. **A tuft's place is rounded to a tenth and its size to a hundredth**, what the engine prints and what the ruled pictures were painted from.
7. **Pull request 1 merges first, and the reeds are wired here.** It keeps that one's hashes true and leaves no reed unseen after this one.
8. **The hull moves to `src/render/geometry.ts`, and two helpers come from `src/prospect/town-plan/geom.ts`**, so that nothing is written twice. The copy hunt's own reader, run over pull request 1's branch, finds five pairs near enough to ask about, all inside the new files, and none does the same work as another.
9. **A painted sheet of any width has the 1500 sheet's reeds**, clump for clump, and they are the marsh tufts today's map has at 1500. The ruling speaks of mountains and not of reeds, so this is a call and not the ruling: the reeds are part of the same picture of the land, and it is the land he asked to have the same. The other way was each sheet's own tufts. Over charts 1 to 61 that would put 3 of 4,067 clumps out of place on a poster, bring 6 new ones and draw 532 at another size, by up to a quarter. Rule: the nearest reading of his words (`handbook/specs/conventions.md`, The fidelity rule).
10. **A realm's colour is handed over as three numbers**, so the painter reads no text.

## For the pull request body, and for those after this one

- **Lists joined:** none by hand. The type check holds `MARK_BOX` and both views to the eight kinds.
- **Pins taken again on purpose:** stage one's new `reeds` column, stage two's `colours`, stage three's `jpeg`. No other column moved.
- **Look for these when you use it:** `node src/cli/main.ts chart --seed 47 --style painted --legend`, for the reeds along its shores. Then the same with `--width 2400`, and with `--width 900`: the same clumps, each in its place.
- **Provisional until Alex has seen the finished maps:** all ten calls above, and his ruling that the land is the same at every size. Say so in the body.
- **For pull requests 4 and 5:** `markPicture` gives the bytes and the box, `dataUri` in `src/render/data-uri.ts` writes the bytes into a sheet, and `MARK_BOX` times the growth is what a name keeps out of. A mark's box from `markPicture` is wider than that by its shade.
- **For pull request 5, which has more to do here than its words say.** On a whole map today's tufts keep off no name, and the round painted its reeds from them, so the ruled pictures have reeds under names. Over charts 1 to 61, 344 of 4,067 clumps stand by their foot in a name's box, on 57 charts; on chart 42, 8 of 45. Issue #1641 asks pull request 5 to keep the reeds off the names as they finally stand, and that needs a rule of its own for a whole map. A close-up has it already, through `marksClearOf` in `src/render/layers/glyph-clearance.ts`. `pictureSource` hands `marshTufts` the names in the 1500 sheet's units already, and the test of that is yours. On a sheet of another width a few names stand elsewhere, so a few reeds will then differ, as the trees do: `handbook/specs/chart-dress.md` says today that only the trees do.
- **For Subs 5 and 7:** the Print Room's proof and a poster have the reeds of the map on screen, as they have its mountains.
- **For Sub 8:** `markParts` changes to the house-by-house drawing at a growth of 1.8, between the second close-up and the third.

## Stop conditions

Hand back, and do not adapt, where any of these happens.

- A file in the Files table under `src/`, `test/` or `test-support/` differs between `5a6aa821` and `origin/main` before commit 1, save the two that pull request 1 creates.
- A patch does not apply, save `10.patch` on `handbook/specs/chart-dress.md` alone, as What it stands on says.
- A red at commit 1, 4, 6 or 9 is on another line than its table gives, or there are more or fewer reds than that commit names.
- A pin printed here is not what this Mac reads at commit 5 or 7, or a column of `test/render/paint/bytes.test.ts` other than the three named moves.
- Any row of the 244 differs, or the climate sheet differs between commits 9 and 10.
- A test that was on main goes red, other than by a mutation or as commit 6 says.
- A mutation goes unseen, or the prover finds a hole other than the one The reeds names.
- The lint asks for a built-in in `PAINT_GLOBALS`.
- The cold review confirms a copy.
- The plate reader finds a difference from the control anywhere but in a clump, or a clump where the antique sheet of the same chart has no marsh tuft.
- A file would have to change that the Files table does not name.
