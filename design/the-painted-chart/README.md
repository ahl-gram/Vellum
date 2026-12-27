# The painted chart

The first design round for Epic Issue #1611: a fifth way to dress a chart, painted in full colour, with the land, the sea and the mountains as a picture and the names, borders and roads laid over it as today. The round drew four looks over one painter on four real worlds, two close-ups, three ways of making the paint, three seasons, and one concept each of a room and an Explorer panel where a reader sets things down by hand. Alex sat with its stills on 2026-12-26 and gave twelve rulings. They are below, with what he has not ruled.

- **Drawn:** by `vellum-designer` on 2026-12-26, from a tree detached at `51485fbe`. Every world is the engine's own at that commit, and the chart number is the seed. The paint, the town marks and the things a hand sets down are the round's own drawing.
- **Plate-read:** by `vellum-plate-reader` on 2026-12-26, before the sitting, at `bcded751` (the rooms from the round's own built copy at `51485fbe`). It is in `plate-read/`. That folder holds figures and pictures and no written findings, so the findings are written out below.
- **Ruled:** by Alex on 2026-12-26. The twelve rulings are Issue #1611 comment 8108066869. The same day, comment 8109121660 restated ruling 9 and confirmed how three points are to be read. Where the two differ, the second is right.
- **Kept:** the round as it ran, under Issue #1614. What is left out, and why, is below.

Everything here is the round as it ran, and nothing is edited to match a ruling or a build, as the fidelity rule says (`handbook/specs/conventions.md`). There are two exceptions. `shots-more.json` and `shots-more-result.json` have each lost one row, the one for the town comparison that is left out. And `measure/own-encoder/page-cost.ts` ran as cost.ts: it has a new name and not a word changed, because `handbook/specs/engine-invariants.md` calls another script by that name alone, and a repository test asks that such a name be the only one (Alex, 2026-12-26, Issue #1614 comment 8110130413).

The notes, the code and the shot lists name the round's delivery folders in the main checkout, which are gitignored. Each path they give names the same file here:

| in the round's own files | here |
|---|---|
| out/1611/ | this directory |
| out/1611-plates/ | `plate-read/` |
| out/1611-breakdown/measure/ | `measure/` |

## What is in the archive

- **`notes.md`**: the designer's notes as they stood when the round was put to Alex: what to look at first, which file answers which question, why these four worlds, the libraries measured, what a builder must be faithful to, what was not ruled that day, and the designer's own ideas. Its list of what is not ruled was written before the sitting. The one below is up to date.
- **`charts/`**: every sheet as SVG. `42-*` is the Isle of Rahai in each look (`charts/42-bright.svg`, `charts/42-deep.svg`, `charts/42-limned.svg`, `charts/42-storybook.svg`), each season (`charts/42-autumn.svg`, `charts/42-winter.svg`), the two climates the Explorer already offers (`charts/42-tropical.svg`, `charts/42-polar.svg`), each way of making the paint, and with eight things set down on it (`charts/42-hand.svg`). `61-*`, `47-*` and `34-*` are the other three worlds, `34-close-deep` and `61-close-bright` the two close-ups, `today-*` today's own sheets of the same places, and `charts/stamps.svg` the ten things a hand may set down.
- **`stills/`**: the pictures the sitting was held from. The contact sheets are `stills/sheet-*.png`; the single charts (`stills/42-*.png`, `stills/61-*.png`, `stills/47-*.png`, `stills/34-*.png`) are at full size, 1,500 dots wide; `stills/crop-*.png` are at twice the size; `stills/concept-*.png` and `stills/today-*.png` are the two concept rooms, today's rooms and today's two town plates; and `stills/preview-cards.png` is the card a shared link shows, in four arms.
- **`sheets/`**: the pages those stills were shot from. `sheets/plate.html` and `sheets/inline.html` show one chart each, named after the `#` in the address.
- **`mock/`**: the painter and the rest of the round's code. `mock/paint.ts`, `mock/plane.ts`, `mock/stamps.ts` and `mock/exact.ts` are the paint, `mock/looks.ts` and `mock/seasons.ts` its colours, `mock/sheet.ts` and `mock/marks.ts` the sheet around it, `mock/hand.ts` the reader's hand, `mock/rooms.ts` the two concept rooms, `mock/build.ts` the charts and pages, and the rest the measurements.
- **`data/`**: what each measurement printed: the ways of making the paint (`data/arms.txt`, `data/encoders.txt`, `data/webp-builds.txt`), dragging and zooming (`data/pan-zoom.txt`), the same bytes in Node and in Chromium (`data/parity.txt`), the paint code against the house's exact-arithmetic rule (`data/byte-lint.txt`), the names against the bare paint (`data/legible.txt`), print, posters and the card (`data/print.txt`), where mountains and trees stand (`data/seats.txt`), the hand's cost in a link (`data/hand-link.txt`) and what each library weighs (`data/libraries.txt`).
- **`lib-spike/`**: what was measured of the five libraries: each one's `package.json`, the few lines that call it, and `lib-spike/measure-bundles.ts`.
- **`sweep.json`** and **`sweep-closeups.json`**, each with its script: how the four worlds and the two close-ups were chosen.
- **`shots.json`**, **`shots-more.json`** and **`room-shots.json`**, each with its result file: the shot lists.
- **`plate-read/`**: `plate-read/notes.md`, the reader's list of its files; `plate-read/data/`, the figures; `plate-read/probe/`, the scripts that took them; and `plate-read/stills/`, its own pictures.
- **`measure/`**: what the designer measured for the epic's breakdown, which the later subs quote: the trial of an encoder of our own (`measure/own-encoder/`), panels over places (`measure/panels.jsonl`), mountains the sheet has no room for (`measure/mountains.jsonl`), sea names over land (`measure/sea-names.jsonl`), the plate reader's figures at one more width (`measure/letters-1612.json`), and how much strong colour a town plate carries today (`measure/town-colour.txt`).

## The rulings, as ruled

Each in the words of comment 8108066869, except ruling 9, which is in the words of comment 8109121660. **Contract** is settled once and built to. **Feel** is held until he has used it and ruled again. Where a ruling runs on, the table quotes its opening and the comment holds the whole. The marking is the comment's own, confirmed by the second comment.

The comment names no stills. The last column gives the ones the round's notes named for each question (`notes.md`, Which file answers which question), which is what the sitting was put with. Which of them he had open for each answer is not recorded.

| ruling | as ruled | kind | the round's stills for it |
|---|---|---|---|
| 1 | "**What it is (D1): a fifth style**, beside antique, topographic, ink and nautical, replacing none." | contract | the six-picture sheet of chart 42, left out, below; `stills/sheet-small.png`; as a room of its own, `stills/concept-room.png` |
| 2 | "**Linux is measured in Sub 1**, in its own pull requests, and nowhere before." | contract | words alone |
| 3 | "**How the paint is made (D3): baked into the sheet**, as a picture the engine makes." | contract | `stills/sheet-three-ways.png`, `stills/preview-cards.png` |
| 4 | "**What makes the picture file (D8), in his words: "Write our own encoder, with jpeg-js handed in as a fallback."**" | contract | the table of libraries in `notes.md` |
| 5 | "**Which looks (D4): the bright sea and the deep sea, now.** The limned sea goes back to the second round to be drawn again with stronger lettering, is shown to him again, and is dropped if its names still cannot be read." | feel; looked at again at Sub 9, once the painted chart has been used | the six-picture sheet of chart 42, left out, below; `stills/sheet-world-61.png`, `stills/sheet-world-47.png`, `stills/sheet-world-34.png`; `stills/42-bright.png`, `stills/42-deep.png`, `stills/42-limned.png`, `stills/42-storybook.png`; the crops |
| 6 | "**Which scales (D5): the world, the close-up and the town.**" The comment goes on: "A town opened from a painted chart will be a painted one, by a design round and a build of its own." | contract; the town's look is feel once it is drawn, and is looked at again at Sub 15 | `stills/sheet-close-up.png`, `stills/34-close-deep.png`, `stills/61-close-bright.png`, `stills/crop-34-close-deep.png`, `stills/crop-61-close-bright.png`; the town from a comparison sheet that is left out, below |
| 7 | "**How far the reader's hand goes (D6): sea and season, yes; things set down by hand, yes; asking for mountains, yes, in this epic. Reshaping the land, no, not in this epic.**" | contract | `stills/sheet-dress-choices.png`, `stills/42-hand.png`, `stills/crop-42-hand.png`, `stills/sheet-stamps.png` |
| 8 | "**Where a reader's marks are kept: in the chart's link, and in a file later.**" | contract | words alone |
| 9 | "**The room for the reader's hand goes wherever the round of Issue #1351 places it.**" | feel; looked at again at Sub 15 | `stills/concept-room.png` against `stills/concept-explorer.png`; the same two on a small screen, `stills/concept-room-1024.png` and `stills/concept-explorer-1024.png`; today's rooms beside them |
| 10 | "**Its name (D2): Painted.** It is printed on every sheet and is part of every link." | contract | words alone; the margin of every painted sheet reads PAINTED |
| 11 | "**When: now, in a phase of its own** on the roadmap board" | contract | words alone |
| 12 | "**What is filed: this comment, the phase, and Subs 0 to 3.**" | contract | words alone |

Two of the rulings stand in the specs, since PR #1622. Ruling 1 is in `handbook/specs/chart-dress.md`, in the paragraph that opens "Ask of a new dress which one it replaces; the answer may be none." Ruling 11 is in `handbook/specs/rulebook.md` (Scheduling rules), in the line that opens "Issue #1611 (The Painted Chart) has its slot".

Two points the second comment settles, because a builder needs them. One encoder ships: ours is written first, and jpeg-js is taken only if ours fails at Sub 1 (Issue #1615). And antique and painted are both drawn again as the Glass goes down, while topographic, ink and nautical stay magnified.

**Ruling 9 changed what a still shows.** `stills/concept-room.png` has the room's name in the site's top line. That was the first form of the ruling, and it no longer stands.

## What is not ruled

Nothing in this list may be built from these stills as if it were settled. Where a sub has the question, it is named.

- **The limned sea.** Not ruled in. It goes back to the second round (Sub 2, Issue #1616).
- **The storybook look.** Drawn and not picked.
- **Which of the two seas comes first**, when a link names none. Sub 2.
- **The town marks.** The small painted castles and houses are stand-ins, larger than the room the engine keeps for them. Sub 2, read with Issue #1130.
- **The key.** Not drawn on any painted sheet. Sub 2.
- **The words in the frame.** The name Painted is ruled. How PAINTED is set in the margin is a stand-in. Sub 2.
- **The strength of the lettering's edge.** Too weak as drawn, below. Sub 2.
- **Panels over places.** The panels are solid here and hide what is under them, below. Sub 2.
- **What paint does under a theme**, such as rainfall; **what the Wayfarer's Ribbon wears** when it is opened from a painted chart; **what a reader sees while the paint is made, and how the chart arrives.** Sub 2.
- **By eye:** how large things stand on a close-up (2.6 times the world sheet), the lone trees the painter adds in open country, and the weight of the paint (one and a half times the sheet's size, JPEG at quality 80). Sub 2.
- **The colours of the seasons and of the snow.** That a reader picks the season is ruled. These colours were chosen by eye.
- **The looks on other worlds.** The limned sea, the storybook and the seasons are drawn on seed 42 alone.
- **The things a hand sets down.** The ten stamps, the eight set down on chart 42, their names and their number are made up. They are a sub of their own, not yet filed.
- **Both concept rooms, and every word in them**: "The Limner's Room", "The Paintbox", "The Case", "The Second Hand" and the rest. That there will be a room is ruled, and nothing about how it looks.
- **The card a shared link shows**, and **whether a painted seed 42 joins the committed charts.**
- **The trial encoder** (`measure/own-encoder/`) is a trial. No ruling was made from it.

## What the plate reader found

A ruled still is a ruling on the look and not on these. Each was read off the round's own sheets and rooms. The figures are in `plate-read/data/`, and where a picture shows the thing, it is named.

- **Names lie across town marks.** On seed 42 "The Waters of Lalo" crosses the capital's castle with a fifth of its ink (`plate-read/stills/1x1-42-bright-capital-overlap.png`), and "River Noa" crosses a town with about an eighth (`plate-read/data/letters.json`). On today's antique sheet each barely touches.
- **A town is lost whole.** On the close-up in the deep sea (`stills/34-close-deep.png`) the title panel covers the town of Gor, mark and name, and the scale bar covers about half of Tatgan's mark (`plate-read/stills/1x1-34-southwest.png`). Today's sheet shows the town faintly through its panel (`plate-read/stills/1x1-today-34-close.png`).
- **The names' edge is too weak, and the limned sea's names are the faintest.** The names on the map of seed 42 that read under 4.5 to 1 against what lies one to two dots from the letter, of 42:

  | | today's antique | bright | deep | limned | storybook |
  |---|---|---|---|---|---|
  | full size, 1,500 dots wide | 26 | 9 | 0 | 31 | 8 |
  | in the Explorer, double-density screen, 1,612 | 23 | 3 | 0 | 26 | 2 |
  | in the Explorer, ordinary screen, 806 | 41 | 27 | 13 | 40 | 26 |
  | twice the size, 3,000 | 15 | 9 | 0 | 10 | 5 |

  The limned sea's river names are the worst (`plate-read/stills/3x-crop-42-limned-rivers.png`). The 1,612 row is the designer's, taken with the reader's own script (`measure/letters-1612.json`).
- **The paint goes soft before the letters do.** At four times the size an edge in the paint is 5 to 8 dots wide, and a letter's is 1.65 (`plate-read/stills/zoom-4x-coast-and-mountain.png`).
- **The sea's name lies mostly on land** on the same close-up: "The Sea of Lait", 79% of it (`plate-read/stills/1x1-34-sea-name.png`). It stands where today's sheet puts it, and is Issue #1619.
- **The rooms on a small screen, 1,024 by 768.** The panel's rule strikes through the room names in the top line, as it does in today's Writing Room (`plate-read/stills/crop-strip-concept-room-1024.png`, `plate-read/stills/crop-strip-today-writing-room-1024.png`). In the concept room three of the eight things set down, and the button that copies the link, are below the fold (`stills/concept-room-1024.png`).
- **The card a shared link shows cuts off the chart's own title** in every look, today's included (`plate-read/stills/card-*.png`).

Its other pictures: `plate-read/stills/glance-*.png` are the looks at the size of a card and smaller; `plate-read/stills/zoom-*.png` the paint at one, two and four times; `plate-read/stills/1x1-*.png` places at full size; `plate-read/stills/sheet-*.png` each sheet at the width the Explorer shows it, with today's at full size too; and `plate-read/stills/room-*.png` two rooms the round's own stills do not show that way: today's Writing Room on a large screen, and the concept Explorer on a small one with its panel not yet scrolled.

## What the archive leaves out, on purpose

- **Other people's maps, and everything that shows or reads them.** The round looked at five maps made by others on https://inkarnate.com/. They are other people's work, all rights reserved. The round found no page of its own for any of the five, so the site is the only link there is. The round took from them the kind of picture and no part of one; Issue #1611 says so under "What we take and what we do not". Left out with them:
  - the folder they are in, out/1611/refs/, with the two files that describe them;
  - the sheet that set two of them beside today's town plates (stills/sheet-town-gap.png), its page (sheets/town-gap.html), its figures (data/town-gap.txt), the script that read them (mock/town-gap.ts), and its row in the two shot files. The town half of ruling 6 was put with that sheet. Our own figures from it are kept, in `measure/town-colour.txt`;
  - the script that drew that sheet, mock/build-more.ts. It also drew `sheets/three-ways.html` and copied `stills/preview-cards.png` into place, which are both kept. No script here writes that page again;
  - the round's own page (index.html), and four files of the plate read that show it or open it (index.html, stills/index-1440-top.png, probe/page.ts and probe/idx2.ts).
- **The six-picture sheet of chart 42** (stills/sheet-world-42.png and its page, sheets/world-42.html): today's antique and topographic sheets with the four looks under them. Two of its captions say which of those maps a look was drawn after. Alex ruled that it stays out (2026-12-26, Issue #1614 comment 8110101603). Every picture on it is here: the four looks at full size in `stills/`, today's two as `charts/today-42-antique.svg` and `charts/today-42-topographic.svg`, and all but the topographic side by side on `stills/sheet-small.png`. The committed charts of seed 42 are not those two drawings, since they carry the key. The two captions are still in `mock/build.ts`, which draws every other sheet but one, and `shots.json`, `shots-result.json` and `notes.md` still name the sheet.
- **The libraries' own files.** Nothing installed is here, nor the lock files that pin it, nor room-site/, the built copy of the site that the concept rooms were shot from, which carries the libraries the site ships. The versions are in `notes.md`.
- **Thirteen pictures, for size.** They are the plate reader's own shots of seven sheets and six rooms that `stills/` already holds at the same size (its sheet-<chart>-1x1.png and most of its room-*.png). They are the same drawings: at most 2 dots in 100 differ by more than a trace. The round's notes name none of them for a question. Alex ruled this size (2026-12-26, Issue #1614 comment 8110116446).
- **The breakdown's working papers** under out/1611-breakdown/, but for its measurements. The subs are filed as issues, and the two scripts that checked and copied the drafts (measure/check-drafts.ts, measure/make-ready.ts) measured nothing.

The archive is 173 MB on disk, 262 files beside this one. The three folders it was copied from were 262 MB, 53 MB of that the built copy of the site.

## Opening it, and running it again

Serve the root of a clone and open a page under `sheets/`. Every link in those pages leads to a file here or to the house faces in `design/kit/`, so each shows its pictures.

The code is kept as it ran and is a record first. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots. Four things differ from where it ran:

- `mock/`, `lib-spike/`, `measure/` and the two sweeps stand as deep as they did, so their imports reach the engine of whatever checkout they stand in, which may have moved on since `51485fbe`. Four files also need a library installed under `lib-spike/` first (`mock/encoders.ts`, `mock/webp-builds.ts`, `mock/page/paint-page.ts` and `lib-spike/measure-bundles.ts`), and whatever imports those.
- `plate-read/probe/` stands one folder deeper than it did, so its imports of `scripts/` and `src/` do not reach them, and `plate-read/probe/inline.html` looks for the charts at ../../1611/charts/.
- `measure/own-encoder/` ran as a folder beside `mock/`, so its imports reach only from there.
- Most scripts name a folder on the machine they ran on: `mock/out-root.ts` sends the round's output to the main checkout's out/1611/, and most of those in `measure/` read the tree or the scratch folder of that day.
