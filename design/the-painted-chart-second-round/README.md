# The painted chart, second round

The second design round for Epic Issue #1611, run as Issue #1616. It takes the painted chart of the first round (`design/the-painted-chart/`) and settles what a sheet of it carries: its lettering, its three seas, its town pictures and reeds, its key, its margin, where its panels stand, how its names keep off its towns, what a close-up looks like, and what a reader sees while it is painted. Alex sat with it twice, on 2026-12-30 and 2026-12-31, and gave twenty-six rulings.

- **Drawn:** by `vellum-designer` on 2026-12-30 and 2026-12-31, from a tree detached at `5956fb85`. Every world is the engine's own at that commit, and the chart number is the seed. The shipped painter paints the land and sea and the shipped encoder presses them, except where a picture says otherwise. The marks, reeds, lettering, key, panels and name placing are the round's own drawing.
- **Plate-read:** by `vellum-plate-reader` at the same commit, before each sitting: once for the first, in `first-reading/`, and twice for the second, in `second-reading/`.
- **Ruled:** by Alex. Rulings 1 to 11 are Issue #1616 comment 8238075017, and 12 to 26 are comment 8252656200. Those comments hold his words and the orchestrator's notes on them, and this file does not restate them. Where a picture and a comment differ, the comment is right.
- **Kept:** the pictures Alex ruled from and the code that draws them, with the notes, the measurements and both readings (Alex, 2026-12-31: stills and code, no pages). Every file here is as it ran. None was edited, cut or renamed. What was left out, and how to have it again, is below.

Nothing here is redrawn to match a ruling, as the fidelity rule says (`handbook/specs/conventions.md`). **So most pictures show a losing arm beside the ruled one, and some wear a choice that lost elsewhere.** Read the two tables of arms before building from any of them, and then "What a sheet wears that was not ruled". **Read "Before you run anything" before running any of the code.**

The notes and the code name the round's delivery folders in the main checkout, which are gitignored. Read a path they give like this:

| in the round's own files | here |
|---|---|
| out/1616/ | `first-sitting/` |
| out/1616-second/ | `second-sitting/` |
| out/1616-plates/ | `first-reading/` |
| out/1616-second-plates/ | `second-reading/` |

**Some of what they name is not here.** The notes, the figures and the readings are kept as they were, so they go on naming charts, frames, cuts, pages and pictures that were left out. The table under "What is left out, and why" says how to have each again.

## Which arm of each picture was ruled

Each picture is in its sitting's `stills/`, as a `.png` of the name given.

**Most of these rulings are provisional.** A ruling about a look is held until Alex has used the build (`handbook/specs/conventions.md`), and nearly all of these are about a look. The ones that are not, and so are settled, are about what is built and when: 5, 11, 15, 16, 24 and 26.

### The first sitting, `first-sitting/`

| picture | ruling | the ruled arm |
|---|---|---|
| `ask-01-lettering` | 1 | **B, Firm** |
| `ask-02-limned` | 2 | **A, In** |
| `ask-03-which-sea` | 3 | **B, Deep sea** |
| `ask-04-marks` | 4 | **A, Pictures at every size**, for painted charts. The marks in it are the first set, which ruling 12 replaces |
| `ask-05-whom` | 5 | **B, Today's maps as well.** Ruling 15 then keeps a town or village a dot on the whole map, which B does not show. Its marks are the first set, on a finished sheet whose names were not placed again |
| `ask-06-names` | 6 | **None of the three.** He gave the rule in his own words. It is drawn as `second-sitting/stills/see-01-names.png` |
| `ask-07-key` | 7 | **A, Pale vellum** |
| `ask-08-reeds` | 8 | **A, Reeds, but not these reeds.** He asked for them and the town pictures to be drawn again: ruling 12 |
| `ask-09-words` | 9 | **B, Painted, and which sea** |
| `ask-10-theme` | 10 | **A, It steps aside** |
| `ask-11-road-strip` | 11 | **Neither.** A painted strip is Issue #1633, outside this epic |

### The second sitting, `second-sitting/`

The names of the pictures and the notes number their questions 1 to 13 in the order they were drawn, which is not the numbering of the rulings.

| picture | question in the notes | ruling | the ruled arm |
|---|---|---|---|
| `ask-01a-marks-map`, `ask-01b-marks-close`, `ask-01c-marks-all`, `ask-01d-marks-explorer` | 1 | 12 | **A, Painterly**, for painted charts. B, Inked, is what today's maps get (ruling 15), so both sets are built |
| `see-01-names` | none, nothing to choose | 6 | The rule as drawn, with the panels moved off |
| `ask-02-today-names` | 2 | 14 | **A, Yes, the same rule.** Both arms draw every town and village as a picture, which ruling 15 does not |
| `ask-03a-today-maps` | 3 | 15 | **B, All, but a town or village stays a dot until you zoom in** |
| `ask-03b-today-close` | 3 | 15 | One set, the same for every arm. Its new castle is the size ruling 20 turned down |
| `ask-04a-wait-map`, `ask-04b-wait-close` | 4 | 17 | **A, The map at once, its paint after** |
| `ask-05a-arrival`, `ask-05b-arrival` | 5 | 18 | **B, The coast is inked, then the paint runs out from it** |
| `ask-06a-panels`, `ask-06b-panels-key` | 6 | 13 | **A, The panel moves off.** Ruling 26 keeps this to painted charts for now |
| `ask-06c-kro` | 6, only if panels stay | none | Not put to him. Ruling 13 moves the panels, so the question falls away |
| `ask-07-depths` | 7 | 19 | **A, In step with the towns** |
| `ask-08-castles` | 8 | 20 | **B, Half as big again** |
| `ask-09-trees` | 9 | 21 | **A, As many as now** |
| `ask-10-fineness` | 10 | 22 | **A, One and a half times the sheet** |
| `ask-11-compression` | 11 | 23 | **A, Quality 80** |
| `ask-12-half-colour` | 12 | 24 | **A, Full colour** |
| `ask-13-margin` | 13 | 25 | **A, PAINTED, LIMNED SEA** |

Rulings 16 (when today's maps get the pictures) and 26 (panels on today's maps) had no picture.

## Before you run anything

**The code writes to a folder named by its full path, and that folder is not in this archive.** `mock/out-root.ts` in each sitting names the main checkout's own `out/` on the machine that drew the round. Run as it stands, it writes over what is there. So, in this order:

1. Take a tree at `5956fb850193f0ee9bb65ef7aca8cc6a7ab61b03`, with its `node_modules`. The code imports the engine from three levels up, so it does not run from this directory.
2. Copy `first-sitting/` into that tree as `out/1616/`, and `second-sitting/` as `out/1616-second/`, each whole.
3. **In each copy's `mock/out-root.ts`, set `SITE` to that tree's own full path.** `OUT` follows from it. `PX`, which only the probes use, names a drawing tree that is gone: point it at any folder of yours.
4. For the first sitting, make its two empty folders, which its code expects to find: `mkdir out/1616/charts out/1616/sheets`.

Every command below is run from the top of that tree.

## The sheets that wear every ruling that shows on them

Each is drawn by the command beside it, into `out/1616-second/charts/`. Keep the quotes and the `$`, which ask for that name alone.

| sheet | what it is | the command |
|---|---|---|
| `42-move.svg` | painted, chart 42 whole, the deep sea | `node out/1616-second/mock/charts.ts '42-move$'` |
| `34-move.svg` | painted, chart 34 whole, the deep sea | `node out/1616-second/mock/charts.ts '34-move$'` |
| `47-move.svg` | painted, chart 47 whole, the deep sea | `node out/1616-second/mock/charts.ts '47-move$'` |
| `61-move.svg` | painted, chart 61 whole, the deep sea | `node out/1616-second/mock/charts.ts '61-move$'` |
| `119-move.svg` | painted, chart 119 whole, the deep sea | `node out/1616-second/mock/charts.ts '119-move$'` |
| `42-bright.svg` | painted, chart 42 whole, the bright sea. No place on chart 42 lies under a panel, so none had to move | `node out/1616-second/mock/charts.ts '42-bright$'` |
| `42-limned.svg` | the same, the limned sea | `node out/1616-second/mock/charts.ts '42-limned$'` |
| `34-close-move.svg` | painted, a close-up at the second depth, with no castle on it | `node out/1616-second/mock/charts.ts '34-close-move$'` |
| `42-deepest-move.svg` | painted, the deepest close-up, with no castle on it | `node out/1616-second/mock/charts.ts '42-deepest-move$'` |
| `84-antique-dots.svg` | today's map, chart 84 whole: castles in ink, a town or village still a dot | `node out/1616-second/mock/charts.ts '84-antique-dots$'` |

They still carry the stand-ins and the faults listed further down. **No close-up wears every ruling and has a castle.** A castle at the ruled size is on these two alone, whose panels stand where they do today and which have no key:

| sheet | what it is | the command |
|---|---|---|
| `depth-3-castle.svg` | painted, the third depth | `node out/1616-second/mock/charts.ts 'depth-3-castle$'` |
| `depth-5-castle.svg` | painted, the deepest | `node out/1616-second/mock/charts.ts 'depth-5-castle$'` |

The paint running out from the coast (ruling 18) and the map standing before its paint (ruling 17) are moments and not sheets. `node out/1616-second/mock/frames.ts` draws all of them, into `out/1616-second/frames/`, once `node out/1616-second/mock/charts.ts` has drawn every chart, which the twelve commands above do not: `ink-*` and `spread-*` are the ruled arrival, and `wait-lines` then `wait-painted` the ruled wait, with `close-lines` then `close-painted` for a close-up.

## What is left out, and why

The round's four folders came to 1.3 GB. The decision pages and what they load are 179 MB, as much again as the pictures Alex ruled from, and the kept code draws them all, so they were left out (Alex, 2026-12-31). The rest is what the code draws again too, or what says nothing the kept files do not. The commands are to be run in the order given, after "Before you run anything".

| what | how many, how large | to have it again |
|---|---|---|
| The second sitting's charts | 101, 152 MB | `node out/1616-second/mock/charts.ts`, then `node out/1616-second/mock/specimen.ts` for the two `marks-*` |
| Its moments of the wait and the arrival, and the page each was shot from | 28 and 28, 73 MB | `node out/1616-second/mock/frames.ts` |
| Its parts shown dot for dot | 29, 7 MB | `node out/1616-second/mock/cuts.ts`, after the charts |
| Its 22 decision pages | 22, 1 MB | `node out/1616-second/mock/ask.ts`, after the three above |
| The first sitting's charts | 94, 148 MB | `node out/1616/mock/charts.ts`, then `node out/1616/mock/specimen.ts` for the five `marks-*` |
| Its 11 decision pages, and 23 pages behind them | 34, 2 MB | `node out/1616/mock/pages.ts`, then `node out/1616/mock/ask.ts`, after the charts |
| Its pictures behind the decisions (`world-*`, `full-*`, `marks`, `key`, `limned` and the like), which its notes name under "Behind it" | 54, 270 MB | `node out/1616/mock/stills.ts`, after the pages. It shoots the eleven decision pictures again too |
| The first reading's shots of whole pages and single sheets | 49, 244 MB | shoot the pages and charts once they are drawn |
| The second reading's pages shot again | 43, 184 MB | the same. Every one was the delivered picture, dot for dot |
| Four of the second reading's pictures of faults since mended (`q6-arm-b-reprint-*`, `lost-name-*`), and four that `veiled-four.png` joins | 8, 15 MB | not drawn again: the faults are gone |
| The first reading's rerun of the names sweep | 1 | it was byte for byte `first-sitting/data/names.txt` |
| Each folder's delivery page, one page a probe writes for itself, lists of file hashes, and each sitting's one-line `tsconfig.json` | | nothing here needs them |

**This was tried from these files, after the rest was taken out.** On 2026-12-31, on the machine that drew the round, the two folders were copied out as "Before you run anything" says and the commands above were run in order at `5956fb85`. They gave back all 195 charts, all 28 moments and their pages, all 29 parts, all 56 pages, and the pictures: the first sitting's 65 and the second's 22, which `node out/1616-second/mock/stills.ts` shoots. Every one was the same file as the round's own, to the byte, and that takes in the 33 pictures kept here. The twelve commands of the two tables above were run one by one and gave the same. Another machine or another browser may set a dot differently.

## What a sheet wears that was not ruled

This is so of the pictures here and of the sheets the code draws. A name in this list is the code's own name for a sheet, and `node out/1616-second/mock/charts.ts --list` prints them all.

- **Castles.** Only `depth-3-castle.svg` and `depth-5-castle.svg` draw a castle half as big again. Every other close-up with one, painted or inked, draws it at the size that lost, `ask-01b-marks-close` and `ask-03b-today-close` among them. No inked castle was drawn at the ruled size.
- **Panels.** A painted sheet has its panels where they stand today, over places at times, unless its name ends in `-move`. The frames of `ask-04b-wait-close` have them moved off. Sheets named `-through` have the thinned panels that lost.
- **Marks.** Everything in `first-sitting/` wears the first set. In `second-sitting/`, a painted sheet ending in `-first` wears that set again, one ending in `-pen` the inked set, and the rest the painterly.
- **Names, in `first-sitting/`,** follow "look harder", which lets a name go when it finds no spot, outside `ask-06-names` itself. Ruling 6 lets none go.
- **The margin, in `first-sitting/`,** reads PAINTED alone on every sheet but those of `ask-09-words`.
- **Growth.** `depth-N-round-one.svg` is the faster pace that lost.

## What a builder is held to

`second-sitting/notes.md` has the list, under "What a builder must match, once ruled", and `first-sitting/notes.md` has the first sitting's, which still holds for the lettering, the key's rows and the paint under a theme. The keep-out boxes in the first list are replaced by `MARK_BOX` in `second-sitting/mock/places.ts`. The name rule is `layNames` in `second-sitting/mock/names.ts` with the second look in `planSheet` in `second-sitting/mock/sheet.ts`.

**What a builder must cure, not match.** The round found these in its own drawing and did not mend them:

- **A realm's name can be printed over a name that today's map shows clear.** On whole maps eight names lose a letter or two to another name. On one close-up, chart 20 at the first depth, Chuanpec cannot be read under The Empire of Pilel: `second-reading/reread/stills/overprint-chuanpec-today-standing-moved.png`. The names to test on are in `second-sitting/notes.md` under C.
- **The pale sea's margin line is too faint**: 4.2 to 1 on a plain screen, where the house's floor is 4.5.
- **The scale's figures and the key's heading are fainter still** on a plain screen, on the painted sheets in all three seas: the figures read 3.1 to 3.3 to 1 and the word KEY 3.8 to 4.3, in `second-sitting/data/letters-worlds.txt`, the rows "at 806". The chart's number in the title reads 3.5 to 3.7 on two sheets there.
- **A moved scale bar can stand too near the compass**: on chart 21 at the fifth depth and chart 24 at the third.
- **The painterly marks need small pictures with a clear ground**, which the house's encoder cannot write. The round used Node's own packer.
- **Some of the mock's arithmetic would be stopped by the house's exact-arithmetic rules.** The calls are listed in `second-sitting/notes.md` and `second-sitting/data/byte-rules.txt`.

**The faintest mark is the village on the whole map**, in the set he ruled for. The figures were on the page when he ruled, and are in `second-sitting/data/seen.txt`.

## What is not ruled

Nothing in this list may be built from these pictures as if it were settled.

- **The stand-ins.** The flat colours shown before the paint comes, the enlarged whole map in the losing arm of the wait, and the meadow behind the eight marks in `ask-01c-marks-all`. From the first sitting, still standing: the compass in the water, the realm colours along the borders, the panels' shadow and aged corners, the larger realm names and the arched sea name.
- **The values picked to make a picture**, listed under "What is NOT ruled" in each sitting's notes. In the first sitting's list, what it holds for the second is now ruled, and the sizes of its eight marks are replaced.
- **The designer's own additions**, listed under "Mine, not asked for" in each sitting's notes. Those put to him are in the two tables above. The flags a castle flies, and the key's pictures of land made by the painter itself, stand on the ruled pictures and were never a question.
- **Midwinter on the painted land.** The round drew it to test the lettering. No sub holds the season and snow colours yet.
- **The compass N on a close-up**, which reads under the floor. No sub holds it yet either (comment 8252656200).
- **A painted road strip**: Issue #1633.
- **Panels on today's maps**: ruling 26 leaves the question to Issue #1130.
- **How long a phone takes.** Every time in the notes is one Mac's. A phone's is UNVERIFIABLE from here.

## What the readings found

**The first reading** measured the eleven pages before the first sitting. The designer then corrected five of them, and the pictures here are the corrected ones. What it found that a builder should know is at the end of comment 8238075017.

**The second reading is of earlier states of the pages.** `second-reading/notes.md` calls four pages wrong and one misleading at its first read, and two counts too kind at its second. All were corrected before the sitting, so its verdicts do not describe the pictures here. The figures in `second-sitting/notes.md` are the ones that stood when he ruled. Two differences between the two are of definition or of fact:

- With the panels standing, the reader counts 9 names wholly gone on the 1,121 close-ups and the notes count 11. The notes also take a name with half or more of every letter covered.
- The reader has a moved scale bar on the compass on chart 21 at the fifth depth. Measured again, it stops 10 units above the N, with its shadow reaching it.

The pictures kept from the readings are the ones that carry a finding which still holds: in `first-reading/stills/`, the faintest names, the compass N, the panel over Gor and the marks in the screen's own dots; in `second-reading/`, the worst name on a mark (chart 119), what half colour changes, the names a standing key covers, and three names printed over.

## What is in the archive

Each sitting's folder holds:

- **`stills/`**: the pictures Alex ruled from, all eleven and all twenty-two, dot for dot. At the first sitting he was sent copies scaled down a little.
- **`mock/`**: the code that draws it all: the charts, the pages the pictures were shot from, and the pictures. **`probe/`**, **`sweeps/`**, and in the second `timing/` and `measure/`: the code that measured it.
- **`data/`**: what each measurement printed. In the second, `data/charts/` says what stands on each sheet.
- **`notes.md`**: the designer's notes as they stood at the sitting.

Each reading's folder holds its `notes.md`, `data/`, `probe/` and `still-judge/`, and the pictures named above. The second read of the second batch is `second-reading/reread/`.

The four `probe/inline.html` are not pages to read. Each shows one chart, named after the `#` in its address, for a script to shoot, and there is no chart here for it to show. The two sittings' copies are kept because `second-sitting/mock/cuts.ts` and `first-sitting/mock/stills.ts` need them and do not write them, and the two readings' copies because the readings' probes shot through them.

**The readings' probes** ran from folders of their own beside the round's code, and import it from there. They are kept to show how a figure was taken, not to be run as they stand.
