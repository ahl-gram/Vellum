# Issue #1614 plan, second pull request, revision 1: the archive's README is put right, and this file is the pull request's only plan

Pull request PR #1623 archives The Painted Chart's first design round under `design/the-painted-chart/`: its notes, stills, charts, code and figures, the plate read of it, and the measurements the later subs quote. It is built, pushed, read once by the cold skeptic and once by the plate reader. This revision changes the README's words, cuts lines from three of the copied files, and takes the place of the plan the pull request was built from, which leaves the branch.

**What it changes against the plan it revises:**

1. The README is written again whole, from the block below. The cold review found three faults in its words, and reading the rest for faults of the same kinds found more. "What the README now says differently" lists them.
2. Three copied files have lines cut: `notes.md`, `mock/build.ts` and `mock/hand.ts`. With `shots-more.json` and `shots-more-result.json`, which each lost a row when they were copied, five files have lines cut, and the README names the five.
3. The first plan, handbook/plans/1600/1614/1614-pr2-plan.md, is deleted on the branch, and this one is committed in its place. The pull request carries one plan, this one.
4. The pull request's body follows, in the lines given below.

Nothing else moves: the other 259 copied files, `measure/own-encoder/page-cost.ts` under its new name included, stay byte for byte as the review read them.

- **Planned at:** `origin/main` `3c84e0484f7231cda97696c77ee28d812757e8f9`. Issue #1614: 8 comments shown, 0 withheld. Epic Issue #1611: 2 shown, 0 withheld. Issue #1616: 1 shown, 0 withheld. PR #1623: 1 shown, 0 withheld, no review.
- **Rulings:** Alex, 2026-12-26, four. (1) The six-picture sheet of chart 42 is not kept, https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110101603. (2) The archive keeps about 173 MB, without thirteen repeats, https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110116446. (3) The archived cost.ts takes the name `page-cost.ts`, its contents untouched, https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110130413. (4) Given in the session and relayed by the dispatching session, with no comment to link: lines are cut from the copied files, and the first plan does not land. The twelve rulings the README records are Issue #1611 comments 8108066869 and 8109121660.
- **Open decisions:** none
- **Who builds it:** the implementer of the first plan, in its own tree, on the branch `chore/1614-painted-chart-archive`. Its brief names a second file, the build notes, which holds the branch's head and three steps this plan calls by name: `cut`, `check` and `words`. It is read before anything else.
- **The dispatching session**, for the trailers and the slip: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g

## Specs

- `handbook/specs/conventions.md`, "How a design decision is made" (a ruled round is archived under `design/`, content only, in its own pull request) and "The fidelity rule" (the archive is never edited to match the site).
- `handbook/specs/development-workflow.md`, step 8 (where a plan lives and how a revision is named), step 12 (the comment that carries the calls) and step 15 (the body after the review).
- `CLAUDE.md`, Process: the attribution lines, no em-dash, and "Read an issue or a pull request only through the reader".

## What the README now says differently

The three findings of the cold review, each confirmed with a command before it was fixed:

1. **"What is not ruled" named no sub for some entries that have one, and left out part of the round's own list.** Each entry now names its sub, with Sub 2's item number where it is Sub 2's, or says that none has it on record. The items that were missing are in: the sea beast's name and the small panel words, two names on chart 61, midwinter, the compass's N, how soft the paint goes, where the sea's name stands, dragging and zooming, the finish of the stamps, the rooms on a small screen. So are two questions the sitting's comment leaves open: what becomes of a reader's marks when a new chart is rolled, and what a saved sheet remembers.
2. **The lettering table said "one to two dots from the letter" for all four rows.** The scripts read the 1,500 and 1,612 rows at 1 to 2 dots, the 806 row at 1 dot and the 3,000 row at 2 to 4 dots (`plate-read/probe/analyse.ts`, `plate-read/probe/analyse2x.ts` and `measure/letters-1612-read.ts`, the `ringOf` call that sets `edge`). The table has a column for it. No figure in it changes: all twenty were counted again from the data.
3. **Not every path resolves as the README said, and more than four files need a library.** The README now names the paths that do not come out by the table, and every file that needs a library.

Of the same kinds, found by reading the rest against the files:

- The opening said four looks on four worlds. Two are on four worlds, and two on chart 42 alone.
- `stills/` was said to be what the sitting was held from, and `sheets/` the pages those stills were shot from. The comment records no stills, the rooms were shot from a built copy of the site, and the preview cards come from `mock/print.ts`.
- `mock/` was said to hold the painter "and the rest the measurements". It also holds first trials and helpers.
- Ruling 9 changed what two stills show, not one.
- "The limned sea's names are the faintest" is true of the four looks and not of today's antique, which has more names under the line at two of the four widths. It now says which.
- Subs 0 to 3 are filed, and the rest are not.
- The pictures of the plate read were described by size alone, and some of the close crops are enlarged.
- "Most scripts name a folder" of the machine they ran on: many do.

One sentence is new and was asked for: what to change in `mock/measure-frames.ts` before anyone runs it. The script stays as it ran (PR #1623 comment 8110692108).

**Alternatives rejected:**

- *Changing the wrong sentences alone.* About half the README's paragraphs change, and one block with one sum is written and checked in one step.
- *Editing `notes.md` where its paths are off, or `mock/measure-frames.ts`.* The archive keeps what ran, and the README is where a reader is told.
- *Keeping the first plan beside this one*, as workflow step 8 asks. Ruling 4 takes it out.
- *A list of all 262 files with their sums in this plan*, as the first had. The tree holds the files, and one sum over the folder's listing, under Evidence, says they are the ones that were checked.

## Files

- **Created:** `handbook/plans/1600/1614/1614-pr2-r1-plan.md`, this file as it is in the scratchpad.
- **Deleted:** handbook/plans/1600/1614/1614-pr2-plan.md.
- **Edited:** `design/the-painted-chart/README.md`, whole, from the block below: 142 lines, sha256 `b3ad22846534ef61df5dae9fc741a793291b662d1aba57c233d63e85edb838f4`.
- **Edited**, by the build notes' `cut` step, to exactly these sums:

  | file | sha256 after |
  |---|---|
  | `design/the-painted-chart/notes.md` | `5acdc496d4fd92992bffa6f53c572d8bb97a1a7e0e5c6e678c915caf699177a1` |
  | `design/the-painted-chart/mock/build.ts` | `64c430917ac91aa5811cc8f8b5d6f7ab65de0e363a9865351ade1ecaaa9a5bdb` |
  | `design/the-painted-chart/mock/hand.ts` | `57e1619a63929bec2d3fdc4fe7aa7c453988c25eab3742b74c4aca800cfbbe10` |

- **Nothing else.** No file under `src/`, `scripts/`, `test/`, `e2e/`, `handbook/specs/` or elsewhere in `design/`.

## The README

The second block is the whole file. It is written with the command under Order of commits, never by hand, and the `check` step reads its sum from the first.

```json expect
{ "readme": "b3ad22846534ef61df5dae9fc741a793291b662d1aba57c233d63e85edb838f4" }
```

````markdown readme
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
````

## Tests, in the order they are written

None. The issue says so ("No test proves this one"), and no rule changes. So no guard is owed to `vellum-guard-prover`, no browser check is planned, and no reading of one was taken. What stands in for a test is the `check` step, which stops on the first thing that differs, and the repository's own tests, which read every tracked file.

## Order of commits

One commit, in the implementer's own tree, on the branch as it is. Nothing is pushed before `check` has printed `CHECK OK`.

1. `git fetch origin`, then `git status --short` prints nothing and `git log -1 --format=%H` prints the head the build notes name.
2. Copy this file to `handbook/plans/1600/1614/1614-pr2-r1-plan.md`, unchanged, and run `git rm handbook/plans/1600/1614/1614-pr2-plan.md`.
3. Run the `cut` step. It prints `CUT OK: 3 files`.
4. Write the README from this plan:

   ```text
   node -e 'const f=require("fs"),p=f.readFileSync("handbook/plans/1600/1614/1614-pr2-r1-plan.md","utf8"),o="\n````markdown readme\n",a=p.indexOf(o)+o.length;f.writeFileSync("design/the-painted-chart/README.md",p.slice(a,p.indexOf("\n````\n",a)+1))'
   ```

   Then `shasum -a 256 design/the-painted-chart/README.md design/the-painted-chart/notes.md design/the-painted-chart/mock/build.ts design/the-painted-chart/mock/hand.ts` prints the four sums under Files.
5. Run the `check` step. It prints:

   ```text
   pages: 60 relative links, all to files of the archive or design/kit
   README: 160 backticked paths, all there
   CHECK OK: 264 files
   ```

6. `git add handbook/plans/1600/1614/1614-pr2-r1-plan.md design/the-painted-chart/README.md design/the-painted-chart/notes.md design/the-painted-chart/mock/build.ts design/the-painted-chart/mock/hand.ts`. Then `git status --short --no-renames` prints six lines and no more: this plan added, the first plan deleted, four files modified.
7. Commit, subject `#1614 The archive's README is put right, and its plan is the revision`, no body, with these three lines and no other attribution line. This is the house's own and replaces whatever the harness supplies:

   ```text
   Drafted-By: vellum-implementer (<the model you are>)
   Agent-Harness: claude-code <the first word `claude --version` prints>
   Agent-Session: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g
   ```

8. Run `check` once more, since it reads the commit's message too. Then push.

## Rosters and doctrine

None joined. One rule is departed from: `handbook/specs/development-workflow.md` step 8 has a revision committed beside the plan it revises, never over it, and never edits a committed plan. Here the first plan is deleted, on ruling 4. The spec's wording stays, since this is one pull request's exception. `handbook/plans/1600/1614/1614-plan.md`, the first pull request's plan, is on main and is not touched. No file outside this pull request names the first plan or this directory but that one, so no pointer moves. The roadmap board is the dispatcher's.

## Evidence

Run in the implementer's tree after the commit, in this order, one at a time, while no other lane's suite is running. Quote each in the body:

1. The `check` step's lines, as above.
2. `git ls-files -s design/the-painted-chart | shasum -a 256` prints `ac3b906a054aff23516636962f8371375561269820cd64c82524567cb9b73d2d`. It is one sum over the mode, the content and the path of all 263 files.
3. `git diff --stat=200 origin/main...HEAD | tail -1` prints `264 files changed, 30778 insertions(+)`.
4. `git ls-files design/the-painted-chart | grep -cE "node_modules|package-lock|room-site"` prints `0`.
5. `du -sh design/the-painted-chart` prints `173M`.
6. `node --test test/repo/*.test.ts test/site/fonts.test.ts test/site/app-bundles.test.ts test/site/served-sources.test.ts`, every test that reads the tracked files: 876 pass, 0 fail in the planner's tree with this change in it. The whole unit suite is CI's.
7. `npm run lint` and `npm run format:check`, both exit 0. `npm run check` has nothing to read here, since `design/` and `handbook/` are outside it.
8. `git diff -U0 origin/main...HEAD -- '*.md' | grep '^+' | grep $'\xe2\x80\x94'` prints nothing.

No e2e suite is touched and none is run. CI runs every lane, since `design/` is not a folder `scripts/ci/docs-only.ts` passes unbuilt.

**No review agent runs again.** The skeptic and the plate reader have each had their one round. No page, picture or chart changes, so the plate reader's reading stands. The README's new words are read by no second reviewer, and the body says so.

## The comment on the issue, before the body is edited

One dated comment on Issue #1614, posted with `gh issue comment 1614 --body-file`: a first line reading `**Second pull request, revision 1 (2026-12-26): the calls made in it.**`, then **Calls made** below, word for word. No closing keyword beside a number in it. Run the `words` step over the file first.

## The pull request

PR #1623 stays open, with its title and `Closes #1614` as they are. Read the live body with `gh pr view 1623 --json body --jq .body > <scratchpad>/1614-pr2-body.md`, make the changes below in that file, run the `words` step over it, and send it with `gh pr edit 1623 --body-file <scratchpad>/1614-pr2-body.md`. Every other line stays as it is, the plate reader's record included. Do not put back a paragraph that is not in the live body: one that the first plan asked for was taken out on Alex's word, and it stays out.

1. The bullet that begins "a README with the twelve rulings" becomes:

   > - a README with the twelve rulings, what is not ruled and which sub has each question, what the plate reader found and what is not kept.

2. The paragraph that begins "Left out on purpose, and listed in the README:" becomes:

   > Not kept, and listed in the README: the six-picture sheet of chart 42; one script; the libraries' own files, lock files and the built copy of the site; the breakdown's working papers.

3. The paragraph that begins "Three things differ from a plain copy." becomes:

   > Three things differ from a plain copy. Five of the copied files have had lines cut: `notes.md`, `mock/build.ts`, `mock/hand.ts`, `shots-more.json` and `shots-more-result.json`. The trial encoder's `cost.ts` is archived as `measure/own-encoder/page-cost.ts`, its contents untouched. And this pull request carries its own plan, which is outside the archive's folder because workflow step 8 asks every planned pull request to carry one. It is `handbook/plans/1600/1614/1614-pr2-r1-plan.md`, the revision the README was put right from. The plan it revises was removed from the branch on Alex's word, where that step would have kept both.

4. The first bullet under Ran, with the block under it, becomes:

   > - The README is written from the plan's own block: 142 lines, sha256 `b3ad22846534ef61df5dae9fc741a793291b662d1aba57c233d63e85edb838f4`. `git ls-files -s design/the-painted-chart | shasum -a 256` prints `ac3b906a054aff23516636962f8371375561269820cd64c82524567cb9b73d2d`. The archive's own check, run again after the last commit:
   >
   >   ```
   >   pages: 60 relative links, all to files of the archive or design/kit
   >   README: 160 backticked paths, all there
   >   CHECK OK: 264 files
   >   ```

5. In the second bullet under Ran, the quoted last line becomes `264 files changed, 30778 insertions(+)`. The tally by folder stays.
6. In the unit bullet, the count becomes what Evidence 6 printed.
7. The third entry under Records becomes:

   > - vellum-pr-skeptic: relayed in chat 2026-12-26, one round at `3429e7b7`; its verdict: Blocking: no; not fixed here: none. Its three SHOULD-FIX findings were on the words of the README and are fixed here from the plan's revision, after that round, so the README's new words were checked by this session and its planner only: (1) "What is not ruled" named no sub for some entries that have one and left out some items of the round's own list; (2) the lettering table's "one to two dots from the letter" did not hold for its 806 and 3,000 rows; (3) two paths in `notes.md` did not resolve as the README said, and more files needed a library than the four it named. NITs left: none

8. Under Rulings, the first line keeps its link and gains the link of the comment above, after "and".
9. The slip's version is the one `claude --version` prints when the body is sent.

Then `gh pr view 1623 --json closingIssuesReferences` lists Issue #1614 alone, and CI runs. The merge is the dispatcher's, once the checks are green.

## Calls made

1. **The README is rewritten whole rather than patched**, because reading it against the files for faults of the kinds the review found turned up eight more. Rule: a README of an archive is what a later sub builds from, and it gets no second cold review.
2. **Each open question names its sub from the public record alone**: Issue #1611 comment 8108066869, Issue #1616's twelve items and the comment on it. Where that record is silent the README says that no sub has it. Five entries say so: the storybook, the compass's N, the colours of the seasons, the looks drawn on chart 42 alone, and dragging and zooming in the Explorer.
3. **How far each row of the lettering table was read is given in dots of that row's own width**, as the scripts count it, and no figure changes.
4. **The scripts that hold a fault or an old path stay as they ran**, and the README says what to change before running them.
5. **The first plan's list of files is not carried over.** One sum over the folder's listing stands in for it.
6. **The three cut files keep every other word**, and the README names the five files with lines cut.

## Open decisions

none

## Stop conditions

Hand back, and do not adapt, if:

- the branch's head is not the one the build notes name, or the tree is not clean before the first step;
- a step of the build notes stops, whatever it says, or a sum under Files or Evidence differs;
- `git status --short --no-renames` in step 6 lists any file but the six;
- a test under Evidence 6 is red with this change in the tree;
- a line of the live body named under The pull request does not begin as it says here;
- a sentence of the README looks wrong to you. Its words are a planner's, so they are not reworded in the build;
- Issue #1614, Epic Issue #1611 or PR #1623 has a comment past the counts above, other than a plan archive (its first line begins `Plan archive, not a ruling:`), the dispatcher's correction on Issue #1611 of how far from the letter one row of the lettering table was read, or your own.
