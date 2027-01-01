# Issue #1641, pull request 3 of 5: the first revision of its plan

**Revision 1** of `handbook/plans/1600/1641/1641-pr3-plan.md`, which stays as it is. That plan was built whole, its ten patches unchanged, to `7f99986b7e0ff8ae38af8ef085c241954d8ad1f3` on `feat/1641-small-pictures`. That plan calls itself a first revision too: it was written again before anything was built, kept its plan's name, and counts as 0 (`handbook/specs/development-workflow.md`, step 8). No pull request is open yet. This revision starts at that commit and adds one. **It changes three test files and nothing under `src/`: no map, no picture and no pin moves.** The pull request body carries this list:

1. **Three holes the prover found are closed**, in `test/render/paint/mark-pictures.test.ts`, `test/render/paint/clear-png.test.ts` and `test/render/painted-sheet.test.ts`.
2. **A false sentence is put right.** The plan and a comment in `test/render/paint/clear-png.test.ts` said that the packer is tried just inside and just past the furthest match it may make. The two pictures were 129 bytes inside and 128 past. They are now one byte inside and one byte past.
3. **The themes are read from the source's own list**, `THEMES` in `src/render/layers/field.ts`, and no longer from a copy of it in `test/render/painted-sheet.test.ts`.
4. **The plate reader's three points are judged and recorded as calls 11 to 13**, and call 14 is point 3 above. None changes the build. The plan's stop condition on a difference outside a clump is worded again, by what was measured.

Where this revision is silent the plan stands: its Specs, its rule on citing files by full path, its title, its closing line and its notes for the pull requests after this one.

**Planned at:** `origin/main` `68a1cd7536c10a89859623f38605a9b60f53119c`, and the branch at `7f99986b7e0ff8ae38af8ef085c241954d8ad1f3`. Issue #1641: 19 comments shown, 0 withheld.

**Rulings:** none new, and nothing is asked. What this rests on is Alex's already: the painted reeds, and painterly, rulings 8 and 12 among the 26 in Issue #1616's comments 8238075017 and 8252656200; and that the calls on this sub are provisional until he has seen the finished maps, and the build goes on (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123).

**Recon:** no new run of `vellum-spec-recon`. `origin/main` has not moved since the build. Each claim of the hand-back was checked again by command at `7f99986b`.

**Open decisions:** none

## Specs

`handbook/specs/development-workflow.md`, steps 8, 11, 12, 14 and 15. `handbook/specs/check-placement.md`, The unit suite. `handbook/specs/conventions.md`, The fidelity rule. `vellum-footguns` Gates 1 and 5.

## What was found, on each point of the hand-back

**1. The three holes: all three hold.** At `7f99986b` each of the prover's mutations leaves its test file green: 5 of 5, 6 of 6 and 16 of 16. A wider set of twenty two, printed below, was run on the branch as it stands and again with the patch. As it stands fourteen go unseen. With the patch all twenty two go red where they are named.

- **The box.** The test read where a picture starts and never how large it is laid. It now holds the width and the height to the picture's own dots. So it also holds call 1, that a small picture is laid at its true size: the round's stretched box (S4) is red. The planner found one more gap beside it: a picture laid a tenth of a unit off its place went unseen each way (S5 to S8). The test now holds the picture's middle to the middle of its ruled box, within the quarter of a dot that rounding its size can move it. From 0.04 of a unit off it is red each way, a unit being one dot of the 1500 sheet.
- **The furthest match.** Of six pictures tried alone against a packer that reaches one byte too far (M1), only the new one at 32,769 bytes is red. The old one at 32,896 passes.
- **The themes.** One theme of four was read. All are now, and a theme added later is read too (T9). With the list written by hand, T9 goes unseen.

**2. The false claim: holds.** It stands in three places: the comment in `test/render/paint/clear-png.test.ts`, which the patch puts right; the plan's table of tests, which is frozen, so this revision is its correction; and the archived copies on the issue, which are never edited. It is not in the draft pull request body or in a commit message. A match at exactly 32,768 cannot be made from whole rows: a row packs to an odd number of bytes, and 32,768 has no odd factor but 1.

**3. The title of the marsh tufts' test: it is true, and stays.** The test compares the painter's list with what the engraved sheet draws. Put only the engraved sheet in another order (O1), or only the painter's list (O2), and it goes red. The prover took the sort out of both at once. Then the two still agree, which is what the title says, and the order itself is held by the pins of `test/render/paint/bytes.test.ts` (O3). No edit.

**4. The plate reader's three points.** All were measured again on the built sheets, charts 42 and 47.

- **The reeds read like rough grass at full size, and few brown heads survive: this is the ruled look.** The round's own brush was run over each built sheet's land, with its reeds where the round put them. Not one of 11,724,750 colour values differs from the build, and the packed pictures are the same bytes (SHA-256 begins `53fe7bc39ba7dcdf` for 42 and `c2a37e81def56d1d` for 47). The control, the same land with no reeds, differs in 37,201 and 76,290 values. The round's own notes say it too: "the blades look like rough grass" (`design/the-painted-chart-second-round/second-sitting/notes.md`, section A). At the Explorer's size a clump shows 12.8 dots on chart 42 and 11.7 on chart 47, by the round's own rule for counting. The round read 13.2 on 42, on a sheet with its panels moved off and with its own marks and names over the land.
- **Some clumps stand over water: this is the ruled placing too.** Every clump has its foot on land, and each stands on the spot where an engraved sheet has a tuft. Its blades can reach over the shore, as the engraved tuft's strokes do. The painted clump is larger, so more of them do. A tenth or more of it lies over water for 2 clumps of 45 on chart 42, as for 2 tufts, and for 41 of 90 on chart 47, where the engraved tuft has 28. Half or more: 4 and 4 on chart 47. The plate reader's 2 and 19 come back too, at its own measure, 25 changed dots or more in the water. The pages of the second sitting show chart 47 only as a small whole map and none of its shores close, which is why this goes before him with the finished maps.
- **The faint change up to 6.3 away from a clump: this is packing, not paint.** It was taken apart in three steps.

| Step | Chart 42 | Chart 47 |
|---|---|---|
| The paint itself, before packing: furthest outside the plate reader's box | 1.94 | 2.24 |
| The same, outside the reach `test/render/paint/reeds.test.ts` allows a clump | 0 dots | 0 dots |
| The picture packed as JPEG and read again: furthest outside the box | 5.59 | 6.12 |
| Changed dots in a block of 8 by 8 that the paint does not touch | 0 | 0 |
| As the browser lays it on the page: furthest outside the box | 6.09 | 6.29 |
| Changed dots more than one dot from such a block | 0 | 0 |

  JPEG packs a picture in blocks of 8 by 8 dots, 5.33 units of the sheet across, so a change anywhere in a block can tint all of it. The plate reader's box is also tighter than the one the repo's test allows. So **the stop condition did not fire**, and it is worded again below.

## The design

**Two assertions are added, two pictures are exchanged, and one line becomes a loop.** No test is added, so the suite's count stays at 4557.

Rejected:

- **The prover's picture for the far match**, 248 dots wide and 66 tall. It works, and is the same distance back. But along a row that wide the pattern these pictures are made of also repeats nearer by, 709 bytes back, and the packer takes that one more often. The one chosen, 8 wide and 1,100 tall, has no such repeat and is about half the size.
- **Leaving the near picture at 129 bytes inside.** It catches M2 as well as the new one does. It is exchanged so that the sentence over the two is true of both.
- **Naming the four themes in the new line.** The source has the list, and a copy of it is how the next hole would open.
- **Pinning each box's numbers** beside the pictures' bytes. It would hold the place to the last digit, but it says nothing of why a number is right. The middle of the ruled box does.
- **Moving or dropping the clumps over water, or painting the heads larger.** Both change what Alex ruled from, and the fidelity rule says build that and offer the other.

## Files

| File | What changes |
|---|---|
| `test/render/paint/clear-png.test.ts` | the constant `LONG` goes; the comment over the pictures gives the true figures; the last two of `PICTURES` are exchanged |
| `test/render/paint/mark-pictures.test.ts` | two assertions, in six lines, in the loop of "each mark's box is the ruled one, and its picture laid by its own box puts no solid paint outside it" |
| `test/render/painted-sheet.test.ts` | three places: the import from `src/render/layers/field.ts` and the constant `THEMES`, both at the head of the file and both pull request 1's text, and the last line of the last test |
| `handbook/plans/1600/1641/1641-pr3-r1-plan.md` | created: this revision |

No exported name or type changes. No file passes 400 lines.

## The tests

| Assertion | File | Reds on |
|---|---|---|
| a picture is laid at the size its dots make, each kind and both views | `test/render/paint/mark-pictures.test.ts` | S1 to S4 |
| and its middle is the middle of its ruled box, to a quarter of a dot | same | S5 to S8 |
| a repeat at 32,769 bytes comes out whole | `test/render/paint/clear-png.test.ts` | M1 |
| a repeat at 32,767 bytes comes out whole | same | M2, which reds the other long picture too |
| no theme's sheet has reeds, each theme the source has | `test/render/painted-sheet.test.ts` | T1 to T9 |

These hold code that is right already, so there is no failing test first. The red is the mutation's, and fourteen of the twenty two were green on the branch without the patch.

O1 to O3 are not for a new assertion. They show that the title of the marsh tufts' test is true.

## Order of work

You resume on `feat/1641-small-pictures`, in the tree you built in.

1. `git fetch origin`, then `git ls-remote --heads origin feat/1641-small-pictures` prints `7f99986b7e0ff8ae38af8ef085c241954d8ad1f3`, your own `git rev-parse HEAD` prints the same, and `git status --short` prints nothing.
2. Copy this file to `handbook/plans/1600/1641/1641-pr3-r1-plan.md`.
3. Write the patch below to a file and run `git apply --whitespace=error <file>`. It also stands at `/private/tmp/claude-501/s/717319452203/scratchpad/1641-pr3-r1-revision-patches/11.patch`.
4. `node --test --test-timeout=300000 test/render/paint/clear-png.test.ts test/render/paint/mark-pictures.test.ts test/render/painted-sheet.test.ts` is green.
5. Commit the four files together and push. The message, with your three closing lines under it:

> #1641 The prover's three holes closed: a picture's size, the furthest match, every theme
>
> A small picture's box is held to the size its dots make and to the middle of its ruled box. The packer is tried one byte inside the furthest match and one byte past it, where it was 129 inside and 128 past. Every theme in the source's list is read, where one of four was. No file under src/ changes.

6. Run the evidence below at that commit.
7. Post the comment on the issue, open the pull request, post the review comment on it, and dispatch `vellum-pr-skeptic` cold.

```diff
diff --git a/test/render/paint/clear-png.test.ts b/test/render/paint/clear-png.test.ts
index 11d64c1e..b310a32f 100644
--- a/test/render/paint/clear-png.test.ts
+++ b/test/render/paint/clear-png.test.ts
@@ -11,18 +11,14 @@ const drawnBy = (w: number, h: number, byteAt: (x: number, y: number, channel: n
 });
 const chance = (x: number, y: number, channel: number): number => fmix32(x + 71 * y + 9973 * channel) & 255;
 
-/** A row of 64 dots packs as 257 bytes, so 127 rows back is 32,639, just inside the 32,768 a match may reach, and 128 rows back is just outside it. */
-const LONG = { w: 64, h: 200 };
+/** A row of 54 dots packs as 217 bytes and one of 8 as 33, so 151 rows back is 32,767 and 993 rows back is 32,769: one byte each side of the 32,768 a match may reach. */
 const PICTURES: ReadonlyArray<readonly [string, ClearPicture]> = [
   ["one clear dot", drawnBy(1, 1, () => 0)],
   ["one colour all over, for the longest matches", drawnBy(130, 9, (_x, _y, channel) => [212, 85, 63, 255][channel]!)],
   ["chance, which has no match and holds every byte", drawnBy(40, 40, chance)],
   ["a slope each way", drawnBy(60, 60, (x, y, channel) => (channel < 2 ? x * 4 : y * 4) & 255)],
-  [
-    "a repeat as far back as a match may reach",
-    drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 127, channel)),
-  ],
-  ["a repeat too far back to match", drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 128, channel))],
+  ["a repeat just near enough to match", drawnBy(54, 200, (x, y, channel) => chance(x, y % 151, channel))],
+  ["a repeat just too far back to match", drawnBy(8, 1100, (x, y, channel) => chance(x, y % 993, channel))],
 ];
 
 test("every byte that goes into a small picture comes out of it again, read by a decoder that is not ours (Issue #1641)", () => {
diff --git a/test/render/paint/mark-pictures.test.ts b/test/render/paint/mark-pictures.test.ts
index a2892e8e..70b10708 100644
--- a/test/render/paint/mark-pictures.test.ts
+++ b/test/render/paint/mark-pictures.test.ts
@@ -88,6 +88,12 @@ test("each mark's box is the ruled one, and its picture laid by its own box puts
     const { growth, fineness } = VIEWS[view];
     const { read, box } = pictured(kind, view);
     const own = MARK_BOX[kind];
+    const size = [read.width / fineness, read.height / fineness];
+    assert.deepEqual([box.w, box.h], size, `${kind} ${view} is laid at another size than its dots make`);
+    /** Rounding a picture's size to whole dots moves its middle by a quarter of a dot at most. */
+    const off = [box.x + box.w / 2 - (own.x + own.w / 2) * growth, box.y + box.h / 2 - (own.y + own.h / 2) * growth];
+    const middle = `${kind} ${view} is laid ${off.map((v) => v.toFixed(3)).join(" ")} off its box's middle`;
+    assert.ok(Math.max(...off.map(Math.abs)) <= 0.25 / fineness, middle);
     let solid = 0;
     const strays: string[] = [];
     for (let i = 0; i < read.width * read.height; i++) {
diff --git a/test/render/painted-sheet.test.ts b/test/render/painted-sheet.test.ts
index c60af7fe..63fdd91e 100644
--- a/test/render/painted-sheet.test.ts
+++ b/test/render/painted-sheet.test.ts
@@ -2,7 +2,7 @@ import { test } from "node:test";
 import assert from "node:assert/strict";
 import { DOMParser } from "linkedom";
 import { insideRing } from "../../src/prospect/town-plan/geom.ts";
-import type { ThemeName } from "../../src/render/layers/field.ts";
+import { THEMES as FIELDS, type ThemeName } from "../../src/render/layers/field.ts";
 import { drawInTwoParts, layOut, renderMap, type RenderOptions } from "../../src/render/map-renderer.ts";
 import { encodeJpeg } from "../../src/render/paint/jpeg.ts";
 import { paint } from "../../src/render/paint/paint.ts";
@@ -18,7 +18,7 @@ import type { World } from "../../src/world/types.ts";
 const realms = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));
 const lone = generateWorld(defaultRecipe(3, { gridW: 160, gridH: 120 }));
 const FULL: RenderOptions = { style: "painted", legend: true, arms: true, beasts: true };
-const THEMES: ReadonlyArray<ThemeName> = ["vegetation", "climate", "moisture", "population"];
+const THEMES = Object.keys(FIELDS) as ThemeName[];
 
 const sheetOf = (world: World, opts: RenderOptions = {}): Document =>
   new DOMParser().parseFromString(
@@ -339,5 +339,5 @@ test("a sheet of any width has the reeds of the 1500 one, which are an engraved
     );
     assert.deepEqual(handed({ widthPx }), plain, `${widthPx} wide`);
   }
-  assert.deepEqual(handed({ theme: "climate" }), [], "a theme lies on plain ground");
+  for (const theme of THEMES) assert.deepEqual(handed({ theme }), [], `${theme} lies on plain ground`);
 });
```

## The mutations

Write this to `out/1641-pr3-evidence/close.ts` and run `node out/1641-pr3-evidence/close.ts` with everything committed. It ends `every mutation went red where it is named`, 22 of 22 in the planner's run.

```ts
// Runs each mutation of the revision handbook/plans/1600/1641/1641-pr3-r1-plan.md alone, from the repo root, and says which tests went red. Every file is put back from memory after each one; commit first all the same.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
type Edit = { file: string; find: string; put: string };
type Row = { id: string; edits: Edit[]; run: string[]; reds: string[] };
const PNG = "test/render/paint/clear-png.test.ts", MARKS = "test/render/paint/mark-pictures.test.ts", SHEET = "test/render/painted-sheet.test.ts", TUFTS = "test/render/marsh-tufts.test.ts", BYTES = "test/render/paint/bytes.test.ts";
const COMES_OUT = "every byte that goes into a small picture", BOXES = "each mark's box is the ruled one", WIRE = "a sheet of any width has the reeds of the 1500 one", COVERED = "under a theme the painted land is covered", HANDED = "the painter is handed every marsh tuft", NO_GLYPHS = "a style that draws no glyphs", ONE = "stage one", TWO = "stage two", THREE = "stage three";
const DEFLATE = "src/render/paint/deflate.ts", MARK = "src/render/paint/mark-picture.ts", PIC = "src/render/picture.ts", GLYPHS = "src/render/layers/glyphs.ts", FIELD = "src/render/layers/field.ts";
const box = (put: string): Edit[] => [{ file: MARK, find: "w: w / fineness, h: h / fineness }", put }];
const gate = (put: string): Edit[] => [{ file: PIC, find: "ctx.theme === undefined ?", put: `${put} ?` }];
const SORTED: Edit = { file: GLYPHS, find: "return [...clear].sort((a, b) => a.y - b.y);", put: "return [...clear];" };
const ROWS: Row[] = [
  { id: "S1 a box half as large as its picture", edits: box("w: w / fineness / 2, h: h / fineness / 2 }"), run: [MARKS], reds: [BOXES] },
  { id: "S2 a box half as wide", edits: box("w: w / fineness / 2, h: h / fineness }"), run: [MARKS], reds: [BOXES] },
  { id: "S3 a box half as tall", edits: box("w: w / fineness, h: h / fineness / 2 }"), run: [MARKS], reds: [BOXES] },
  { id: "S4 a picture stretched by part of a dot to fill its box, as the round laid it", edits: box("w: (own.w + 2 * ROOM) * growth, h: (own.h + 2 * ROOM) * growth }"), run: [MARKS], reds: [BOXES] },
  ...([["S5", "east", "-foot.x + 0.1", "-foot.y"], ["S6", "west", "-foot.x - 0.1", "-foot.y"], ["S7", "south", "-foot.x", "-foot.y + 0.1"], ["S8", "north", "-foot.x", "-foot.y - 0.1"]] as const).map(([id, way, x, y]): Row => ({ id: `${id} a picture is laid a tenth of a unit ${way} of its place`, edits: [{ file: MARK, find: "box: { x: -foot.x, y: -foot.y,", put: `box: { x: ${x}, y: ${y},` }], run: [MARKS], reds: [BOXES] })),
  { id: "M1 a match may reach one byte further than the format allows", edits: [{ file: DEFLATE, find: "i - j <= WINDOW &&", put: "i - j <= WINDOW + 1 &&" }], run: [PNG, MARKS], reds: [COMES_OUT] },
  { id: "M2 the two furthest steps of a distance are lost", edits: [{ file: DEFLATE, find: "doubling(30, 2)", put: "doubling(28, 2)" }], run: [PNG], reds: [COMES_OUT] },
  ...["vegetation", "climate", "moisture", "population"].flatMap((theme, i): Row[] => [
    { id: `T${i + 1} a sheet under ${theme} alone has reeds`, edits: gate(`ctx.theme === undefined || ctx.theme === "${theme}"`), run: [SHEET], reds: [WIRE] },
    { id: `T${i + 5} a sheet under every theme but ${theme} has reeds`, edits: gate(`ctx.theme !== "${theme}"`), run: [SHEET], reds: [WIRE] },
  ]),
  { id: "T9 a theme added tomorrow has reeds", edits: [{ file: FIELD, find: "  population: POPULATION,\n};", put: "  population: POPULATION,\n  drought: CLIMATE,\n} as Record<ThemeName, ThemeSpec>;" }, ...gate(`ctx.theme === undefined || (ctx.theme as string) === "drought"`)], run: [SHEET], reds: [WIRE, COVERED] },
  { id: "O1 the engraved sheet alone is drawn from north to south", edits: [SORTED, { file: GLYPHS, find: "    glyphs.map((g) =>\n", put: "    [...glyphs].sort((a, b) => a.y - b.y).map((g) =>\n" }], run: [TUFTS], reds: [HANDED, NO_GLYPHS] },
  { id: "O2 the painter is handed the tufts from south to north", edits: [{ file: GLYPHS, find: "  return glyphMarks(ctx, names)\n    .filter(", put: "  return glyphMarks(ctx, names)\n    .reverse()\n    .filter(" }], run: [TUFTS], reds: [HANDED, NO_GLYPHS] },
  { id: "O3 no sheet's marks are put in order, the engraved one's or the painter's", edits: [SORTED], run: [TUFTS, BYTES], reds: [ONE, TWO, THREE] },
];
const only = process.argv.slice(2);
let faults = 0;
for (const row of ROWS.filter((r) => only.length === 0 || only.includes(r.id.split(" ")[0]!))) {
  const was = new Map(row.edits.map(({ file }) => [file, readFileSync(file, "utf8")] as const));
  const now = new Map(was);
  let aimed = true;
  for (const { file, find, put } of row.edits) { if (now.get(file)!.split(find).length !== 2) aimed = false; now.set(file, now.get(file)!.replace(find, () => put)); }
  if (!aimed) { console.log(`NOT APPLIED ${row.id}`); faults++; continue; }
  let out = "";
  try {
    for (const [file, text] of now) writeFileSync(file, text);
    const r = spawnSync("node", ["--test", "--test-timeout=300000", ...row.run], { encoding: "utf8", maxBuffer: 1 << 28 });
    out = r.stdout + r.stderr;
  } finally { for (const [file, text] of was) writeFileSync(file, text); }
  const red = [...new Set([...out.split("✖ failing tests:")[0]!.matchAll(/^✖ (.+?) \([\d.]+ms\)/gm)].map((m) => m[1]!))];
  const missing = row.reds.filter((name) => !red.some((r) => r.startsWith(name)));
  const extra = red.filter((r) => !row.reds.some((name) => r.startsWith(name)));
  if (missing.length + extra.length > 0) faults++;
  console.log(`${missing.length + extra.length === 0 ? "BITES" : "LOOK"} ${row.id}\n    red: ${red.map((r) => r.slice(0, 70)).join(" | ") || "none"}${missing.length ? `\n    missing: ${missing.join(" | ")}` : ""}${extra.length ? `\n    not named: ${extra.map((r) => r.slice(0, 70)).join(" | ")}` : ""}`);
  const why = /^\s+(?:AssertionError|Error|TypeError|RangeError)[^\n]*(?:\n(?!\s+at )[^\n]*){0,3}/m.exec(out.split("✖ failing tests:")[1] ?? "")?.[0] ?? "";
  console.log(why.split("\n").slice(0, 3).map((l) => `      ${l.trim().slice(0, 170)}`).join("\n"));
}
console.log(faults === 0 ? "every mutation went red where it is named" : `${faults} rows to look at`);
```

## Evidence

Run these at the new commit and quote what they print.

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`. The planner's run with the patch: all clean, 4557 of 4557.
2. `node out/1641-pr3-evidence/close.ts`, 22 rows, and `node out/1641-pr3-evidence/mutate.ts`, the plan's 25, again. The second is printed in the plan under The tests, should your tree no longer hold it. Both end `every mutation went red where it is named`. In the second, X3 now reads `vegetation lies on plain ground`.
3. `git diff --stat 7f99986b -- src e2e scripts` prints nothing. So what was read at `7f99986b` still holds and is not run again: the 244 sheets, the painted sheets and their hashes, and the two browser suites. The body says at which commit each was run.

**No browser check is added or made longer**, and no chart moves, so no regen is owed.

## What the two spent rounds mean

Each review agent has one round on a pull request (`handbook/specs/development-workflow.md`, step 15).

- **`vellum-guard-prover`: spent at `7f99986b`, and not sent again.** You prove the changed assertions yourself, by the script above, and the body names them as proven by the implementing session only.
- **`vellum-plate-reader`: spent at `7f99986b`, and not sent again.** Nothing that is drawn changes after it, so there is no fix to measure.
- **`vellum-pr-skeptic`: not spent.** It is owed once, cold, after the pull request is open.

## For the pull request body

Your draft stands, with these changes.

**Its opening** names both plans: built from `handbook/plans/1600/1641/1641-pr3-plan.md` and its revision `handbook/plans/1600/1641/1641-pr3-r1-plan.md`. Under the list of what the plan changed, the four numbered points at the head of this revision, as what the revision changes.

**Provisional until Alex has seen the finished maps:** calls 1 to 12. Calls 13 and 14 are about a measurement and a test, and not about a look.

**In Guards**, the first row's assertion gains "and a repeat one byte inside the furthest match and one byte past it does", and these four rows are added:

| assertion | mutation that reds it | red line (pasted) |
|---|---|---|
| a small picture is laid at the size its dots make (`test/render/paint/mark-pictures.test.ts`) | S1, a box half as large as its picture (and S2, S3, S4) | `capital far is laid at another size than its dots make` |
| and it stands evenly round its ruled box (same file) | S5, a picture is laid a tenth of a unit east of its place (and S6, S7, S8) | `capital far is laid 0.100 -0.025 off its box's middle` |
| a match never reaches past 32,768 bytes (`test/render/paint/clear-png.test.ts`) | M1, a match may reach one byte further than the format allows | `Error: unexpected end of file` |
| no theme's sheet has reeds (`test/render/painted-sheet.test.ts`) | T6, a sheet under every theme but climate has reeds (and the other eight) | `vegetation lies on plain ground` |

Paste each red line from your own run. Under the table, say that the plan's 25 mutations and the revision's 22 were run at the new commit, each alone. To the one change known to go unseen add a second: a picture laid less than 0.04 of a unit off its place.

**In Records**, the first two lines:

> - vellum-guard-prover: one round at `7f99986b`, `<link>`: seven mutations of its own, two bit, two went red elsewhere than it named and three went unseen. The three are closed in `<the new commit>`. Guards changed after its round, proven by the implementing session only: the size and the place of a small picture's box, the furthest match, and no reeds under any theme
> - vellum-plate-reader: one round at `7f99986b`, `<link>`. Its three points on the reeds are calls 11 to 13. Its still judge found today's default style the same to the byte. Presentation fixes after its round: none

`<link>` is one comment you post on the pull request once it is open, with both agents' reports as they gave them. Until it is up, each `<link>` reads `report to follow in a comment here`. Put the link in its place after that, and not before.

**In Rulings**, both comments on the issue: https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8269191535 and the new one.

**In Look for these when you use it**, under what the draft has:

> The reeds along chart 47's shores. At full size they look more like rough grass than reeds, and some lean out over the water. Both are as in the pictures you ruled from, though those showed no shore of chart 47 close. If you would like them clearer, or kept off the water, say so with the finished maps.

## The comment you post on Issue #1641, before the pull request opens

With the day you post it as the date:

> **2026-12-31. Pull request 3: four calls more, after its first reviews**
>
> These follow https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8269191535 and come from `handbook/plans/1600/1641/1641-pr3-r1-plan.md` on branch `feat/1641-small-pictures`. The ten calls there stand. The figures are the planner's.

and under it calls 11 to 14 as they stand below, and then:

> Calls 11 and 12 are provisional until Alex has seen the finished maps (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123). Calls 13 and 14 are about a measurement and a test. The plan said that the packer is tried just past the furthest match it may make. It was tried 128 bytes past, and is now tried one byte past.

## Calls made

Calls 1 to 10 stand as the plan has them. New:

11. **The reeds stay as quiet as they are.** At full size they read more like rough grass than reeds, and few of their brown heads survive. That is the picture Alex ruled from: the round's own brush gives the same picture to the byte on charts 42 and 47. Rule: build what he saw, and keep the other as his option (`handbook/specs/conventions.md`, The fidelity rule). To be shown to him with the finished maps.
12. **A clump at the shore may lean over the water.** Its foot is always on land, where today's map has a marsh tuft, and today's tuft leans over the water too. The painted one is larger, so more of them do: on chart 47, 41 of 90 have a tenth or more of themselves over water, where today's tuft has 28. On chart 42 it is 2 of 45 for both. This is the round's own placing, so the same rule holds. The second sitting's pages showed no shore of chart 47 close, so it is to be shown to him with the finished maps.
13. **"A difference outside a clump" is read from the paint, not from the packed picture.** JPEG packs in blocks of 8 by 8 dots and tints a whole block when any of it changes. No dot changes outside a block that a clump's own paint touches. Rule: measure the thing the condition is about.
14. **The test of the painted sheet reads the themes from the source**, `THEMES` in `src/render/layers/field.ts`, and not from a list of its own. That list came with pull request 1. With it, a theme added later could have reeds and no test would say so. Rule: a list that a test checks is the source's own (`vellum-footguns` Gate 1, item 16), as `test/render/legend.test.ts` and `test/render/map-renderer.test.ts` have it.

## Rosters and doctrine

- No spec, gate or agent line is contradicted, and no list is joined. `handbook/specs/chart-dress.md` and `handbook/specs/rulebook.md` say what the build does.
- `handbook/errata/`: no row. All that was found is fixed here or is a call.

## To show Alex with the finished maps

For the session that holds that sitting. The stills are in the main checkout.

- `out/1641-pr3-build/plates/stills/47-crop1x1-with.png` beside `out/1641-pr3-build/plates/stills/47-crop1x1-antique.png`: the wettest piece at full size.
- `out/1641-pr3-build/plates/stills/47-shore1-ENLARGED8x-with.png` beside `out/1641-pr3-build/plates/stills/47-shore1-ENLARGED8x-antique.png`: a clump over the water, and today's tuft in the same place.

## Stop conditions

Hand back, and do not adapt, where any of these happens.

- The branch's head on GitHub is not `7f99986b7e0ff8ae38af8ef085c241954d8ad1f3` at the start, or the patch does not apply.
- A row of `out/1641-pr3-evidence/close.ts` or of `out/1641-pr3-evidence/mutate.ts` is not red where it is named, or reds a test it does not name.
- `npm test` has a red, or a total other than 4557.
- Any file but the four in the Files table has to change.
- GitHub shows the pull request in conflict with `main`.
- The cold review confirms a copy, or finds fault with the design and not with its build. What else it finds in this pull request's own work you fix, under step 15.
- **In place of the plan's line on the plate reader:** a reading finds paint, before packing, outside the reach that `test/render/paint/reeds.test.ts` allows a clump; or a change in the drawn sheet more than one dot from a block of 8 by 8 dots which that paint touches; or a clump where the antique sheet of the same chart has no marsh tuft. Faint tint inside such a block is none of these.

**Comments on Issue #1641 newer than the count above that are no hand-back:** one that opens `Plan archive, not a ruling:`, your own, and one headed `Pull request 2:` after its date, which is that one's record of its calls. Any other is, as your definition says.

The plan's other stop conditions were for the commits already made, and are met.
