# Issue #1258 pull request K, `rings`, revision 1: one ring to each control a step names, as ruled

**Revision 1 of `1258-rings-plan.md`** (archived in Issue #1258 comment 7250405471). It folds in Alex's rulings on that plan's menu (comment 7250435192), and changes it as follows:
- **Ruling 1, "Whole press, here only":** the design's lift, held to steps that name more than one control, is the ruled design.
- **Ruling 2, "Build as shown":** the rings are drawn as measured, and no issue is filed for more room.
- **Ruling 3, "One ring per row":** the ledger-row key is the ruled design.
- **C1 to C10 stand.**
- **The menu is gone.** Its alternatives are listed under Rejected, as ruled out.
- **No spike arm in the build.** Nothing the build writes reads an `arm` key or carries any arm.
- **New: Pull requests that land before K.** It names D (PR #1510) and E (`done-words`), which both merge before K, what each changes in this plan's files, and C (PR #1505), which has landed.

Every reading, still, test and other call of the first plan stands.

**Planned at:** origin/main `47193069d8972385d5ff202abaebb4bc08aa7ccb`; Issue #1258 read at 42 comments shown, 0 withheld. The five newer than the first plan's 37 are:
- E's plan archive (7250347178);
- E's rulings (7250378674);
- this plan's archive (7250405471);
- this plan's rulings (7250435192);
- E's revision 1 archive (7250438598).

The readings were taken on a spike over `f4cc5039`. Since then:
- `git diff --stat f4cc5039 e6a64759` (B, PR #1511, and J2, PR #1512) touches none of this plan's files.
- `git diff --stat e6a64759 47193069` (C, PR #1505) lists only `src/site/shared/primer/explorer-sheet.ts`, `test/site/primer-hand-steps.test.ts` and C's plan. In `explorer-sheet.ts` it adds `EAR_OPEN`, changes `explorer-anew`'s `then` and `explorer-dog-ear`'s `relies`, and changes no `words:` entry.

So no braced word of any step that names more than one control has moved, and the readings stand.

**Rulings this plan builds:**
- Ruling 11, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551: "Where a step names more than one control, each gets its own snug ring and what lies between them stays clear; the hand points at the first."
- Ruling 12, same comment: the hand's dress is ratified as built, and the behaviour ruling 11 changes is provisional until used.
- The sitting's revision 2 (Issue #1258 comment 7249067342): row K and its calls R5 and R6. Its stop condition fired, and Alex ruled it below.

**Rulings:** https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7250435192
1. **The poster presses, "Whole press, here only":** "Where a step names more than one control, a word inside a press rings the whole press; a step naming one thing keeps today's ring (so the Reading Room's road step is unchanged)."
2. **The rings beside the sentence under the lists, "Build as shown":** "No separate issue for more room."
3. **A slider and a row of choices, "One ring per row":** "The words on one row of the Explorer's controls are one control, as today."


The relay adds: "The plan's calls C1 to C10 stand unruled against, C2 (rings joined where their drawn lines would meet, under 10 px apart) among them."

**Builds after:**
- **D (PR #1510, `feat/1258-corner-ring`, open, head `5a6665c7`).** Its `hand-geometry.ts` change is still the one fallback line, `find((a, i) => (i === 0 || a.kind !== "wait") && stands(a.css))` (`git diff origin/main...FETCH_HEAD`, after `git fetch origin feat/1258-corner-ring`).
- **E (`done-words`, planned in Issue #1258 comment 7250438598).**

Both merge before K. What each changes in K's files is under Pull requests that land before K. K changes none of their lines. It adds beside them:
- a new export in `hand-geometry.ts`;
- a new `place` in `primer-hand.ts`;
- a new test file;
- the move of `booted` and `rect`;
- a new sentence after D's sentence.

**Branch:** `feat/1258-rings`. The pull request leaves Issue #1258 open, using the template's form for that.

## Pull requests that land before K

Each was read on 2026-11-29: D and J1 at their heads with `gh pr view`, `gh pr diff` and `git diff origin/main...FETCH_HEAD`, and E from its revision 1 archive. K's build starts once D and E have merged. Where a `git merge origin/main` conflicts on a line both edit, keep every pull request's edit.

| pull request | state | what it changes in K's files |
|---|---|---|
| D, `corner`, PR #1510 | open, head `5a6665c7`; merges before K | See below. |
| E, `done-words` | planned (comment 7250438598); merges before K | See below. |
| C, `bug-anew`, PR #1505 | merged as `47193069`, in planned-at | None: `explorer-sheet.ts`, `primer-hand-steps.test.ts` and its plan. |
| J1, `chart-title`, PR #1509 | open, head `7ab494bf`, no order against K | None of K's files. In `ui-design.md` it edits The chart of lessons, another paragraph. Its other files are the chart's layout, script and stylesheet, `built-reads/primer.ts`, and the `built-pages`, `primer-bind` and `primer-chart-ink` tests. |

**D** changes three of K's files:
- **`src/site/shared/primer/hand-geometry.ts`:** the one fallback line in `ringTargets`. K adds `RING_LINE` and `ringsOf` elsewhere in the file and keeps D's line.
- **`test/site/primer-hand-note.test.ts`:** the `DOG_EAR` import, PK11's last assertion and a two-act case, and PK36 after PK11. None of these is in `booted` or `rect`.
- **`handbook/specs/ui-design.md`, the pointing hand's paragraph:** a sentence and its own clause after "carries its mark." K inserts its sentence directly after D's clause.

**E** changes five of K's files:
- **`test/site/primer-hand-note.test.ts`:**
  - It adds the `LADDERS` import and rewrites PK13.
  - It adds PK37 directly after PK13, which is directly above `booted`, so the merge may conflict where K deletes `booted`. Keep PK37 and the deletion.
  - It changes one assertion of PK14, which keeps calling `booted`; K imports it back.
- **`src/site/shared/primer/hand-steps.ts`:** `HandStep` gains `see`. `STEPS` carry it, and no K code reads it.
- **`src/styles/shared/primer-hand.css`:** `.primer-slip-act` becomes a list with `.primer-slip-said`, and rules follow it. The `.primer-ring { ... }` rule that PK40 reads is untouched.
- **`handbook/specs/ui-design.md`, the pointing hand's paragraph:**
  - It rewrites "a step the room sees done is sealed and the note says so with the seal," and edits the done row's sentence.
  - In the provisional clause, "and the done row (rulings 2 and 3)." becomes "the sentence a done step says beside its seal (ruling 2), and the done row (rulings 2 and 3)."
  - K's edits are other spans of that line.
- **`e2e/suites/primer-explorer/hand.ts`:** `NOTE`, PH2, `Fit`, `FIT` and PH9. K edits no e2e file, and `RING()`, PH1, PH6 and PH7 are not E's.

## Recon

`vellum-spec-recon` ran over Issue #1258, scoped to K, at `f4cc5039`. Its claims file is `out/1258-recon/claims.jsonl` in this planner's tree. Its ledger has 27 rows:
- 24 CURRENT. Two of them carry an UNVERIFIABLE pixel half: whether a slider's parts stay one ring, and the keep step's pixels. This plan's probe measured both (below).
- 1 STALE, cosmetic: "`ui-design.md` line 270" is line 269 on main. This plan names the paragraph, never a line number.
- 2 UNVERIFIABLE: whether PK37 is taken (no ref holds it; this plan uses PK38 to PK40), and R6's slider case. The probe settles R6's slider case below.

What recon confirmed and this plan rests on:
- `ringBox` takes one flat list of boxes. `place` unions every target into one ring element.
- `boxesOf` joins an element with its labels and its control.
- The × removes the one ring element it closed over.
- Only `e2e/suites/primer-explorer/hand.ts` reads `.primer-ring` in a browser (`RING()`, the first ring). PK11, PK17, PK18 and PK22 read it in the unit suite. Each pins one ring.
- No spec, gate or agent line says the hand draws one ring, beyond the paragraph's opening ("finds the control the step names ringed"), which this plan rewrites.

## Specs

- `handbook/specs/ui-design.md`: the paragraph opening "**The Primer's pointing hand**". This pull request rewrites its opening clause and adds one sentence.
- `handbook/specs/check-placement.md`, The unit suite: the bullet opening "A test may read a file as DATA", for PK40's read of the stylesheet.
- `handbook/specs/check-placement.md`, The browser lanes and a plate read: the bullets opening "What the browser computes is read in a browser" and "A claim goes to a unit test wherever one can hold it alone". Together they ground call C6.
- `handbook/specs/conventions.md`, How a design decision is made: "Do not state a provisional ruling in the same voice as a ratified one".
- `handbook/specs/development-workflow.md`, steps 8 and 11: the archive name, and the plate read owed.

## The design

**Today.** `place` in `src/site/shared/primer-hand.ts` takes every target `ringTargets` returns, flat-maps each through `boxesOf` into one list, and lays one ring element around `ringBox` of that list. The manicule stands 44 px left of that ring. On the Print Room's impression step, that one ring holds:
- the format list;
- the word "Desk" in its press;
- everything between them: the legend's sentence, the Chart and Wall presses, and the side of "Back to The Explorer".

That is Alex's screenshot (`out/1258-rings/print-room-impression-arrival-1280-today.png`).

**The change.** The targets `ringTargets` returns are gathered into controls, each control gets a ring of its own, and rings close enough that their drawn lines would meet are drawn as one. The manicule stands at the first ring.

1. **A control is found from each named target, in the step's `words` order:**
   - **A word set in a press rings the whole press**, where the step names more than one control (`new Set(step.words.map((w) => w.css)).size > 1`). The named element is lifted with `closest(PRESS)`, `PRESS` being `"button, a[href], select, input, textarea"`. So on the impression step the ring holds the whole Desk press, not the word "Desk" with its line through "2400 px". A step that names one control is not lifted, so its ring is exactly today's. Alex's ruling 1, "Whole press, here only".
   - **The words on one row of the Explorer's ledger are one control.** Their key is `closest(".l-row")`, so the ragged step's "round" and "ragged" share one ring with the slider between them, as today. So do the sizes step's "sizes" and "of every size". Alex's ruling 3, "One ring per row".
   - Otherwise the target is its own control. Each control's boxes are `boxesOf` of every element keyed to it, so a label still brings its control and a control still brings its labels.
2. **Each control's ring is `ringBox` of its boxes**, the ratified 6 px out (call C1, which was R5).
3. **Two rings are drawn as one where their boxes stand under 10 px apart on both axes.** That is twice `RING_LINE`, the 5 px walnut line `.primer-ring` draws outside its box, so it is exactly where their drawn lines would meet. Joining repeats until no two rings meet, and the joined ring keeps the place of its first member. Call C2, which refines R6.
4. **The rings come in the order of their first control**, and the manicule stands at the first with `handSpot`, unchanged (call C3).
5. **One `.primer-ring` element per ring.**
   - The first element is made at boot as today.
   - More are made on demand and placed before the manicule.
   - Spare elements are hidden, never removed, while the step runs.
   - The × removes every one.

**What it changes, measured.** The census ran every step that names more than one control: 20 of the 81 steps, the slider steps, the label-and-list pairs, the two zoom presses, the year and Engrave, Found, the pace and colophon presses, Print and Download, and the two Print Room poster steps. Each was opened from its Try it on the spike at 1280 by 800 and 1024 by 768, motion reduced, and read on arrival and again after its opening acts. The Drawer was opened for the Portfolio's take step. The pace step was read with motion on, since it applies only there.

**Two steps gain a second ring, at both widths:**

| step | today | this plan |
|---|---|---|
| `print-room-impression`, on arrival | one ring 336.8 by 134.19 round the list and the word "Desk" | the list's ring 217.39 by 40.39 and the Desk press's ring 85.8 by 64 |
| `print-room-road`, once "The road from the capital" is chosen | one ring 195.39 by 134.19 | the list's ring 195.39 by 40.39 and the Ribbon press's ring 93.9 by 64 |

Every other step keeps one ring, the same ring as today:
- The two label-and-list pairs on the Explorer. Their rings coincide, since `boxesOf` joins a label and its list.
- The five slider rows, by their ledger row.
- The sizes row.
- Stand off and The whole sheet, whose ring boxes overlap by 47.2 px.
- The year box and Engrave, overlapping by 4.0.
- The sentence box and Found, overlapping by 77.8 across and 0.6 down.
- 2× and 4×, overlapping by 7.2.
- Read and the dice, overlapping by 4.0.
- Print and Download, overlapping by 4.0.
- The Portfolio's take step, whose two controls never stand at once: the Drawer's tab before it opens, the road once it is open.

Source: `out/1258-rings-dry-run/1258-rings-probe.ts`, run as `node out/1258-rings-dry-run/1258-rings-probe.ts --arms today,design` after `npm run build` at `f4cc5039` plus the uncommitted spike. Its log is `1258-rings-probe.log` beside it, summarised by `node out/1258-rings-dry-run/1258-rings-sum.ts out/1258-rings-dry-run/1258-rings-probe.log design` into `1258-rings-sum.log`. The pace step's read is `1258-rings-probe-pace-motion.log` (`--motion reading-room-pace`). The probe computes all four layouts in the page from the step's named controls on every read: today, this plan, the word alone, and R6 read literally. The spike draws each one under an `arm` key. The build carries no arm and reads no `arm` key.

**What the rings lie on, measured** by `vellum-plate-reader` over the spike. The source is `out/1258-rings/measurements.json`, written by `out/1258-rings/measure.ts`, with a digest in `summary.txt`.
- Ink is read with the rings and the manicule hidden, as pixels whose luminance stands more than 50 off the band's median.
- The line is 0 to 5 px outside the ring's box, and the halo 5 to 11 px.
- The `today` column is main's one ring.

| step, width | today: ink under the line / the halo | this plan: the list's ring | this plan: the press's ring |
|---|---|---|---|
| impression 1280 | 332 / 1163 | 72 / 1184 | 109 / 169 |
| impression 1024 | 630 / 1465 | 72 / 1457 | 104 / 153 |
| road 1280, chosen | 158 / 863 | 53 / 1384 | 54 / 12 |
| road 1024, chosen | 134 / 722 | 41 / 1273 | 54 / 12 |

The line ink falls by about half or more. Today's line ran through "Back to The Explorer" (160 + 88 px at 1280) and the presses between.

**What still lies under the new rings:**
- **The list's ring.** It is snug on the list. Its bottom edge sits on the legend's sentence, whose first line stands about 7 px under the list, inside the 11 px a ring and its halo take. Its line touches the tops of that line's tall letters, 60 to 65 px of the sentence's ink. Its halo lies on the line, 711 to 798 px of the sentence's ink, where today's ring's halo laid 41 to 80.
- **The press's ring.** Its line meets the edges of the neighbouring presses, which stand about 10 px from it: 52 to 54 px each on Chart and Wall, or on Desk for the Ribbon press. It does not enter them.
- **The manicule.** At the list's ring, on the impression step, it lies over "pressed as", the words between the two lists, at 571 px² of their line box (call C4). On the road step it stands over nothing.

This was the revision 2 stop condition's seat question. Alex ruled it "Build as shown" (ruling 2), with no separate issue for more room.

**This planner's probe agrees.** `1258-rings-probe-today-fixed.log` (`--arms today print-room-impression print-room-road`, after the spike's `arm=1` was made main's ring) read the same ring boxes. Its ink, at a threshold of 60, agrees within 25 px in every cell but one: the 1024 road step's today line, 302 against 134, which is unexplained. The table quotes the plate reader. The earlier `1258-rings-probe.log` `today` arm drew the lifted union, not main's ring, so its `today` stills and ink are superseded (`out/1258-rings-dry-run/todaylift/`).

**What the lift would do beyond the two steps, measured** (`1258-rings-probe-single.log`). Three steps that name one control name a word set inside something. Only one of them sits in a press:
- `reading-room-road`: its word is inside the road press `a.cr-road`. Lifted, its ring would grow from 87.5 by 29 to 107.1 by 36.1, and its line would lie on the journal's text: 329.3 and 211.1 px² of line box, against 175.2 and 0.
- `prospect-note` (`#note .card-verb`): its word is not in a press, so the lift changes nothing.
- `ribbon-pill` (`#rb-itinerary .row-prospect`): its word is a link itself, so the lift changes nothing.

So the lift is held to steps that name more than one control, as ruling 1 has it.

**Rejected:**
- **Joining only where two ring boxes overlap** (R6 as written). On this build it changes no step's count. But the margins are fractions of a pixel: the sentence box and Found overlap by 0.6 px, and the islands label's ring overlaps "many" by 2.4. A layout a pixel off on CI would split them and flip PH1. The drawn line is the honest edge.
- **A ring per braced word with no ledger-row key.** It splits the ragged and sizes rows (stills `explorer-ragged-arrival-*-r6.png` and `explorer-sizes-arrival-*-r6.png`). Ruled out by ruling 3.
- **Ringing the named word alone, inside its press.** Its ring runs through the press's size line (stills `print-room-*-word.png`). Ruled out by ruling 1.
- **Filing an issue for more room between the Print Room's lists and the sentence.** Ruled out by ruling 2.
- **Lifting every word set in a press.** It moves the Reading Room's ratified road ring (above; stills `reading-room-road-arrival-*-lift.png`). Ruled out by ruling 1.
- **A smaller pad between two near rings, so each keeps its own.** That changes the ratified 6 px pad and the dress ruling 12 settled.
- **Reading a lifted press's grey state in `stands`.** It would change when a ring shows, which ruling 11 does not touch (call C5).

## Files

| file | change |
|---|---|
| `src/site/shared/primer/hand-geometry.ts` | Add `export const RING_LINE = 5;` directly after `STANDS_MIN`. Directly after `ringBox`, add `export function ringsOf(groups: readonly (readonly Box[])[]): Box[]` and two unexported helpers, `hull(a: Box, b: Box): Box` (the smallest box holding both) and `meet(a: Box, b: Box): boolean` (true where `Math.max(a.x, b.x) - Math.min(a.x + a.w, b.x + b.w) < 2 * RING_LINE` and the same for `y` and `h`). `ringsOf` maps each group through `ringBox`, drops the nulls, then, while some pair `i < j` (scanned `i` then `j` from the start) meets, replaces ring `i` by `hull` of the two and removes ring `j`, and returns the list. `ringBox`, `handSpot`, `ringTargets` (with D's line, which K does not touch) and every constant stay as they are. No comment: PK38 and PK40 pin it. About 60 lines. |
| `src/site/shared/primer-hand.ts` | (1) Import `ringsOf` beside `ringBox`. (2) Module constants `const PRESS = "button, a[href], select, input, textarea";` and `const LEDGER_ROW = ".l-row";`. (3) A module function `function controlBoxes(doc: Document, targets: readonly string[], lift: boolean, s: Scroll): Box[][]`. It walks `targets` in order: `querySelector` each, skipping a null; takes `el = lift ? (named.closest(PRESS) ?? named) : named` and `key = el.closest(LEDGER_ROW) ?? el`; appends `boxesOf(el, s)` to the key's list in a `Map<Element, Box[]>`; and returns the map's values in insertion order. (4) In `bootHand`: `const lift = new Set(step.words.map((w) => w.css)).size > 1;` and `const rings: HTMLElement[] = [ring];` after the ring element is made. (5) `show` becomes `show(n: number)`. It makes `.primer-ring` elements, hidden, inserted with `hand.before(...)`, until there are `n`. It sets `hidden` on each element at index `n` or more and clears it below `n`, each write only when the value changes. It hides the manicule exactly when `n` is 0. (6) In `place`, the lines from `const boxes = ...` to the end of the `if (around !== null)` block become: `const around = ringsOf(controlBoxes(doc, ringTargets(step, stands), lift, s));`, then `show(around.length)`, then `put` each ring's `left/top/width/height` style on `rings[i]` with the same `px` form, then, where `around[0]` exists, `put` the manicule at `handSpot(around[0], { h: hand.getBoundingClientRect().height })`. `stands` is unchanged. (7) The × handler removes every element of `rings` in place of `ring.remove()`. The file goes from 165 to about 190 lines. |
| `test-support/hand-boot.ts` (new) | `booted` and `rect`, moved from `test/site/primer-hand-note.test.ts` as they stand at the build's base, exported unchanged. At `47193069`, `booted` is lines 106 to 153 and `rect` lines 229 to 230; D's and E's tests move both down. They are moved with the imports they need: `parseHTML` from `linkedom`, `bootHand` and `type HandEnv` from `../src/site/shared/primer-hand.ts`, `type HandStep` from `../src/site/shared/primer/hand-steps.ts`, `FakeStore` from `./fake-store.ts`, `STEPS` from `./hand-steps.ts`. About 60 lines. |
| `test/site/primer-hand-note.test.ts` | Delete `booted` and `rect`, and import both from `../../test-support/hand-boot.ts`. Drop each import only they used (`bootHand` and `FakeStore`, as on main). Keep `HandEnv` (PK17 and PK22 type their frames with it) and `parseHTML` (`noteOf`). No assertion changes. Line counts: 346 lines at `47193069`; D adds about 50 lines; E rewrites PK13 and adds PK37; the move takes out about 50. So K leaves the file under 400 (Stop conditions). Where E's PK37 sits directly above `booted` and the merge conflicts, keep PK37 and the deletion. |
| `test/site/primer-rings.test.ts` (new) | PK38, PK39, PK40 (Tests below). About 120 lines. |
| `test-support/source-read-list.ts` | Add `"test/site/primer-rings.test.ts": [data("src/styles/shared/primer-hand.css")],` directly before the `"test/site/print-room-room.test.ts"` entry. |
| `handbook/specs/ui-design.md` | The pointing hand's paragraph (Rosters and doctrine). |
| `handbook/plans/1200/1258/1258-rings-r1-plan.md` | This plan, archived unchanged under its scratchpad name (new file). The first plan stays where the dispatcher archived it, in Issue #1258 comment 7250405471. |

Nothing else changes:
- K leaves `HandStep` untouched, so K changes nothing in `/primer/steps.json`. E's `see` field is E's.
- K changes no stylesheet. Several rings share `.primer-ring`'s rules, which name no id.
- K changes no e2e file.
- Nothing K writes reads an `arm` key or carries a spike arm.

## Tests, in the order they are written

All three go in the new `test/site/primer-rings.test.ts`, with these imports:
- `test` from `node:test`;
- `assert` from `node:assert/strict`;
- `readFileSync` from `node:fs`;
- `resolve` from `node:path`;
- `RING_LINE` and `ringsOf` from `../../src/site/shared/primer/hand-geometry.ts`;
- `stepAddress` from `../../src/site/shared/primer/hand-steps.ts`;
- `type Box` from `../../src/site/shared/primer/judge.ts`;
- `booted` and `rect` from `../../test-support/hand-boot.ts`;
- `STEPS` and `stepOf` from `../../test-support/hand-steps.ts`.

`npm run format` may lay them out again, and its layout wins.

**The stub that makes them red on their assertions.** It goes in commit 1, with the tests:
- `hand-geometry.ts` gains `RING_LINE = 5`.
- It gains `ringsOf` with its signature and today's behaviour: `{ const r = ringBox(groups.flat()); return r === null ? [] : [r]; }`.
- `place` is untouched.

So PK38 reds on "two controls far apart", PK39 on its first `deepEqual` (one ring element), and nothing reds on a missing module. PK40 is green at commit 1. It pins a value the stub already holds, and its red comes from mutation M12.

**PK38**, the geometry:

```ts
const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });

test("PK38 ringsOf gives each control a ring six pixels out, in the order the step names them, and draws as one the rings whose lines would meet, until no two meet (Issue #1258 ruling 11)", () => {
  const near = 22 + 2 * RING_LINE;
  assert.deepEqual(ringsOf([]), []);
  assert.deepEqual(ringsOf([[box(0, 0, 1, 1)], [box(0, 0, 10, 10)]]), [box(-6, -6, 22, 22)], "a control with no standing box has no ring");
  assert.deepEqual(ringsOf([[box(600, 0, 100, 20)], [box(0, 0, 40, 20)]]), [box(594, -6, 112, 32), box(-6, -6, 52, 32)], "two controls far apart: a ring each, in the order named");
  assert.equal(ringsOf([[box(0, 0, 10, 10)], [box(near, 0, 10, 10)]]).length, 2, "rings two lines apart stay two");
  assert.deepEqual(ringsOf([[box(0, 0, 10, 10)], [box(near - 0.5, 0, 10, 10)]]), [box(-6, -6, 53.5, 22)], "closer across: one ring");
  assert.deepEqual(ringsOf([[box(0, 0, 10, 10)], [box(0, near - 0.5, 10, 10)]]), [box(-6, -6, 22, 53.5)], "closer down: one ring");
  assert.equal(ringsOf([[box(0, 0, 10, 10)], [box(near - 0.5, near, 10, 10)]]).length, 2, "close across but apart down: two rings");
  assert.deepEqual(ringsOf([[box(0, 0, 10, 10)], [box(40, 30, 10, 10)], [box(20, 0, 10, 10)]]), [box(-6, -6, 62, 52)], "the first and third join, and their ring then meets the second");
});
```

**PK39**, the page's own `bootHand`. It runs three steps.

The Print Room's impression step:
- It shows the list and the whole Desk press with a ring each, and the manicule at the list.
- The Desk's ring steps away alone, then both step away, and the × takes every ring.

The ragged step:
- Its row's two words make one ring.

The Reading Room's road step:
- It names one control, so its word in its press keeps the word's own ring.

```ts
test("PK39 bootHand draws a ring for each control a step names with the manicule at the first, rings a word set in a press with the whole press where the step names more than one control, rings the words of one ledger row as one control, hides every ring when nothing stands, and takes every ring at the × (Issue #1258 ruling 11)", async () => {
  const run = async (id: string, body: string, boxes: Record<string, DOMRect>) => {
    const frames: (() => void)[] = [];
    const step = stepOf(id);
    const b = booted(stepAddress(id, step.at), STEPS, true, { body, frame: (fn) => frames.push(fn) });
    const at = (css: string, r: DOMRect): void => {
      const el = b.document.querySelector(css);
      assert.ok(el !== null, css);
      el.getBoundingClientRect = () => r;
    };
    for (const [css, r] of Object.entries(boxes)) at(css, r);
    await b.run();
    frames.shift()?.();
    const rings = () => [...b.document.querySelectorAll(".primer-ring")].map((r) => (r.hasAttribute("hidden") ? "hidden" : r.getAttribute("style")));
    return { b, at, rings, next: () => frames.shift()?.() };
  };
  const desk = '[data-poster="desk"]';
  const p = await run(
    "print-room-impression",
    `<select id="pr-format"></select><button data-poster="desk"><span class="verb dim">2400 px</span><span class="room">Desk</span></button>`,
    { "#pr-format": rect(560, 620, 205, 28), [desk]: rect(420, 700, 74, 50), [`${desk} .room`]: rect(436, 729, 43, 20) },
  );
  const list = "left:554px;top:614px;width:217px;height:40px";
  assert.deepEqual(p.rings(), [list, "left:414px;top:694px;width:86px;height:62px"], "the list and the whole Desk press, a ring each");
  assert.equal(p.b.document.querySelector(".primer-hand")?.getAttribute("style"), "left:510px;top:634px", "the manicule at the list, the first the sentence names");
  p.at(`${desk} .room`, rect(0, 0, 0, 0));
  p.next();
  assert.deepEqual(p.rings(), [list, "hidden"], "the Desk's ring steps away alone");
  p.at("#pr-format", rect(0, 0, 0, 0));
  p.next();
  assert.deepEqual(p.rings(), ["hidden", "hidden"], "nothing stands: every ring hidden");
  assert.equal(p.b.document.querySelector(".primer-hand")?.hasAttribute("hidden"), true, "and the manicule with them");
  p.b.document.querySelector(".primer-slip-aside")?.dispatchEvent(new p.b.Event("click", { bubbles: true }));
  assert.equal(p.b.document.querySelectorAll(".primer-ring").length, 0, "the × takes every ring");
  const r = await run(
    "explorer-ragged",
    `<div class="l-row" data-row="ragged"><span class="land-end land-end-min">round</span><input id="ragged" type="range"><span class="land-end land-end-max">ragged</span></div>`,
    { "[data-row=ragged] .land-end-min": rect(900, 500, 30, 15), "[data-row=ragged] .land-end-max": rect(1040, 500, 40, 15) },
  );
  assert.deepEqual(r.rings(), ["left:894px;top:494px;width:192px;height:27px"], "one ledger row, one ring across the slider");
  const road = await run(
    "reading-room-road",
    `<div class="journal-dock"><a class="cr-road" href="/ribbon/"><span class="cr-road-label">Take the road</span></a></div>`,
    { ".journal-dock .cr-road": rect(1010, 545, 100, 30), ".journal-dock .cr-road .cr-road-label": rect(1020, 550, 75, 17) },
  );
  assert.deepEqual(road.rings(), ["left:1014px;top:544px;width:87px;height:29px"], "a step naming one control keeps its word's own ring");
});
```

Checked against the stub and the planned code:
- The list's ring box ends at x 771, y 654. The Desk press's ring box starts at x 414, y 694, which is 54 px across and 40 px down from it, so it stays apart.
- The manicule's height reads 0 under `linkedom`, as PK17's expected style shows, so it stands at `614 + 40 / 2`.
- The ragged row's ring is `900 - 6` across to `1080 + 6`, and `500 - 6` down to `515 + 6`.

**PK40**, the joining distance against the stylesheet:

```ts
test("PK40 RING_LINE is the walnut line .primer-ring draws outside its box in primer-hand.css, so two rings join exactly where their drawn lines would meet", () => {
  const css = readFileSync(resolve(import.meta.dirname, "..", "..", "src/styles/shared/primer-hand.css"), "utf8");
  const m = css.match(/\.primer-ring\s*\{[^}]*0 0 0 ([\d.]+)px var\(--ink-dark\)/);
  assert.ok(m, "primer-hand.css draws .primer-ring's walnut line as a box-shadow spread");
  assert.equal(Number(m[1]), RING_LINE);
});
```

**The existing pins stay green unchanged.** This was run as well as reasoned: `npm test -- test/site/primer-hand-note.test.ts` against the spike, log `out/1258-rings-dry-run/1258-rings-pins.log`.
- PK12, PK13, PK14, PK31, PK35, PK18, both PK17 tests and PK22 passed.
- The one red was PK11's dog-ear assertion. It printed `+ [ '#map .region-inset .dog-ear' ]` against `- []`, since the spike carries D's line and main's file still pins `[]`. D's pull request rewrites that pin.
- `git grep -l bootHand -- test test-support e2e` finds only `test/site/primer-hand-note.test.ts`, so no other unit file boots the hand.

Read against the planned code:
- **PK11:** `ringBox` and `ringTargets` are untouched.
- **PK17:** the dice step has one control, so its ring and manicule styles are unchanged.
- **PK18:** the first ring element is still made at boot, and the × removes it.
- **PK22:** Print and Download stand 10 px apart, so their ring boxes overlap by 2 px and join into the pinned `left:894px;top:644px;width:162px;height:47px`. Bind alone is lifted to itself.
- **PK36:** `ringTargets` is unchanged.
- **PH1, PH6 and PH7** in `e2e/suites/primer-explorer/hand.ts` read the first ring:
  - The islands row is one control by its ledger row, so PH1's ring still holds every named control whatever the pixel gaps.
  - PH6 rings one target at a time.
  - PH7's × takes every ring.

**The mutations, each one edit, for `vellum-guard-prover`, which owes them all:**

| # | edit | reds |
|---|---|---|
| M1 | `ringsOf` returns the stub's one union ring | PK38 "two controls far apart", PK39 first `deepEqual` |
| M2 | `2 * RING_LINE` becomes `0` in `meet` | PK38 "closer across" |
| M3 | `&&` becomes `\|\|` in `meet` | PK38 "two controls far apart" (they share a line), and "close across but apart down" |
| M4 | after a join, scanning continues from `j` instead of restarting | PK38 "the first and third join" |
| M5 | `ringsOf` sorts its rings by `x` before returning | PK38 "in the order named" |
| M6 | the manicule at the last ring | PK39 manicule |
| M7 | the × removes only the first ring element | PK39 "the × takes every ring" |
| M8 | `show` never hides an element once made | PK39 "the Desk's ring steps away alone" |
| M9 | `key = el` (no ledger row) | PK39 "one ledger row" |
| M10 | `lift = true` for every step | PK39 "keeps its word's own ring" |
| M11 | `lift = false` for every step | PK39 "the whole Desk press" |
| M12 | `0 0 0 5px var(--ink-dark)` becomes `4px` in `src/styles/shared/primer-hand.css` | PK40 |

**Readings taken while planning.**
- **Source:** `out/1258-rings-dry-run/1258-rings-unit.ts`, run as `node out/1258-rings-dry-run/1258-rings-unit.ts` in this tree at `f4cc5039` plus the spike. Its log is `1258-rings-unit.log` beside it.
- **What it runs:** PK38, PK39 and PK40 as written above, with these differences:
  - its own copy of `booted`;
  - PK39 split into its three steps;
  - PK39 run under each of the spike's `arm` keys;
  - PK38 run under the mutants it writes itself.
- **What it printed:**

```
pass  planned  PK38 ringsOf
FAIL  M1 one union ring  PK38  two controls far apart: a ring each, in the order named
FAIL  M2 join only where boxes overlap  PK38  closer across: one ring
FAIL  M3 either axis  PK38  two controls far apart: a ring each, in the order named
FAIL  M4 scan on after a join  PK38  the first and third join, and their ring then meets the second
FAIL  M5 sorted by x  PK38  two controls far apart: a ring each, in the order named
pass  planned (no arm, the design)  PK39 impression
pass  planned (no arm, the design)  PK39 ragged
pass  planned (no arm, the design)  PK39 road
FAIL  M1 today, one ring (arm=1)  PK39 impression  the list and the whole Desk press, a ring each
FAIL  M11 no lift (arm=2)  PK39 impression  the list and the whole Desk press, a ring each
FAIL  M9 R6 literal, no ledger row, no lift (arm=0)  PK39 ragged  one ledger row, one ring across the slider
FAIL  M10 lift on every step (arm=4)  PK39 road  a step naming one control keeps its word's own ring
pass  planned  PK40, and M12 reads apart
```

The other rows of PK39 under each arm passed as expected: an arm changes only the case it names. M6 to M8 live inside `bootHand`'s closure, which no arm reaches. They are the prover's, unread here.

**No browser check is added or made longer** (call C6). There is no ledger line, no fixture reading, and no step to count.

## Order of commits

1. `#1258 One ring to each control: the archived plan, the moved hand-boot helper and the failing pins`. This commit holds the archived plan, `test-support/hand-boot.ts`, the edit to `primer-hand-note.test.ts`, the new test file, the source-read entry, and the stub in `hand-geometry.ts`. It is red on PK38 and PK39 only. Push it.
2. `#1258 ringsOf: a ring to each control, joined where two drawn lines would meet`. PK38 green.
3. `#1258 The hand draws a ring for each control a step names, the manicule at the first`. The `place` change; PK39 green.
4. `#1258 The pointing hand's spec: one ring to each control, provisional until used`. The `ui-design.md` edit.

**Merge order.** D (PR #1510) and E (`done-words`) merge before K's build starts. Where either lands while K is building, K brings its branch current with `git merge origin/main`, never a rebase. It keeps both sides of any conflict on the pointing hand's paragraph and on `primer-hand-note.test.ts` (E's PK37 beside K's deletion of `booted`), then reruns `npm test -- test/site/primer-rings.test.ts test/site/primer-hand-note.test.ts`.

**After the commits:**
1. Step 12's dated comment. It points at the rulings comment and copies the calls below.
2. The pull request, with a body naming this plan.
3. The prover, on M1 to M12.
4. The plate reader.
5. The cold skeptic.

## Rosters and doctrine

- **`handbook/specs/ui-design.md`, the pointing hand's paragraph.**
  - In its first sentence, `finds the control the step names ringed in gold over a walnut line with a breathing halo, the house's manicule left of the ring,` becomes `finds each control the step names ringed in gold over a walnut line with a breathing halo, the house's manicule left of the first,`.
  - Directly after D's `**Provisional until used (Issue #1258 comment 7248831022, ruling 6):** the ring on the turned-up corner.`, insert:

  > Where a step names more than one control, each has a ring of its own and what lies between them stays clear, the manicule at the first the sentence names: a word set in a press rings the whole press, the words on one row of the Explorer's ledger ring as one control, and two rings that would stand under ten pixels apart, where their lines would meet, are drawn as one (`ringsOf` in `src/site/shared/primer/hand-geometry.ts`), so on the Print Room's impression and road steps the list and the poster press each take a ring.

  - The paragraph's closing clause opens "**Provisional until used (Issue #1258 comment 7249018551, ruling 11; ...):** how many rings a step draws, what each encloses, how close each sits and which ring the manicule points at (ruling 11)". K leaves the whole clause as E leaves it. E adds its ruling 2 item to the same clause, and the ruling 11 part stays word for word, since ruling 12 keeps this behaviour provisional until used.
  - E's edits to the same line, the done note's words and the done row's sentence, are other spans. K keeps every one.
  - If D or E has not merged when the edit is made, stop (Stop conditions).
- **`test-support/source-read-list.ts`** gains the one `data` entry named under Files.
- **Nothing else contradicts the change.** `git grep -n -i "one ring\|the ring holds" -- handbook/specs .claude CLAUDE.md` finds no other line. PH1's title, "the ring holds every control the islands step names", stays true, since the islands row is one control.
- **No new file under `src/` or `e2e/`.** The new test file is collected by `npm test` by its name. It is under 5 s, so `UNIT_SECONDS` takes no entry (`handbook/specs/site-architecture.md`, the bullet opening "`UNIT_SECONDS` is read from CI's own unit logs").
- **For G's planner (`next-in-place`, which "remounts K's rings"):** the ring elements live in `bootHand`'s `rings` array, the first made at boot.

## Evidence

- `npm test -- test/site/primer-rings.test.ts test/site/primer-hand-note.test.ts`: red at commit 1 on PK38 and PK39, green from commit 3.
- `npm test`, then `npm run astro:generate`.
- `npm run check`, `npm run lint`, `npm run format:check`.
- `git grep -n -F 'get("arm")' -- src` prints nothing, as on main at `47193069`: the build carries no spike arm.
- The e2e suite the change touches is `primer-explorer` (PH1, PH6, PH7 read the ring), run after `npm run build` as `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`. No other suite boots the hand: `git grep -n "stepAddress(\|?step=" -- e2e` hits only `e2e/suites/primer-explorer/hand.ts`.
- **`vellum-plate-reader` is owed at step 11**, since the deliverable is an appearance and its rulings were taken from stills. Its dispatch names:
  - widths 1280 by 800 and 1024 by 768, motion reduced;
  - the impression step on arrival, and the road step once "The road from the capital" is chosen, each expected to show two rings: the list's, and the whole poster press's;
  - the ragged, sizes and islands steps, and the keep step once bound, each expected to show one ring;
  - the dice step, expected to show one ring, unchanged;
  - this plan's readings to hold against: the impression list's ring 217.39 by 40.39, the Desk press's 85.8 by 64, and the manicule 44 px left of the list's ring;
  - nothing scrolls sideways, no console error, no 4xx;
  - read every `.primer-ring`, never only the first.

## Calls made

- **C1 (R5, kept).** "Snug" is the ratified 6 px pad (`RING_PAD`). Rule: ruling 12 ratified the hand's dress as built, and ruling 11 changes how many rings there are, not their pad.
- **C2 (R6, refined).** Two rings are drawn as one where their boxes stand under 10 px apart, where their 5 px drawn lines would meet, not only where the boxes overlap.
  - On this build no step's count differs between the two.
  - The literal rule holds the sentence box and Found together by 0.6 px and the islands row by 2.4 px, so a layout a pixel off on CI would split them.
  - Rule: R6's own "would overlap" read as the drawn rings; and `handbook/specs/check-placement.md`, "A number the room's layout decides is read from the layout in the run", since a ring count must not flip on a few pixels between machines.
- **C3.** "The first" is the first control in the sentence's order (`words` order), the order the reader is asked to use them. Rule: ruling 11 says "the hand points at the first", and the sentence is what names them.
- **C4.** The manicule keeps its ratified seat, 44 px left of the first ring. On the impression step that is over "pressed as", the words between the two lists (571 px² of their line box). Today it lay on the legend's sentence (211.3 px²). Rule: ruling 12 ratified the manicule's seat as built, and ruling 11 says only which ring it points at.
- **C5.** `stands` reads the named element as today; a lifted press's own grey state is not read. Rule: ruling 11 changes what a ring holds, not when a ring shows, which ruling 12 ratified.
- **C6.** No browser check. The grouping and the joining are pure arithmetic in `ringsOf`, which PK38 holds alone. The mounting, the manicule, the hiding and the × run through the page's own `bootHand` in PK39. What only a real layout shows (which steps split, what each ring lies on) is appearance, which `vellum-plate-reader` measures at step 11. Rule: `handbook/specs/check-placement.md`, "A claim goes to a unit test wherever one can hold it alone", and "A claim of dress alone ... is not written as a browser check".
- **C7.** The tests go in a new file, `test/site/primer-rings.test.ts`, and `booted` and `rect` move to `test-support/hand-boot.ts`, so both files share one helper. Rules:
  - the 400-line cap: `test/site/primer-hand-note.test.ts` is 346 lines on main, about 395 with D's PK36, and more with E's PK37;
  - the copy hunt: a second copy of `booted` would be a function the diff writes twice.
- **C8.** `RING_LINE` is pinned to the stylesheet by a data read (PK40), not by a comment. Rule: `CLAUDE.md`, Process, "Comments are the exception"; `handbook/specs/check-placement.md`, "A test may read a file as DATA ... a stylesheet value the code's own arithmetic must match".
- **C10.** `PRESS` and `LEDGER_ROW` are new constants in `primer-hand.ts`. Rule: the copy hunt; `git grep -n -E "button, a\[href\]|a\[href\], button" -- src` finds no press selector on main to import, and `.l-row` appears only as an inline literal in `src/site/explorer/land-seat.ts`, with no constant to import.
- **C9.** Test ids PK38, PK39 and PK40. Rule: the dispatcher's assignment (PK32 to PK36 taken, PK37 held for pull request E).

## Open decisions

none

## Stop conditions

- **D or E has not merged** when the build starts: PR #1510 is not merged, or E's pull request is not. K is ordered after both, so hand back.
- **`hand-geometry.ts` has moved beyond D.** `git diff 47193069 origin/main -- src/site/shared/primer/hand-geometry.ts` shows anything other than D's one line, the fallback `find((a, i) => (i === 0 || a.kind !== "wait") && stands(a.css))`. K was planned on D's file, so hand back.
- **`place` has moved.** `git diff 47193069 origin/main -- src/site/shared/primer-hand.ts` prints anything, for example because G or another pull request touched `place`. Neither D nor E edits that file.
- **The test file has moved.** `git diff 47193069 origin/main -- test/site/primer-hand-note.test.ts` shows more than these:
  - D's edits: the `DOG_EAR` import, PK11's last assertion and two-act case, and PK36;
  - E's edits: the `LADDERS` import, PK13 rewritten, PK37 after it, and one assertion of PK14.

  In particular, hand back if `booted` (lines 106 to 153 at `47193069`) or `rect` (lines 229 to 230) has changed its signature. A changed body is still moved as it stands.
- **The ring's rule has moved.** `git diff 47193069 origin/main -- src/styles/shared/primer-hand.css` changes the `.primer-ring { ... }` rule. E's `.primer-slip-said` rules are expected; PK40 reads only the ring's.
- **A step's braced words have moved.** `git diff 47193069 origin/main -- src/site/shared/primer/` changes any `words:` entry of any step. E adds `see` to `HandStep` and changes no `words:` entry. This census read the words as they stand at `47193069`: which steps name more than one control, and which of those words sit inside a press. A changed word could put a step under the lift, or split a ring, where this census did not read it.
- **An existing pin reds.** Any of PK11, PK17, PK18, PK22 or PK36, or PH1, PH6 or PH7 in `primer-explorer`, reds after commit 3.
- **The size cap is broken.** Any file this plan names ends over 400 lines.
- **The plate read fails at step 11.** That is any of these, at either width:
  - the impression step, or the road step once chosen, shows other than two rings;
  - a step this census read with one ring shows two;
  - the manicule is not 44 px left of the first ring;
  - the page scrolls sideways.

## Readings and probes

All of these are in this planner's tree, under `out/1258-rings-dry-run/`, and reach the main checkout's `out/` when the tree is retired:
- the step census: `1258-rings-words.ts` and `.log`, and `1258-rings-do.ts`;
- every named selector by room: `1258-rings-css.ts`;
- the browser census: `1258-rings-probe.ts`, with these logs:
  - `1258-rings-probe.log` (`--arms today,design`, every step naming more than one control);
  - `1258-rings-probe-word.log` (`--arms word print-room-impression print-room-road`);
  - `1258-rings-probe-r6.log` (`--arms r6 explorer-ragged explorer-sizes`);
  - `1258-rings-probe-single.log` (`--arms today,design reading-room-road prospect-note ribbon-pill`);
  - `1258-rings-probe-pace-motion.log` (`--arms today,design --motion reading-room-pace`);
  - `1258-rings-probe-today-fixed.log` (`--arms today print-room-impression print-room-road`, after the spike's `arm=1` was made main's ring);
  - `1258-rings-probe-road-lift.log` (`--arms today,design,lift reading-room-road`). Its stills were copied into `out/1258-rings/` as `reading-room-road-arrival-*`. Today and the design read the same ring, 87.5 by 29. Lifted, the ring reads 107.09 by 36.09, with halo ink 218 against 104;
- the existing pins against the spike: `1258-rings-pins.log`;
- the summariser: `1258-rings-sum.ts` and `1258-rings-sum.log`;
- the unit probe: `1258-rings-unit.ts` and `.log`;
- `build.log`, from `npm run build` at `f4cc5039` plus the final spike;
- the probe's own stills: `shots/`. Its Print Room `today` stills there show the lifted union, as do those in `todaylift/`, so neither is a control.

The sitting's stills, `measurements.json`, `summary.txt`, `measure.ts`, `notes.md` and the page `index.html` are in `out/1258-rings/`.

**The spike's arms**, all uncommitted, in `src/site/shared/primer-hand.ts` and `src/site/shared/primer/hand-geometry.ts` (D's line included):
- no key: the design;
- `arm=1`: main's one ring;
- `arm=2`: no lift;
- `arm=0`: a ring per word, joined only where boxes overlap, with no ledger row and no lift;
- `arm=4`: the lift on every step.
