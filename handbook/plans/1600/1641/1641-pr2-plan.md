# Issue #1641, pull request 2 of 5: the lettering and the open water

**The first revision of this plan, finished before anything was built to it.** So it keeps the plan's name (`handbook/specs/development-workflow.md`, step 8). The plan it replaces has sha256 `35371310cfa95ad182ce75af02c423b7d843a74d3f5032b38ed273c1c79bc794` and stands archived on Issue #1641 in three comments, from https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8271152029. This one is whole: you need nothing of that one. What changed, which the pull request body carries:

1. **What the house already has is used, and not written again.** The first plan wrote five things anew that stand elsewhere: how far a point lies from a box (twice over), a hex colour read as three numbers, one colour laid over another, how light a colour is, and the contrast of two. Each is now the function that was there. Two that main itself had twice, the hex colour and the distance, are folded with them, since each of the two functions that stay gains `export` here. "One function for each thing", under The design, has them all.
2. **The distance from a point to a box has a test of its own**, since the great compass and the tests that hold it now measure with the same function. So has the browser suite's spacing round the Primer's press, which asks that function too: no test saw a target that stands above it.
3. **Nothing is drawn otherwise.** On charts 1 to 120, at 900, 1500, 2400, 3000 and 4200 wide, everything a painted sheet draws over its picture is the first plan's to the byte, 600 sheets of 600. So are six whole sheets with their pictures. The reading of the built sheets against the ruled ones stands as it was taken.
4. **Pull request 3 is on main**, and this is planned over it. There is nothing left to wait for.
5. **The guard prover runs the red that Issue #1641 names for this pull request itself**, a name's edge left out, before anything else in its round. The first plan handed it over as already tried, which is how pull request 3 came to owe its own.
6. **The tests are twenty-two and were twenty, and the mutations forty-seven and were forty-one.** Patches 2 and 7 are the first plan's to the byte.

**Planned at:** `origin/main` `e07b0cf0773f1e8655b521bc87d7169bf65e9d5f`, which has pull request 3 (PR #1646) in it. Issue #1641: 27 comments shown, 0 withheld. The newest are pull request 3's second revision and its seven further calls, and neither touches anything here. The change was built whole over that main in the planner's tree, the seven patches below one at a time.

**Rulings:** on this plan's one question, whether the sea's name and the big compass stay in the same place on a poster and on the small proof as on the screen, Alex answered "Same place (Recommended)" on 2026-12-31 (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8271112010). Commits 5 and 6 build it. What the rest is built to: Issue #1611 comments 8257315520, 8260566596 and 8261095187; Issue #1616 comments 8238075017 and 8252656200; Issue #1641 comments 8263347827, 8266453187 and 8267624123. **Every look here is provisional** until Alex has seen the finished maps, in his words: "I'll need to see the finished maps in order to make some of these calls. So for now: provisional but keep going" (Issue #1641 comment 8267624123).

**Recon:** `vellum-spec-recon` ran twice on 2026-12-31 at `68a1cd75`. For the first plan: 20 rows CURRENT, 12 STALE (8 of them blocking, 4 cosmetic), 2 UNVERIFIABLE. For this revision: 45 CURRENT, 7 STALE (2 blocking, 5 cosmetic), 3 UNVERIFIABLE. Main has moved since by pull request 3's squash alone, whose tree this was planned over. The second found nothing that changes the design: its two blocking rows are the first two below, and the three questions it saw left open are calls 6, 7 and 14. What the stale ones of the first changed here:

- The casing under roads and borders is built already, in pull request 1. Nothing of it is left.
- The edge of 3.8 over 7.4 holds at weight 1 alone. The ruled sheets widen and narrow it by what a name names.
- The ruled sheets have three pairs of letter and edge, and not one; the `openWater` ink in the style is the ink of a beast's drawing and not of the sea's name.
- The small words do not stand on vellum yet. That ground comes with pull request 4.
- The bar at the Explorer's size was read from sheets whose panels, marks and names had moved, so it cannot be met like for like before pull request 5.
- A pale plate lies under a range's name today, and the issue does not say what becomes of it. The ruled sheets have none.

**Open decisions:** none

## What it stands on

**`origin/main` at `e07b0cf0` or later.** Pull request 3 is in it (PR #1646). Before anything else run `git fetch origin`, then `git rev-parse origin/main:src`, and keep what the second prints: Evidence 3 asks for it. Your branch starts from that `origin/main`.

**These are the files the patches change, as that main has them.** Run `git ls-tree origin/main -- <file>` on each before commit 1:

| File | Its blob |
|---|---|
| `e2e/suites/cluster/trail.ts` | `961ea9dc8716a148cd7b3b09652b8afbe4f02827` |
| `e2e/suites/runninghead/press.ts` | `c9d1fa846fb0c056fb66e1bf5a959fa5dc7498db` |
| `handbook/specs/chart-dress.md` | `c52742b532b0e5ca630b556e8c3947f97c31c213` |
| `src/itinerary/dress/seats.ts` | `ec9409aacee6fc52961cb69d992633abf269a155` |
| `src/render/context.ts` | `bd3c6c319f4134731a515323932068be80f63e6c` |
| `src/render/cvd.ts` | `17e3607d6d5d67871b8f6a9528c2ce2fbe86c07b` |
| `src/render/geometry.ts` | `b8c92381cf0930c2b020acf3f98df27f9db89b98` |
| `src/render/map-renderer.ts` | `b4f92732e2b39ce632b4f5b10f64e5d6af7030c3` |
| `src/render/painted-style.ts` | `cdac908d330c377dbfb663acc51e552aebeb13c0` |
| `src/render/layers/beasts.ts` | `7eb3f075d69520b064d90c2660b754fa4ca7d252` |
| `src/render/layers/cartouche-founding.ts` | `45dda42a9a3e2beb6a9f038459b9a6e14b2711a5` |
| `src/render/layers/cartouche.ts` | `32032df9b609a6dbf49b126d3183345cd8f9ec76` |
| `src/render/layers/compass.ts` | `67dc61936653b36e9022b32dd79bb929f5c07f14` |
| `src/render/layers/feature-labels.ts` | `60459e24e716e12298b8a8b1ddb714c384c97caf` |
| `src/render/layers/field-palettes.ts` | `5be06c9de90a0b34bc628cf6c63cee701a4fd87d` |
| `src/render/layers/frame.ts` | `1a9ea64c468a36ab4c01a17da3cc4cc0f4f718ed` |
| `src/render/layers/legend.ts` | `c5033432ac7e93de18f827d076ee51438ac07ed0` |
| `src/render/layers/scalebar.ts` | `17d8ca19079d35898f4ffd76eb03652a0ac2208d` |
| `src/render/layers/settlements.ts` | `4bdf6b5f04af24ff45bacada9d32bf3a2d6fe7a0` |
| `test/e2e/press-spacing.test.ts` | `c1639d60154ca486f9ebfeba91dfad1e3ec8469b` |
| `test/render/label-claim-geometry.test.ts` | `26bdb73eadbca6d23d86fe3baa66985850e1129e` |
| `test/render/painted-sheet.test.ts` | `63fdd91e91bb1e3790dbf1059a3a14e4b8e560ff` |
| `test/render/range-label.test.ts` | `91fa46095c8fc122beca75828ebc71b6ea5a7739` |

- **Where one of them has another blob**, something has moved on main since this was planned: hand back. The spec is the one exception, next.
- **Where `7.patch` fails on `handbook/specs/chart-dress.md`**, look for the line it follows, the one ending "each a row of `inks` in the `paint` group.", and the sentence "do not add a style-varying value to a layer." Where both stand word for word, line breaks aside, put the patch's own words after each by hand. Where one does not, hand back.

`src/render/picture.ts` and `src/render/paint/` are not in the list: nothing here touches them, and no byte of the picture moves.

**Comments on Issue #1641 newer than the count above that are no hand-back:** one that opens `Plan archive, not a ruling:`, your own, and one that records another pull request's own calls. Any other is, as your definition says.

## What this pull request is

1. **Every name on a painted map reads on the paint.** It is written on a dark edge of two strokes, in the ink of what it names: land, realm, water or sea.
2. **A capital's and a castle town's names are in small letters, and a realm's is gold.**
3. **The small words** on the panels and in the margin are thickened by a hair.
4. **The sea's name is large, in capitals, on a curve**, over no land and no other name.
5. **A great compass lies in the widest open water left.** Where there is no room for it the small one stands as today.

After it `node src/cli/main.ts chart --style painted` shows all five. No name but the sea's moves, and no mark, mountain or tree, at any width, and today's four styles do not change by one byte.

**This pull request closes no issue.** In the body, the line where the closing line goes reads `Issue: #1641, stays open because more of its pull requests follow`, with no closing word anywhere beside the number, and `gh pr view <N> --json closingIssuesReferences` must come back empty.

## For the builder

**Your text.** No em-dash in an issue, a pull request, a comment on either, a commit message or the repo's markdown. Write "Issue #N" or "PR #N", never a bare number.

**Cite a file by its full path from the repo root, never by its bare name**, in every markdown file and every comment you write. `test/repo/prose-paths.test.ts` goes red on tracked markdown that cites a bare name two tracked files share, and `src/render/layers/lettering.ts` is such a file: the design archives hold files of that name.

**Attribution.** Every commit ends with the three lines `CLAUDE.md` (Process) gives, the last being `Agent-Session: https://claude.ai/code/session_01DktzEuri9Bf1cWWGZ6yQDf`, and with no `Co-Authored-By` or `Claude-Session` line. The pull request body ends with that section's three-line slip and the same session.

**Branch.** `feat/1641-lettering-and-open-water`. **Pull request title.** `#1641 The names on their dark edge, the sea's name on a curve and the compass in the water, part 2 of 5`.

**The patches.** Each commit below prints its whole change as a patch. The same seven stand in `/private/tmp/claude-501/s/717319452203/scratchpad/1641-pr2-revised/patches/`, `1.patch` to `7.patch`, and this plan is enough by itself where that folder is gone. Apply one at a time with `git apply --whitespace=error <patch>`, look at what it did, run what the step names, then commit. Do not hand `git apply` all seven in one call: it refuses a file that two of them change.

**One suite at a time**, and none while another lane's is running. Bound a run of test files with `NODE_OPTIONS=--max-old-space-size=2048` and `--test-timeout=600000`.

## Specs

- `handbook/specs/chart-dress.md`: the paragraphs opening "A painted sheet is one picture with lines over it", "A painted sheet is drawn in two parts", "A painted sheet of any width has the 1500 sheet's mountains", "A part of a painted sheet that lies off the land wears inks of its own", "A value that changes with the dress is a style token" and "A river keeps its name over a graze".
- `handbook/specs/rulebook.md`: the golden and committed-chart discipline. Nothing here may move a committed chart.
- `handbook/specs/engine-invariants.md`: "Identity versus view", before commits 2 and 4.
- `handbook/specs/conventions.md`: "The fidelity rule", which most of the calls rest on, and how a spec and a comment are written.
- `handbook/specs/check-placement.md`: "The unit suite". No browser check is planned: everything here is a pure function of its arguments.
- `handbook/specs/ui-design.md`: the paragraph opening "Judge lettering inside a drawing the page scales at the pixels it renders", for call 7.
- `vellum-footguns` Gate 1 before the tests, Gate 6 before commits 2, 4 and 6, Gate 5 before the push and the pull request.
- `handbook/specs/development-workflow.md`, step 15: what a copy is and how it clears, which "One function for each thing" and calls 15 to 17 rest on.
- The rounds it is held to: `design/the-painted-chart-capital-names/README.md` ("What as drawn is"), `design/the-painted-chart-capital-names/mock/arms.ts`, `design/the-painted-chart-second-round/README.md`, and under `design/the-painted-chart-second-round/second-sitting/mock/` the files `design/the-painted-chart-second-round/second-sitting/mock/lettering.ts`, `design/the-painted-chart-second-round/second-sitting/mock/lines.ts`, `design/the-painted-chart-second-round/second-sitting/mock/looks.ts` and `design/the-painted-chart-second-round/second-sitting/mock/sheet.ts`.

## The design

**Change what is drawn, never what is claimed.** Every name on the map asks for a box, and the order of asking decides who stands where. A painted sheet asks for the same boxes in the same order as an engraved one, so nothing can move. Only what is written inside the box differs. Over charts 1 to 120 the names, their places and the painted picture came out the same with the lettering on and off, and the picture's bytes did too at 900, 2400 and 4200 wide on charts 42, 61, 47, 34, 119 and 59.

**A name is written twice.** `nameNodes` in `src/render/layers/lettering.ts` is the one door every name on the map goes through. With no paint it returns the one text it always was, to the byte. Over paint it returns two in one place: the wide faint edge, filled with nothing and hidden from a screen reader, and then the name on its narrow strong edge. The edges are 3.8 wide at 0.90 and 7.4 at 0.30, half of each outside the letter, times a weight for what the name names, times the sheet's width over 1500.

| What it names | Ink | Edge | Weight |
|---|---|---|---|
| a place | `#fbf2d8` | `#060a08` | 1 |
| a realm | `#f0c35a` | `#060a08` | 1.2 |
| a range | `#fbf2d8` | `#060a08` | 1.15 |
| a wood | `#fbf2d8` | `#060a08` | 0.96 |
| a river, a lake | `#d4f2ee` | `#041318` | 0.96 |
| the sea | `#dcefe8` | `#03141b` | 1.2 |
| a sea beast | `#dcefe8` | `#03141b` | 1 |
| the N of the small compass | `#fbf2d8` | `#060a08` | 1 |

**A capital is 22 bold, spaced 0.3, and a castle town 16, spaced 0.2, in capitals and small letters.** Both keep the box of their old capitals, which `nameSetting` in `src/render/layers/settlements.ts` works out and which is not touched.

**The sea's name and the great compass are seated last**, once every box on the sheet is claimed, by `seatOpenWater` in `src/render/layers/open-water.ts`. They claim nothing, so they cannot push a name.

- **The name** (`seatSeaName` in `src/render/layers/sea-name.ts`): from size 44 down to 18, the largest that has a clear place, and of its places the one furthest from land. Clear means inside the frame, nine units off every box, and over water. The spot of the plain slanted name stays claimed as today, and the curved name alone may lie over it. Where no size has room the slanted name is drawn there, in the sea's ink. That is 5 of charts 1 to 120: 20, 21, 77, 90 and 104.
- **The compass** (`seatRose` in `src/render/layers/sea-rose.ts`): the widest circle the boxes and the sea's name leave, up to a reach of 158, and none at 40 or under. It lies under the land's line and is cut by the shore. It has no N, as drawn. All of charts 1 to 120 have it, from 84 to 158.
- **It is cut by a mask that reuses the coast the sheet already carries.** The round wrote the whole coast a second time to cut it, 165 KB on chart 42. The mask draws the same: the planner drew charts 42 and 59 both ways in headless Chrome, at 1500 wide and chart 42 at 3000 too, and the two differ on a few edge dots, by 2 levels in 255 at most. It is the first mask in a chart. How it draws in Safari, and under the Explorer's zoom, is UNVERIFIABLE here: no room offers a painted map before Sub 5.
- **A sheet of any other width keeps both where the 1500 sheet has them**, as Alex ruled, by laying the 1500 sheet out once more, 24 ms on this Mac. One looks again only where a box of that sheet's own stands in its place: for the name any overlap, for the compass anything inside its outer ring, the sea's name among them. So past that ring the thin tip of a long petal may reach into a box. Over charts 1 to 120 at 900, 2400, 3000 and 4200 wide it does on two: chart 72 at the three larger widths, by 0.09 of its length, into the room of a sea beast, and chart 77 at 2400 and 3000, by 0.12, into that of the sea's own slanted name, where it ends between two words.

**What does not change on a painted map:** the title, which is not thickened; the small compass, where it is drawn, keeps its group's 0.92; a theme changes none of the lettering.

### One function for each thing

A copy is a function that computes what another one under the lint's roots computes, and one that the cold review confirms blocks the merge until it is folded (`handbook/specs/development-workflow.md`, step 15). The copy hunt reads functions of six names or more in pairs at least 0.6 alike, so it did not see these. Each was run against the one that stands, over the same inputs:

| What the first plan wrote | What is used instead | Read against each other |
|---|---|---|
| the tests' `gapTo`, and the inside of `roomRound` in `src/render/layers/sea-rose.ts` | `pointBoxDistance`, moved out of `src/itinerary/dress/seats.ts` into `src/render/geometry.ts` and exported, with nothing else in it changed | 200,000 points round boxes: `gapTo` never differs, and `roomRound` differs in the last bits on 33,379, by 0.0000000000005 of a unit at most |
| `rgbOf` in `test-support/name-contrast.ts` | `hexToRgb` in `src/render/cvd.ts`, now exported | 453,439 colours, none differs |
| `over` in the same file | `mixRgb` in `src/render/paint/arithmetic.ts` | 200,000 pairs of colours, none differs |
| `light` and `between` in the same file | `contrast` in `e2e/suites/cluster/trail.ts` | 200,000 pairs, none differs; and the lowest contrast of each of the 2,565 words on charts 1 to 40 is the same by both |
| `inside` in the same file, and the `at` that walked the sea name's curve | `boxesOverlap` in `src/render/geometry.ts`, and `lerp` in `src/core/math.ts` | the same 2,565 words |
| `chart` in `test/render/painted-open-water.test.ts` | `worldFor` in `test-support/seed-worlds.ts` | charts 6, 23 and 42, one world each |
| three ways to read a list of an element's attributes, in the two new test files | one `attrsOf` in `test-support/painted-dom.ts` | |
| `meets` and `room` in the test of the widths, which asked again what `seatOpenWater` asks | the test reads each box by itself, and names the ones in the way | |

**`src/render/layers/field-palettes.ts` had a `hexToRgb` of its own**, which gives the same numbers for a colour of six figures, the only kind that file holds. It takes the exported one now. No theme changes by a byte: they are among the 244 sheets of Evidence 2.

**The last bits move no dot.** They change the compass's reach on charts 6, 33 and 80, by less than a millionth of a millionth of itself, and everything is drawn to a tenth of a unit. All 600 sheets of point 3 at the top come out to the byte.

**Looked at too, and not the same function.** The hunt over these seven patches finds no exact copy and three pairs alike enough to ask about, and answers "not a copy" to each: `deepSeaSpots` (only moved) and `openBeastWater`, `overWater` (only exported) and `landCellsUnder`, and `roomsOf` in `test/render/painted-lettering.test.ts` and `sheetOf` in `test/render/marsh-tufts.test.ts`. By eye: `pt` in `src/render/layers/sea-rose.ts` and in `src/prospect/dress/burin.ts` (one turns a share of the compass's reach into a place on the sheet, the other writes a place it is given); `num` in `test-support/name-contrast.ts` and in `test/render/og-card.test.ts` and `test/render/favicon.test.ts` (one reads an element and takes a value to fall back on, the others read a tag's text); `attrsOf` and `attrs` in `test/render/painted-sheet.test.ts` (several attributes of one element, against the different values of one attribute over many), and the `attrsOf` of `test-support/dress-svg.ts` (every attribute of a tag's text, as a record); `hexToRgb` against every other place that reads a hex colour, which are `tokenRgba` in `e2e/support/pixel.ts` (a colour of the site's by its name, with its strength), `inkChannels` in `src/prospect/dress/plate-sheet.ts` (three words for a filter), and `luminance` and `mix` in `test/render/og-card.test.ts`, `contrast` in `test/prospect/plate-e.test.ts`, a test in `test/render/field.test.ts` and a table in `scripts/lint/sheet-tokens.ts` (each reads the figures on its way to something else, and none is a function that gives three numbers); `seatRose` and `seatSeaName` against `windSpots`, `currentSpots` and `openSeaSpots` (the one best place against a list of every good one).

**One more stood on main already.** `reach` in `e2e/suites/runninghead/press.ts` gives the same distance from a box written by its four edges. `pointBoxDistance` gains `export` as it moves, so its text is not word for word what it was, and the pair is this pull request's to fold. `reach` keeps its name and its box and asks the one function. Over 200,000 pairs of boxes the spacing it gives differs by less than a millionth of a millionth of a pixel, and no pair reads as another fault. Left out, the height of a target went unseen by every test, on main too, so a test of the four sides and a corner comes with it.

### How it was held to the pictures Alex ruled

- **Chart 59's sea name and compass are the ruled sheet's**, dot for dot for the name. Chart 42's name is at 28 where the ruled sheet has 32, since the name of The Roanono Falls stands in the way until pull request 5 moves it, and its compass is 2.9 parts in a hundred larger.
- **A `vellum-plate-reader` read the built sheets against the ruled ones on 2026-12-31**, at 806 and 1612 wide: the same face, inks, edges, slant and letters on every name both carry, and no doubled letter or box round a name in 242 pairs. It read them while the compass was still cut by a second copy of the coast, which the comparison above covers. This revision draws those sheets to the same bytes, so the reading stands. Its impression, and no measurement, was that the small river names on chart 34's pale ground read as dark ribbons at 806. Their edges are the ruled ones.
- **Every name was read against the paint under it** in Node, on charts 1 to 40: none under 4.5 to 1, the lowest 10.50 (THE TSARDOM OF RYN, chart 5). The lowest small word is 6.94 (the scale's 0, chart 4).

### The bar for faint names, taken again with the ruled lettering on

The probe gave back the round's own 0, 1, 0 and 3 on the round's own sheets first, and 40 of 41 on today's antique. Then, with the sheet 806 dots across:

| Chart | The round's sheet | This pull request's | The faint ones |
|---|---|---|---|
| 42 | 0 of 44 | 0 of 42 | |
| 61 | 1 of 43 | 1 of 41 | The Waters of Ishu, 3.84 |
| 47 | 0 of 39 | 1 of 38 | River Stad, 4.36 |
| 34 | 3 of 44 | 2 of 39 | River Redu 3.54, The Der Gol 4.49 |

- **Chart 42's ruled sheet with the small letters and the gold on reads 0 of 44**, so neither ruling costs a name.
- **Chart 47 is one over the bar.** River Stad crosses a road at the spot where today's map has it, and the ruled sheet, where it stands elsewhere, reads 5.04. Pull request 5 moves it.
- **At 1612 across, a sharp screen, none is faint on any of the four.** Counting each letter once, as an eye does, none is at 806 either.
- **Chart 119 has one name that cannot be read**, its capital Shaamara, under the key, where today's map has it too. Pull request 4 moves the key.

**So the bar is not met here and is not owed here.** It is the finished map's, and pull request 5 takes it again on its own sheets.

### Rejected, so you do not reach for them

- **Wrapping the finished drawing and rewriting its texts.** The round did that. A name's kind would have to be guessed from its layer.
- **Claiming the small letters' narrower boxes.** It frees room, and other names then move into it. Alex was told no other name moves.
- **Claiming the curved name and the compass first.** They would push names off their places.
- **A second copy of the coast to cut the compass.** 165 KB for the same dots.
- **Keeping the tests' own distance beside the product's**, so that one checks the other. A copy between the product and its tests is a copy like any other (`handbook/specs/development-workflow.md`, step 15). The test of the distance against numbers written by hand does that work.
- **Moving `contrast` out of `e2e/suites/cluster/trail.ts`.** Two browser suites import it from there, and tests already import from `e2e/`.
- **Each size finding its own place for the sea's name and the compass.** Of charts 1 to 120 the name would move on 6 to 8 and the compass on 4 to 14, at any one size. Alex ruled for the same place. As built, one of the two still moves on 4 at 900, on 2 at 2400 and at 3000 and on 5 at 4200, because a ship, a sea beast, a shield or the sea's own name stands there on that size.
- **Raising the small words' size here to cure them on an ordinary screen.** See call 7: the ground they will stand on is not built.

## Files

| Commit | File | What changes |
|---|---|---|
| 1 | `src/render/context.ts` | `LabelArena` gains `claimed(): ReadonlyArray<Box>` |
| 1 | `src/render/cvd.ts`, `src/render/layers/field-palettes.ts` | `hexToRgb(hex: string): Rgb` is exported from the first, with nothing else in it changed, and the second takes it in place of its own |
| 1 | `e2e/suites/cluster/trail.ts` | its head comment, which listed who imports it and was out of date |
| 1 | `test-support/painted-dom.ts` (new) | `FULL`, `sheetOf(world, opts)`, `all(doc, selector)`, taken out of `test/render/painted-sheet.test.ts`, and `attrsOf(el: Element, names: ReadonlyArray<string>): Array<string \| null>` |
| 1 | `test-support/name-contrast.ts` (new) | `spotsOf(doc, word)`, `readWords(world)`: each word's lowest contrast against the paint and strokes round it, and the same with no edge |
| 1 | `test/render/painted-lettering.test.ts`, `test/render/painted-name-contrast.test.ts` (new) | six tests, and four |
| 1 | `test/render/range-label.test.ts`, `test/render/painted-sheet.test.ts` | one test; the helpers leave, and the beast's row of inks |
| 2 | `src/render/painted-style.ts` | types `NameKind`, `Lettering`; `PaintDress` gains `lettering: Lettering` |
| 2 | `src/render/layers/lettering.ts` (new) | `nameNodes(ctx: RenderCtx, kind: NameKind, set: Attrs, plain: Attrs, words: SvgNode["children"]): SvgNode[]`, `smallPrint(style: MapStyle, fill: string, unit: number): Attrs` |
| 2 | `src/render/layers/sea-name.ts` (new) | `SeaSpot`, `claimSeaSpot(ctx): SeaSpot \| null`, `slantedSeaName(ctx, spot): SvgNode[]`, moved out of `src/render/layers/feature-labels.ts` |
| 2 | `src/render/layers/feature-labels.ts` | every name through `nameNodes`; no plate on paint. 395 lines before, 351 at the end |
| 2 | `src/render/layers/settlements.ts`, `src/render/layers/beasts.ts`, `src/render/layers/compass.ts` | their names through `nameNodes`; a beast's name leaves the faint group of its drawing |
| 2 | `src/render/layers/cartouche.ts`, `src/render/layers/cartouche-founding.ts`, `src/render/layers/scalebar.ts`, `src/render/layers/legend.ts`, `src/render/layers/frame.ts` | their small words through `smallPrint` |
| 3 | `src/render/geometry.ts`, `src/itinerary/dress/seats.ts` | `pointBoxDistance(x: number, y: number, b: Box): number` moves from the second to the first and is exported, its text otherwise unchanged |
| 3 | `e2e/suites/runninghead/press.ts` | `reach(x, y, b)` asks `pointBoxDistance` |
| 3 | `test/e2e/press-spacing.test.ts` | the test of the spacing on each side |
| 3 | `test/render/label-claim-geometry.test.ts` | the test of that distance |
| 3 | `src/render/layers/open-water.ts` (new) | `OpenWater = { name: ArcSeat \| null; rose: RoseSeat \| null }`, `seatOpenWater(ctx, sea, compass): OpenWater` |
| 3 | `src/render/layers/sea-name.ts` | `ArcSeat = { gx; gy; size }`, `arcBox(ctx, seat): Box`, and `seatSeaName` and `seaNameLayer` as stubs |
| 3 | `src/render/layers/sea-rose.ts` (new) | `RoseSeat = { gx; gy; reach }`, and `seatRose` and `seaRoseLayer` as stubs |
| 3 | `src/render/map-renderer.ts` | `LabelledLayers` gains `seaSpot` and `openWater`; the compass's layer first after the rhumb lines, the sea's name after the beasts and before the places; the small compass only where there is no great one |
| 3 | `src/render/painted-style.ts` | `PaintDress` gains `rose: { color: string; opacity: number }` |
| 3 | `test/render/painted-open-water.test.ts` (new), `test/render/painted-sheet.test.ts` | eight tests; the lists of layers, and the compass's ink |
| 4 | `src/render/layers/sea-name.ts`, `src/render/layers/sea-rose.ts` | `seatSeaName(ctx, taken): ArcSeat \| null`, `seaNameLayer(ctx, seat, spot): SvgNode \| null`, `seatRose(ctx, taken): RoseSeat \| null`, `seaRoseLayer(ctx, seat): SvgNode \| null` |
| 4 | `src/render/layers/beasts.ts` | `overWater` is exported |
| 5 | `test/render/painted-open-water.test.ts` | the test of the other widths |
| 6 | `src/render/layers/open-water.ts` | `seatOpenWater` takes `home: OpenWater \| null` as its fourth argument |
| 6 | `src/render/map-renderer.ts`, `src/render/layers/sea-rose.ts` | the 1500 sheet's seats are handed over; `roomRound` and `OUTER_RING` are exported |
| 7 | `handbook/specs/chart-dress.md` | as printed |

No file passes 400 lines: the longest is `src/render/map-renderer.ts` at 364, and `test/render/painted-sheet.test.ts` is at 356.

## The commits, in order

Link the dependencies first, as step 7 of `handbook/specs/development-workflow.md` says. Then take the baselines: `mkdir -p out/1641-pr2-evidence`, write the three scripts printed under The tests and Evidence to `out/1641-pr2-evidence/mutate.ts`, `out/1641-pr2-evidence/bytes.ts` and `out/1641-pr2-evidence/draw.ts`, and run `node out/1641-pr2-evidence/bytes.ts . > out/1641-pr2-evidence/base.txt` and `node out/1641-pr2-evidence/draw.ts . before`. The first has 244 rows, and on this Mac under Node v26.15.1 its `shasum -a 256` is `4c23b13e0988b0d0e544f0f7b0f4a373f403e43bbf855edded307c7ed9d9ee61`.

**The format, the types and the lint hold at every commit.** The planner read all three at each. Where a step names reds, run `node --test --test-timeout=600000 test/render/painted-lettering.test.ts test/render/painted-name-contrast.test.ts test/render/painted-open-water.test.ts test/render/painted-sheet.test.ts test/render/range-label.test.ts`, leaving out a file that is not there yet.

### 1. The plan, and the tests of the lettering

Copy this plan to `handbook/plans/1600/1641/1641-pr2-plan.md` and apply the patch. Commit subject: `#1641 The plan of part 2, and the failing tests of the lettering`. **Ten reds, 18 green.** The patch also lets the new reader of contrast use what is there: `hexToRgb` is exported, `src/render/layers/field-palettes.ts` takes it, and the head comment in `e2e/suites/cluster/trail.ts` is put right.

| Test | File | First line of the red |
|---|---|---|
| every name on a painted sheet is written twice | `test/render/painted-lettering.test.ts` | `every name is written twice` |
| a capital's and a castle town's names are in capitals and small letters | same | `every name is written twice` |
| a realm's name keeps its place, its size and its spacing | same | `every name is written twice` |
| a small word is thickened in its own colour | same | `Leagues, 1500 wide` |
| every name on painted chart 42, and on 61, 47 and 34 (four tests) | `test/render/painted-name-contrast.test.ts` | a list of the faint ones: `Rauhoahai 3.96` and two more, `Farimazai, the Weed That Wakes 2.28` and more, `Tro, the Eater of Anchors 1.15` and one more, `Nelchir 3.09` and one more |
| each part of a painted sheet that lies off the land wears that ground's own inks | `test/render/painted-sheet.test.ts` | the beast's row lacks `#03141b` |
| a painted sheet's range name has no plate behind it | `test/render/range-label.test.ts` | `its wide edge, and itself`, 1 against 2 |

Two of the new tests are green from the start and stay so: "a style with no paint writes each of its names once" and "a painted sheet claims every room an antique one does". They hold what this pull request must not change, and L10, L13 and L14 show that they can fail.

```diff
--- a/e2e/suites/cluster/trail.ts
+++ b/e2e/suites/cluster/trail.ts
@@ -1,4 +1,4 @@
-// The contrast ratio the chrome's ink reads share: WCAG's relative luminance of two sRGB colours (the Broadside's, Landfall's and the Specimen slip's ink checks import it).
+// WCAG's contrast ratio of two sRGB colours, the one the ink checks share.
 type Rgb = readonly [number, number, number];
 const channel = (c: number) => {
   const s = c / 255;
--- a/src/render/context.ts
+++ b/src/render/context.ts
@@ -25,6 +25,7 @@
   tryClaimAll(boxes: ReadonlyArray<Box>, pad?: number): boolean;
   tryClaimPoly(poly: ReadonlyArray<Pt>, footprint: ReadonlyArray<Box>, maxFrac: number): boolean;
   claim(box: Box): void;
+  claimed(): ReadonlyArray<Box>;
 };
 
 export function createLabelArena(): LabelArena {
@@ -56,5 +57,6 @@
     claim(box: Box): void {
       placed.push(box);
     },
+    claimed: () => placed,
   };
 }
--- a/src/render/cvd.ts
+++ b/src/render/cvd.ts
@@ -4,7 +4,7 @@
 type Vec3 = [number, number, number];
 type Mat3 = readonly [Vec3, Vec3, Vec3];
 
-function hexToRgb(hex: string): Rgb {
+export function hexToRgb(hex: string): Rgb {
   let h = hex.replace("#", "");
   if (h.length === 3) h = h[0]! + h[0]! + h[1]! + h[1]! + h[2]! + h[2]!;
   return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
--- a/src/render/layers/field-palettes.ts
+++ b/src/render/layers/field-palettes.ts
@@ -1,11 +1,7 @@
 import { BIOMES } from "../../climate/biomes.ts";
+import { hexToRgb } from "../cvd.ts";
 import type { StyleName } from "../style.ts";
 
-function hexToRgb(hex: string): [number, number, number] {
-  const h = hex.replace("#", "");
-  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
-}
-
 function toHex(n: number): string {
   return Math.round(Math.max(0, Math.min(255, n)))
     .toString(16)
--- /dev/null
+++ b/test-support/name-contrast.ts
@@ -0,0 +1,108 @@
+import { contrast } from "../e2e/suites/cluster/trail.ts";
+import { lerp } from "../src/core/math.ts";
+import { hexToRgb } from "../src/render/cvd.ts";
+import { boxesOverlap, type Box } from "../src/render/geometry.ts";
+import { layOut } from "../src/render/map-renderer.ts";
+import { mixRgb, type Rgb } from "../src/render/paint/arithmetic.ts";
+import { paint } from "../src/render/paint/paint.ts";
+import { readSheet } from "../src/render/paint/reading.ts";
+import { PICTURE_VIEW, pictureSource } from "../src/render/picture.ts";
+import { STYLES } from "../src/render/style.ts";
+import type { World } from "../src/world/types.ts";
+import { all, FULL, sheetOf } from "./painted-dom.ts";
+
+export type Spot = readonly [x: number, y: number];
+/** `worst` is a word's least contrast with what lies round its letters, and `bare` the same with its edges left off. */
+export type WordRead = {
+  readonly words: string;
+  readonly layer: string;
+  readonly worst: number;
+  readonly bare: number;
+};
+
+const num = (el: Element, name: string, otherwise = 0): number => Number(el.getAttribute(name) ?? otherwise);
+
+/** Where a word's letters are, from its own attributes: a stand-in half an em to a letter, two units apart. */
+export function spotsOf(doc: Document, word: Element): Spot[] {
+  const fs = num(word, "font-size");
+  const rises = [-0.1, 0.1, 0.3, 0.5, 0.7].map((share) => share * fs);
+  const href = word.querySelector("textPath")?.getAttribute("href");
+  if (href !== undefined && href !== null) {
+    const d = doc.querySelector(`[id="${href.slice(1)}"]`)!.getAttribute("d")!;
+    const [x0, y0, cx, cy, x1, y1] = d.match(/-?[\d.]+/g)!.map(Number) as [
+      number,
+      number,
+      number,
+      number,
+      number,
+      number,
+    ];
+    return Array.from({ length: 200 }, (_, i) => i / 199).flatMap((t) => {
+      const x = lerp(lerp(x0, cx, t), lerp(cx, x1, t), t);
+      const y = lerp(lerp(y0, cy, t), lerp(cy, y1, t), t);
+      return rises.map((up): Spot => [x, y - up]);
+    });
+  }
+  const long = word.textContent.length * (fs * 0.5 + num(word, "letter-spacing"));
+  const from = { start: 0, middle: -long / 2, end: -long }[word.getAttribute("text-anchor") ?? "start"]!;
+  const [x, y] = [num(word, "x"), num(word, "y")];
+  const turn = (Number(/rotate\((-?[\d.]+)/.exec(word.getAttribute("transform") ?? "")?.[1] ?? 0) * Math.PI) / 180;
+  return Array.from({ length: Math.ceil(long / 2) + 1 }, (_, i) => from + Math.min(i * 2, long)).flatMap((along) =>
+    rises.map((up): Spot => [
+      x + along * Math.cos(turn) + up * Math.sin(turn),
+      y + along * Math.sin(turn) - up * Math.cos(turn),
+    ]),
+  );
+}
+
+/** Every word of a painted sheet against the painter's own colours under it, one unit out from its letters, where an edge wider than two lies. A name that lies under a panel is left out: the panel hides it on every style. */
+export function readWords(world: World): WordRead[] {
+  const { ctx, labelled } = layOut(world, FULL);
+  const picture = paint(readSheet(pictureSource(ctx, labelled.nameBoxes)), STYLES.painted.paint!.look, PICTURE_VIEW);
+  const doc = sheetOf(world);
+  const margin = hexToRgb(doc.querySelector("svg > rect")!.getAttribute("fill")!);
+  const painted = ([x, y]: Spot): Rgb => {
+    const [px, py] = [x, y].map((v) => Math.round(v * PICTURE_VIEW.scale)) as [number, number];
+    if (px < 0 || py < 0 || px >= picture.w || py >= picture.h) return margin;
+    return [0, 1, 2].map((channel) => picture.rgb[(py * picture.w + px) * 3 + channel]!) as unknown as Rgb;
+  };
+  const panels = ["scalebar", "cartouche", "legend"].flatMap((name) => {
+    const rect = doc.querySelector(`#layer-${name} > rect`);
+    if (rect === null) return [];
+    const box: Box = { x: num(rect, "x"), y: num(rect, "y"), w: num(rect, "width"), h: num(rect, "height") };
+    const ground = { colour: hexToRgb(rect.getAttribute("fill")!), strength: num(rect, "fill-opacity", 1) };
+    return [{ layer: `layer-${name}`, box, ground }];
+  });
+
+  return all(doc, "text:not([aria-hidden])").flatMap((word) => {
+    const layer = word.closest('[id^="layer-"]')!.id;
+    const spots = spotsOf(doc, word);
+    const own = panels.find((panel) => panel.layer === layer);
+    if (own === undefined && spots.some(([x, y]) => panels.some(({ box }) => boxesOverlap({ x, y, w: 0, h: 0 }, box))))
+      return [];
+    const wide = word.previousElementSibling;
+    const edges = [...(wide?.getAttribute("aria-hidden") === "true" ? [wide] : []), word].filter(
+      (el) => num(el, "stroke-width") > 2,
+    );
+    const ink = hexToRgb(word.getAttribute("fill")!);
+    const strength = num(word, "fill-opacity", 1) * num(word.closest("[opacity]") ?? word, "opacity", 1);
+    const reads = spots.map((spot) => {
+      const under = layer === "layer-frame" ? margin : painted(spot);
+      const ground = own === undefined ? under : mixRgb(under, own.ground.colour, own.ground.strength);
+      const edged = edges.reduce(
+        (colour, el) => mixRgb(colour, hexToRgb(el.getAttribute("stroke")!), num(el, "stroke-opacity", 1)),
+        ground,
+      );
+      const letter = mixRgb(ground, ink, strength);
+      return [contrast(letter, edged), contrast(letter, ground)] as const;
+    });
+    return [
+      {
+        words: word.textContent,
+        layer,
+        worst: Math.min(...reads.map(([edged]) => edged)),
+        bare: Math.min(...reads.map(([, bare]) => bare)),
+      },
+    ];
+  });
+}
--- /dev/null
+++ b/test-support/painted-dom.ts
@@ -0,0 +1,17 @@
+import { DOMParser } from "linkedom";
+import { drawInTwoParts, type RenderOptions } from "../src/render/map-renderer.ts";
+import type { World } from "../src/world/types.ts";
+
+export const FULL: RenderOptions = { style: "painted", legend: true, arms: true, beasts: true };
+
+export const sheetOf = (world: World, opts: RenderOptions = {}): Document =>
+  new DOMParser().parseFromString(
+    drawInTwoParts(world, { ...FULL, ...opts }).lines,
+    "image/svg+xml",
+  ) as unknown as Document;
+
+export const all = (doc: Document, selector: string): Element[] => [...doc.querySelectorAll(selector)];
+
+/** What an element says under each of the names, in their order. */
+export const attrsOf = (el: Element, names: ReadonlyArray<string>): Array<string | null> =>
+  names.map((name) => el.getAttribute(name));
--- /dev/null
+++ b/test/render/painted-lettering.test.ts
@@ -0,0 +1,192 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { layOut } from "../../src/render/map-renderer.ts";
+import { STYLES, type StyleName } from "../../src/render/style.ts";
+import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
+import type { World } from "../../src/world/types.ts";
+import { all, attrsOf, FULL, sheetOf } from "../../test-support/painted-dom.ts";
+
+const world = generateWorld(defaultRecipe(42));
+const PLAIN = (Object.keys(STYLES) as StyleName[]).filter((name) => STYLES[name].paint === null);
+/** No water further than seven cells from land, which is room for the small compass and its N, and not for a great rose. */
+const hemmed: World = { ...world, oceanDist: world.oceanDist.map((d) => Math.min(d, 7)) };
+
+const NAMED = ["settlements", "feature-labels", "bestiary", "sea-name", "compass"]
+  .map((l) => `#layer-${l} text`)
+  .join();
+
+const EDGE = { narrow: { width: 3.8, opacity: "0.9" }, wide: { width: 7.4, opacity: "0.3" } };
+const LAND = { fill: "#fbf2d8", edge: "#060a08" };
+const INKS = {
+  place: { ...LAND, weight: 1 },
+  realm: { fill: "#f0c35a", edge: "#060a08", weight: 1.2 },
+  range: { ...LAND, weight: 1.15 },
+  wood: { ...LAND, weight: 0.96 },
+  water: { fill: "#d4f2ee", edge: "#041318", weight: 0.96 },
+  sea: { fill: "#dcefe8", edge: "#03141b", weight: 1.2 },
+  beast: { fill: "#dcefe8", edge: "#03141b", weight: 1 },
+  compass: { ...LAND, weight: 1 },
+} as const;
+type Kind = keyof typeof INKS;
+
+function kindOf(name: Element): Kind {
+  const layer = name.closest('[id^="layer-"]')!.id;
+  if (layer === "layer-settlements") return "place";
+  if (layer === "layer-bestiary") return "beast";
+  if (layer === "layer-compass") return "compass";
+  const { sea, range, forest, realms, rivers, lakes } = world.names;
+  const words = name.textContent;
+  if (words.toUpperCase() === sea.toUpperCase()) return "sea";
+  if (words === range?.toUpperCase()) return "range";
+  if (words === forest) return "wood";
+  if (realms.some((realm) => realm.toUpperCase() === words)) return "realm";
+  assert.ok([...rivers.values(), ...lakes.map((lake) => lake.name)].includes(words), `${words} is a water of chart 42`);
+  return "water";
+}
+
+const INKED = [
+  "fill",
+  "fill-opacity",
+  "stroke",
+  "stroke-width",
+  "stroke-opacity",
+  "stroke-linejoin",
+  "paint-order",
+  "aria-hidden",
+];
+const inkOf = (el: Element): Record<string, string | null> =>
+  Object.fromEntries(INKED.map((name) => [name, el.getAttribute(name)]));
+const settingOf = (el: Element): string =>
+  JSON.stringify([...el.attributes].filter((a) => !INKED.includes(a.name)).map((a) => [a.name, a.value]));
+
+const pairsOf = (doc: Document): ReadonlyArray<readonly [wide: Element, name: Element]> => {
+  const names = all(doc, NAMED);
+  assert.equal(names.length % 2, 0, "every name is written twice");
+  return names.flatMap((name, i) => (i % 2 === 0 ? [[name, names[i + 1]!] as const] : []));
+};
+
+test("every name on a painted sheet is written twice in one place, its wide edge and then itself on its narrow one, in its own kind's ink (Issue #1616, ruling 1)", () => {
+  for (const widthPx of [1500, 3000]) {
+    const k = widthPx / 1500;
+    const pairs = [world, hemmed].flatMap((of) => pairsOf(sheetOf(of, { widthPx })));
+    for (const [wide, name] of pairs) {
+      const what = `${name.textContent}, ${widthPx} wide`;
+      const { fill, edge, weight } = INKS[kindOf(name)];
+      assert.equal(wide.textContent, name.textContent, what);
+      assert.equal(settingOf(wide), settingOf(name), `${what}: one setting`);
+      const round = { stroke: edge, "stroke-linejoin": "round" };
+      assert.deepEqual(
+        inkOf(wide),
+        {
+          ...round,
+          fill: "none",
+          "fill-opacity": null,
+          "stroke-width": (EDGE.wide.width * weight * k).toFixed(2),
+          "stroke-opacity": EDGE.wide.opacity,
+          "paint-order": null,
+          "aria-hidden": "true",
+        },
+        `${what}: its wide edge, which no reader says aloud`,
+      );
+      assert.deepEqual(
+        inkOf(name),
+        {
+          ...round,
+          fill,
+          "fill-opacity": null,
+          "stroke-width": (EDGE.narrow.width * weight * k).toFixed(2),
+          "stroke-opacity": EDGE.narrow.opacity,
+          "paint-order": "stroke",
+          "aria-hidden": null,
+        },
+        what,
+      );
+      const faint = name.closest("[opacity]:not(#layer-compass)");
+      assert.equal(faint?.getAttribute("opacity"), undefined, `${what}: at full strength`);
+    }
+    const kinds = new Set(pairs.map(([, name]) => kindOf(name)));
+    assert.deepEqual([...kinds].sort(), Object.keys(INKS).sort(), "the two sheets carry a name of every kind");
+  }
+});
+
+test("a style with no paint writes each of its names once (Issue #1641)", () => {
+  for (const style of PLAIN) {
+    const names = all(sheetOf(world, { style }), NAMED).map((el) => `${el.textContent} ${settingOf(el)}`);
+    assert.ok(names.length > 20, style);
+    assert.deepEqual(names, [...new Set(names)], style);
+  }
+});
+
+test("on a painted sheet a capital's and a castle town's names are in capitals and small letters, each at the spot its capitals have (Issue #1611 comment 8260566596)", () => {
+  const place = ["x", "y", "text-anchor"];
+  for (const widthPx of [1500, 3000]) {
+    const k = widthPx / 1500;
+    const painted = pairsOf(sheetOf(world, { widthPx })).map(([, name]) => name);
+    const engraved = all(sheetOf(world, { widthPx, style: "antique" }), "#layer-settlements text");
+    const great = world.settlements.flatMap((s, i) =>
+      s.kind === "capital" || world.realms.seats.includes(i) ? [{ name: s.name, capital: s.kind === "capital" }] : [],
+    );
+    assert.ok(great.some((s) => s.capital) && great.some((s) => !s.capital), "chart 42 has both");
+    for (const { name, capital } of great) {
+      const drawn = painted.find((el) => el.textContent === name);
+      assert.ok(drawn !== undefined, `${name} is in small letters`);
+      const today = engraved.find((el) => el.textContent === name.toUpperCase())!;
+      assert.deepEqual(attrsOf(drawn, place), attrsOf(today, place), name);
+      assert.deepEqual(
+        attrsOf(drawn, ["font-size", "letter-spacing", "font-weight"]),
+        capital
+          ? [(22 * k).toFixed(1), (0.3 * k).toFixed(2), "bold"]
+          : [(16 * k).toFixed(1), (0.2 * k).toFixed(2), null],
+        name,
+      );
+    }
+  }
+});
+
+test("a painted sheet claims every room an antique one does and no other, so no name is lost or moved by its lettering (Issue #1611 comment 8260566596)", () => {
+  for (const widthPx of [900, 1500, 3000]) {
+    const roomsOf = (style: StyleName) => {
+      const { ctx, labelled } = layOut(world, { ...FULL, style, widthPx });
+      return { claimed: ctx.labels.claimed(), names: labelled.nameBoxes };
+    };
+    const painted = roomsOf("painted");
+    assert.ok(painted.names.length > 20, "chart 42 has its names");
+    assert.deepEqual(painted, roomsOf("antique"), `${widthPx} wide`);
+  }
+});
+
+test("a realm's name on a painted sheet keeps its place, its size and its spacing (Issue #1611 comment 8260566596)", () => {
+  const realms = world.names.realms.map((name) => name.toUpperCase());
+  const settings = (els: ReadonlyArray<Element>): string[] =>
+    els.filter((el) => realms.includes(el.textContent)).map(settingOf);
+  const engraved = settings(all(sheetOf(world, { style: "antique" }), "#layer-feature-labels text"));
+  assert.ok(engraved.length > 1, "chart 42 has several realms");
+  assert.deepEqual(settings(pairsOf(sheetOf(world)).map(([, name]) => name)), engraved);
+});
+
+test("a small word on a painted sheet's panel or in its margin is thickened in its own colour, and no title is (Issue #1616)", () => {
+  const panels = ["scalebar", "cartouche", "legend", "frame"].map((l) => `#layer-${l} text`).join();
+  for (const widthPx of [1500, 3000]) {
+    const sheet = sheetOf(world, { widthPx });
+    const words = all(sheet, panels);
+    const title = world.title.title;
+    for (const word of words) {
+      const inMargin = word.closest("#layer-frame") !== null;
+      const own = word.getAttribute("fill");
+      assert.deepEqual(
+        attrsOf(word, ["stroke", "stroke-width", "stroke-linejoin", "paint-order"]),
+        word.textContent === title
+          ? [null, null, null, null]
+          : [own, (0.35 * (inMargin ? 1 : widthPx / 1500)).toFixed(2), "round", null],
+        `${word.textContent}, ${widthPx} wide`,
+      );
+    }
+    assert.ok(words.some((word) => word.textContent === title) && words.length > 15, "the title is among them");
+  }
+  for (const style of PLAIN)
+    assert.deepEqual(
+      all(sheetOf(world, { style }), panels).filter((word) => word.getAttribute("stroke") !== null),
+      [],
+      style,
+    );
+});
--- /dev/null
+++ b/test/render/painted-name-contrast.test.ts
@@ -0,0 +1,30 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
+import { readWords } from "../../test-support/name-contrast.ts";
+
+const LEAST = 4.5;
+
+// 2026-12-31: read over charts 1 to 40 by hand, the least of any name was THE TSARDOM OF RYN on chart 5 at 10.50, and of any small word on a panel the scale's 0 on chart 4 at 6.94.
+for (const seed of [42, 61, 47, 34]) {
+  test(`every name on painted chart ${seed}, and every small word of its panels and margin, reads at 4.5 to 1 or better against the paint round it (Issue #1641)`, () => {
+    const world = generateWorld(defaultRecipe(seed));
+    const words = readWords(world);
+    const layers = new Set(words.map((word) => word.layer));
+    for (const layer of ["settlements", "feature-labels", "bestiary", "scalebar", "cartouche", "legend", "frame"])
+      assert.ok(layers.has(`layer-${layer}`), `${layer} has a word to read`);
+    assert.ok(
+      words.some((word) => word.words.toUpperCase() === world.names.sea.toUpperCase()),
+      "and so has the sea",
+    );
+    assert.ok(
+      words.filter((word) => word.bare < LEAST).length > 30,
+      "most names would be lost in the paint with no edge, so the edge is what is read here",
+    );
+    const faint = words.filter((word) => !(word.worst >= LEAST));
+    assert.deepEqual(
+      faint.map((word) => `${word.words} ${word.worst.toFixed(2)}`),
+      [],
+    );
+  });
+}
--- a/test/render/painted-sheet.test.ts
+++ b/test/render/painted-sheet.test.ts
@@ -1,6 +1,5 @@
 import { test } from "node:test";
 import assert from "node:assert/strict";
-import { DOMParser } from "linkedom";
 import { insideRing } from "../../src/prospect/town-plan/geom.ts";
 import { THEMES as FIELDS, type ThemeName } from "../../src/render/layers/field.ts";
 import { drawInTwoParts, layOut, renderMap, type RenderOptions } from "../../src/render/map-renderer.ts";
@@ -13,21 +12,14 @@
 import { STYLES, type StyleName } from "../../src/render/style.ts";
 import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
 import { generateRegionWorld } from "../../src/world/region.ts";
-import type { World } from "../../src/world/types.ts";
+import { all, FULL, sheetOf } from "../../test-support/painted-dom.ts";
 
 const realms = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));
 const lone = generateWorld(defaultRecipe(3, { gridW: 160, gridH: 120 }));
-const FULL: RenderOptions = { style: "painted", legend: true, arms: true, beasts: true };
 const THEMES = Object.keys(FIELDS) as ThemeName[];
 
-const sheetOf = (world: World, opts: RenderOptions = {}): Document =>
-  new DOMParser().parseFromString(
-    drawInTwoParts(world, { ...FULL, ...opts }).lines,
-    "image/svg+xml",
-  ) as unknown as Document;
 const naming = (el: Element): string => el.id || `an unnamed <${el.localName}> of ${el.children.length}`;
 const laidIn = (doc: Document, parent: string): string[] => [...doc.querySelector(parent)!.children].map(naming);
-const all = (doc: Document, selector: string): Element[] => [...doc.querySelectorAll(selector)];
 const attrs = (els: ReadonlyArray<Element>, name: string): string[] => [
   ...new Set(els.map((el) => String(el.getAttribute(name)))),
 ];
@@ -186,7 +178,7 @@
     ].sort();
   const { ink, inkSoft, paper, road, realmKeyStroke, realmTints } = STYLES.painted;
   assert.deepEqual(inksOf("#layer-sea-decor"), ["#16323b", "#9cc4bb"]);
-  assert.deepEqual(inksOf("#layer-bestiary"), ["#16323b", "#9cc4bb"]);
+  assert.deepEqual(inksOf("#layer-bestiary"), ["#03141b", "#16323b", "#9cc4bb", "#dcefe8"]);
   assert.deepEqual(inksOf("#layer-compass"), ["#060a08", "#fbf2d8"]);
   assert.deepEqual(inksOf("#layer-frame"), ["#a88a54", "#dcc286"]);
   assert.deepEqual(inksOf("#layer-scalebar"), [ink, paper].sort());
--- a/test/render/range-label.test.ts
+++ b/test/render/range-label.test.ts
@@ -1,7 +1,7 @@
 import { test } from "node:test";
 import assert from "node:assert/strict";
 import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
-import { renderMap } from "../../src/render/map-renderer.ts";
+import { drawInTwoParts, renderMap } from "../../src/render/map-renderer.ts";
 
 // Seed 1 at this grid yields "The Throne of Gerg" over a 119-cell alpine blob: a name drawn across a dense mountain-glyph field, the Issue #9 case.
 const world = generateWorld(defaultRecipe(1, { gridW: 160, gridH: 120 }));
@@ -14,3 +14,9 @@
     assert.ok(svg.includes('class="range-casing"'), `${style}: range label needs a casing plate behind it`);
   }
 });
+
+test("a painted sheet's range name stands on its own two edges and has no plate behind it, which would hide the paint (Issue #1641)", () => {
+  const svg = drawInTwoParts(world, { style: "painted" }).lines;
+  assert.equal(svg.split(`>${world.names.range!.toUpperCase()}</text>`).length - 1, 2, "its wide edge, and itself");
+  assert.ok(!svg.includes("range-casing"));
+});
```

### 2. The lettering

Apply the patch. Commit subject: `#1641 The lettering of a painted map: two dark strokes, the ink of what is named, small letters for a capital`. **All green.** The sea's name is still the slanted one, in the sea's ink.

```diff
--- a/src/render/layers/beasts.ts
+++ b/src/render/layers/beasts.ts
@@ -5,6 +5,7 @@
 import type { CartouchePlan } from "./cartouche.ts";
 import type { CompassPlan } from "./compass.ts";
 import { beastExtents, beastGlyph } from "./beast-glyphs.ts";
+import { nameNodes } from "./lettering.ts";
 
 type Spot = { readonly x: number; readonly y: number; readonly d: number };
 type Extents = ReturnType<typeof beastExtents>;
@@ -125,30 +126,30 @@
   const fs = 12.5 * k;
   const ls = fs * 0.19;
   const { spot, text } = placed;
-  const children: SvgNode[] = [
-    el("title", {}, [`${beast.name}, ${beast.epithet}. ${beast.tale}`]),
-    ...beastGlyph(beast.kind, spot.x, spot.y, k, style),
-  ];
-  if (text !== null) {
-    children.push(
-      el(
-        "text",
-        {
-          x: spot.x,
-          y: spot.y + ext.down + 15 * k,
-          "text-anchor": "middle",
-          "font-family": style.fontFamilyTitle,
-          "font-size": fs.toFixed(1),
-          "font-style": "italic",
-          "letter-spacing": ls.toFixed(1),
-          fill: style.inkSoft,
-          "fill-opacity": 0.85,
-        },
-        [text],
-      ),
-    );
-  }
-  return el("g", { id: `beast-${i}`, opacity: 0.88 }, children);
+  const title = el("title", {}, [`${beast.name}, ${beast.epithet}. ${beast.tale}`]);
+  const drawing = beastGlyph(beast.kind, spot.x, spot.y, k, style);
+  const name =
+    text === null
+      ? []
+      : nameNodes(
+          ctx,
+          "beast",
+          {
+            x: spot.x,
+            y: spot.y + ext.down + 15 * k,
+            "text-anchor": "middle",
+            "font-family": style.fontFamilyTitle,
+            "font-size": fs.toFixed(1),
+            "font-style": "italic",
+            "letter-spacing": ls.toFixed(1),
+          },
+          { fill: style.inkSoft, "fill-opacity": 0.85 },
+          [text],
+        );
+  const faint = { opacity: 0.88 };
+  return style.paint === null
+    ? el("g", { id: `beast-${i}`, ...faint }, [title, ...drawing, ...name])
+    : el("g", { id: `beast-${i}` }, [title, el("g", faint, drawing), ...name]);
 }
 
 function placeBeast(
--- a/src/render/layers/cartouche-founding.ts
+++ b/src/render/layers/cartouche-founding.ts
@@ -1,6 +1,7 @@
 import { el, type SvgNode } from "../svg.ts";
 import type { MapStyle } from "../style.ts";
 import type { World } from "../../world/types.ts";
+import { smallPrint } from "./lettering.ts";
 
 export const FOUNDING_LINE_UNITS = 48;
 // 2026-10-30: the widest of the 2915 sequences in Unicode 18.0's emoji-sequences.txt and emoji-zwj-sequences.txt, a kiss between two people with skin tones, counts 10 width units.
@@ -118,7 +119,7 @@
             "text-anchor": "middle",
             "font-family": style.fontFamily,
             "font-size": (FONT * k).toFixed(1),
-            fill: style.ink,
+            ...smallPrint(style, style.ink, k),
           },
           i === 0 ? openingCapital(style, line, k) : [line],
         ),
--- a/src/render/layers/cartouche.ts
+++ b/src/render/layers/cartouche.ts
@@ -3,6 +3,7 @@
 import type { RenderCtx } from "../context.ts";
 import type { MapStyle } from "../style.ts";
 import { engravedLines, foundingNodes, foundingRise } from "./cartouche-founding.ts";
+import { smallPrint } from "./lettering.ts";
 import { cornerSeats, seatOnSea, type CartoucheScale } from "./cartouche-seat.ts";
 
 export type CartouchePlan = {
@@ -177,7 +178,7 @@
           "font-family": style.fontFamily,
           "font-size": (10.5 * k).toFixed(1),
           "font-style": "italic",
-          fill: style.inkSoft,
+          ...smallPrint(style, style.inkSoft, k),
         },
         [line],
       ),
@@ -198,7 +199,7 @@
       "font-family": style.fontFamily,
       "font-size": (9 * k).toFixed(1),
       "letter-spacing": (1.8 * k).toFixed(1),
-      fill: style.inkSoft,
+      ...smallPrint(style, style.inkSoft, k),
     },
     [`CHART № ${seed}`],
   );
--- a/src/render/layers/compass.ts
+++ b/src/render/layers/compass.ts
@@ -6,6 +6,7 @@
 import type { MapStyle } from "../style.ts";
 import type { World } from "../../world/types.ts";
 import type { CartouchePlan } from "./cartouche.ts";
+import { nameNodes } from "./lettering.ts";
 
 export type CompassPlan = {
   readonly cx: number;
@@ -189,16 +190,17 @@
     }),
     ...petals,
     el("circle", { cx, cy, r: 2.6 * k, fill: style.ink }),
-    el(
-      "text",
+    ...nameNodes(
+      ctx,
+      "compass",
       {
         x: cx,
         y: cy - r - 7 * k,
         "text-anchor": "middle",
         "font-family": style.fontFamilyTitle,
         "font-size": (17 * k).toFixed(1),
-        fill: style.ink,
       },
+      { fill: style.ink },
       ["N"],
     ),
   ]);
--- a/src/render/layers/feature-labels.ts
+++ b/src/render/layers/feature-labels.ts
@@ -19,6 +19,8 @@
 import type { RenderCtx } from "../context.ts";
 import { reachPlacements } from "./river-label-placement.ts";
 import { placeRealmLabel, type CloseUpRoom } from "./realm-label-placement.ts";
+import { nameNodes } from "./lettering.ts";
+import { claimSeaSpot, slantedSeaName } from "./sea-name.ts";
 import type { World } from "../../world/types.ts";
 
 // Ink may graze another label by under this fraction of the smaller box; terrain glyphs reserve nothing, so this yields only to TEXT.
@@ -36,58 +38,6 @@
   readonly halfH: number;
 };
 
-type DeepSpot = { px: number; py: number; d: number };
-
-function deepSeaSpots(ctx: RenderCtx): DeepSpot[] {
-  const { world, proj } = ctx;
-  const { w, h } = world.elev;
-  const seaGate = world.region?.seaGate;
-  const deep: DeepSpot[] = [];
-  for (let gy = 3; gy < h - 3; gy += 2) {
-    for (let gx = 3; gx < w - 3; gx += 2) {
-      if (seaGate && seaGate[gx + gy * w] === 0) continue;
-      const d = world.oceanDist[gx + gy * w] as number;
-      if (d >= 5) deep.push({ px: proj.px(gx), py: proj.py(gy), d });
-    }
-  }
-  deep.sort((a, b) => b.d - a.d);
-  return deep;
-}
-
-function seaLabelNodes(ctx: RenderCtx): SvgNode[] {
-  const { world, proj, style, labels } = ctx;
-  const k = proj.widthPx / 1500;
-  const deep = deepSeaSpots(ctx);
-  for (const fsBase of [26, 21, 17]) {
-    const fs = fsBase * k;
-    const ls = fsBase * 0.19 * k;
-    for (const cand of deep) {
-      const box = spacedTextBox(cand.px, cand.py, world.names.sea, fs, ls);
-      if (box.x < proj.margin + 8 || box.x + box.w > proj.widthPx - proj.margin - 8) continue;
-      if (box.y < proj.margin + 8 || box.y + box.h > proj.heightPx - proj.margin - 8) continue;
-      if (!labels.tryClaim(box, 8)) continue;
-      return [
-        el(
-          "text",
-          {
-            x: cand.px,
-            y: cand.py,
-            "text-anchor": "middle",
-            "font-family": style.fontFamilyTitle,
-            "font-size": fs.toFixed(1),
-            "font-style": "italic",
-            "letter-spacing": ls.toFixed(1),
-            fill: style.inkSoft,
-            "fill-opacity": 0.85,
-          },
-          [world.names.sea],
-        ),
-      ];
-    }
-  }
-  return [];
-}
-
 type RangeFit = {
   readonly angle: number;
   readonly padX: number;
@@ -155,36 +105,33 @@
   } = fit;
   const box = spacedTextBox(placedX, placedY, range, fs, 3 * k, WIDTH_FACTOR.caps);
   const spin = `rotate(${angle.toFixed(1)} ${placedX.toFixed(1)} ${placedY.toFixed(1)})`;
-  return [
-    el("rect", {
-      class: "range-casing",
-      x: (box.x - padX).toFixed(1),
-      y: (box.y - padY).toFixed(1),
-      width: (box.w + 2 * padX).toFixed(1),
-      height: (box.h + 2 * padY).toFixed(1),
-      rx: (5 * k).toFixed(1),
+  const slab = el("rect", {
+    class: "range-casing",
+    x: (box.x - padX).toFixed(1),
+    y: (box.y - padY).toFixed(1),
+    width: (box.w + 2 * padX).toFixed(1),
+    height: (box.h + 2 * padY).toFixed(1),
+    rx: (5 * k).toFixed(1),
+    transform: spin,
+    fill: style.paper,
+    "fill-opacity": 0.72,
+  });
+  const lettered = nameNodes(
+    ctx,
+    "range",
+    {
+      x: placedX,
+      y: placedY,
+      "text-anchor": "middle",
       transform: spin,
-      fill: style.paper,
-      "fill-opacity": 0.72,
-    }),
-    el(
-      "text",
-      {
-        x: placedX,
-        y: placedY,
-        "text-anchor": "middle",
-        transform: spin,
-        "font-family": style.fontFamily,
-        "font-size": fs.toFixed(1),
-        "letter-spacing": (3 * k).toFixed(1),
-        fill: style.labelColor,
-        stroke: style.labelHalo,
-        "stroke-width": 3 * k,
-        "paint-order": "stroke",
-      },
-      [range.toUpperCase()],
-    ),
-  ];
+      "font-family": style.fontFamily,
+      "font-size": fs.toFixed(1),
+      "letter-spacing": (3 * k).toFixed(1),
+    },
+    { fill: style.labelColor, stroke: style.labelHalo, "stroke-width": 3 * k, "paint-order": "stroke" },
+    [range.toUpperCase()],
+  );
+  return style.paint === null ? [slab, ...lettered] : lettered;
 }
 
 type PlacedRealm = { readonly name: string; readonly x: number; readonly y: number; readonly anchor: RealmAnchor };
@@ -244,8 +191,9 @@
     });
     if (!place) continue;
     nodes.push(
-      el(
-        "text",
+      ...nameNodes(
+        ctx,
+        "water",
         {
           x: place.x.toFixed(1),
           y: place.y.toFixed(1),
@@ -254,6 +202,8 @@
           "font-family": style.fontFamily,
           "font-size": fs.toFixed(1),
           "font-style": "italic",
+        },
+        {
           fill: style.river,
           stroke: style.labelHalo,
           "stroke-width": (2.4 * k).toFixed(1),
@@ -280,8 +230,9 @@
     );
     if (placedY === undefined) continue;
     nodes.push(
-      el(
-        "text",
+      ...nameNodes(
+        ctx,
+        "water",
         {
           x: lx,
           y: placedY,
@@ -289,9 +240,8 @@
           "font-family": style.fontFamily,
           "font-size": fs.toFixed(1),
           "font-style": "italic",
-          fill: style.river,
-          "fill-opacity": 0.9,
         },
+        { fill: style.river, "fill-opacity": 0.9 },
         [lake.name],
       ),
     );
@@ -318,25 +268,26 @@
   ];
   const placed = candidates.find((p) => labels.tryClaim(textBox(p.x, p.y, forest, fs, "middle"), 4));
   if (placed === undefined) return [];
-  return [
-    el(
-      "text",
-      {
-        x: placed.x,
-        y: placed.y,
-        "text-anchor": "middle",
-        "font-family": style.fontFamily,
-        "font-size": fs.toFixed(1),
-        "font-style": "italic",
-        fill: style.labelColor,
-        "fill-opacity": 0.75,
-        stroke: style.labelHalo,
-        "stroke-width": 2.2 * k,
-        "paint-order": "stroke",
-      },
-      [forest],
-    ),
-  ];
+  return nameNodes(
+    ctx,
+    "wood",
+    {
+      x: placed.x,
+      y: placed.y,
+      "text-anchor": "middle",
+      "font-family": style.fontFamily,
+      "font-size": fs.toFixed(1),
+      "font-style": "italic",
+    },
+    {
+      fill: style.labelColor,
+      "fill-opacity": 0.75,
+      stroke: style.labelHalo,
+      "stroke-width": 2.2 * k,
+      "paint-order": "stroke",
+    },
+    [forest],
+  );
 }
 
 export function featureLabelsLayer(
@@ -349,7 +300,7 @@
   const { world, proj, style } = ctx;
   const k = proj.widthPx / 1500;
 
-  const seaNodes = seaLabelNodes(ctx);
+  const sea = claimSeaSpot(ctx);
   // Claim order is load-bearing: the range name claims FIRST because it cannot move, while realm names roam and force-place; painting in this order also keeps realm names on top of the range casing.
   const rangeNodes = rangeLabelNodes(ctx);
 
@@ -360,11 +311,12 @@
     .filter((p): p is PlacedRealm => p !== null);
 
   const nodes: SvgNode[] = [
-    ...seaNodes,
+    ...(sea === null ? [] : slantedSeaName(ctx, sea)),
     ...rangeNodes,
-    ...placedRealms.map(({ name, x: placedX, y: placedY }) =>
-      el(
-        "text",
+    ...placedRealms.flatMap(({ name, x: placedX, y: placedY }) =>
+      nameNodes(
+        ctx,
+        "realm",
         {
           x: placedX,
           y: placedY,
@@ -374,6 +326,8 @@
           // Only the font size feeds tryClaim, so changing it could unplace a label.
           "font-weight": 700,
           "letter-spacing": ls.toFixed(1),
+        },
+        {
           fill: style.labelColor,
           "fill-opacity": 0.9,
           stroke: style.labelHalo,
--- a/src/render/layers/frame.ts
+++ b/src/render/layers/frame.ts
@@ -2,6 +2,7 @@
 import type { RenderCtx } from "../context.ts";
 import type { MapStyle } from "../style.ts";
 import type { Projection } from "../transform.ts";
+import { smallPrint } from "./lettering.ts";
 
 function frameTicks(proj: Projection, ink: string): SvgNode[] {
   const m = proj.margin;
@@ -80,7 +81,7 @@
         "font-family": style.fontFamily,
         "font-size": 11,
         "letter-spacing": "2.5",
-        fill: style.inkSoft,
+        ...smallPrint(style, style.inkSoft, 1),
       },
       [`VELLUM · CHART № ${ctx.world.recipe.seed} · ${styleWords(style).toUpperCase()}`],
     ),
--- a/src/render/layers/legend.ts
+++ b/src/render/layers/legend.ts
@@ -7,6 +7,7 @@
 import { THEMES } from "./field.ts";
 import { iconNode, type Icon } from "./legend-icons.ts";
 import type { MapStyle } from "../style.ts";
+import { smallPrint } from "./lettering.ts";
 
 type Row = { icon: Icon; label: string };
 
@@ -199,7 +200,7 @@
         "font-family": style.fontFamily,
         "font-size": m.titleFs.toFixed(1),
         "letter-spacing": (2 * k).toFixed(1),
-        fill: style.inkSoft,
+        ...smallPrint(style, style.inkSoft, k),
       },
       ["KEY"],
     ),
@@ -230,7 +231,7 @@
           "text-anchor": "start",
           "font-family": style.fontFamily,
           "font-size": m.labelFs.toFixed(1),
-          fill: style.labelColor,
+          ...smallPrint(style, style.labelColor, k),
         },
         [row.label],
       ),
@@ -247,7 +248,7 @@
         "font-family": style.fontFamily,
         "font-size": m.noteFs.toFixed(1),
         "font-style": "italic",
-        fill: style.inkSoft,
+        ...smallPrint(style, style.inkSoft, k),
       },
       [note],
     ),
--- /dev/null
+++ b/src/render/layers/lettering.ts
@@ -0,0 +1,41 @@
+import type { RenderCtx } from "../context.ts";
+import type { NameKind } from "../painted-style.ts";
+import type { MapStyle } from "../style.ts";
+import { el, type SvgNode } from "../svg.ts";
+
+type Attrs = Readonly<Record<string, string | number>>;
+
+/** A name on the map: `set` is where and how it is written, `plain` its ink on a style with no paint. Over paint it is written twice, its wide edge and then itself on its narrow one. */
+export function nameNodes(
+  { style, proj }: RenderCtx,
+  kind: NameKind,
+  set: Attrs,
+  plain: Attrs,
+  words: SvgNode["children"],
+): SvgNode[] {
+  if (style.paint === null) return [el("text", { ...set, ...plain }, words)];
+  const { edge, names } = style.paint.lettering;
+  const { fill, edge: stroke, weight } = names[kind];
+  const k = (proj.widthPx / 1500) * weight;
+  const edged = ({ width, opacity }: (typeof edge)["wide"]): Attrs => ({
+    stroke,
+    "stroke-width": (width * k).toFixed(2),
+    "stroke-opacity": opacity,
+    "stroke-linejoin": "round",
+  });
+  return [
+    el("text", { ...set, fill: "none", ...edged(edge.wide), "aria-hidden": "true" }, words),
+    el("text", { ...set, fill, ...edged(edge.narrow), "paint-order": "stroke" }, words),
+  ];
+}
+
+/** The ink of a small word on a panel or in the margin, which a painted sheet thickens in its own colour. `unit` is the scale its size is written at. */
+export const smallPrint = ({ paint }: MapStyle, fill: string, unit: number): Attrs =>
+  paint === null
+    ? { fill }
+    : {
+        fill,
+        stroke: fill,
+        "stroke-width": (paint.lettering.smallPrint * unit).toFixed(2),
+        "stroke-linejoin": "round",
+      };
--- a/src/render/layers/scalebar.ts
+++ b/src/render/layers/scalebar.ts
@@ -3,6 +3,7 @@
 import type { RenderCtx } from "../context.ts";
 import type { MapStyle } from "../style.ts";
 import { landCellsUnder } from "./cartouche-seat.ts";
+import { smallPrint } from "./lettering.ts";
 
 export const CELLS_PER_LEAGUE = 2.2;
 const NICE_TOTALS = [20, 30, 40, 50, 60, 80, 100, 120, 150, 200];
@@ -97,7 +98,7 @@
       "text-anchor": "middle",
       "font-family": style.fontFamily,
       "font-size": (9.5 * k).toFixed(1),
-      fill: style.ink,
+      ...smallPrint(style, style.ink, k),
     },
     [Number.isInteger(value) ? String(value) : (FRACTIONS[String(value)] ?? String(value))],
   );
@@ -145,7 +146,7 @@
         "font-family": style.fontFamily,
         "font-size": (10.5 * k).toFixed(1),
         "font-style": "italic",
-        fill: style.ink,
+        ...smallPrint(style, style.ink, k),
       },
       ["Leagues"],
     ),
--- /dev/null
+++ b/src/render/layers/sea-name.ts
@@ -0,0 +1,67 @@
+import type { RenderCtx } from "../context.ts";
+import { spacedTextBox, type Box } from "../geometry.ts";
+import type { SvgNode } from "../svg.ts";
+import { nameNodes } from "./lettering.ts";
+
+type DeepSpot = { px: number; py: number; d: number };
+
+function deepSeaSpots(ctx: RenderCtx): DeepSpot[] {
+  const { world, proj } = ctx;
+  const { w, h } = world.elev;
+  const seaGate = world.region?.seaGate;
+  const deep: DeepSpot[] = [];
+  for (let gy = 3; gy < h - 3; gy += 2) {
+    for (let gx = 3; gx < w - 3; gx += 2) {
+      if (seaGate && seaGate[gx + gy * w] === 0) continue;
+      const d = world.oceanDist[gx + gy * w] as number;
+      if (d >= 5) deep.push({ px: proj.px(gx), py: proj.py(gy), d });
+    }
+  }
+  deep.sort((a, b) => b.d - a.d);
+  return deep;
+}
+
+export type SeaSpot = {
+  readonly x: number;
+  readonly y: number;
+  readonly fs: number;
+  readonly ls: number;
+  readonly box: Box;
+};
+
+export function claimSeaSpot(ctx: RenderCtx): SeaSpot | null {
+  const { world, proj, labels } = ctx;
+  const k = proj.widthPx / 1500;
+  const deep = deepSeaSpots(ctx);
+  for (const fsBase of [26, 21, 17]) {
+    const fs = fsBase * k;
+    const ls = fsBase * 0.19 * k;
+    for (const cand of deep) {
+      const box = spacedTextBox(cand.px, cand.py, world.names.sea, fs, ls);
+      if (box.x < proj.margin + 8 || box.x + box.w > proj.widthPx - proj.margin - 8) continue;
+      if (box.y < proj.margin + 8 || box.y + box.h > proj.heightPx - proj.margin - 8) continue;
+      if (!labels.tryClaim(box, 8)) continue;
+      return { x: cand.px, y: cand.py, fs, ls, box };
+    }
+  }
+  return null;
+}
+
+export function slantedSeaName(ctx: RenderCtx, { x, y, fs, ls }: SeaSpot): SvgNode[] {
+  const { world, style } = ctx;
+  return nameNodes(
+    ctx,
+    "sea",
+    {
+      x,
+      y,
+      "text-anchor": "middle",
+      "font-family": style.fontFamilyTitle,
+      "font-size": fs.toFixed(1),
+      "font-style": "italic",
+      "letter-spacing": ls.toFixed(1),
+    },
+    { fill: style.inkSoft, "fill-opacity": 0.85 },
+    [world.names.sea],
+  );
+}
--- a/src/render/layers/settlements.ts
+++ b/src/render/layers/settlements.ts
@@ -3,6 +3,7 @@
 import type { RenderCtx } from "../context.ts";
 import type { SeatMark } from "../seat-marks.ts";
 import type { Projection } from "../transform.ts";
+import { nameNodes } from "./lettering.ts";
 import { boxMeetsRiver } from "./river-clearance.ts";
 import { insideSheet } from "./sheet-room.ts";
 import type { NamedSettlement, World } from "../../world/types.ts";
@@ -61,35 +62,39 @@
 }
 
 function labelNode(
-  display: string,
-  tier: SettlementTier,
-  x: number,
-  y: number,
-  anchor: LabelAnchor,
-  fs: number,
-  ruined: boolean,
   ctx: RenderCtx,
-): SvgNode {
+  s: NamedSettlement,
+  tier: SettlementTier,
+  { display, fs }: NameSetting,
+  { x, y, anchor }: LabelCandidate,
+): SvgNode[] {
   const { style, proj } = ctx;
   const k = proj.widthPx / 1500;
-  return el(
-    "text",
+  const great = tier === "capital" || tier === "seat" ? tier : null;
+  const own = great === null ? undefined : style.paint?.lettering.places[great];
+  const spacing = own === undefined ? (great === "capital" ? "0.8" : "0.5") : (own.spacing * k).toFixed(2);
+  return nameNodes(
+    ctx,
+    "place",
     {
       x,
       y,
       "text-anchor": anchor,
       "font-family": style.fontFamily,
-      "font-size": fs.toFixed(1),
-      ...(tier === "capital" ? { "font-weight": "bold", "letter-spacing": "0.8" } : {}),
-      ...(tier === "seat" ? { "letter-spacing": "0.5" } : {}),
-      ...(ruined ? { "font-style": "italic", "fill-opacity": "0.7" } : {}),
+      "font-size": (own === undefined ? fs : own.size * k).toFixed(1),
+      ...(great === "capital" ? { "font-weight": "bold" } : {}),
+      ...(great === null ? {} : { "letter-spacing": spacing }),
+      ...(s.ruined ? { "font-style": "italic" } : {}),
+    },
+    {
+      ...(s.ruined ? { "fill-opacity": "0.7" } : {}),
       fill: style.labelColor,
       stroke: style.labelHalo,
       "stroke-width": 2.8 * k,
       "paint-order": "stroke",
       "stroke-linejoin": "round",
     },
-    [display],
+    [own === undefined ? display : s.name],
   );
 }
 
@@ -146,7 +151,7 @@
   return { display: upper ? text.toUpperCase() : text, fs, tries };
 }
 
-type PlacedName = { readonly node: SvgNode; readonly box: Box };
+type PlacedName = { readonly nodes: ReadonlyArray<SvgNode>; readonly box: Box };
 
 export function forcedSpot(
   closeUp: boolean,
@@ -160,7 +165,8 @@
 
 function placeSettlementLabel(ctx: RenderCtx, s: NamedSettlement, tier: SettlementTier): PlacedName | null {
   const { world, proj, labels } = ctx;
-  const { display, fs, tries } = nameSetting(world, proj, s, tier, ctx.style.seatMark);
+  const setting = nameSetting(world, proj, s, tier, ctx.style.seatMark);
+  const { tries } = setting;
   const inFrame = (b: Box): boolean => insideSheet(b, proj);
   const rivers = world.region === undefined ? null : { cells: world.riverCells, w: world.elev.w, h: world.elev.h };
   const dry = (b: Box): boolean => rivers === null || !boxMeetsRiver(b, rivers, proj);
@@ -175,8 +181,7 @@
   const forced = forcedSpot(world.region !== undefined, tier, tries, (b) => off(b) && inFrame(b));
   const placed = claimed ?? forced;
   if (placed === undefined) return null;
-  const { at, box } = placed;
-  return { node: labelNode(display, tier, at.x, at.y, at.anchor, fs, !!s.ruined, ctx), box };
+  return { nodes: labelNode(ctx, s, tier, setting, placed.at), box: placed.box };
 }
 
 function settlementGroup(
@@ -199,7 +204,7 @@
   }
   group.push(s.ruined ? ruinGlyph(px, py, ctx) : settlementGlyph(tier, px, py, ctx, markScale(tier, world)));
   const label = placeSettlementLabel(ctx, s, tier);
-  if (label) group.push(label.node);
+  if (label) group.push(...label.nodes);
 
   const node = el(
     "g",
--- a/src/render/painted-style.ts
+++ b/src/render/painted-style.ts
@@ -8,6 +8,21 @@
 type Weight = { readonly width: number; readonly opacity: number };
 export type Casing = { readonly color: string; readonly extra: number; readonly opacity: number };
 
+/** What a name on a painted sheet names, which decides its ink. */
+export type NameKind = "place" | "realm" | "range" | "wood" | "water" | "sea" | "beast" | "compass";
+/** `weight` widens or narrows both of a name's edges. */
+type NameInk = { readonly fill: string; readonly edge: string; readonly weight: number };
+type PlaceLetter = { readonly size: number; readonly spacing: number };
+
+export type Lettering = {
+  /** Both lie round every letter, half of each outside it. */
+  readonly edge: Readonly<Record<"narrow" | "wide", Weight>>;
+  readonly names: Readonly<Record<NameKind, NameInk>>;
+  /** Capitals and small letters, on the room that `FONT_SIZE` gives the name in capitals alone. */
+  readonly places: Readonly<Record<"capital" | "seat", PlaceLetter>>;
+  readonly smallPrint: number;
+};
+
 /** A painted sheet's own dress: the look its paint wears, and what the drawn layers over it are inked with. Widths are in units of a 1500 sheet. */
 export type PaintDress = {
   readonly look: PaintLook;
@@ -18,6 +33,7 @@
   readonly borderCasing: Casing;
   readonly realmBands: ReadonlyArray<Weight>;
   readonly inks: Readonly<Record<InkedPart, Inks>>;
+  readonly lettering: Lettering;
 };
 
 const DEEP_SEA: PaintLook = {
@@ -138,6 +154,21 @@
       compass: { ink: "#fbf2d8", paper: "#060a08" },
       margin: { ink: "#a88a54", inkSoft: "#dcc286" },
       themeRiver: { river: "#4f98a0" },
+    },
+    lettering: {
+      edge: { narrow: { width: 3.8, opacity: 0.9 }, wide: { width: 7.4, opacity: 0.3 } },
+      names: {
+        place: { fill: "#fbf2d8", edge: "#060a08", weight: 1 },
+        realm: { fill: "#f0c35a", edge: "#060a08", weight: 1.2 },
+        range: { fill: "#fbf2d8", edge: "#060a08", weight: 1.15 },
+        wood: { fill: "#fbf2d8", edge: "#060a08", weight: 0.96 },
+        water: { fill: "#d4f2ee", edge: "#041318", weight: 0.96 },
+        sea: { fill: "#dcefe8", edge: "#03141b", weight: 1.2 },
+        beast: { fill: "#dcefe8", edge: "#03141b", weight: 1 },
+        compass: { fill: "#fbf2d8", edge: "#060a08", weight: 1 },
+      },
+      places: { capital: { size: 22, spacing: 0.3 }, seat: { size: 16, spacing: 0.2 } },
+      smallPrint: 0.35,
     },
   },
 };
```

### 3. The tests of the open water, over stubs

Apply the patch. Commit subject: `#1641 The tests of the sea's name and the great compass, over stubs, and one distance from a point to a box`. Everything is wired, and the two that look for room answer that there is none.

`pointBoxDistance` moves here as well, since the tests measure with it, and `reach` in `e2e/suites/runninghead/press.ts` asks it. The tests of the two are green from the start, because both answer as they did on main; G1 to G5 show that they can fail. **From this commit on add `test/render/label-claim-geometry.test.ts` and `test/e2e/press-spacing.test.ts` to the command above.** **Ten reds, 39 green:**

| Test | File | First line of the red |
|---|---|---|
| the sea's name is set in the largest of its sizes | `test/render/painted-open-water.test.ts` | `the largest, with nothing in the way` |
| a painted sheet's sea name stands in capitals on a curve | same | `chart 42`, `The Great Woaku` against `THE GREAT WOAKU` |
| the great rose is as wide as the open water | same | `undefined !== 158` |
| a painted sheet's great rose lies in the sea under everything else | same | `first on the map` |
| a painted sheet's great rose keeps off every name | same | `chart 42 has room for one` |
| where the great rose has no room the small compass stands | same | `layer-compass` against `layer-sea-rose` |
| two painted sheets on one page share no id | same | `the curve and the mask`, 0 against 2 |
| a painted sheet draws the ruled layers over its paint | `test/render/painted-sheet.test.ts` | `layer-sea-rose` is missing |
| under a theme the painted land is covered | same | `vegetation`, `layer-sea-rose` is missing |
| each part of a painted sheet that lies off the land wears that ground's own inks | same | `#02070b` is missing |

"where no size of the curved name has room" is green over the stubs, since a stub that never finds room is that case. W6 shows that it can fail.

```diff
--- a/e2e/suites/runninghead/press.ts
+++ b/e2e/suites/runninghead/press.ts
@@ -1,4 +1,5 @@
 import type { Payload, SuiteContext } from "../../types.ts";
+import { pointBoxDistance } from "../../../src/render/geometry.ts";
 import { LADDERS } from "../../../src/site/shared/primer/ladders.ts";
 import type { RunningHeadKit } from "./kit.ts";
 import { makeSettle } from "../../support/settle.ts";
@@ -18,7 +19,7 @@ export const PRESS_TRIES = 200;
 const centreOf = (b: Box): readonly [number, number] => [(b.l + b.r) / 2, (b.t + b.b) / 2];
 const undersized = (b: Box): boolean => b.r - b.l < THUMB || b.b - b.t < THUMB;
 const reach = (x: number, y: number, b: Box): number =>
-  Math.hypot(Math.max(0, b.l - x, x - b.r), Math.max(0, b.t - y, y - b.b));
+  pointBoxDistance(x, y, { x: b.l, y: b.t, w: b.r - b.l, h: b.b - b.t });
 
 export function spacingOf(press: Box, other: Box): { centre: number; full: number } {
   const [px, py] = centreOf(press);
--- a/src/itinerary/dress/seats.ts
+++ b/src/itinerary/dress/seats.ts
@@ -1,5 +1,5 @@
 import { r1 } from "../../prospect/dress/context.ts";
-import { boxesOverlap, textBox, WIDTH_FACTOR, type Box } from "../../render/geometry.ts";
+import { boxesOverlap, pointBoxDistance, textBox, WIDTH_FACTOR, type Box } from "../../render/geometry.ts";
 
 export type SeatLine = { readonly text: string; readonly caps: boolean; readonly size: number };
 export type SeatAnchor = "start" | "end" | "middle";
@@ -92,10 +92,6 @@
   return (nx - d.x) ** 2 + (ny - d.y) ** 2 < d.r * d.r;
 }
 
-function pointBoxDistance(x: number, y: number, b: Box): number {
-  return Math.hypot(Math.max(b.x - x, 0, x - (b.x + b.w)), Math.max(b.y - y, 0, y - (b.y + b.h)));
-}
-
 function segmentBoxDistance(a: SeatPoint, c: SeatPoint, b: Box): number {
   const n = Math.max(1, Math.ceil(Math.hypot(c.sx - a.sx, c.sy - a.sy) / SEGMENT_STEP));
   let best = Infinity;
--- a/src/render/geometry.ts
+++ b/src/render/geometry.ts
@@ -93,6 +93,10 @@
   return a.x - pad < b.x + b.w && a.x + a.w + pad > b.x && a.y - pad < b.y + b.h && a.y + a.h + pad > b.y;
 }
 
+export function pointBoxDistance(x: number, y: number, b: Box): number {
+  return Math.hypot(Math.max(b.x - x, 0, x - (b.x + b.w)), Math.max(b.y - y, 0, y - (b.y + b.h)));
+}
+
 export function textBox(
   x: number,
   y: number,
--- a/src/render/layers/feature-labels.ts
+++ b/src/render/layers/feature-labels.ts
@@ -20,7 +20,7 @@
 import { reachPlacements } from "./river-label-placement.ts";
 import { placeRealmLabel, type CloseUpRoom } from "./realm-label-placement.ts";
 import { nameNodes } from "./lettering.ts";
-import { claimSeaSpot, slantedSeaName } from "./sea-name.ts";
+import { claimSeaSpot, slantedSeaName, type SeaSpot } from "./sea-name.ts";
 import type { World } from "../../world/types.ts";
 
 // Ink may graze another label by under this fraction of the smaller box; terrain glyphs reserve nothing, so this yields only to TEXT.
@@ -296,6 +296,7 @@
 ): {
   node: SvgNode;
   realmAnchors: RealmAnchor[];
+  sea: SeaSpot | null;
 } {
   const { world, proj, style } = ctx;
   const k = proj.widthPx / 1500;
@@ -311,7 +312,7 @@
     .filter((p): p is PlacedRealm => p !== null);
 
   const nodes: SvgNode[] = [
-    ...(sea === null ? [] : slantedSeaName(ctx, sea)),
+    ...(sea === null || style.paint !== null ? [] : slantedSeaName(ctx, sea)),
     ...rangeNodes,
     ...placedRealms.flatMap(({ name, x: placedX, y: placedY }) =>
       nameNodes(
@@ -345,5 +346,6 @@
   return {
     node: el("g", { id: "layer-feature-labels" }, nodes),
     realmAnchors: placedRealms.map((p) => p.anchor),
+    sea,
   };
 }
--- /dev/null
+++ b/src/render/layers/open-water.ts
@@ -0,0 +1,16 @@
+import type { RenderCtx } from "../context.ts";
+import type { Box } from "../geometry.ts";
+import type { CompassPlan } from "./compass.ts";
+import { arcBox, seatSeaName, type ArcSeat, type SeaSpot } from "./sea-name.ts";
+import { seatRose, type RoseSeat } from "./sea-rose.ts";
+
+export type OpenWater = { readonly name: ArcSeat | null; readonly rose: RoseSeat | null };
+
+/** What lies in the water of a painted sheet once every box on it is claimed. */
+export function seatOpenWater(ctx: RenderCtx, sea: SeaSpot | null, compass: CompassPlan | null): OpenWater {
+  const taken = ctx.labels.claimed();
+  const but = (own: Box | undefined): Box[] => taken.filter((b) => b !== own);
+  const name = sea === null ? null : seatSeaName(ctx, but(sea.box));
+  const round = [...but(compass?.box), ...(name === null ? [] : [arcBox(ctx, name)])];
+  return { name, rose: compass === null ? null : seatRose(ctx, round) };
+}
--- a/src/render/layers/sea-name.ts
+++ b/src/render/layers/sea-name.ts
@@ -1,6 +1,6 @@
 import type { RenderCtx } from "../context.ts";
-import { spacedTextBox, type Box } from "../geometry.ts";
-import type { SvgNode } from "../svg.ts";
+import { spacedTextBox, WIDTH_FACTOR, type Box } from "../geometry.ts";
+import { el, type SvgNode } from "../svg.ts";
 import { nameNodes } from "./lettering.ts";
 
 type DeepSpot = { px: number; py: number; d: number };
@@ -65,3 +65,25 @@
     [world.names.sea],
   );
 }
+
+/** How far the curve rises at its middle, in the widths of its name. */
+const BOW = 0.05;
+
+/** A cell of the world and a size in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
+export type ArcSeat = { readonly gx: number; readonly gy: number; readonly size: number };
+
+const inCapitals = ({ world }: RenderCtx): string => world.names.sea.toUpperCase();
+
+export function arcBox(ctx: RenderCtx, { gx, gy, size }: ArcSeat): Box {
+  const { proj } = ctx;
+  const k = proj.widthPx / 1500;
+  const fs = size * k;
+  const flat = spacedTextBox(proj.px(gx), proj.py(gy), inCapitals(ctx), fs, fs * 0.34, WIDTH_FACTOR.caps);
+  const bow = flat.w * BOW;
+  return { x: flat.x - 6 * k, y: flat.y - bow, w: flat.w + 12 * k, h: flat.h + bow };
+}
+
+export const seatSeaName: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => ArcSeat | null = () => null;
+
+export const seaNameLayer = (ctx: RenderCtx, _seat: ArcSeat | null, spot: SeaSpot | null): SvgNode | null =>
+  spot === null ? null : el("g", { id: "layer-sea-name" }, slantedSeaName(ctx, spot));
--- /dev/null
+++ b/src/render/layers/sea-rose.ts
@@ -0,0 +1,10 @@
+import type { RenderCtx } from "../context.ts";
+import type { Box } from "../geometry.ts";
+import type { SvgNode } from "../svg.ts";
+
+/** A cell of the world and a reach in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
+export type RoseSeat = { readonly gx: number; readonly gy: number; readonly reach: number };
+
+export const seatRose: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => RoseSeat | null = () => null;
+
+export const seaRoseLayer: (ctx: RenderCtx, seat: RoseSeat) => SvgNode | null = () => null;
--- a/src/render/map-renderer.ts
+++ b/src/render/map-renderer.ts
@@ -29,6 +29,9 @@
 import { boxMeetsRiver } from "./layers/river-clearance.ts";
 import { heraldryLayer } from "./layers/heraldry.ts";
 import { seaDecorLayer } from "./layers/sea-decor.ts";
+import { seatOpenWater, type OpenWater } from "./layers/open-water.ts";
+import { seaNameLayer, type SeaSpot } from "./layers/sea-name.ts";
+import { seaRoseLayer } from "./layers/sea-rose.ts";
 import { beastsLayer } from "./layers/beasts.ts";
 import { textureDefs, textureOverlay } from "./layers/texture.ts";
 import { roadsLayer } from "./layers/roads.ts";
@@ -155,11 +158,17 @@
   readonly seaDecor: SvgNode | null;
   readonly heraldry: SvgNode | null;
   readonly nameBoxes: ReadonlyArray<Box>;
+  readonly seaSpot: SeaSpot | null;
+  readonly openWater: OpenWater;
 };
 
 const inkedFor = (part: InkedPart, ctx: RenderCtx): RenderCtx =>
   ctx.style.paint === null ? ctx : { ...ctx, style: { ...ctx.style, ...ctx.style.paint.inks[part] } };
 
+function openWaterFor(ctx: RenderCtx, { compass }: ChartPlans, sea: SeaSpot | null): OpenWater {
+  return ctx.style.paint === null ? { name: null, rose: null } : seatOpenWater(ctx, sea, compass);
+}
+
 function labelledLayers(ctx: RenderCtx, plans: ChartPlans, opts: RenderOptions): LabelledLayers {
   // Evaluation order IS label priority: settlements claim before feature labels, the finer tier's names after them, then decorative art.
   const settlementsDraft = settlementsLayer(ctx);
@@ -170,7 +179,16 @@
   const seaDecor = seaDecorLayer(seaCtx, plans.cartouche, plans.compass, { serpent: bestiary === null });
   const heraldry = opts.arms ? heraldryLayer(ctx, featureLabels.realmAnchors) : null;
   const nameBoxes = [...placed.nameBoxes, ...featureLabels.realmAnchors.map(realmNameBox)];
-  return { settlements: placed.node, featureLabels, bestiary, seaDecor, heraldry, nameBoxes };
+  return {
+    settlements: placed.node,
+    featureLabels,
+    bestiary,
+    seaDecor,
+    heraldry,
+    nameBoxes,
+    seaSpot: featureLabels.sea,
+    openWater: openWaterFor(ctx, plans, featureLabels.sea),
+  };
 }
 
 function clipRegionLand(landClip: string | null, node: SvgNode): SvgNode {
@@ -190,9 +208,11 @@
   const { cartouche: cartouchePlan, compass: compassPlan } = plans;
   const themed = ctx.theme !== undefined;
   const painted = ctx.style.paint !== null;
+  const { name: seaName, rose } = labelled.openWater;
   return [
     painted ? null : oceanLayer(ctx),
     compassPlan ? rhumbLayer(ctx, compassPlan) : null,
+    rose === null ? null : seaRoseLayer(ctx, rose),
     painted ? null : waterlinesLayer(ctx),
     landLayer(ctx),
     themed ? fieldLayer(ctx) : null,
@@ -211,16 +231,17 @@
     windsLayer(ctx, cartouchePlan, compassPlan),
     labelled.seaDecor,
     labelled.bestiary,
+    painted ? seaNameLayer(ctx, seaName, labelled.seaSpot) : null,
     labelled.settlements,
     labelled.featureLabels.node,
     labelled.heraldry,
   ];
 }
 
-function furnitureFor(ctx: RenderCtx, plans: ChartPlans): Array<SvgNode | null> {
+function furnitureFor(ctx: RenderCtx, plans: ChartPlans, { openWater }: LabelledLayers): Array<SvgNode | null> {
   const panelCtx = inkedFor("panel", ctx);
   return [
-    plans.compass ? compassLayer(inkedFor("compass", ctx), plans.compass) : null,
+    plans.compass && openWater.rose === null ? compassLayer(inkedFor("compass", ctx), plans.compass) : null,
     scalebarLayer(panelCtx, plans.scalebar),
     cartoucheLayer(panelCtx, plans.cartouche),
     plans.legend ? legendLayer(panelCtx, plans.legend) : null,
@@ -325,7 +346,7 @@
   const coastD = ctx.coastRings.map((r) => pathFrom(r, true)).join("");
   const landClip = world.region ? coastId(coastD, "region-land-clip") : null;
   const mapLayers = mapLayersFor(ctx, plans, labelled, landClip);
-  const furniture = furnitureFor(ctx, plans);
+  const furniture = furnitureFor(ctx, plans, labelled);
   const defs = chartDefs(ctx, coastD, landClip);
 
   const { paint } = ctx.style;
--- a/src/render/painted-style.ts
+++ b/src/render/painted-style.ts
@@ -34,6 +34,7 @@
   readonly realmBands: ReadonlyArray<Weight>;
   readonly inks: Readonly<Record<InkedPart, Inks>>;
   readonly lettering: Lettering;
+  readonly rose: { readonly color: string; readonly opacity: number };
 };
 
 const DEEP_SEA: PaintLook = {
@@ -170,5 +171,6 @@
       places: { capital: { size: 22, spacing: 0.3 }, seat: { size: 16, spacing: 0.2 } },
       smallPrint: 0.35,
     },
+    rose: { color: "#02070b", opacity: 0.66 },
   },
 };
--- a/test/e2e/press-spacing.test.ts
+++ b/test/e2e/press-spacing.test.ts
@@ -42,6 +42,19 @@ test("pressSpacingFaults faults the round's first seat, the press flush under th
   assert.equal(pressSpacingFaults("/x/", read(PLANNED, [])).length, 1);
 });
 
+test("spacingOf measures to the near edge of a target on each side of the press, and to its corner (Issue #1641)", () => {
+  const press = box(100, 100, 110, 110);
+  const sides = {
+    above: box(90, 60, 120, 90),
+    below: box(90, 121, 120, 151),
+    left: box(58, 90, 88, 120),
+    right: box(123, 90, 153, 120),
+    corner: box(63, 59, 93, 89),
+  };
+  const full = Object.fromEntries(Object.entries(sides).map(([side, target]) => [side, spacingOf(press, target).full]));
+  assert.deepEqual(full, { above: 3, below: 4, left: 5, right: 6, corner: 8 });
+});
+
 const MEASURED = JSON.stringify({ press: PLANNED, others: [VELLUM] });
 const GONE = new Error("eval exception: TypeError: Cannot read properties of null (reading 'getBoundingClientRect')");
 
--- a/test/render/label-claim-geometry.test.ts
+++ b/test/render/label-claim-geometry.test.ts
@@ -1,6 +1,12 @@
 import { test } from "node:test";
 import assert from "node:assert/strict";
-import { rotatedSpanBoxes, spacedTextBox, WIDTH_FACTOR, type Box } from "../../src/render/geometry.ts";
+import {
+  pointBoxDistance,
+  rotatedSpanBoxes,
+  spacedTextBox,
+  WIDTH_FACTOR,
+  type Box,
+} from "../../src/render/geometry.ts";
 import { createLabelArena } from "../../src/render/context.ts";
 
 test("the caps factor is wider than mixed case, and lives in exactly one place", () => {
@@ -17,6 +23,40 @@
   assert.equal(caps.y, mixed.y, "vertical convention is untouched");
 });
 
+test("a point's distance from a box is nothing inside it, straight out from a side and on the slant from a corner (Issue #1641)", () => {
+  const box: Box = { x: 10, y: 20, w: 30, h: 40 };
+  const far = (points: ReadonlyArray<readonly [number, number]>) => points.map(([x, y]) => pointBoxDistance(x, y, box));
+  assert.deepEqual(
+    far([
+      [20, 30],
+      [10, 20],
+      [40, 60],
+    ]),
+    [0, 0, 0],
+    "inside, and on two of its corners",
+  );
+  assert.deepEqual(
+    far([
+      [4, 30],
+      [47, 30],
+      [20, 12],
+      [20, 69],
+    ]),
+    [6, 7, 8, 9],
+    "left, right, above and below",
+  );
+  assert.deepEqual(
+    far([
+      [7, 16],
+      [46, 12],
+      [43, 64],
+      [4, 68],
+    ]),
+    [5, 10, 5, 10],
+    "off each corner",
+  );
+});
+
 test("an unrotated span is just the box back, sliced", () => {
   const box: Box = { x: 100, y: 50, w: 120, h: 20 };
   const spans = rotatedSpanBoxes(box, 0, 160, 60, 4);
--- /dev/null
+++ b/test/render/painted-open-water.test.ts
@@ -0,0 +1,173 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { boxesOverlap, pointBoxDistance } from "../../src/render/geometry.ts";
+import { arcBox, seatSeaName } from "../../src/render/layers/sea-name.ts";
+import { seatRose } from "../../src/render/layers/sea-rose.ts";
+import { layOut } from "../../src/render/map-renderer.ts";
+import { spotsOf } from "../../test-support/name-contrast.ts";
+import { all, attrsOf, FULL, sheetOf } from "../../test-support/painted-dom.ts";
+import { worldFor } from "../../test-support/seed-worlds.ts";
+
+const chart42 = worldFor(42);
+
+/** Chart 42's sheet over a sea of our own making: how far each cell lies from land. */
+const overSea = (offshore: (gx: number, gy: number) => number) => {
+  const { w } = chart42.elev;
+  const oceanDist = chart42.oceanDist.map((_, i) => offshore(i % w, Math.floor(i / w)));
+  return layOut({ ...chart42, oceanDist }, { ...FULL, legend: false }).ctx;
+};
+const openSea = overSea((gx, gy) => 60 - Math.hypot(gx - 200, gy - 140) / 10);
+
+test("the sea's name is set in the largest of its sizes that the open water has room for, and of the places with room at the one furthest from land (Issue #1641)", () => {
+  const alone = seatSeaName(openSea, []);
+  assert.equal(alone?.size, 44, "the largest, with nothing in the way");
+  const off = Math.hypot(alone.gx - 200, alone.gy - 140);
+  assert.ok(off <= 3, `at the open sea's own middle, give or take the search's step: ${off} cells off`);
+
+  const inTheMiddle = { x: openSea.proj.px(200) - 20, y: openSea.proj.py(140) - 20, w: 40, h: 40 };
+  const beside = seatSeaName(openSea, [inTheMiddle]);
+  assert.equal(beside?.size, 44, "it moves before it shrinks");
+  assert.ok(!boxesOverlap(arcBox(openSea, beside), inTheMiddle, 9), "nine units clear of what stands there");
+
+  const sizes = [14, 10, 8, 6, 4].map((half) => {
+    const strait = overSea((_gx, gy) => (Math.abs(gy - 120) <= half ? 20 : 0));
+    return seatSeaName(strait, [])?.size ?? null;
+  });
+  assert.deepEqual(sizes, [44, 40, 28, 24, null], "as a strait narrows, and none at all where eighteen has no room");
+});
+
+test("a painted sheet's sea name stands in capitals on a curve that rises at its middle, over no land and no other name, mark or panel (Issue #1641)", () => {
+  for (const [seed, size] of [
+    [42, 28],
+    [23, 44],
+    [6, 18],
+    [3, 36],
+  ] as const) {
+    const world = worldFor(seed);
+    const { ctx, labelled } = layOut(world, FULL);
+    const sheet = sheetOf(world);
+    const [, name] = all(sheet, "#layer-sea-name text");
+    assert.equal(name?.textContent, world.names.sea.toUpperCase(), `chart ${seed}`);
+    assert.equal(name.getAttribute("font-size"), size.toFixed(1), `chart ${seed}: as large as its water allows`);
+    const spots = spotsOf(sheet, name);
+    const [start, middle] = [spots[0]!, spots[Math.floor(spots.length / 10) * 5]!];
+    assert.ok(start[1] - middle[1] > 5, `chart ${seed}: the middle is ${start[1] - middle[1]} above the ends`);
+    const { proj } = ctx;
+    const { w, data } = world.elev;
+    const ashore = spots.filter(([x, y]) => {
+      const cell = Math.round((x - proj.px(0)) / proj.scale) + Math.round((y - proj.py(0)) / proj.scale) * w;
+      return data[cell]! > world.seaLevel;
+    });
+    assert.deepEqual(ashore, [], `chart ${seed}: no letter on land`);
+    const others = ctx.labels.claimed().filter((box) => box !== labelled.seaSpot?.box);
+    assert.ok(others.length > 30, `chart ${seed}: there are others to keep off`);
+    const met = others.filter((b) => spots.some(([x, y]) => boxesOverlap({ x, y, w: 0, h: 0 }, b)));
+    assert.deepEqual(met, [], `chart ${seed}: no letter on another's room`);
+  }
+});
+
+test("where no size of the curved name has room, the sea's name stands where every other style puts it, in the sea's ink (Issue #1641)", () => {
+  const world = worldFor(20);
+  const placed = ["x", "y", "font-size", "font-style", "letter-spacing"];
+  const [, name] = all(sheetOf(world), "#layer-sea-name text");
+  const engraved = all(sheetOf(world, { style: "antique" }), "#layer-feature-labels text").find(
+    (el) => el.textContent === world.names.sea,
+  )!;
+  assert.equal(name?.textContent, world.names.sea);
+  assert.deepEqual(attrsOf(name, placed), attrsOf(engraved, placed));
+});
+
+test("the great rose is as wide as the open water the names and panels leave, up to 158 units, and a reach of forty is too small to draw (Issue #1641)", () => {
+  assert.equal(seatRose(openSea, [])?.reach, 158);
+  const room = overSea(() => 20);
+  assert.equal(
+    seatRose(room, [])?.reach.toFixed(1),
+    (20 * room.proj.scale * 1.12).toFixed(1),
+    "the shore cuts its tips",
+  );
+  const wall = { x: 0, y: 0, w: room.proj.px(160), h: room.proj.heightPx };
+  const beyond = seatRose(room, [wall])!;
+  assert.ok(room.proj.px(beyond.gx) - wall.w >= beyond.reach / 1.02, "clear of what stands beside it");
+  assert.equal(
+    seatRose(
+      overSea(() => 8),
+      [],
+    ),
+    null,
+  );
+  const covered = { x: 0, y: 0, w: room.proj.widthPx, h: room.proj.heightPx };
+  assert.equal(seatRose(room, [covered]), null);
+});
+
+test("a painted sheet's great rose lies in the sea under everything else, held to the water, and takes the small compass's place (Issue #1641)", () => {
+  const sheet = sheetOf(chart42);
+  const rose = sheet.querySelector("#layer-sea-rose");
+  assert.ok(rose !== null && rose.parentElement!.firstElementChild === rose, "first on the map");
+  assert.equal(sheet.querySelector("#layer-compass"), null);
+  assert.deepEqual(
+    [...rose.querySelectorAll("path[fill]")].map((petals) => [
+      petals.getAttribute("d")!.split("Z").length - 1,
+      petals.getAttribute("fill-opacity"),
+    ]),
+    [
+      [16, null],
+      [16, "0.34"],
+    ],
+    "sixteen petals, one half of each pale",
+  );
+  const { ctx, labelled } = layOut(chart42, FULL);
+  const { gx, gy, reach } = labelled.openWater.rose!;
+  const tips = [
+    ...rose
+      .querySelector("path[fill]")!
+      .getAttribute("d")!
+      .matchAll(/L([\d.-]+) ([\d.-]+)Z/g),
+  ].map(([, x, y]) => (Math.hypot(Number(x) - ctx.proj.px(gx), Number(y) - ctx.proj.py(gy)) / reach).toFixed(2));
+  const quarter = ["1.00", "0.50", "0.74", "0.50"];
+  assert.deepEqual(tips, [quarter, quarter, quarter, quarter].flat(), "four long petals, four shorter and eight short");
+  const held = rose.querySelector("[mask]")!;
+  const id = /^url\(#(.+)\)$/.exec(held.getAttribute("mask")!)![1];
+  const [square, land] = [...rose.querySelectorAll(`mask[id="${id}"] > *`)];
+  assert.equal(square!.getAttribute("fill"), "#fff", "drawn all round where it lies");
+  assert.deepEqual(attrsOf(land!, ["fill", "fill-rule"]), ["#000", "evenodd"], "and not on land");
+  const coast = sheet.querySelector("#layer-land path")!.getAttribute("d");
+  const cut = sheet.querySelector(`defs > path[id="${land!.getAttribute("href")!.slice(1)}"]`);
+  assert.equal(cut?.getAttribute("d"), coast, "along the coast the sheet already carries");
+  assert.equal(held.getAttribute("opacity"), "0.66");
+});
+
+test("a painted sheet's great rose keeps off every name, mark and panel, the sea's own name among them, and may lie where the small compass would (Issue #1641)", () => {
+  const over = [42, 20, 6, 23].map((seed) => {
+    const { ctx, plans, labelled } = layOut(worldFor(seed), FULL);
+    const { name, rose } = labelled.openWater;
+    assert.ok(rose !== null, `chart ${seed} has room for one`);
+    const [x, y] = [ctx.proj.px(rose.gx), ctx.proj.py(rose.gy)];
+    const sea = name === null ? labelled.seaSpot!.box : arcBox(ctx, name);
+    const taken = ctx.labels.claimed().filter((box) => box !== plans.compass!.box);
+    const crossed = [...taken, sea].filter((b) => pointBoxDistance(x, y, b) < rose.reach / 1.02 - 1e-6);
+    assert.deepEqual(crossed, [], `chart ${seed}: nothing within its reach of ${rose.reach}`);
+    return pointBoxDistance(x, y, plans.compass!.box) < rose.reach / 1.02;
+  });
+  assert.ok(over.includes(true), "on one of them it lies over the small compass's room");
+});
+
+test("where the great rose has no room the small compass stands as today, and where that has none there is neither (Issue #1641)", () => {
+  const within = (cells: number): string[] => {
+    const oceanDist = chart42.oceanDist.map((d) => Math.min(d, cells));
+    return all(sheetOf({ ...chart42, oceanDist }), "#layer-sea-rose, #layer-compass").map((el) => el.id);
+  };
+  assert.deepEqual([99, 7, 6].map(within), [["layer-sea-rose"], ["layer-compass"], []]);
+});
+
+test("two painted sheets on one page share no id that draws a different thing in each (Issue #1482)", () => {
+  const drawnBy = (seed: number): Map<string, string> =>
+    new Map(
+      all(sheetOf(worldFor(seed)), "#layer-sea-name [id], #layer-sea-rose [id]").map((el) => [el.id, el.outerHTML]),
+    );
+  const [one, other] = [drawnBy(42), drawnBy(23)];
+  assert.equal(one.size, 2, "the curve and the mask");
+  assert.deepEqual(
+    [...one.keys()].filter((id) => other.has(id)),
+    [],
+  );
+});
--- a/test/render/painted-sheet.test.ts
+++ b/test/render/painted-sheet.test.ts
@@ -33,16 +33,37 @@
   1;
 
 const DRAWN_OVER_THE_LAND = ["layer-roads", "layer-realm-borders"];
-const DRAWN_LAST = ["layer-sea-decor", "layer-bestiary", "layer-settlements", "layer-feature-labels", "layer-heraldry"];
+const DRAWN_LAST = [
+  "layer-sea-decor",
+  "layer-bestiary",
+  "layer-sea-name",
+  "layer-settlements",
+  "layer-feature-labels",
+  "layer-heraldry",
+];
 
 test("a painted sheet draws the ruled layers over its paint and no other, so nothing hides the picture (Issue #1641)", () => {
   assert.ok(realms.realms.seats.length > 1, "chart 42 has several realms");
   assert.equal(lone.realms.seats.length, 1, "chart 3 has one");
   const sheet = sheetOf(realms);
-  assert.deepEqual(laidIn(sheet, "#map"), ["layer-land", "layer-realm-bands", ...DRAWN_OVER_THE_LAND, ...DRAWN_LAST]);
+  assert.deepEqual(laidIn(sheet, "#map"), [
+    "layer-sea-rose",
+    "layer-land",
+    "layer-realm-bands",
+    ...DRAWN_OVER_THE_LAND,
+    ...DRAWN_LAST,
+  ]);
   assert.deepEqual(
     laidIn(sheetOf(lone, { arms: false, beasts: false }), "#map"),
-    ["layer-land", "layer-roads", "layer-sea-decor", "layer-settlements", "layer-feature-labels"],
+    [
+      "layer-sea-rose",
+      "layer-land",
+      "layer-roads",
+      "layer-sea-decor",
+      "layer-sea-name",
+      "layer-settlements",
+      "layer-feature-labels",
+    ],
     "one realm has no border and no colour along it",
   );
   assert.deepEqual(laidIn(sheet, "svg"), [
@@ -70,7 +91,7 @@
     const sheet = sheetOf(realms, { theme });
     assert.deepEqual(
       laidIn(sheet, "#map"),
-      ["layer-land", ...themeLayers[theme]!, "layer-rivers", ...DRAWN_OVER_THE_LAND, ...DRAWN_LAST],
+      ["layer-sea-rose", "layer-land", ...themeLayers[theme]!, "layer-rivers", ...DRAWN_OVER_THE_LAND, ...DRAWN_LAST],
       theme,
     );
     assert.deepEqual(attrs(all(sheet, "#layer-land path"), "fill"), [STYLES.painted.land], `${theme}: plain ground`);
@@ -179,7 +200,7 @@
   const { ink, inkSoft, paper, road, realmKeyStroke, realmTints } = STYLES.painted;
   assert.deepEqual(inksOf("#layer-sea-decor"), ["#16323b", "#9cc4bb"]);
   assert.deepEqual(inksOf("#layer-bestiary"), ["#03141b", "#16323b", "#9cc4bb", "#dcefe8"]);
-  assert.deepEqual(inksOf("#layer-compass"), ["#060a08", "#fbf2d8"]);
+  assert.deepEqual(inksOf("#layer-sea-rose > g"), ["#02070b"]);
   assert.deepEqual(inksOf("#layer-frame"), ["#a88a54", "#dcc286"]);
   assert.deepEqual(inksOf("#layer-scalebar"), [ink, paper].sort());
   assert.deepEqual(inksOf("#layer-cartouche"), [ink, inkSoft, paper].sort());
```

### 4. The open water

Apply the patch. Commit subject: `#1641 The sea's name on a curve, and the great compass in the widest water left`. **All green.**

```diff
--- a/src/render/layers/beasts.ts
+++ b/src/render/layers/beasts.ts
@@ -57,7 +57,7 @@
   return { near, viable: world.region === undefined ? viable : withinReach };
 }
 
-function overWater(ctx: RenderCtx, box: Box, minD: number): boolean {
+export function overWater(ctx: RenderCtx, box: Box, minD: number): boolean {
   const { world, proj } = ctx;
   const { w, h } = world.elev;
   const cellPx = proj.px(1) - proj.px(0);
--- a/src/render/layers/sea-name.ts
+++ b/src/render/layers/sea-name.ts
@@ -1,6 +1,8 @@
+import { coastId } from "../coast.ts";
 import type { RenderCtx } from "../context.ts";
-import { spacedTextBox, WIDTH_FACTOR, type Box } from "../geometry.ts";
+import { boxesOverlap, spacedTextBox, WIDTH_FACTOR, type Box } from "../geometry.ts";
 import { el, type SvgNode } from "../svg.ts";
+import { overWater } from "./beasts.ts";
 import { nameNodes } from "./lettering.ts";
 
 type DeepSpot = { px: number; py: number; d: number };
@@ -66,6 +68,7 @@
   );
 }
 
+const ARC_SIZES = [44, 40, 36, 32, 28, 24, 21, 18];
 /** How far the curve rises at its middle, in the widths of its name. */
 const BOW = 0.05;
 
@@ -83,7 +86,54 @@
   return { x: flat.x - 6 * k, y: flat.y - bow, w: flat.w + 12 * k, h: flat.h + bow };
 }
 
-export const seatSeaName: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => ArcSeat | null = () => null;
+/** The largest size that has a clear place, and of its places the one furthest from land. */
+export function seatSeaName(ctx: RenderCtx, taken: ReadonlyArray<Box>): ArcSeat | null {
+  const { world, proj } = ctx;
+  const k = proj.widthPx / 1500;
+  const { w, h } = world.elev;
+  const [left, top] = [proj.margin + 22 * k, proj.margin + 20 * k];
+  const clear = (b: Box): boolean =>
+    b.x >= left &&
+    b.x + b.w <= proj.widthPx - left &&
+    b.y >= top &&
+    b.y + b.h <= proj.heightPx - top &&
+    !taken.some((other) => boxesOverlap(other, b, 9 * k)) &&
+    overWater(ctx, b, 3);
+  for (const size of ARC_SIZES) {
+    let best: (ArcSeat & { readonly offshore: number }) | null = null;
+    for (let gy = 8; gy < h - 6; gy += 3) {
+      for (let gx = 8; gx < w - 8; gx += 3) {
+        const offshore = world.oceanDist[gx + gy * w] as number;
+        if (offshore < 6 || (best !== null && offshore <= best.offshore)) continue;
+        if (clear(arcBox(ctx, { gx, gy, size }))) best = { gx, gy, size, offshore };
+      }
+    }
+    if (best !== null) return best;
+  }
+  return null;
+}
 
-export const seaNameLayer = (ctx: RenderCtx, _seat: ArcSeat | null, spot: SeaSpot | null): SvgNode | null =>
-  spot === null ? null : el("g", { id: "layer-sea-name" }, slantedSeaName(ctx, spot));
+function arcNodes(ctx: RenderCtx, seat: ArcSeat): SvgNode[] {
+  const { proj, style } = ctx;
+  const { w } = arcBox(ctx, seat);
+  const fs = (seat.size * proj.widthPx) / 1500;
+  const [x, y] = [proj.px(seat.gx), proj.py(seat.gy)];
+  const [left, middle, right] = [x - w / 2, x, x + w / 2].map((v) => v.toFixed(1));
+  const [ends, rise] = [y, y - 2 * BOW * w].map((v) => v.toFixed(1));
+  const d = `M${left} ${ends}Q${middle} ${rise} ${right} ${ends}`;
+  const id = coastId(d, "sea-arc");
+  const set = {
+    "text-anchor": "middle",
+    "font-family": style.fontFamilyTitle,
+    "font-size": fs.toFixed(1),
+    "letter-spacing": (fs * 0.34).toFixed(1),
+  };
+  const words = [el("textPath", { href: `#${id}`, startOffset: "50%" }, [inCapitals(ctx)])];
+  return [el("defs", {}, [el("path", { id, d })]), ...nameNodes(ctx, "sea", set, {}, words)];
+}
+
+/** A painted sheet's sea name: on its arc, or where no arc is clear of the land and the other names, as every other style writes it. */
+export function seaNameLayer(ctx: RenderCtx, seat: ArcSeat | null, spot: SeaSpot | null): SvgNode | null {
+  if (seat !== null) return el("g", { id: "layer-sea-name" }, arcNodes(ctx, seat));
+  return spot === null ? null : el("g", { id: "layer-sea-name" }, slantedSeaName(ctx, spot));
+}
--- a/src/render/layers/sea-rose.ts
+++ b/src/render/layers/sea-rose.ts
@@ -1,10 +1,92 @@
+import { coastId } from "../coast.ts";
 import type { RenderCtx } from "../context.ts";
-import type { Box } from "../geometry.ts";
-import type { SvgNode } from "../svg.ts";
+import { pointBoxDistance, type Box } from "../geometry.ts";
+import { el, pathFrom, type SvgNode } from "../svg.ts";
 
 /** A cell of the world and a reach in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
 export type RoseSeat = { readonly gx: number; readonly gy: number; readonly reach: number };
+type Rose = { readonly x: number; readonly y: number; readonly r: number };
 
-export const seatRose: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => RoseSeat | null = () => null;
+const LARGEST = 158;
+const SMALLEST = 40;
 
-export const seaRoseLayer: (ctx: RenderCtx, seat: RoseSeat) => SvgNode | null = () => null;
+/** How far the nearest of the boxes lies. */
+const roomRound = (boxes: ReadonlyArray<Box>, x: number, y: number): number =>
+  Math.min(...boxes.map((b) => pointBoxDistance(x, y, b)));
+
+/** The widest open water that the boxes leave. A reach past the nearest land is the shore's to cut. */
+export function seatRose(ctx: RenderCtx, taken: ReadonlyArray<Box>): RoseSeat | null {
+  const { world, proj } = ctx;
+  const { w, h } = world.elev;
+  const k = proj.widthPx / 1500;
+  const m = proj.margin;
+  let best: RoseSeat = { gx: 0, gy: 0, reach: 0 };
+  for (let gy = 4; gy < h - 4; gy += 3) {
+    for (let gx = 4; gx < w - 4; gx += 3) {
+      const [x, y] = [proj.px(gx), proj.py(gy)];
+      const shore = (world.oceanDist[gx + gy * w] as number) * proj.scale * 1.12;
+      const frame = Math.min(x - m, y - m, proj.widthPx - m - x, proj.heightPx - m - y) * 1.04;
+      const open = Math.min(shore, frame, LARGEST * k);
+      if (open <= best.reach * k) continue;
+      const clear = Math.min(open, roomRound(taken, x, y) * 1.02);
+      if (clear > best.reach * k) best = { gx, gy, reach: clear / k };
+    }
+  }
+  return best.reach > SMALLEST ? best : null;
+}
+
+type Petal = { readonly reach: number; readonly half: number };
+const PETALS: ReadonlyArray<Petal> = Array.from({ length: 16 }, (_, i) =>
+  i % 4 === 0 ? { reach: 1, half: 0.105 } : i % 2 === 0 ? { reach: 0.74, half: 0.085 } : { reach: 0.5, half: 0.05 },
+);
+const RINGS = [
+  { at: 0.63, width: 1.4, opacity: 0.8 },
+  { at: 0.59, width: 0.8, opacity: 0.6 },
+  { at: 0.3, width: 1, opacity: 0.6 },
+  { at: 0.86, width: 0.9, opacity: 0.5 },
+];
+
+function petalSides({ x, y, r }: Rose, side: 1 | -1): string {
+  const pt = (u: number, v: number): string => `${(x + u * r).toFixed(1)} ${(y + v * r).toFixed(1)}`;
+  return PETALS.map(({ reach, half }, i) => {
+    const [ux, uy] = [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)];
+    const waist = half * 1.2;
+    return `M${pt(0, 0)}L${pt(ux * waist - uy * half * side, uy * waist + ux * half * side)}L${pt(ux * reach, uy * reach)}Z`;
+  }).join("");
+}
+
+/** A painted sheet's great rose, lying in the water: no N, one half of each petal pale. */
+export function seaRoseLayer(ctx: RenderCtx, { gx, gy, reach }: RoseSeat): SvgNode | null {
+  const { style, proj, coastRings } = ctx;
+  if (style.paint === null) return null;
+  const { color, opacity } = style.paint.rose;
+  const k = proj.widthPx / 1500;
+  const rose: Rose = { x: proj.px(gx), y: proj.py(gy), r: reach * k };
+  const coast = `#${coastId(coastRings.map((ring) => pathFrom(ring, true)).join(""))}`;
+  const edge = rose.r + 2 * k;
+  const side = (edge * 2).toFixed(1);
+  const square = { x: (rose.x - edge).toFixed(1), y: (rose.y - edge).toFixed(1), width: side, height: side };
+  const water = coastId(`${coast} ${square.x} ${square.y} ${side}`, "open-sea");
+  const petal = { fill: color, stroke: color, "stroke-width": 0.8 * k, "stroke-linejoin": "round" };
+  return el("g", { id: "layer-sea-rose" }, [
+    el("mask", { id: water, maskUnits: "userSpaceOnUse", ...square }, [
+      el("rect", { ...square, fill: "#fff" }),
+      el("use", { href: coast, fill: "#000", "fill-rule": "evenodd" }),
+    ]),
+    el("g", { mask: `url(#${water})`, opacity }, [
+      ...RINGS.map(({ at, width, opacity: strength }) =>
+        el("circle", {
+          cx: rose.x.toFixed(1),
+          cy: rose.y.toFixed(1),
+          r: (rose.r * at).toFixed(1),
+          fill: "none",
+          stroke: color,
+          "stroke-width": width * k,
+          "stroke-opacity": strength,
+        }),
+      ),
+      el("path", { d: petalSides(rose, 1), ...petal }),
+      el("path", { d: petalSides(rose, -1), ...petal, "fill-opacity": 0.34 }),
+    ]),
+  ]);
+}
```

### 5. The failing test of the other widths

Apply the patch. Commit subject: `#1641 The failing test of the open water at other widths`. **One red:**

- "a sheet of any width has its sea name and its rose where the 1500 one has them", in `test/render/painted-open-water.test.ts`, on `chart 36, 2400 wide`.

```diff
--- a/test/render/painted-open-water.test.ts
+++ b/test/render/painted-open-water.test.ts
@@ -4,6 +4,7 @@
 import { arcBox, seatSeaName } from "../../src/render/layers/sea-name.ts";
 import { seatRose } from "../../src/render/layers/sea-rose.ts";
 import { layOut } from "../../src/render/map-renderer.ts";
+import type { World } from "../../src/world/types.ts";
 import { spotsOf } from "../../test-support/name-contrast.ts";
 import { all, attrsOf, FULL, sheetOf } from "../../test-support/painted-dom.ts";
 import { worldFor } from "../../test-support/seed-worlds.ts";
@@ -159,6 +160,65 @@
   assert.deepEqual([99, 7, 6].map(within), [["layer-sea-rose"], ["layer-compass"], []]);
 });
 
+test("a sheet of any width has its sea name and its rose where the 1500 one has them, unless something of its own stands there (Issue #1641)", () => {
+  const laid = (world: World, widthPx: number) => {
+    const { ctx, plans, labelled } = layOut(world, { ...FULL, widthPx });
+    const own = [labelled.seaSpot?.box, plans.compass?.box];
+    const marks = ctx.labels.claimed().filter((box) => !own.includes(box));
+    return { ctx, marks, water: labelled.openWater };
+  };
+  for (const [seed, widthPx] of [
+    [36, 2400],
+    [72, 2400],
+    [103, 900],
+  ] as const) {
+    const world = worldFor(seed);
+    assert.deepEqual(laid(world, widthPx).water, laid(world, 1500).water, `chart ${seed}, ${widthPx} wide`);
+  }
+
+  const crowded = worldFor(80);
+  const wide = laid(crowded, 2400);
+  const [there, moved] = [laid(crowded, 1500), wide].map(({ water }) => arcBox(wide.ctx, water.name!));
+  assert.ok(
+    wide.marks.some((b) => boxesOverlap(b, there!)),
+    "chart 80 at 2400 has a mark where the 1500 sheet has the name",
+  );
+  assert.deepEqual(
+    wide.marks.filter((b) => boxesOverlap(b, moved!)),
+    [],
+    "so its name looks again",
+  );
+
+  const shifted = worldFor(71);
+  const narrow = laid(shifted, 900);
+  const { proj } = narrow.ctx;
+  const [stood, stands] = [laid(shifted, 1500), narrow].map(({ water }) => {
+    const { gx, gy, reach } = water.rose!;
+    return { x: proj.px(gx), y: proj.py(gy), reach: reach * 0.6 };
+  });
+  assert.ok(
+    narrow.marks.some((b) => pointBoxDistance(stood!.x, stood!.y, b) < stood!.reach / 2),
+    "chart 71 at 900 has a mark inside the 1500 sheet's rose",
+  );
+  assert.deepEqual(
+    narrow.marks.filter((b) => pointBoxDistance(stands!.x, stands!.y, b) < stands!.reach * 0.95),
+    [],
+    "so its rose looks again",
+  );
+
+  for (const [seed, widthPx] of [
+    [10, 900],
+    [77, 4200],
+  ] as const) {
+    const { ctx, labelled } = layOut(worldFor(seed), { ...FULL, widthPx });
+    const { name, rose } = labelled.openWater;
+    const sea = name === null ? labelled.seaSpot!.box : arcBox(ctx, name);
+    const near = pointBoxDistance(ctx.proj.px(rose!.gx), ctx.proj.py(rose!.gy), sea);
+    const ring = (rose!.reach * 0.86 * widthPx) / 1500;
+    assert.ok(near > ring, `chart ${seed}, ${widthPx} wide: its rose keeps off its sea's name`);
+  }
+});
+
 test("two painted sheets on one page share no id that draws a different thing in each (Issue #1482)", () => {
   const drawnBy = (seed: number): Map<string, string> =>
     new Map(
```

### 6. The other widths

Apply the patch. Commit subject: `#1641 A painted sheet of any width keeps its sea name and its compass where the 1500 one has them`. **All green.**

```diff
--- a/src/render/layers/open-water.ts
+++ b/src/render/layers/open-water.ts
@@ -1,16 +1,32 @@
 import type { RenderCtx } from "../context.ts";
-import type { Box } from "../geometry.ts";
+import { boxesOverlap, type Box } from "../geometry.ts";
 import type { CompassPlan } from "./compass.ts";
 import { arcBox, seatSeaName, type ArcSeat, type SeaSpot } from "./sea-name.ts";
-import { seatRose, type RoseSeat } from "./sea-rose.ts";
+import { OUTER_RING, roomRound, seatRose, type RoseSeat } from "./sea-rose.ts";
 
 export type OpenWater = { readonly name: ArcSeat | null; readonly rose: RoseSeat | null };
 
-/** What lies in the water of a painted sheet once every box on it is claimed. */
-export function seatOpenWater(ctx: RenderCtx, sea: SeaSpot | null, compass: CompassPlan | null): OpenWater {
+/** What lies in the water of a painted sheet once every box on it is claimed. `home` is what the 1500 sheet has there: another width keeps each, unless something of its own stands in that place. */
+export function seatOpenWater(
+  ctx: RenderCtx,
+  sea: SeaSpot | null,
+  compass: CompassPlan | null,
+  home: OpenWater | null,
+): OpenWater {
   const taken = ctx.labels.claimed();
-  const but = (own: Box | undefined): Box[] => taken.filter((b) => b !== own);
-  const name = sea === null ? null : seatSeaName(ctx, but(sea.box));
-  const round = [...but(compass?.box), ...(name === null ? [] : [arcBox(ctx, name)])];
-  return { name, rose: compass === null ? null : seatRose(ctx, round) };
+  const but = (...own: ReadonlyArray<Box | undefined>): Box[] => taken.filter((b) => !own.includes(b));
+  const k = ctx.proj.widthPx / 1500;
+  const nameStands = (seat: ArcSeat): boolean => !but(sea?.box).some((b) => boxesOverlap(b, arcBox(ctx, seat)));
+  const keep = <T>(had: T | null, stands: (seat: T) => boolean, seek: () => T | null): T | null =>
+    home !== null && (had === null || stands(had)) ? had : seek();
+
+  const name = keep(home?.name ?? null, nameStands, () => (sea === null ? null : seatSeaName(ctx, but(sea.box))));
+  const arc = name === null ? [] : [arcBox(ctx, name)];
+  const drawn = name === null ? but(compass?.box) : [...but(sea?.box, compass?.box), ...arc];
+  const roseStands = ({ gx, gy, reach }: RoseSeat): boolean =>
+    roomRound(drawn, ctx.proj.px(gx), ctx.proj.py(gy)) > reach * OUTER_RING * k;
+  const rose = keep(home?.rose ?? null, roseStands, () =>
+    compass === null ? null : seatRose(ctx, [...but(compass.box), ...arc]),
+  );
+  return { name, rose };
 }
--- a/src/render/layers/sea-rose.ts
+++ b/src/render/layers/sea-rose.ts
@@ -11,7 +11,7 @@
 const SMALLEST = 40;
 
 /** How far the nearest of the boxes lies. */
-const roomRound = (boxes: ReadonlyArray<Box>, x: number, y: number): number =>
+export const roomRound = (boxes: ReadonlyArray<Box>, x: number, y: number): number =>
   Math.min(...boxes.map((b) => pointBoxDistance(x, y, b)));
 
 /** The widest open water that the boxes leave. A reach past the nearest land is the shore's to cut. */
@@ -39,11 +39,12 @@
 const PETALS: ReadonlyArray<Petal> = Array.from({ length: 16 }, (_, i) =>
   i % 4 === 0 ? { reach: 1, half: 0.105 } : i % 2 === 0 ? { reach: 0.74, half: 0.085 } : { reach: 0.5, half: 0.05 },
 );
+export const OUTER_RING = 0.86;
 const RINGS = [
   { at: 0.63, width: 1.4, opacity: 0.8 },
   { at: 0.59, width: 0.8, opacity: 0.6 },
   { at: 0.3, width: 1, opacity: 0.6 },
-  { at: 0.86, width: 0.9, opacity: 0.5 },
+  { at: OUTER_RING, width: 0.9, opacity: 0.5 },
 ];
 
 function petalSides({ x, y, r }: Rose, side: 1 | -1): string {
--- a/src/render/map-renderer.ts
+++ b/src/render/map-renderer.ts
@@ -165,8 +165,10 @@
 const inkedFor = (part: InkedPart, ctx: RenderCtx): RenderCtx =>
   ctx.style.paint === null ? ctx : { ...ctx, style: { ...ctx.style, ...ctx.style.paint.inks[part] } };
 
-function openWaterFor(ctx: RenderCtx, { compass }: ChartPlans, sea: SeaSpot | null): OpenWater {
-  return ctx.style.paint === null ? { name: null, rose: null } : seatOpenWater(ctx, sea, compass);
+function openWaterFor(ctx: RenderCtx, { compass }: ChartPlans, sea: SeaSpot | null, opts: RenderOptions): OpenWater {
+  if (ctx.style.paint === null) return { name: null, rose: null };
+  const home = ctx.proj.widthPx === 1500 ? null : layOut(ctx.world, { ...opts, widthPx: 1500 }).labelled.openWater;
+  return seatOpenWater(ctx, sea, compass, home);
 }
 
 function labelledLayers(ctx: RenderCtx, plans: ChartPlans, opts: RenderOptions): LabelledLayers {
@@ -187,7 +189,7 @@
     heraldry,
     nameBoxes,
     seaSpot: featureLabels.sea,
-    openWater: openWaterFor(ctx, plans, featureLabels.sea),
+    openWater: openWaterFor(ctx, plans, featureLabels.sea, opts),
   };
 }
 
```

### 7. The specs

Apply the patch. Commit subject: `#1641 The chart-dress spec: how a painted map letters its names, and what lies in its open water`. Run `node --test test/repo/prose-paths.test.ts`, which is green.

```diff
--- a/handbook/specs/chart-dress.md
+++ b/handbook/specs/chart-dress.md
@@ -52,6 +52,30 @@
 **A part of a painted sheet that lies off the land wears inks of its own**: the open water, the panels,
 the compass, the margin and a theme's rivers, each a row of `inks` in the `paint` group.
 
+**Every name on a painted sheet is written twice in one place**: a wide faint edge, and over it the name
+on a narrow strong one, so it reads on forest, snow and sea alike with no plate behind it, which would
+hide the paint (`nameNodes` in `src/render/layers/lettering.ts`). The edge copy is `aria-hidden`, so a
+name is read aloud once. A name's ink says what it names: a place, a range and a wood wear the land's
+letter, a realm its gold, water and the sea their own, all at full strength, each a row of `lettering`
+in the `paint` group. A capital and a castle town are in capitals and small letters, each at a size of
+its own, and stand where their capitals would. A small word on a panel or in the margin is thickened in
+its own colour (`smallPrint` in the same file); the map's title is not. A theme changes none of it.
+
+**A painted sheet changes how a name is drawn, never the room it claims.** Every name claims the box it
+claims on an engraved sheet, so no name, mark or tree moves for the lettering, and a new rule for a
+painted name keeps to that unless it means to move names (`test/render/painted-lettering.test.ts` holds
+it).
+
+**The sea's name and the great compass of a painted sheet take the open water that is left**, once every
+other box is claimed (`seatOpenWater` in `src/render/layers/open-water.ts`). The name goes first, in
+capitals on a rising curve, at the largest of its sizes that has a clear place and at the clear place
+furthest from land. The compass is then as wide as the water allows, lies under the land and is cut by
+the shore. Where no curve has room the name stands slanted in the spot every other style gives it, and
+where no great compass has room the small one is drawn. Both read the boxes the other names claim, so a
+change that moves a name may move them. A sheet of any other width keeps both where the 1500 sheet has
+them (Alex, 2026-12-31, Issue #1641), and one looks again only where something of that sheet's own stands
+in its place.
+
 **A painted sheet's roads and borders lie on a casing each**, wider than the line, whose colour, width
 and strength are that group's too. A road's is pale on the painted land, where it is easiest to find,
 and dark under a theme, where a pale one is lost on the theme's pale ground (Alex, 2026-12-31,
@@ -138,7 +162,9 @@
 tokens too, but its type size, tracking, weight, opacity and halo width sit inline in
 `featureLabelsLayer` (`src/render/layers/feature-labels.ts`): that treatment is what keeps the name
 legible over any dress, so it is one decision rather than a handful. Do not promote such a literal to a
-token to look tidy, and do not add a style-varying value to a layer.
+token to look tidy, and do not add a style-varying value to a layer. Over paint that one decision is
+made again and whole, for every name at once: the edges and the strength come from `lettering` in the
+`paint` group, and a realm name keeps its size, its tracking and its weight.
 
 **A founded world engraves its founding text in the cartouche**, under the subtitle and above the chart number, from the recipe's `foundingText` (`src/render/layers/cartouche-founding.ts`). It is set upright in the style's `fontFamily` and `ink`, inside curly quotation marks; the opening mark and the first letter, uppercased, are set together in the style's `fontFamilyTitle` at a larger size, so the mark's top lines up with the capital's, and the closing mark ends the last line at the body size. The sizes, pitch and gaps are literals at the layer. `foundingLines` there wraps the text at `FOUNDING_LINE_UNITS` width units, a wide character (Han, kana, Hangul, an emoji, a fullwidth form) counting two and a mark or joiner none, and breaks a word longer than a line between two characters rather than let it run past the frame. A character is a grapheme cluster, what a reader sees as one, as `Intl.Segmenter` gives it: a flag, an emoji with its skin tone or selector, a letter with its marks; neither a break nor the opening capital parts one. `CHARACTER_UNITS` is the width of the widest emoji sequence Unicode had named when it was set (its dated line gives the version), so a joined cluster wider than that, which no font draws as one glyph, is broken after each joiner, and a part still wider between code points; the opening capital is the first character, so a wider chain lends it only its first emoji. The clusters follow the platform's Unicode version, so two platforms may break a cluster Unicode has since revised (an Indic conjunct) differently: that moves a line on the sheet, never the world. The box grows by the block, so the chart number keeps its place below it, and a chart without the field draws the cartouche it always drew. A close-up letters no founding text, though its stamp carries it. **Provisional until the post-use review:** the opening capital inside quotation marks, built as ruled without a still of the pairing (Issue #392, Alex, 2026-10-28); a close-up lettering none; the block's upright full ink, its sizes, pitch and gaps, and the 48-unit line.
 
```

## The tests

| Test | File | What it holds | Reds on |
|---|---|---|---|
| every name on a painted sheet is written twice in one place | `test/render/painted-lettering.test.ts` | chart 42, and the same with its sea hemmed in so that the small compass is drawn, at 1500 and 3000: eight kinds of name, each one's two texts, inks and widths | L1, L3 to L9 |
| a style with no paint writes each of its names once | same | today's four styles | L10 |
| a capital's and a castle town's names are in capitals and small letters | same | size, spacing, weight and the spot of the antique's | L11, L12 |
| a painted sheet claims every room an antique one does and no other | same | chart 42 at 900, 1500 and 3000, box for box and in order | L13, L14 |
| a realm's name keeps its place, its size and its spacing | same | against the antique sheet | L15 |
| a small word is thickened in its own colour, and no title is | same | every word of the panels and the margin | L16, L17 |
| every name and every small word reads at 4.5 to 1 or better | `test/render/painted-name-contrast.test.ts` | charts 42, 61, 47 and 34, each word over the painter's own dots. With no edge more than 30 names fail on each, which is what makes it bite | L2, L19 |
| a painted range's name has no plate behind it | `test/render/range-label.test.ts` | two texts and no plate | L18 |
| the sea's name is the largest that has room, and furthest from land | `test/render/painted-open-water.test.ts` | seas of our own making: an open one, and a strait that narrows to 44, 40, 28, 24 and none | W1 to W4 |
| it stands in capitals on a curve, over no land and no other name | same | charts 42, 23, 6 and 3 | W3, W4, W5, W7 |
| where no size has room it is the slanted name | same | chart 20 | W3, W4, W6 |
| the great compass is as wide as the water the boxes leave | same | rooms of our own making | W8, W11, W12, W19 |
| it lies first on the map, cut by the shore, and the small one goes | same | chart 42 | W13, W14 |
| it keeps off every name, mark and panel | same | charts 42, 20, 6 and 23, every box within its reach by name | W8, W9, W10, W19 |
| with no room for it the small one stands, and then neither | same | chart 42 with its sea cut to 7 cells and to 6 | W11, W14 |
| a sheet of any width keeps both where the 1500 one has them | same | charts 36, 72 and 103 stay; 80, 71, 10 and 77 each look again | P1 to P4 |
| two painted sheets on one page share no id | same | charts 42 and 23 | W15 |
| a point's distance from a box is nothing inside it, straight out from a side and on the slant from a corner | `test/render/label-claim-geometry.test.ts` | eleven points round one box, each against a number written by hand | G1, G2, G3 |
| the press's spacing is measured to the near edge on each side, and to a corner | `test/e2e/press-spacing.test.ts` | five targets round one press, each against a number written by hand | G4, G5 |
| the layers of a painted sheet, and their inks | `test/render/painted-sheet.test.ts` | the lists, with a theme and with none | W16, W17, W18 |

**The mutations.** Write this script to `out/1641-pr2-evidence/mutate.ts` and run it at commit 7 with everything committed: `node out/1641-pr2-evidence/mutate.ts`. It runs each mutation alone, puts the file back, and ends `every mutation went red where it is named`. The planner's run did, 47 of 47, in four minutes.

```ts
// Runs each mutation of Issue #1641's pull request 2 alone, from the repo root, and says which tests went red. Every file is put back from memory after each one; commit first all the same.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
type Row = readonly [id: string, file: string, find: string, put: string, run: string, reds: ReadonlyArray<string>];
const L = "src/render/layers/", T = "test/render/";
const LETTERING = `${L}lettering.ts`, NAME = `${L}sea-name.ts`, ROSE = `${L}sea-rose.ts`, WATER = `${L}open-water.ts`, MAP = "src/render/map-renderer.ts", STYLE = "src/render/painted-style.ts", BOXES = "src/render/geometry.ts", PRESS = "e2e/suites/runninghead/press.ts";
const LETTERS = `${T}painted-lettering.test.ts`, CONTRAST = `${T}painted-name-contrast.test.ts`, OPEN = `${T}painted-open-water.test.ts`, SHEET = `${T}painted-sheet.test.ts`, RANGE = `${T}range-label.test.ts`, CLAIMS = `${T}label-claim-geometry.test.ts`, SPACING = "test/e2e/press-spacing.test.ts";
const TWICE = "every name on a painted sheet is written twice", ONCE = "a style with no paint writes", SMALL = "on a painted sheet a capital's", ROOMS = "a painted sheet claims every room", REALM = "a realm's name on a painted sheet", PRINT = "a small word on a painted sheet's panel", READS = "every name on painted chart";
const SIZE = "the sea's name is set in the largest", CURVE = "a painted sheet's sea name stands", FLAT = "where no size of the curved name", REACH = "the great rose is as wide", LAID = "a painted sheet's great rose lies", CLEAR = "a painted sheet's great rose keeps off", LESSER = "where the great rose has no room", WIDTH = "a sheet of any width has its sea name", IDS = "two painted sheets on one page";
const RULED = "a painted sheet draws the ruled layers", INKS = "each part of a painted sheet that lies off the land", PLATE = "a painted sheet's range name", AWAY = "a point's distance from a box", SIDES = "spacingOf measures to the near edge";
const ROWS: ReadonlyArray<Row> = [
  ["L1 the narrow edge left out", LETTERING, 'fill, ...edged(edge.narrow), "paint-order"', 'fill, "paint-order"', LETTERS, [TWICE]],
  ["L2 the narrow edge left out, read on the paint", LETTERING, 'fill, ...edged(edge.narrow), "paint-order"', 'fill, "paint-order"', CONTRAST, [READS]],
  ["L3 the wide edge left out", LETTERING, '    el("text", { ...set, fill: "none", ...edged(edge.wide), "aria-hidden": "true" }, words),\n', "", LETTERS, [TWICE]],
  ["L4 the wide edge read aloud", LETTERING, ', "aria-hidden": "true" }', " }", LETTERS, [TWICE]],
  ["L5 a name as faint as on the other styles", LETTERING, '"paint-order": "stroke" }, words)', '"paint-order": "stroke", ...("fill-opacity" in plain ? { "fill-opacity": plain["fill-opacity"]! } : {}) }, words)', LETTERS, [TWICE]],
  ["L6 edges of one width at every size", LETTERING, "const k = (proj.widthPx / 1500) * weight;", "const k = weight;", LETTERS, [TWICE]],
  ["L7 every edge of one weight", LETTERING, "const k = (proj.widthPx / 1500) * weight;", "const k = proj.widthPx / 1500 + weight * 0;", LETTERS, [TWICE]],
  ["L8 a realm's name in the land's ink", STYLE, 'realm: { fill: "#f0c35a"', 'realm: { fill: "#fbf2d8"', LETTERS, [TWICE]],
  ["L9 a beast's name as faint as its drawing", `${L}beasts.ts`, '[title, el("g", faint, drawing), ...name]', '[title, el("g", faint, [...drawing, ...name])]', LETTERS, [TWICE]],
  ["L10 a plain style writes each name twice", LETTERING, 'return [el("text", { ...set, ...plain }, words)];', 'return [el("text", { ...set, ...plain }, words), el("text", { ...set, ...plain }, words)];', LETTERS, [ONCE]],
  ["L11 a capital still in capitals", `${L}settlements.ts`, "[own === undefined ? display : s.name]", "[display]", LETTERS, [SMALL]],
  ["L12 a capital's spacing not sized with the sheet", `${L}settlements.ts`, "(own.spacing * k).toFixed(2)", "own.spacing.toFixed(2)", LETTERS, [SMALL]],
  ["L13 a painted place claims a smaller room", `${L}settlements.ts`, "fits(box) && labels.tryClaim(box));", "fits(box) && labels.tryClaim(ctx.style.paint === null ? box : { ...box, w: box.w * 0.8 }));", LETTERS, [ROOMS]],
  ["L14 a painted sheet claims no room for the plain sea name", NAME, "if (!labels.tryClaim(box, 8)) continue;", "if (ctx.style.paint === null && !labels.tryClaim(box, 8)) continue;", LETTERS, [ROOMS]],
  ["L15 a realm's name lighter on paint", `${L}feature-labels.ts`, '"font-weight": 700,', '"font-weight": style.paint === null ? 700 : 400,', LETTERS, [REALM]],
  ["L16 a small word not thickened", `${L}scalebar.ts`, '"font-size": (9.5 * k).toFixed(1),\n      ...smallPrint(style, style.ink, k),', '"font-size": (9.5 * k).toFixed(1),\n      fill: style.ink,', LETTERS, [PRINT]],
  ["L17 the title thickened too", `${L}cartouche.ts`, '"letter-spacing": (1.4 * k).toFixed(1),\n        fill: style.ink,', '"letter-spacing": (1.4 * k).toFixed(1),\n        ...smallPrint(style, style.ink, k),', LETTERS, [PRINT]],
  ["L18 the plate under a range's name", `${L}feature-labels.ts`, "return style.paint === null ? [slab, ...lettered] : lettered;", "return [slab, ...lettered];", RANGE, [PLATE]],
  ["L19 the margin's words as dark as the margin", STYLE, 'inkSoft: "#dcc286" }', 'inkSoft: "#3a3020" }', CONTRAST, [READS]],
  ["W1 the smallest size first", NAME, "[44, 40, 36, 32, 28, 24, 21, 18]", "[18, 21, 24, 28, 32, 36, 40, 44]", OPEN, [SIZE, CURVE]],
  ["W2 the first clear place, not the one furthest from land", NAME, "(best !== null && offshore <= best.offshore)", "best !== null", OPEN, [SIZE]],
  ["W3 the sea's name over the others", NAME, "    !taken.some((other) => boxesOverlap(other, b, 9 * k)) &&\n", "", OPEN, [SIZE, CURVE, FLAT]],
  ["W4 the sea's name over land", NAME, "9 * k)) &&\n    overWater(ctx, b, 3);", "9 * k));", OPEN, [SIZE, CURVE, FLAT]],
  ["W5 a straight sea name", NAME, "[y, y - 2 * BOW * w]", "[y, y]", OPEN, [CURVE]],
  ["W6 no name where no curve has room", NAME, "return spot === null ? null : el(", "return spot !== null ? null : el(", OPEN, [FLAT]],
  ["W7 the plain name's room kept from the curved one", WATER, "seatSeaName(ctx, but(sea.box))", "seatSeaName(ctx, taken)", OPEN, [CURVE]],
  ["W8 the rose over the names", ROSE, "const clear = Math.min(open, roomRound(taken, x, y) * 1.02);", "const clear = open;", OPEN, [REACH, CLEAR]],
  ["W9 the rose over the sea's name", WATER, "seatRose(ctx, [...but(compass.box), ...arc])", "seatRose(ctx, but(compass.box))", OPEN, [CLEAR]],
  ["W10 the small compass's room kept from the rose", WATER, "seatRose(ctx, [...but(compass.box), ...arc])", "seatRose(ctx, [...taken, ...arc])", OPEN, [CLEAR]],
  ["W11 a rose however small", ROSE, "const SMALLEST = 40;", "const SMALLEST = 20;", OPEN, [REACH, LESSER]],
  ["W12 a rose however large", ROSE, "const LARGEST = 158;", "const LARGEST = 1580;", OPEN, [REACH]],
  ["W13 the rose over the land", ROSE, '      el("use", { href: coast, fill: "#000", "fill-rule": "evenodd" }),\n', "", OPEN, [LAID]],
  ["W14 both compasses", MAP, "plans.compass && openWater.rose === null ?", "plans.compass ?", OPEN, [LAID, LESSER]],
  ["W15 one id on every sheet", NAME, 'coastId(d, "sea-arc")', '"sea-arc"', OPEN, [IDS]],
  ["W16 the rose over the land's layer", MAP, "    rose === null ? null : seaRoseLayer(ctx, rose),\n    painted ? null : waterlinesLayer(ctx),\n    landLayer(ctx),\n", "    painted ? null : waterlinesLayer(ctx),\n    landLayer(ctx),\n    rose === null ? null : seaRoseLayer(ctx, rose),\n", SHEET, [RULED]],
  ["W17 the sea's name over the places", MAP, "    painted ? seaNameLayer(ctx, seaName, labelled.seaSpot) : null,\n    labelled.settlements,\n", "    labelled.settlements,\n    painted ? seaNameLayer(ctx, seaName, labelled.seaSpot) : null,\n", SHEET, [RULED]],
  ["W18 a rose of another ink", STYLE, 'rose: { color: "#02070b"', 'rose: { color: "#060a08"', SHEET, [INKS]],
  ["W19 the rose keeps off the furthest box and not the nearest", ROSE, "Math.min(...boxes.map((b) => pointBoxDistance", "Math.max(...boxes.map((b) => pointBoxDistance", OPEN, [REACH, CLEAR]],
  ["G1 a corner measured straight and not on the slant", BOXES, "return Math.hypot(Math.max(b.x - x,", "return Math.max(Math.max(b.x - x,", CLAIMS, [AWAY]],
  ["G2 a box of no width", BOXES, "Math.hypot(Math.max(b.x - x, 0, x - (b.x + b.w))", "Math.hypot(Math.max(b.x - x, 0, x - b.x)", CLAIMS, [AWAY]],
  ["G3 a point inside that is some way off", BOXES, "Math.max(b.y - y, 0, y - (b.y + b.h)));", "Math.max(b.y - y, y - (b.y + b.h)));", CLAIMS, [AWAY]],
  ["G4 the press measured to a target of no width", PRESS, "w: b.r - b.l", "w: 0", SPACING, [SIDES]],
  ["G5 the press measured to a target of no height", PRESS, "h: b.b - b.t", "h: 0", SPACING, [SIDES]],
  ["P1 each width finds its own place", MAP, "ctx.proj.widthPx === 1500 ? null : layOut", "ctx.proj.widthPx > 0 ? null : layOut", OPEN, [WIDTH]],
  ["P2 the 1500 sheet's name whatever stands there", WATER, "!but(sea?.box).some((b) => boxesOverlap(b, arcBox(ctx, seat)))", "seat.size > 0", OPEN, [WIDTH]],
  ["P3 the 1500 sheet's rose whatever stands there", WATER, "> reach * OUTER_RING * k", "> -reach * OUTER_RING * k", OPEN, [WIDTH]],
  ["P4 the 1500 sheet's rose under a name that looked again", WATER, "const drawn = name === null ? but(compass?.box) : [...but(sea?.box, compass?.box), ...arc];", "const drawn = but(sea?.box, compass?.box);", OPEN, [WIDTH]],
];
const only = process.argv.slice(2);
let faults = 0;
for (const [id, file, find, put, run, reds] of ROWS) {
  if (only.length > 0 && !only.includes(id.split(" ")[0]!)) continue;
  const was = readFileSync(file, "utf8");
  if (was.split(find).length !== 2) { console.log(`NOT APPLIED ${id}`); faults++; continue; }
  writeFileSync(file, was.replace(find, () => put));
  let out = "";
  try { out = spawnSync("node", ["--test", "--test-timeout=300000", run], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout; } finally { writeFileSync(file, was); }
  const red = [...new Set([...out.split("✖ failing tests:")[0]!.matchAll(/^✖ (.+?) \([\d.]+ms\)/gm)].map((m) => m[1]!))];
  const missing = reds.filter((name) => !red.some((r) => r.startsWith(name)));
  if (missing.length > 0) faults++;
  console.log(`${missing.length === 0 ? "BITES" : "LOOK"} ${id}: ${red.map((r) => r.slice(0, 60)).join(" | ") || "none"}`);
}
console.log(faults === 0 ? "every mutation went red where it is named" : `${faults} rows to look at`);
```

**`vellum-guard-prover` is owed, once, at commit 7**, for every test in the table. **Its first rows are L1, L2 and L3, a name's edge left out.** Issue #1641 names that red for this pull request and asks that the prover run it first. So give it each of the three in full, as work for it to do and not as tried: the file, the text and what it becomes, and the test it must red. Then hand it the other forty-four as tried, and ask for its own. That you and the planner have run the three changes nothing: what the issue asks for is the prover's own run. The pull request body says what it read on each.

**No browser check is added or made longer**, so no reading of one is printed.

## If Linux disagrees

The contrast test reads the painter's dots, which are the same on both. The seats come from the engine's own boxes, and the tests hold them by rule and not by a printed place, save the sizes 28, 44, 18 and 36 on charts 42, 23, 6 and 3. Where CI is red on one of those alone, report the line as printed and hand back. Never change a size to what Linux prints.

## Rosters and doctrine

- **`handbook/specs/chart-dress.md`**, in `7.patch`: three paragraphs on how a painted sheet letters its names, that it claims what an engraved one does, and what lies in its open water; and a sentence that the realm name's "one decision" is made again, whole, over paint.
- **`test/render/painted-sheet.test.ts`**: the two new layers join its lists.
- **`scripts/review/copy-hunt/accepted-copies.ts`**: no row. Nothing is kept as a copy, and none of its rows names a function these patches change.
- **`scripts/ci/unit-shards.ts`**: no row. No pull request re-times a file (`handbook/specs/site-architecture.md`).
- **`handbook/errata/guards.md`**: no row changes. The row on `test/society/renames.test.ts` being blind to a capital's former name still holds on today's four styles, where it was read.
- **Today's faults that stay with their own issues:** the plain sea name over land (Issue #1619), faint lettering (Issue #1634), names over names (Issue #1635), names wider than their room (Issue #1640).

## Evidence

Run these at commit 7 and quote their output.

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`, since the suite deletes what `generated/` holds. The planner's run: 4581 of 4581, in 152 seconds. Twenty-two of the tests are this pull request's, so where main's own count is no longer 4559 the total is main's and twenty-two.
2. `node out/1641-pr2-evidence/bytes.ts . > out/1641-pr2-evidence/final.txt`, then `diff out/1641-pr2-evidence/base.txt out/1641-pr2-evidence/final.txt` prints nothing: 244 sheets of today's four styles, whole and close up, are the same to the byte. The script:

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

3. `node out/1641-pr2-evidence/draw.ts . with`. **On each of the six charts the picture's hash is the one `before` printed**: the lettering moves no mountain and no tree. The planner read, on this Mac under Node v26.15.1:

| Chart | Before | With | `shasum -a 256` with | The picture, both times |
|---|---|---|---|---|
| 42 | 1,546,866 bytes | 1,563,229 | `df20ed00aa9281821321200933750749df6bf7b01d21e7e6e940f3b26945a27f` | `8e19dc62583320e5` |
| 59 | 1,296,728 bytes | 1,311,443 | `4476d3cb1426ed92352ef5e9ff7a614dc34ea5718d6c72eeaf941b79a5f2dbde` | `51f0e4648995b3ec` |
| 34 | 1,551,311 bytes | 1,566,508 | `56a0831a83b5d9cf12ac7c6f02d3db488ab8f9b1ad07e3abcfe50a60e68b7942` | `1b3a3358aafdaa84` |
| 47 | 1,493,502 bytes | 1,508,078 | `dcdc16c157d3c49247d4f65a2791f0a13d354f3f996e9f23f362963b56293367` | `19df9607905ae0e0` |
| 61 | 1,666,952 bytes | 1,683,016 | `0a0424c693eee502dade23cefbb818056c61552c6ccc328ba501d4a63e4fb798` | `a5dd7417516e9d53` |
| 119 | 1,633,301 bytes | 1,650,392 | `22da1babfb087c09a6d1403828055ca804ef2c5da10ada6beefa96c1db694132` | `4727c2f329da200a` |

The rule in bold holds whatever main holds. Where the `git rev-parse` you ran at the start printed `5233ce11f183345929f410f122a421689d4adb14`, the sheets were drawn over the same source, and a figure other than these is a hand-back. Where it printed another, `src/` has changed since: give your own figures in the body, and a difference from these is no hand-back. The script:

```ts
// usage: node out/1641-pr2-evidence/draw.ts <tree root> <tag> : draws six painted sheets to out/1641-pr2-evidence/<chart>-<tag>.svg and prints each one's size, its hash and its picture's hash.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const root = resolve(process.argv[2] ?? "."), tag = process.argv[3] ?? "with";
const load = (p: string) => import(pathToFileURL(`${root}/${p}`).href);
const { renderMap } = await load("src/render/map-renderer.ts");
const { defaultRecipe, generateWorld } = await load("src/world/generate.ts");
const sha = (s: string): string => createHash("sha256").update(s).digest("hex");
for (const seed of [42, 59, 34, 47, 61, 119]) {
  const svg: string = renderMap(generateWorld(defaultRecipe(seed)), { style: "painted", legend: true, arms: true, beasts: true });
  writeFileSync(`out/1641-pr2-evidence/${seed}-${tag}.svg`, svg);
  const picture = /data:image\/jpeg;base64,[^"]+/.exec(svg)?.[0] ?? "";
  console.log(`${seed} ${Buffer.byteLength(svg)} bytes ${sha(svg)} picture ${sha(picture).slice(0, 16)}`);
}
```

4. `git diff --stat origin/main -- src/static` prints nothing: no committed chart moved.
5. `npm run build`, then `VELLUM_E2E_SUITES=render npm run test:e2e`, and when it has finished `VELLUM_E2E_SUITES=runninghead npm run test:e2e`, since the press's distance is measured by another function now. Every name on today's maps now goes through `nameNodes`, in the drawing worker as well. Count the leftover `vellum-e2e-*` profiles first, let the run finish, and name every other suite as not run here. The planner's runs: `render` 19 checks of 19 in 8 seconds, and `runninghead` 4 of 4 in 4. `e2e/suites/cluster/trail.ts` changes by its head comment alone, so the suites that import it owe no run of their own.

**`vellum-plate-reader` is owed, once, after Evidence 3.** Draw the ruled sheets for it first, in a copy of the repo at `5956fb85` as `design/the-painted-chart-capital-names/README.md` ("Before you run anything") says: `node out/1611-capital-names/mock/charts.ts '42-deep-small-ink$'`, then the same with `'59-deep-small-ink$'`. On the machine this was planned on both stand already, in the main checkout's `out/1611-capital-names/charts/`: copy them from there. Give it this:

> Two readings, on this tree's own charts.
>
> First, the lettering: `out/1641-pr2-evidence/42-with.svg` and `out/1641-pr2-evidence/59-with.svg` against the sheets Alex ruled, `42-deep-small-ink.svg` and `59-deep-small-ink.svg`, and `out/1641-pr2-evidence/34-with.svg`, `out/1641-pr2-evidence/47-with.svg`, `out/1641-pr2-evidence/61-with.svg` and `out/1641-pr2-evidence/119-with.svg` by themselves. With each sheet 806 and 1612 dots across, whole and as 1:1 crops: does any name differ from the ruled one in its letters, ink or edge; can any name on the map not be read; does an edge make a smudge, a box or a doubled letter; does the sea's name lie on land, a name, a mark or a panel; does the great compass show on land, or lie under a name, a mark or a panel by more than the tip of one long petal? Expected, and not to be reported: on chart 72 and its like a tip touches the edge of a panel's or a beast's room, by up to a fiftieth of the compass's reach, and a tip that meets the shore is cut off there, by up to an eighth of it. The marks, the panels' ground, the key and its type, the realm names that grow, the names that stand elsewhere, and the two names missing on chart 42 (Lokai and The Roruke Falls) belong to later pull requests: do not report those. Chart 119's capital lies under the key on today's map too.
>
> Second, the still judge's comparison for today's default style, from this branch's merge base with `origin/main`. Every still should be identical to today's, so nothing should be sent to be judged.

No sitting is owed: this plan's one question is ruled, and the rest is built to pictures Alex has ruled.

## The comment you post on Issue #1641, before the pull request opens

One comment: these words, with the day you post it as the date, and under them the calls below, numbered and worded as they are there.

> **2026-12-31. Pull request 2: calls made that the issue did not rule on**
>
> These are the calls of pull request 2's plan, `handbook/plans/1600/1641/1641-pr2-plan.md` on branch `feat/1641-lettering-and-open-water`, numbered as they are there and in its words. The figures are the planner's.
>
> **The first fourteen are provisional.** Alex will rule on them with the finished maps in front of him (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8267624123). Calls 15 to 18 are about the code and the proof, and no map looks otherwise for them.

## Calls made

1. **Where the ruled picture and the issue's words differ, the picture is right.** So a name's edge is wider or narrower by what it names, as the sheets Alex ruled have it: a realm's and the sea's by a fifth, a range's by 0.15, and a river's, a lake's and a wood's narrower by 0.04. Rule: the fidelity rule (`handbook/specs/conventions.md`).
2. **Water and the sea have letters of their own**, pale blue and paler green on a blue-black edge, and a sea beast's name wears the sea's. The same rule.
3. **Every name is at full strength.** Ruins, lakes, woods, the sea and the beasts are fainter on today's maps, and were not on the ruled sheets. A beast's drawing stays as faint as it was.
4. **A range's name has no plate behind it.** The plate is pale and so is the name, it would hide the paint, and the ruled sheets have none. Its room is still kept, so nothing moves into it.
5. **No name asks for more or less room than on today's map.** That is how the promise that no other name moves is kept.
6. **Where the sea's large name has no room, the small slanted one stands where today's map has it**, in the sea's ink. 5 of charts 1 to 120. On chart 90 it crosses land, as it does today, which is Issue #1619's fault. The round did the same.
7. **The small words are thickened as ruled, and that does not cure them.** With the sheet 806 across, 11 to 14 of them on each of five charts are under 4.5 to 1, the scale's figures at 2.0 to 3.1 the faintest of them. They stand on panels one can see through until pull request 4 brings the vellum, so the cure is that one's. The issue hopes darker ink or a slightly larger letter will do: on the vellum, darker ink alone leaves 3 of 22 and a letter a quarter larger alone leaves 2. Both together with a stroke of 0.6 leave none. Rule: the fidelity rule, since the stroke of 0.35 and the vellum are both what Alex ruled, and a cure is judged on the ground it will stand on.
8. **The same lettering under a theme.** On chart 42 at 806 a theme leaves 2 to 10 names of 42 under 4.5 by the harder count and 1 to 3 counted as an eye does, and none on a sharp screen. The round's own sheet under the vegetation theme read 7 and this one 8.
9. **The bar for faint names is taken again and not met on chart 47, by one name**, River Stad. It stands on a road, where today's map has it, and pull request 5 moves it. The bar is the finished map's, so pull request 5 takes it again. Rule: call 5, since the one cure here would be to move the name.
10. **Two names on the ruled chart 42 are not on this one**, Lokai and The Roruke Falls. Both come from the round's rule for names round a town's picture, which is pull request 5's.
11. **The great compass has no N**, as drawn. Where the small one is drawn it keeps its own.
12. **The compass is cut by the coast the map already carries**, and not by a second copy of it, which is how the round did it. The dots are the same and chart 42 is 165 KB lighter.
13. **A realm's name keeps today's weight, 700, where the round wrote 600.** The issue says it keeps its size and its spacing, and the two draw alike in this face: the same name is 294.73 units long in both.
14. **When the sea's name or the compass may still move.** Alex ruled the same place at every size (https://github.com/ahl-gram/Vellum/issues/1641#issuecomment-8271112010), and a sheet of another size has a few things in places of its own. So the name looks again where any box of that sheet overlaps it, and the compass where one stands inside its outer ring, 0.86 of its reach. So the thin tip of a long petal may reach into a box, which it does on 2 of 120 charts at a poster's size and on none at the proof's. Held to the tip and not to the ring, the compass of chart 72 would cross the map on a poster, which is what the ruling is there to stop.

15. **How far a point lies from a box is one function**, `pointBoxDistance` in `src/render/geometry.ts`. The Ribbon had it, the browser suite that reads the Primer's press had it again, and the compass and its tests would have written it twice more. It moves and is exported, and nothing else in it changes. It gains a test against numbers written by hand, because a test that measures with the function it checks cannot see that function break. The press's spacing gains one as well, for the same reason. Rule: a copy is folded in the pull request that would make it (`handbook/specs/development-workflow.md`, step 15), which does not ask who finds it.
16. **The reading of contrast uses the house's own colour functions**: `hexToRgb`, `mixRgb` and `contrast`, the last from the browser suites. `src/render/layers/field-palettes.ts` gives up its own `hexToRgb` for the one this pull request exports, so that no second one stands beside it. Same rule.
17. **The same rule inside the pull request.** One `attrsOf` reads a list of an element's attributes for both new test files, and the test of the widths names the boxes in the way where it had asked again what `seatOpenWater` asks.
18. **The guard prover runs the issue's own red itself, as the first rows of its round**, a name's edge left out. It is not handed that one as tried, though the planner and the implementing session have both run it. Rule: Issue #1641, Acceptance, and pull request 3's call 19, where the prover's own run was the part still owed.

## For the pull request body, and for those after this one

- **Lists joined:** the layers of a painted sheet, in `test/render/painted-sheet.test.ts`. The type check holds `lettering.names` to the eight kinds.
- **Look for these when you use it:** `node src/cli/main.ts chart --seed 42 --style painted --legend --arms --beasts`, then seeds 59, 23 (the sea's name at its largest), 6 (at its smallest) and 20 (the slanted one). Then seed 72 with `--width 2400`.
- **Provisional until Alex has seen the finished maps:** calls 1 to 14.
- **Found, and not caused here:** eight functions on main that do what another there does, in three families. `boxesOverlapTest` in `test/render/compass-placement.test.ts`, `overlap` in `test/society/farmsteads.test.ts`, `overlaps` in `test/itinerary/ribbon-seats.test.ts` and `meets` in `test/itinerary/ribbon-decor.test.ts` are `boxesOverlap`; `meetsDisc` in `test/itinerary/ribbon-seats.test.ts` is the one in `src/itinerary/dress/seats.ts`; and the contrast in `test/render/og-card.test.ts`, in `test/prospect/plate-e.test.ts` and in `e2e/suites/stage/stage.ts` is the one in `e2e/suites/cluster/trail.ts`. None of the originals is added or changed here. The planner handed them to the dispatching session with the text of one issue. Fold none of them and file nothing. Name the issue by the number your brief gives; where it gives none, ask the dispatching session for it before you open the pull request.
- **A painted sheet grows by about 15 KB**, 1 in a hundred.
- **Issue #1640**, names wider than the room kept for them, stays as it is for today's four styles. With the ruled letters a painted map has 3 capitals of 120 over their room, where the antique has 60, the worst being Mam on chart 61 by 9.7 units, and 2 castle towns of 237, where the antique has 45. Say so in the body, and do not say that this mends Issue #1640.
- **For pull request 4:** the cure of the small words is handed to it (call 7). With the sheet 806 across, 11 to 14 of them on each of five charts are under 4.5 to 1. On the vellum, darker ink alone leaves 3 of 22, a letter a quarter larger alone leaves 2, and both with a stroke of 0.6 leave none. The ruled key's type is larger than today's: its rows 11.5 where today's are 10.5, KEY 10 where it is 9.5, the footnote 9 where it is 8.5. Moving the key frees Shaamara on chart 119. A panel that moves changes what the sea's name and the compass keep off, so both may take another place.
- **For pull request 5:** the sea's name and the compass are seated from the boxes the other names claim, so they move when names do. Chart 42's name should grow to 32 once The Roanono Falls has moved. A mark's box has to be claimed before `seatOpenWater` runs, or the compass can lie under a town. The realm names that grow are written at 600 in the round. Take the bar again (call 9): 0, 1, 0 and 3 at 806, on charts 42, 61, 47 and 34. This pull request misses it on chart 47 by River Stad, 4.36, on a road; moving that name is the cure, and the ruled sheet, where it stands elsewhere, reads 5.04.
- **For Sub 5:** a name on a painted map is two texts in one `g.settlement`, the first hidden from a screen reader. The compass is cut by a mask, which nobody has seen in Safari or under the Explorer's zoom yet: look at both there.
- **For Sub 6:** the realm's gold is ruled on the deep sea alone, and `rose` and the sea's letters are the deep sea's too.
- **For Sub 7:** where the sea's name and the compass stand on a poster.
- **For Sub 8:** the sizes of a capital and a castle town on a close-up, 28 and 23 in the round, are not built.

## Stop conditions

Hand back, and do not adapt, where any of these happens.

- A file in the table under What it stands on has another blob on `origin/main` before commit 1, save `handbook/specs/chart-dress.md` as said there.
- A patch does not apply, save `7.patch` as What it stands on says.
- A red at commit 1, 3 or 5 is on another line than its list gives, or there are more or fewer reds than that commit names.
- Any row of the 244 differs, or a picture's hash differs between `before` and `with`.
- A test that was on main goes red, other than by a mutation or as commits 1 and 3 say.
- A mutation goes unseen, or the prover finds a hole.
- The cold review confirms a copy.
- The plate reader finds a name that differs from the ruled one in its letters, ink or edge, or the sea's name on land, a name, a mark or a panel, or the compass drawn on land or reaching into a box by more than a fiftieth of its reach on a sheet 1500 wide. The tips named in its brief are no hand-back.
- A file would have to change that the Files table does not name.
