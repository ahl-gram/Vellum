# The Painted Chart: the design round for Epic #1611

Every chart here is a real world from the engine at sha `51485fbe2294b031a16bacbab564255add9cf347`. The chart number is the seed. The coasts, names, towns, roads, borders, rivers, arms, beasts and title are the engine's own; the paint, the town marks and the hand's stamps are this round's. "PAINTED" on the bottom margin is a stand-in for the name, which is not ruled.

## Look at these first

1. `stills/42-bright.png`: the proposal in one picture.
2. `stills/34-close-deep.png`: drawn in close, in the deep sea.
3. `stills/concept-room.png`: a hand in how the map is made. A concept, not a ruled design.
4. `stills/sheet-world-42.png`: the same world in today's two nearest dresses and in all four looks.

## Which file answers which question

| Question | Files, all in `stills/` |
|---|---|
| D1, what it is | `sheet-world-42.png`, `sheet-small.png`; as a room of its own, `concept-room.png` |
| D2, its name | no picture: the margin of every sheet reads PAINTED as a stand-in |
| D3, how the paint is made | `sheet-three-ways.png`, with its table; `preview-cards.png` (top row: today, shapes blurred; bottom row: baked, laid by the page) |
| D4, which looks | `sheet-world-42.png`, `sheet-world-61.png`, `sheet-world-47.png`, `sheet-world-34.png`; one look each at full size in `42-bright.png`, `42-deep.png`, `42-limned.png`, `42-storybook.png`; twice the size in the `crop-` files |
| D5, which scales | `sheet-close-up.png`, `34-close-deep.png`, `61-close-bright.png`, their two crops; the town in `sheet-town-gap.png` |
| D6, how far the hand goes | step 1, `sheet-dress-choices.png` (top four); step 2, the same sheet's bottom two, which are dials that exist today; step 3, `42-hand.png`, `crop-42-hand.png`, `sheet-stamps.png` |
| D7, where the hand lives | `concept-room.png` against `concept-explorer.png`; the same two at 1024 by 768 in `concept-room-1024.png` and `concept-explorer-1024.png`, with today's rooms beside them |
| D8, libraries | the table below |

`sheet-town-gap.png` and `refs/` hold other people's art. They are for the sitting: never commit, archive or post them.

## The worlds, and why these

`mock/sweep.ts` measured seeds 1 to 120 (`sweep.json`). 42 is the house's usual island. 61 has the largest single mass of mountain of the 21 temperate continents. 47 is the most wooded of the 9 tropical archipelagos. 34 is the only polar continent. None is a real place's outline, so Issue #844's ruling on those does not touch them. The two close-ups were chosen by `mock/sweep-closeups.ts` (`sweep-closeups.json`).

## The libraries, measured

| Library | Added to the page, zipped | What it does to a sheet | Time it adds | Same bytes every run |
|---|---|---|---|---|
| jpeg-js 0.4.4, BSD-3-Clause, nothing beneath it | 3.5 KB | seed 42 at half as big again: 1,270 KB | 0.15 s | yes on this Mac: Node and Chromium agree on five sheets. Linux: UNVERIFIABLE |
| @jsquash/webp 1.5.0, Apache-2.0, one package beneath it | 10 KB and a 114 or 126 KB binary | the same sheet: 803 KB | 0.25 s | yes on this Mac: its two builds agree on two sheets, in Node; not run in a browser. Linux: UNVERIFIABLE |
| fflate 0.8.4, MIT | 3.2 KB | none worth having: a lossless picture is 5 to 14 times the size | 0.94 s | not needed: Node's own does the same |
| pixi.js 8.24.0, MIT, 12 packages | 175 KB | nothing: it paints a canvas on the page, so the sheet's own file, the card and the command line get none, as with any paint the page lays | sized only, not drawn with | UNVERIFIABLE: not run |
| perfect-freehand 1.2.3, MIT | 1.9 KB | would shape a drawn road's edge | sized only, not drawn with | no: it calls `Math.cos`, `Math.sin` and `Math.hypot` |

## What a builder must be faithful to, once ruled

- The world is untouched. Paint reads the finished world and changes nothing in it. Mountains and hills stand only where the engine's own rule allows one (`mock/seats.ts`: 100% on all six sheets).
- The order of the layers: the paint, which holds the land, the sea and the rivers; then the coast's edge, roads and borders as lines; then marks, then names, then the panels, which the paint and the lines both stop short of.
- The coast's glow, the shadow and lit side of each mountain with folds running from its summit, woods as masses, and snow that breaks into fingers. These are what make it a painting.
- A look is colours and weights over one painter. No look moves a mountain, a tree or a name.
- **Every name wears a wide soft edge and a narrow strong one, and that edge does all the work.** Against the bare paint past it, 32 of 50 names would fall under 4.5 to 1 on the bright sea, 15 on the deep, 15 on the limner's, 31 on the storybook, and 40 in midwinter, the weakest sheet of all (`mock/legible.ts`). Thin the edge and the names are lost.
- **The edge is not yet strong enough, and the limner's sea is not legible enough to ship as drawn.** These notes first said that no name on the four looks falls under 4.5 to 1 against its edge. That holds only in the first pixel or so beside the letter, with the sheet at twice its size, and it missed the sea beast's name. A second reader measured the same sheets at the sizes a person sees (`out/1611-plates/data/`). The table counts the 42 names on the map of seed 42, not the words on its panels:

| Under 4.5 to 1, of 42 | Today's antique | Bright | Deep | Limned | Storybook |
|---|---|---|---|---|---|
| In the Explorer, ordinary screen (806 dots wide) | 41 | 27 | 13 | 40 | 26 |
| In the Explorer, double-density screen (1,612) | 23 | 3 | 0 | 26 | 2 |
| Full size, one to two dots from the letter (1,500) | 26 | 9 | 0 | 31 | 8 |
| Twice the size (3,000) | 15 | 9 | 0 | 10 | 5 |

  So the deep sea reads best, the bright and the storybook read better than today, and **the limner's reads no better than today**: its river names, dark blue on a pale edge, fail at every size. (The second row was measured with that reader's own script at one more width.)
- **The paint reads a world that is not exact to the last digit on every machine.** Under the land lie a sine and a cosine (`src/noise/gradient.ts`) and a distance function, `Math.hypot` (`domeDistance` and `lobeDistance` in `src/terrain/heightfield.ts`); under the rain, a sine and a cosine rounded to a whole cell (`src/climate/moisture-wind.ts`). The towns, realms, roads and names it paints around pass through such functions too, so this is the least of the list and not the whole. The painter rounds the land to a millionth and the coast to a hundredth of a pixel before it paints, so such a drift vanishes unless it falls exactly on a rounding edge, or has already flipped a cell before the painter reads it. Nothing in the paint code itself calls an inexact function (`data/byte-lint.txt`); jpeg-js reads the clock for a timer that never reaches the picture.

## What is NOT ruled, and must not be read as ruled

- **The name** PAINTED, "The Limner's Room", "The Paintbox", "The Case", "The Second Hand", and every other word in the two concept rooms.
- **The town marks**: small painted castles and houses drawn for this round, standing in the label boxes of today's castle mark. They are larger than those boxes, so names run over them: "The Waters of Lalo" lies across the capital's castle for a fifth of its ink, and "River Noa" across a town for about an eighth. Today each barely touches. A real fifth style would silently get the star in a circle, whose box is a different size and can move names. Issue #1130 holds the open question of town marks.
- **The legend**: not drawn on any painted sheet. Its mountains, trees and roads would have to be painted ones.
- **Lone trees** in open country: 2 to 10% of the trees stand where the engine draws none. They are the painter's own.
- **The size of things in the close-up**: 2.6 times the world sheet's, picked by eye.
- **The weight of the paint**: every painted sheet but three is baked at one and a half times the sheet's size, JPEG at quality 80, which is the arm the table prices: 1.15 to 1.46 MB a sheet. Both numbers were picked by eye. The three with no baked picture are the storybook, `42-storybook.svg` (10,147 small shapes, 1.99 MB), the blurred-shapes arm, `42-vector-filtered.svg`, and the sheet the page paints for itself, `42-laid-plain-sheet.svg`.
- **The softness.** The paint is one and a half dots to one of the sheet's, so it goes soft before the lettering does. At four times the size an edge in the paint is 5 to 8 dots wide where a letter's is under 2 (`out/1611-plates/stills/zoom-4x-coast-and-mountain.png`). It is what D3 and D5 trade against.
- **Looks drawn on one world only**: the limner's sea and the storybook are drawn on seed 42 alone.
- **Dragging and zooming** were traced on a bare page holding the chart, not in the Explorer itself.
- **The panels hide places on the Seishgan close-up.** They are solid here and a little see-through today, and the paint, the marks and the names are cut away under them. So the town of **Gor is gone, mark and name**, under the title, where today it shows faintly through; and the scale bar covers about half the mark of Tatgan.
- **"The Sea of Lait" is mostly on land** on that same close-up, 79% of it. It stands where today's sheet puts it.
- **The preview card** cuts off the chart's own title and sea name in every look, today's antique included. The chart is only a faint ground there, at a tenth of its strength.
- **The two rooms at 1024 by 768.** The panel's rule strikes through the room names from the middle of "Primer" on (today's Writing Room does the same to "Glossary"). In the concept room three of the eight marks set down, and the button that copies the link, are below the fold; and the little menu on a held mark is set in type too small to read.
- **The compass's N** on the close-ups, at 3.6 and 3.2 to 1, and Lake Faramkhu and Zaaza on seed 61, at 4.3 and 4.4: faint, and not fixed.
- **The stamps** are flatter than the ground they stand on. They show the idea, not the finish. The eight marks, their names and the numbers of them are made up.
- **Where the marks are kept**: the room says "in this sheet's link", which is one answer of three.
- **Snow, season and sea** are colours chosen by eye.

## The designer's own ideas, not asked for

The limner's sea; the storybook; the seasons; the great dark rose worn into the water; the sea's name on a curve; gold lettering for the reader's hand and cream for the world's; "by two hands" on the margin and the red line in the title; the button that lifts every mark to show the bare world.

## How to run it again

From a tree at the sha above, with this code in `out/1611/`: `node out/1611/mock/build.ts`, `node out/1611/mock/arms.ts`, `node out/1611/mock/print.ts`, `node out/1611/mock/build-more.ts`, then `node scripts/design/shoot.ts <this folder>/shots.json --site <main checkout>` and the same for `shots-more.json`. The rooms: `npm run build`, `node out/1611/mock/rooms.ts`, then the camera on `out/1611/room-shots.json` with `--site out/1611/room-site`. Each measurement's printout is in `data/`. The libraries' own files are left out of the copied code: each folder under `lib-spike/` keeps its `package.json` to install from.
