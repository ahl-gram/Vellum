# The painted chart: a capital's name and its realm's

A small design round for Epic Issue #1611, held after the painted chart's second round (`design/the-painted-chart-second-round/`) and before its lettering is built. It asks one question: **how does a reader tell a capital's name from the name of its realm?** Alex had looked at chart 42 painted and seen the two set at the same size, in the same letters and the same ink (comment 8257315520, answer 2). The round drew four ways to tell them apart, on the painted map and on today's.

**What he ruled: small letters for the towns and another ink for the realm, both together, on the painted map alone.** Today's maps stay as they are.

- **Drawn:** by `vellum-designer` on 2026-12-31, from a tree detached at `5956fb850193f0ee9bb65ef7aca8cc6a7ab61b03`. Every world is the engine's own at that commit, and the chart number is the seed. The painted map as it stood is the second round's `42-move`, byte for byte. Today's is what the command line draws.
- **Read:** by an independent `vellum-plate-reader` the same day, before he sat, from `0596f67c7d201519653f2b0b5483072955668c8a`, whose `src/` is the same. Its read is in `independent-read/`.
- **Ruled:** by Alex, on 2026-12-31. The three rulings are Issue #1611 comment 8260566596, with his words and the orchestrator's notes on them. Where a picture and that comment differ, the comment is right.
- **Archived:** because he chose to (comment 8260672406), so that Sub 4's lettering is built to these pictures.

Every file but this one is as it ran. None was edited, cut or renamed. What was left out, and how to have it again, is below. **Read "Before you run anything" before running any of the code.**

## Which picture was ruled from

He was shown three pictures. They are in `stills/`.

| picture | what it shows | what he ruled |
|---|---|---|
| `ask-01-painted.png` | The painted chart 42 as it was, then A, small letters for the towns; B, another font for the realm; C, another ink for the realm; D, a step apart in size | **A and C.** In his words: "Both small letters and another ink (A and C)." No single map on this picture is the ruled one: A alone still has the realm in the towns' ink, and C alone still has the towns in capitals |
| `see-04-also-tried.png` | A and C worn together, then three ways that were not offered | **The top map, and the first strip under it, are the ruled ones.** Asked whether the painted map is built that way, with the sizes and the gold as drawn, he picked **Yes, as drawn** |
| `ask-02-today.png` | The same four on today's antique | **None of the four.** He picked **Leave them**: today's four maps keep their lettering, and Issue #1130 is not changed by this |

**The second strip on `see-04-also-tried.png` is not ruled.** It is today's antique under A and C, with the realm in red, and the third ruling leaves today's maps alone.

**The largest view of the ruled map is on a picture he was not shown.** `wide-42-painted.png` ends with A and C together: the last of its whole maps, 806 dots across, and the last of its strips, one sheet unit to a dot. `wide-59-painted.png` ends with the same for chart 59. The other four, `see-03-every-dress.png`, `wide-42-today.png`, `wide-87-today.png` and `wide-42-close.png`, stood behind the question and were not ruled from.

**The first two rulings are provisional.** A ruling about a look is held until Alex has used the build (`handbook/specs/conventions.md`). The third is about what is built, and is settled.

## What "as drawn" is

Sizes are in sheet units, 1500 to a sheet's width. The table of the ways is `mock/arms.ts`, where A is `small`, C is `ink`, and the two together are `small-ink`. The ruled map is the sheet `42-deep-small-ink`.

| name | as it was | as ruled |
|---|---|---|
| a capital's | 19, bold, spaced 0.8, all in capitals | **22, bold, spaced 0.3, in capitals and small letters** |
| a castle town's, the seat of another realm | 14, regular, spaced 0.5, all in capitals | **16, regular, spaced 0.2, in capitals and small letters** |
| a realm's | the ink of every name on the land, `#fbf2d8` | **`#f0c35a`, at full strength** |

- **A capital and a castle town keep the room of their old lettering.** Each is placed as if it were still set the old way, 19 spaced 0.8 or 14 spaced 0.5 and in capitals, and then written at the same point, from the same side, in the new. That is `room` in `mock/arms.ts`, read by `placeSettlementName` in `mock/names.ts`. It is why nothing else moves.
- **A realm's name changes in ink and in nothing else.** Its place, its size, its spacing, its weight, its capitals and its dark edge are those of the second round. It stood at full strength on the painted map already. The 0.9 the notes speak of is today's maps'.
- **A range's name and the sea's stay as the round's painted sheet set them, in capitals.** Every other name stays as it was too. The sea's name in capitals is that sheet's own: today's engine writes it in small slanted letters, as comment 8261095187 says in correcting the orchestrator's note in comment 8260566596.

On chart 42 that is six names: Laukuwelua, Weki and Toatauhe, and the three realms. Compared again for this archive, the ruled sheet of chart 42 and that of chart 59 differ from the painted map as it was in those sizes, spacings, letters and that one ink. No name stands anywhere else, and everything that is not lettering is the same to the byte.

## What a builder is held to

- **The table above, and which names change and which do not.**
- **The room a name keeps.** Give a name only the room its new letters need, and names move. On chart 42 painted, Weki and Toatauhe do. On its antique the capital does too, and the name Wuwatau is lost. Both were tried for this archive.
- **The realm's place, size and spacing**, exactly as the second round drew them.
- **No name lost, gained or moved.** Over charts 1 to 120, painted, neither A nor C loses, gains or moves one of the 5,045 names printed. `data/counts.txt` shows the names lost and gained, and of the names moved it counts every name but the capitals', the castle towns' and the realms' own, which `sweeps/report.ts` passes over. The round counted the two one at a time and never together over the 120. The cold review of PR #1642 measured the rest with code that is not kept here: it found no name moved, those three kinds included, and, counting the two together on the deep sea, 5,045 names with none lost, gained or moved. Together they were drawn on seven painted sheets: chart 42 on its three seas and on two close-ups, and charts 59 and 87. Compared for this archive, each of the seven is A's towns and C's realms and nothing else, with no name moved.
- **The order Issue #59 wanted, a capital over a castle town over a town.** Size and weight now keep it: 22 bold, 16 and 13. The ruling undoes, on the painted map alone, the all-capitals Issue #59 gave the first two. He was told so before he answered.

**How clearly the gold reads.** On a plain screen, with the sheet 806 dots across, chart 42's faintest realm reads 8.0 to 1 in it, where the old ink read 11.9 (`data/contrast.txt`). On twelve more charts the faintest is 7.0, on chart 119 (`data/inks-painted.txt`). The house's floor is 4.5.

**What A does not cure.** Three capitals of 120 and two castle towns of 237 are still wider than the room the engine keeps for them, where 60 and 45 were (`data/room.txt`). The fullest is Mam, on chart 61, 9.7 units over. Two names still touch another, where four did, and neither is new (`data/touch.txt`). The same fault on today's maps is Issue #1640.

## What is not ruled

Nothing in this list may be built from these pictures as if it were settled. **`notes.md` has a longer list, written before he sat.** It still names A's sizes and all of C's inks. His second ruling has since settled two of those: A's sizes on a whole map, and the gold on the deep sea.

- **The realm's ink on the bright sea and on the limned sea**, `#ffd66b` and `#8a1f10`. The designer picked them, `see-03-every-dress.png` shows them, and he was not asked. Sub 6 builds those seas.
- **The sizes on a close-up**: 28 for a capital and 23 for a castle town. They were drawn for chart 42 alone and never counted. They belong to Sub 8.
- **The realm's inks on today's four maps.** Those maps are left as they are, so nothing builds them.
- **B, and D with its step of a quarter.** Both lost.
- **Everything under "The house's old-style font", "Slanted" and "Lighter"** on `see-04-also-tried.png`, which was tried and not offered.
- **The rest of the painted map.** What the second round left as a stand-in is still one, with five exceptions that have been ruled since, as drawn: the compass in the water, the realm colours along the borders, the soft shadow and aged corners of the panels, the realm names grown to fill their room, and the sea's name large and on a curve (comment 8257315520, answer 2). Two more were ruled after that, both as drawn: the key's painted patches of land, and the flags on the capital and on a realm's seat (comment 8261095187). The second round's README still lists those two as never asked, and the notes here say that every stand-in still stands. For all seven, the comments are right. Every ruling of Issue #1616 stands as well.

## What the independent read found

It measured the round again in its own way, and most of it agreed: the sizes, the counts over 120 charts that it took again, and chart 42's contrast to within a tenth on every sheet but the limned sea's. **It read an earlier state of the captions.** What it faulted, or found unsaid, was corrected before Alex sat, so its verdicts do not describe the pictures here. `notes.md` has each correction in its last section. No way was drawn differently, and one pair of strips was added.

- **C's inks were said to hold everywhere, and did not.** On chart 42 no realm's name reads under 4.5 in them. On today's antique, seven of 39 on twelve more charts do. The painted map's three inks hold on all thirteen.
- **D moves more than its caption said.** Sixty realms' names move, on 59 charts, and on some a shield moves with the name and a few painted trees change. It parts four pairs as near as chart 42's and makes a new one, on chart 29.
- **A strip flattered D on today's maps**, by showing chart 87, the one chart of 120 where the realm's name steps aside.
- **The count of names on today's maps held the sea beasts'.** It is 4,748, not 4,867.
- **B makes today's topographic map harder to read**, 6.5 down to 4.1. The page now says so.

None of these is about the ruled map. The read's notes count 44 realms' names on the twelve charts. Counted again for this archive, they print 39, as `notes.md` says.

Three of its pictures are kept, in `independent-read/stills/`. `29-painted-now-vs-D.png` is the new pair D makes. `strips-59-87.png` has chart 59 as it was and under A, B, C and D down its left side, and on its right chart 87 and then chart 42 on today's antique, each as it is and under D. `phone-strip-vs-cut.png` is a strip as a phone draws it, above the same strip as the round cut it.

## What is left out, and why

What is kept follows what Alex ruled for the second round's archive on the same day: stills and code, no pages. He was not asked again for this one, so that the same holds here is the orchestrator's call and not a ruling. The pages went, and the charts and cuts they load, and what the kept code writes again.

| what | how many, how large | to have it again |
|---|---|---|
| The charts | 79, 115 MB | `node out/1611-capital-names/mock/charts.ts`, which draws 191, those 79 among them |
| The cuts, a plain screen's own dots | 58, 1.4 MB | `node out/1611-capital-names/mock/cuts.ts`, after the charts. It takes 101, those 58 among them |
| The pages the pictures were shot from | 9, 61 KB | `node out/1611-capital-names/mock/ask.ts`, then `node out/1611-capital-names/mock/wide.ts`, after the cuts |
| The names on every sheet of the 120 charts, in data/arms-sweep.json | 1, 12 MB | `node out/1611-capital-names/sweeps/arms.ts 1 120` |
| Three files `mock/widths.ts` writes for itself in `probe/`, and the one-line tsconfig.json | 4, 0.7 MB | nothing here needs them |
| The delivery's page, index.html | 1, 3 MB | the house's delivery tool wrote it, not the round's code. Nothing here needs it |
| The rest of the independent read: its own drawings, shots, measurements and code | 275, 279 MB | not drawn again from here. Its figures are in its notes |

**This was tried from these files, with the rest taken out.** On 2026-12-31, on the machine that drew the round, the four folders of code and data were copied into a copy of the repo at `5956fb85`, as "Before you run anything" says, and the commands above were run. They gave back the 79 charts, the 58 cuts, the nine pages and the sweep's 12 MB, and `node out/1611-capital-names/mock/stills.ts` shot the nine pictures again. Every one was the same file as the round's own, to the byte. The house's tool also wrote the delivery's page again, over a copy of the whole delivery, and only the line that says when it was written differs.

**The measurements were then taken again, from a `data/` that held nothing but that sweep.** Every file came back the same to the byte but three. Those say the same in another form: `data/contrast.json` also holds the time each chart was drawn, `data/stills.json` holds the folder's full path, and it and `data/cuts.json` keep their entries in the order they were made. One of the rest, `data/more-than-letters.txt`, needs the hand described below. Another machine or another browser may set a dot differently.

## Before you run anything

**The code writes to a folder named by its full path, and that folder is not in this archive.** `mock/out-root.ts` names the main checkout's own `out/` on the machine that drew the round. Run as it stands, it writes over what is there. So, in this order:

1. Take a tree at `5956fb850193f0ee9bb65ef7aca8cc6a7ab61b03`, with its `node_modules`.
2. Copy `mock/`, `probe/`, `sweeps/` and `data/` from here into that tree, as `out/1611-capital-names/`. Keep that name: `probe/shots.ts` has it written in.
3. **In the copy's `mock/out-root.ts`, set `SITE` to that tree's own full path.** `OUT` and `PX` follow from it.

Every command is run from the top of that tree. The pictures are `node out/1611-capital-names/mock/stills.ts`, once the pages are written. `probe/contrast.ts` and `probe/inks.ts` also need ImageMagick.

**To take the measurements again**, empty the copy's `data/` first, since some of the code keeps what it finds there, and then run the list in `notes.md` in its order. One of them needs a hand: `probe/more-than-letters.ts` stops on chart 29, which is drawn as it was and under D alone. Move `29-deep-as-ruled.svg` and `29-deep-size.svg` out of the copy's `charts/` while it runs. It then writes 90 lines where the round's file has 50, those 50 among them, because the round had already thrown away most of the charts it did not show. With only the round's own 77 there, it writes the same file.

The ruled map alone is `node out/1611-capital-names/mock/charts.ts '42-deep-small-ink$'`. Keep the quotes and the `$`, which ask for that name and no other.

The notes name two folders of the main checkout, which are gitignored. Read `out/1611-capital-names/` as this directory, and `out/1611-capital-names-read/` as `independent-read/`. They go on naming charts, cuts and pages that were left out.

## What is in the archive

- **`stills/`**: the round's nine pictures, dot for dot.
- **`notes.md`**: the designer's notes as they stood when he ruled, corrections and all.
- **`mock/`**: the code that draws it all. `mock/today/` holds copies of three engine files with the lettering opened up, and `probe/same.ts` proves they draw the engine's own sheets when nothing is changed.
- **`sweeps/`** and **`probe/`**: the code that measured it. `probe/inline.html` is not a page to read: `mock/cuts.ts` shows one chart in it at a time, and does not write it.
- **`data/`**: what each measurement printed.
- **`independent-read/`**: the read's notes and three of its pictures.

**Twenty of these files are also in the second round's archive, byte for byte.** The round draws on that round's sheet. Its code imports nineteen of them from the folder it stands in, and `mock/cuts.ts` loads the twentieth, so it does not run without them beside it. That is why they are here a second time. Each has the same name there, under `design/the-painted-chart-second-round/second-sitting/`:

- in `mock/`: `beasts.ts`, `brush.ts`, `depths.ts`, `dress.ts`, `exact.ts`, `first-marks.ts`, `growth.ts`, `key.ts`, `lettering.ts`, `lines.ts`, `looks-round-one.ts`, `panels.ts`, `pen.ts`, `picture.ts`, `places.ts`, `png.ts`, `reeds.ts`, `solids.ts` and `worlds.ts`;
- in `probe/`: `inline.html`.

**Thirteen more of its code files share a name with one there and are not the same**: in `mock/`, `ask.ts`, `ask-kit.ts`, `charts.ts`, `cuts.ts`, `looks.ts`, `names.ts`, `out-root.ts`, `page.ts`, `sheet.ts` and `stills.ts`, and in `probe/`, `phone.ts`, `read.ts` and `shots.ts`. What this round changed in how a painted name is drawn is in `mock/names.ts` and `mock/sheet.ts`.
