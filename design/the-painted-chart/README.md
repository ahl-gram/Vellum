# The painted chart

The first design round for Epic Issue #1611: a fifth way to dress a chart, painted in full colour, with the land, the sea and the mountains as a picture and the names, borders and roads laid over it as today. The round drew four looks: the bright sea and the deep sea on four real worlds, and the limned sea and the storybook on chart 42 alone. It also drew two close-ups, three ways of making the paint, three seasons, and one concept each of a room and an Explorer panel where a reader sets things down by hand. Alex sat with its stills on 2026-12-26 and gave twelve rulings. They are below, with what he has not ruled.

- **Drawn:** by `vellum-designer` on 2026-12-26, from a tree detached at `51485fbe`. Every world is the engine's own at that commit, and the chart number is the seed. The paint, the town marks and the things a hand sets down are the round's own drawing.
- **Plate-read:** by `vellum-plate-reader` on 2026-12-26, before the sitting, at `bcded751` (the rooms from the round's own built copy at `51485fbe`). It is in `plate-read/`. That folder holds figures and pictures and no written findings, so the findings are written out below.
- **Ruled:** by Alex on 2026-12-26. The twelve rulings are Issue #1611 comment 8108066869. The same day, comment 8109121660 restated ruling 9 and confirmed how three points are to be read. Where the two differ, the second is right.
- **Kept:** the round as it ran, under Issue #1614, but for the six files named next. What is not kept is below.

Nothing here is edited to match a ruling or a build, as the fidelity rule says (`handbook/specs/conventions.md`). Six files are not quite as they were. Five have had lines cut: `notes.md`, `mock/build.ts`, `mock/hand.ts`, `shots-more.json` and `shots-more-result.json`. The sixth, `measure/own-encoder/page-cost.ts`, ran as cost.ts: it has a new name and not a word changed, because `handbook/specs/engine-invariants.md` calls another script by that name alone, and a repository test asks that such a name be the only one (Alex, 2026-12-26, Issue #1614 comment 8110130413).

The notes, the code and the shot lists name the round's delivery folders in the main checkout, which are gitignored. Read a path they give like this:

| in the round's own files | here |
|---|---|
| out/1611/ | this directory |
| out/1611-plates/ | `plate-read/` |
| out/1611-breakdown/measure/ | `measure/` |

Some paths do not come out that way:

- `notes.md` gives mock/sweep.ts and mock/sweep-closeups.ts. Here both stand at the top, as `sweep.ts` and `sweep-closeups.ts`.
- `measure/own-encoder/measure.ts` and `measure/own-encoder/page-cost.ts` call the folder they are in out/1611/own-encoder/, and the second still calls itself cost.ts.
- Some of what they name is not here: what "What is not kept" lists, below, and what a script wrote for itself as it ran, such as the folders bench/, dense/ and data/px/.

## What is in the archive

- **`notes.md`**: the designer's notes as they stood when the round was put to Alex: what to look at first, which file answers which question, why these four worlds, the libraries measured, what a builder must be faithful to, what was not ruled that day, the designer's own ideas, and how to run it again. Its list of what is not ruled was written before the sitting. The one below is up to date.
- **`charts/`**: every sheet as SVG. `42-*` is the Isle of Rahai in each look (`charts/42-bright.svg`, `charts/42-deep.svg`, `charts/42-limned.svg`, `charts/42-storybook.svg`), in the two seasons besides the high summer of the looks (`charts/42-autumn.svg`, `charts/42-winter.svg`), in the two climates the Explorer already offers (`charts/42-tropical.svg`, `charts/42-polar.svg`), with the paint made each way, and with eight things set down on it (`charts/42-hand.svg`). `61-*`, `47-*` and `34-*` are the other three worlds, `34-close-deep` and `61-close-bright` the two close-ups, `today-*` today's own sheets of the same places, and `charts/stamps.svg` the ten things a hand may set down.
- **`stills/`**: the designer's own pictures. The contact sheets are `stills/sheet-*.png`; the single charts (`stills/42-*.png`, `stills/61-*.png`, `stills/47-*.png`, `stills/34-*.png`) are at full size, 1,500 dots wide; `stills/crop-*.png` are at twice the size; `stills/concept-*.png` and `stills/today-*.png` are the two concept rooms, today's rooms and today's two town plates; and `stills/preview-cards.png` is the card a shared link shows, in four arms.
- **`sheets/`**: the pages the contact sheets, the single charts, the crops and the town plates were shot from. The rooms were shot from a built copy of the site, and the preview cards come from `mock/print.ts`. `sheets/plate.html` and `sheets/inline.html` show one chart each, named after the `#` in the address.
- **`mock/`**: the painter and the rest of the round's code. `mock/paint.ts`, `mock/plane.ts`, `mock/stamps.ts` and `mock/exact.ts` are the paint, `mock/looks.ts` and `mock/seasons.ts` its colours, `mock/sheet.ts` and `mock/marks.ts` the sheet around it, `mock/hand.ts` the reader's hand, `mock/rooms.ts` the two concept rooms, and `mock/build.ts` most of the charts and most of the pages. The rest are measurements, first trials and what the others lean on.
- **`data/`**: what each measurement printed: the ways of making the paint (`data/arms.txt`, `data/encoders.txt`, `data/webp-builds.txt`), dragging and zooming (`data/pan-zoom.txt`), the same bytes in Node and in Chromium (`data/parity.txt`), the paint code against the house's exact-arithmetic rule (`data/byte-lint.txt`), the names against the bare paint (`data/legible.txt`), print, posters and the card (`data/print.txt`), where mountains and trees stand (`data/seats.txt`), the hand's cost in a link (`data/hand-link.txt`) and what each library weighs (`data/libraries.txt`).
- **`lib-spike/`**: what was measured of the five libraries: each one's `package.json`, the few lines that call it, and `lib-spike/measure-bundles.ts`.
- **`sweep.json`** and **`sweep-closeups.json`**, each with its script: how the four worlds and the two close-ups were chosen.
- **`shots.json`**, **`shots-more.json`** and **`room-shots.json`**, each with its result file: the shot lists.
- **`plate-read/`**: `plate-read/notes.md`, the reader's list of its files; `plate-read/data/`, the figures; `plate-read/probe/`, the scripts that took them; and `plate-read/stills/`, its own pictures.
- **`measure/`**: what the designer measured for the epic's breakdown, which the later subs quote: the trial of an encoder of our own (`measure/own-encoder/`), panels over places (`measure/panels.jsonl`), mountains the sheet has no room for (`measure/mountains.jsonl`), sea names over land (`measure/sea-names.jsonl`), the plate reader's figures at one more width (`measure/letters-1612.json`), and how much strong colour a town plate carries today (`measure/town-colour.txt`).

## The rulings, as ruled

Each in the words of comment 8108066869, except ruling 9, which is in the words of comment 8109121660. **Contract** is settled once and built to. **Feel** is held until he has used it and ruled again. Where a ruling runs on, the table quotes its opening and the comment holds the whole. The marking is the comment's own, confirmed by the second comment.

The comment names no stills. The last column gives the ones the round's notes name for each question (`notes.md`, Which file answers which question). Which of them he had open for each answer is not recorded.

| ruling | as ruled | kind | the round's stills for it |
|---|---|---|---|
| 1 | "**What it is (D1): a fifth style**, beside antique, topographic, ink and nautical, replacing none." | contract | the six-picture sheet of chart 42, not kept, below; `stills/sheet-small.png`; as a room of its own, `stills/concept-room.png` |
| 2 | "**Linux is measured in Sub 1**, in its own pull requests, and nowhere before." | contract | words alone |
| 3 | "**How the paint is made (D3): baked into the sheet**, as a picture the engine makes." | contract | `stills/sheet-three-ways.png`, `stills/preview-cards.png` |
| 4 | "**What makes the picture file (D8), in his words: "Write our own encoder, with jpeg-js handed in as a fallback."**" | contract | the table of libraries in `notes.md` |
| 5 | "**Which looks (D4): the bright sea and the deep sea, now.** The limned sea goes back to the second round to be drawn again with stronger lettering, is shown to him again, and is dropped if its names still cannot be read." | feel; looked at again at Sub 9, once the painted chart has been used | the six-picture sheet of chart 42, not kept, below; `stills/sheet-world-61.png`, `stills/sheet-world-47.png`, `stills/sheet-world-34.png`; `stills/42-bright.png`, `stills/42-deep.png`, `stills/42-limned.png`, `stills/42-storybook.png`; the crops |
| 6 | "**Which scales (D5): the world, the close-up and the town.**" The comment goes on: "A town opened from a painted chart will be a painted one, by a design round and a build of its own." | contract; the town's look is feel once it is drawn, and is looked at again at Sub 15 | `stills/sheet-close-up.png`, `stills/34-close-deep.png`, `stills/61-close-bright.png`, `stills/crop-34-close-deep.png`, `stills/crop-61-close-bright.png`; no town was painted in this round |
| 7 | "**How far the reader's hand goes (D6): sea and season, yes; things set down by hand, yes; asking for mountains, yes, in this epic. Reshaping the land, no, not in this epic.**" | contract | `stills/sheet-dress-choices.png`, `stills/42-hand.png`, `stills/crop-42-hand.png`, `stills/sheet-stamps.png` |
| 8 | "**Where a reader's marks are kept: in the chart's link, and in a file later.**" | contract | words alone |
| 9 | "**The room for the reader's hand goes wherever the round of Issue #1351 places it.**" | feel; looked at again at Sub 15 | `stills/concept-room.png` against `stills/concept-explorer.png`; the same two on a small screen, `stills/concept-room-1024.png` and `stills/concept-explorer-1024.png`; today's rooms beside them |
| 10 | "**Its name (D2): Painted.** It is printed on every sheet and is part of every link." | contract | words alone; the margin of every painted sheet reads PAINTED |
| 11 | "**When: now, in a phase of its own** on the roadmap board" | contract | words alone |
| 12 | "**What is filed: this comment, the phase, and Subs 0 to 3.**" | contract | words alone |

Two of the rulings stand in the specs, since PR #1622. Ruling 1 is in `handbook/specs/chart-dress.md`, in the paragraph that opens "Ask of a new dress which one it replaces; the answer may be none." Ruling 11 is in `handbook/specs/rulebook.md` (Scheduling rules), in the line that opens "Issue #1611 (The Painted Chart) has its slot".

Two points the second comment settles, because a builder needs them. One encoder ships: ours is written first, and jpeg-js is taken only if ours fails at Sub 1 (Issue #1615). And antique and painted are both drawn again as the Glass goes down, while topographic, ink and nautical stay magnified.

**Ruling 9 changed what two stills show.** `stills/concept-room.png` and `stills/concept-room-1024.png` have the room's name in the site's top line. That was the first form of the ruling, and it no longer stands.

## What is not ruled

Nothing in this list may be built from these stills as if it were settled. Each entry names the sub that has the question, or says that none has it on record. Subs 0 to 3 are filed; Sub 2 is Issue #1616, and the item numbers are its own. The later subs are drafted and listed in Issue #1611 comment 8108066869. Two entries of the designer's own list are gone from this one because they were ruled at the sitting: the name (ruling 10) and where a reader's marks are kept (ruling 8).

- **The limned sea.** Not ruled in. Sub 2 draws it again, on an archipelago and a polar land too (items 7 and 11).
- **Which of the two seas comes first**, when a link names none. Sub 2, item 12.
- **The storybook look.** Drawn, in flat shapes with no picture under them, and not picked. No sub takes it up.
- **The town marks.** The small painted castles and houses are stand-ins, larger than the room the engine keeps for them. Sub 2, item 1, read with Issue #1130.
- **The key.** Not drawn on any painted sheet. Sub 2, item 2.
- **The words in the frame.** The name Painted is ruled. How PAINTED is set in the margin is a stand-in. Sub 2, item 3.
- **What paint does under a theme**, such as rainfall. Sub 2, item 4.
- **What the Wayfarer's Ribbon wears** when it is opened from a painted chart. Sub 2, item 5.
- **What a reader sees while the paint is made.** Sub 2, item 6. **How the chart arrives.** Sub 2, item 10.
- **The strength of the lettering's edge.** Too weak as drawn, below. With it go the sea beast's name, the small words on the title and scale panels, Lake Faramkhu and Zaaza on chart 61 (4.3 and 4.4 to 1), and every name over midwinter's snow. Sub 2, item 7.
- **The compass's N on the two close-ups**, at 3.2 and 3.6 to 1 (`data/legible.txt`). Faint, and not fixed. No sub has it on record.
- **Panels over places.** The panels are solid here and hide what is under them, below. Sub 2, item 8.
- **By eye:** how large things stand on a close-up (2.6 times the world sheet), the lone trees the painter adds in open country, and the weight of the paint (one and a half times the sheet's size, JPEG at quality 80). Sub 2, item 9.
- **How soft the paint goes in close**, below. Its weight is Sub 2's, item 9, and the close-up that is painted again is Sub 8's.
- **Where the sea's name stands on a close-up**, below. Issue #1619.
- **The colours of the seasons and of the snow.** That a reader picks the season is ruled, and Sub 6 builds the picker. These colours were chosen by eye, and no sub has them on record as a question.
- **The storybook and the seasons on other worlds.** They are drawn on chart 42 alone. No sub has it on record.
- **Dragging and zooming in the Explorer.** They were traced on a bare page holding the chart (`data/pan-zoom.txt`). No sub has it on record; Sub 5 is the one that puts the painted chart in the Explorer.
- **The things a hand sets down.** The ten stamps are flatter than the ground they stand on, and show the idea and not the finish. The eight set down on chart 42, their names and their number are made up. Sub 11, which also asks what becomes of a reader's marks when a new chart is rolled.
- **Both concept rooms, and every word in them**: "The Limner's Room", "The Paintbox", "The Case", "The Second Hand" and the rest. That there will be a room is ruled, and nothing about how it looks or how it fits a small screen, below. Sub 11 draws it, Issue #1351 places it and Sub 13 builds it.
- **What a saved sheet remembers of how it was dressed.** Not drawn. Sub 12.
- **The card a shared link shows**, which cuts off the chart's title, below. Sub 7.
- **Whether a painted chart 42 joins the committed charts.** Sub 10, after Subs 1 and 9.
- **The trial encoder** (`measure/own-encoder/`) is a trial and not the build. Sub 1 (Issue #1615).

## What the plate reader found

A ruled still is a ruling on the look and not on these. Each was read off the round's own sheets and rooms. The figures are in `plate-read/data/` unless another file is named, and where a picture shows the thing, it is named.

- **Names lie across town marks.** On chart 42 "The Waters of Lalo" crosses the capital's castle with a fifth of its ink (`plate-read/stills/1x1-42-bright-capital-overlap.png`), and "River Noa" crosses a town with about an eighth (`plate-read/data/letters.json`). On today's antique sheet each barely touches.
- **A town is lost whole.** On the close-up in the deep sea (`stills/34-close-deep.png`) the title panel covers the town of Gor, mark and name, and the scale bar covers about half of Tatgan's mark (`plate-read/stills/1x1-34-southwest.png`). Today's sheet shows the town faintly through its panel (`plate-read/stills/1x1-today-34-close.png`).
- **The names' edge is too weak, and weakest on the limned sea.** The names on the map of chart 42 that read under 4.5 to 1 against what lies close round the letter, of 42. How far out each row was read is in dots of that row's own width:

  | | read at | today's antique | bright | deep | limned | storybook |
  |---|---|---|---|---|---|---|
  | full size, 1,500 dots wide | 1 to 2 dots | 26 | 9 | 0 | 31 | 8 |
  | in the Explorer, double-density screen, 1,612 | 1 to 2 dots | 23 | 3 | 0 | 26 | 2 |
  | in the Explorer, ordinary screen, 806 | 1 dot | 41 | 27 | 13 | 40 | 26 |
  | twice the size, 3,000 | 2 to 4 dots | 15 | 9 | 0 | 10 | 5 |

  Of the four looks the limned sea has the most names under it at every width, and every one of its river names is under it at all four (`plate-read/stills/3x-crop-42-limned-rivers.png`). The 1,612 row is the designer's, taken with the reader's own script (`measure/letters-1612.json`).
- **The paint goes soft before the letters do.** At four times the size an edge in the paint is 5 to 8 dots wide, and a letter's is 1.65 (`plate-read/stills/zoom-4x-coast-and-mountain.png`; `measure/softness-again.ts` reads it from the stills). The answer in the sitting's comment is a close-up that is painted again, Sub 8.
- **The sea's name lies mostly on land** on the close-up in the deep sea: "The Sea of Lait", 79% of it (`plate-read/stills/1x1-34-sea-name.png`). It stands where today's sheet puts it, and is Issue #1619.
- **The rooms on a small screen, 1,024 by 768.** The panel's rule strikes through the room names in the top line, as it does in today's Writing Room (`plate-read/stills/crop-strip-concept-room-1024.png`, `plate-read/stills/crop-strip-today-writing-room-1024.png`). In the concept room three of the eight things set down, and the button that copies the link, are below the fold (`stills/concept-room-1024.png`). `notes.md` adds that the little menu on a held mark is set in type too small to read.
- **The card a shared link shows cuts off the chart's own title** in every look, today's included (`plate-read/stills/card-*.png`).

Its other pictures: `plate-read/stills/glance-*.png` are today's antique and the four looks at 734, 435, 363 and 120 dots wide; `plate-read/stills/zoom-*.png` a coast, a mountain and a name at one, two and four times, as the sheet shows them and as the paint alone; `plate-read/stills/1x1-*.png` places on the sheets, some of them enlarged, and today's two close-ups whole; `plate-read/stills/sheet-*.png` eight sheets at the width the Explorer shows them, with today's at full size too; and `plate-read/stills/room-*.png` two rooms the round's own stills do not show that way: today's Writing Room on a large screen, and the concept Explorer on a small one with its panel not yet scrolled.

## What is not kept

Of what the round's files name, these are not here:

- **The six-picture sheet of chart 42** (stills/sheet-world-42.png and its page, sheets/world-42.html): today's antique and topographic sheets with the four looks under them (Alex, 2026-12-26, Issue #1614 comment 8110101603). Every picture on it is here: the four looks at full size in `stills/`, today's two as `charts/today-42-antique.svg` and `charts/today-42-topographic.svg`, and all but the topographic side by side on `stills/sheet-small.png`. The committed charts of seed 42 are not those two drawings, since they carry the key.
- **One script, mock/build-more.ts.** It drew `sheets/three-ways.html` and put `stills/preview-cards.png` in its place, so no script here writes that page again.
- **The libraries' own files.** Nothing installed is here, nor the lock files that pin it, nor room-site/, the built copy of the site that the concept rooms were shot from, which carries the libraries the site ships. The versions are in `notes.md`.
- **Thirteen pictures, for size.** They are the plate reader's own shots of seven sheets and six rooms that `stills/` already holds at the same size (its sheet-<chart>-1x1.png and most of its room-*.png). They are the same drawings: at most 2 dots in 100 differ by more than a trace. The round's notes name none of them for a question. Alex ruled this size (2026-12-26, Issue #1614 comment 8110116446).
- **The breakdown's working papers** under out/1611-breakdown/, but for its measurements. The subs they drafted are in Issue #1611 comment 8108066869, and Subs 0 to 3 are filed (Issues #1614 to #1617).

The archive is 173 MB on disk, 262 files beside this one.

## Opening it, and running it again

Serve the root of a clone and open a page under `sheets/`. Every link in those pages leads to a file here or to the house faces in `design/kit/`, so each shows its pictures.

The code is kept as it ran and is a record first. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots. What differs from where it ran:

- `mock/`, `lib-spike/`, `measure/` and the two sweeps stand as deep as they did, so an import they write as a relative path reaches the engine of whatever checkout they stand in, which may have moved on since `51485fbe`.
- What uses a library needs it installed under `lib-spike/` first: the five files in `lib-spike/entries/`, `lib-spike/measure-bundles.ts`, `mock/encoders.ts`, `mock/webp-builds.ts`, `mock/page/paint-page.ts`, and whatever imports one of those.
- `plate-read/probe/` stands one folder deeper than it did, so its imports of `scripts/` and `src/` do not reach them, and `plate-read/probe/inline.html` looks for the charts at ../../1611/charts/.
- `measure/own-encoder/` ran as a folder beside `mock/`, so its imports reach only from there.
- Many scripts name a folder on the machine they ran on. `mock/out-root.ts` sends the charts, the pages and the rooms to the main checkout's out/1611/, and the ten scripts at the top of `measure/` read the tree, the scratch folder or the main checkout of that day. `measure/mountains.ts` and `measure/panels.ts` ran on a copy of `src/` changed by `measure/engine-copy.diff`.
- `mock/measure-frames.ts` serves files on every network interface while it runs, and does not hold a request to its own folder. Bind it to 127.0.0.1 and hold it to that folder before running it (PR #1623 comment 8110692108).
