# The Painted Chart, second round, first sitting (Issue #1616)

Every chart here is a real world from the engine at sha `5956fb85`, and the chart number is the seed. The land and sea are painted by the shipped painter and packed by the shipped encoder. The town marks, the lettering, the key and the lines are this round's drawing.

This sitting covers items 1, 2, 3, 4, 5, 7, 11 and 12. Items 6, 8, 9 and 10 wait for the second one.

## Look at these first

1. `stills/full-42-bright.png`: one painted sheet, whole.
2. `stills/world-42.png`: today's antique and the three seas on the same world.
3. `stills/ask-01-lettering.png` to `stills/ask-11-road-strip.png`: one picture for each decision, in the order to ask them. Each is laid out for a phone 390 dots wide: the whole sheet for the glance, and under it the same place at full size or larger. A gold letter is an option. "Today" is the control. The smallest words on each, and the smallest name in its close views, are in `data/phone.txt`; which names each close view holds is in `data/ask-crops.txt`.

**Limned**, in plain words: to limn is an old word for painting a page by hand in colours, as a map's colourist did. The limned sea is the pale one: a parchment sea with blue only along the coast.

## Which picture shows which choice

1. **How strong is the edge round a name (item 7).** Open `stills/ask-01-lettering.png`. Behind it: `stills/lettering.png`, `stills/lettering-explorer-size.png`, `stills/midwinter.png`.
2. **Does the limned sea ship (item 11).** Open `stills/ask-02-limned.png`. Behind it: `stills/limned.png`, on charts 42, 47, 34 and 61.
3. **Which sea comes first (item 12).** Open `stills/ask-03-which-sea.png`. Behind it: `stills/world-42.png`, `stills/world-61.png`, `stills/world-47.png`, `stills/world-34.png`, `stills/seas-up-close.png`, `stills/card-sizes.png`.
4. **Pictures or dots on the whole map (item 1, Issue #1130).** Open `stills/ask-04-marks.png`. Behind it: `stills/marks-dots-or-pictures.png`, `stills/marks.png`, `stills/every-kind.png`.
5. **Whom the marks are for (item 1).** Open `stills/ask-05-whom.png`. Behind it: `stills/marks-in-antique.png`, and the last sheet of `stills/marks.png`.
6. **A name that lands on a town (items 1 and 7).** Open `stills/ask-06-names.png`. Behind it: `stills/names-against-marks.png`, all three rules on all four worlds.
7. **What the key stands on (item 2).** Open `stills/ask-07-key.png`. Behind it: `stills/key.png`, `stills/key-on-the-sheet.png`.
8. **Reeds in a marsh (mine, for item 2).** Open `stills/ask-08-reeds.png`. Behind it: `charts/42-bright-no-reeds.svg`.
9. **The words in the bottom margin (item 3).** Open `stills/ask-09-words.png`. Behind it: `stills/words-in-the-frame.png`.
10. **The paint under a theme (item 4).** Open `stills/ask-10-theme.png`. Behind it: `stills/themes-bright.png`, `stills/themes-deep.png`. If the paint stays, faint, part of the land comes to look closest to another colour of the key than it does with the paint stepped aside: of every hundred parts of land on chart 42's bright sheet, 26 for vegetation, 13 for climate, 34 for rainfall and 48 for population, and on the deep one 36, 13, 38 and 45 (`data/themes.txt`).
11. **What a road strip wears (item 5).** Open `stills/ask-11-road-strip.png`. Behind it: `stills/road-strip.png`.

The close-ups are `stills/world-61-close.png`, `stills/world-34-close.png` and the lower half of `stills/every-kind.png`. The files named `full-` are single sheets at full size. Every page in `stills/` was shot from the page of the same name in `sheets/`, and every sheet is in `charts/` as the drawing itself.

## The pictures already wear my answers

Every sheet has to wear something, so each one outside its own comparison wears what I recommend: the firm edge, names that look harder, pictures at every size, reeds, a vellum key and PAINTED alone. If a ruling goes another way, this is what moves:

- **Strong instead of firm:** limned's faint names in the Explorer on a plain screen go from 12 to 6 on chart 42, and bright's from 3 to 0. With round one's edge on this round's sheet, 10 names go faint on bright at full size and 28 on limned, so limned would no longer pass.
- **Names keep out, or go, instead of look harder:** chart 42 names 6 waters and woods and not 11, on every sheet.
- **Dots instead of pictures:** chart 42 stays clear at full size, with 5 faint on a plain screen against 3 (`data/letters-dots.txt`).

## The worlds, and why these

- **42, 61, 47 and 34** are round one's four, with its two close-ups, so the two rounds lie side by side.
- **The archipelago and the polar land for the limned sea are 47 and 34.** `sweeps/worlds.ts` over charts 1 to 120 finds 35 archipelagos and 15 polar lands (`data/worlds.json`). 47 is a tropical archipelago with 44.1% of its sheet in shallow water, where the limned sea keeps its colour. 34 is a polar mainland, 81.3% ice, so its names lie mostly on near-white land.
- **No one sheet carries all eight kinds of settlement.** `sweeps/kinds.ts` over charts 1 to 60: a whole map has only a capital, seats, towns, villages and ruins. Farms and mills are drawn on the deepest close-up alone. Of the 182 deepest close-ups of chart 42 tried, the most kinds on any one is four (`sweeps/deep-places.ts`). The Environs of Noloatatani has a town, a hamlet, a mill and 13 farms, and with the whole sheet of chart 42 that makes all eight on one world.

## The names, measured

A name counts as faint when its contrast is under 4.5 to 1, read one to two sheet units out from the letter. The probe is round one's own, copied and pointed here, and it gives back all twelve of round one's published counts (`data/probe-validation.txt`). "Plain screen" is the Explorer at 806 dots, "sharp" at 1,612.

Three limits on these counts:

- **Today's whole sheets here carry no arms and no named sea beast, and the painted ones carry both.** So today's have a name or so fewer to count. Round one's sheet of chart 42 had both and read 26 of 42 names faint, where this round's reads 25 of 41: the one name between them is the sea beast's, at 2.06 to 1 (`probe/today-names.ts`, `data/today-names.txt`). The close-ups carry neither, today's or painted.
- **At full size, the firm and the strong edge pass against themselves.** The reading is taken one to two units out, and the firm edge's narrow stroke reaches 1.9, so a pass there says the letter is clear of its own dark edge, not of the land behind it. That is so in snow too. On a plain screen the same two dots reach 1.9 to 3.7 units, past that stroke.
- Five of today's names get no reading at one size or another, and are then not counted as faint: Azilazu (chart 61), Nyr (47), Lutyei and Ditlaikhot (34), and Gor (34's close-up). So today's counts may be one or two low. No painted name is missed.

| Faint names, with the firm edge | Full size | Sharp screen | Plain screen |
|---|---|---|---|
| Today's antique, charts 42, 61, 47, 34 | 25, 26, 21, 27 | 22, 23, 19, 22 | 40, 39, 35, 38 |
| Bright sea | 0, 0, 0, 0 | 0, 0, 0, 0 | 3, 5, 9, 12 |
| Deep sea | 0, 0, 0, 0 | 0, 0, 0, 0 | 0, 0, 0, 3 |
| Limned sea | 0, 0, 0, 0 | 0, 0, 0, 0 | 12, 10, 9, 12 |
| Midwinter, chart 42: bright, deep, limned | 0, 0, 0 | 0, 0, 0 | 8, 8, 12 |
| Midwinter, chart 61: bright, deep | 0, 0 | 0, 0 | 11, 7 |

- The sea beast's name is counted, and is clear at full size on every painted sheet. So is every name on the close-ups, under every theme, and with the key drawn.
- The small words on the title, the scale, the key and the margin are also clear at full size. On a plain screen the scale's figures and some of the smallest lines still fall short, on every sheet.
- The three strengths, faint names at full size, sharp and plain on chart 42. Round one's edge, on this round's sheet and not on round one's: bright 10, 3, 26; deep 0, 0, 12; limned 28, 20, 41. Firm: bright 0, 0, 3; deep 0, 0, 0; limned 0, 0, 12. Strong: bright 0, 0, 0; deep 0, 0, 0; limned 0, 0, 6.
- These counts read a name against everything the sheet draws round it. Read with each letter drawn once, which the tables in `data/` give second, they are lower.

## Names against marks

Three rules, over charts 1 to 120 (`sweeps/names.ts`, `data/names.txt`). There are 3,075 places and 1,398 waters and woods to name.

| | Places named | Waters and woods named | Names on another place's mark |
|---|---|---|---|
| Today's antique | 3,058 | 1,102 | not counted |
| As they fall | 3,043 | 1,114 | 494, on 119 of 120 charts |
| Keep out, or go | 3,071 | 914 | 85, each a graze, the worst by 15% |
| Look harder | 3,074 | 1,185 | 3, by 26%, 19% and 15% |

- **"Look harder" is mine.** The two ways asked for are the other two. It tries more places along a river, on both sides, and round a lake, before it gives a name up. It is new placing code. What it leaves on a mark is three villages' own names, Bawitsaiyama (chart 35), Maluskara (64) and Nikhaa (70), set down over a neighbour because they had no clear spot, where "keep out" drops a village's name. On 19 of the 120 charts it still names fewer than letting names fall does, and on chart 42 it loses The Waters of Lalo.
- On the round's four worlds, counted by the letter's own dots: "as they fall" puts letters on a mark on all four; the other two put none on any. The one other touch on a painted sheet is the title of chart 42's deepest close-up, 22 of its 2,336 dots, because its panel lies over the farm Toatarautani. That is item 8.
- **Every painted sheet outside that comparison is drawn with "look harder".**

## Places the key lies over

The painted key is 171 units wide and 348 to 370 tall on a whole map (today's is 190 by 311 to 330). Which panels may cover a place is item 8, for the second sitting.

- Chart 61: Nairza, a village. Chart 34: Duugbalik, Tengkebalik and Gangaibalik, villages. Today's key lies over the same four.
- Charts 42 and 47, and all three close-ups: none.
- Other panels cover places too: Gor and Tatgan are partly under the title and the scale on chart 34's close-up, and the farm Toatarautani is under the title on chart 42's deepest.

## What the marks answer of Issue #1130, and what they leave

They give a town, a village and a hamlet a picture. Decisions 4 and 5 settle dot or picture, and which dresses. Left to that issue: its own charts 75 and 84, the zoom steps between the whole map and the deepest close-up, the browser check that finds towns by their dots, and drawing the committed charts again. The sizes on a close-up are held for Issue #1104.

## What a builder must match, once ruled

- The world is untouched. Every mark stands where the engine put the place, on its foot.
- **The keep-out box is part of the mark.** The eight are in `MARK_BOX` in `mock/marks.ts`, drawn dashed on `stills/marks.png`. A painted mark is a new row in the seat-mark table, and the boxes for a town, village, hamlet, farm, mill and ruin have to come out of the literals they are in now.
- The lettering is two edges, one narrow and strong, one wide and soft (`EDGES` in `mock/lettering.ts`). The firm one is 3.8 at 0.90 over 7.4 at 0.30. Limned's dark names also carry a thin stroke of their own ink; without it the small ones stay short of the bar whatever the edge.
- The small print on panels and margin is thickened a little (`firmPrint`). Without it, it fails on limned.
- The key's rows are the engine's own list for that world, so it names nothing the world lacks. Under a theme, a river or a road in the key stands on the key's own ground.
- Under "steps aside", the theme's colour covers the land at full strength and the sea stays painted. The colours are the ones it lays today, and there are more of them than the key shows, as there are today: 11 against 5 for vegetation, 10 for climate, 9 for rainfall. Population lays 3 of its key's 5 (`probe/field-colours.ts`, `data/field-colours.txt`). The same probe finds one of the theme's own colours on 99.3 to 99.9 parts in 100 of the land with the paint stepped aside, so none of the paint is left there.

## What is NOT ruled

**Held for the second sitting.** Drawn here at round one's fineness (one and a half times the sheet), quality 80 and full colour. That is item 9. So are the panels over places (8), the wait (6) and how the chart arrives (10).

**Stand-ins.** The shipped painter does not draw these, so mock code does:

- the compass rose in the water, the realm colours along the borders, and the vellum panels with their shadow and aged corners;
- midwinter: a copy of the painter's own steps with the snow line brought down by 0.34. With nothing lowered it gives the shipped picture byte for byte on charts 42 and 34 (`probe/checks.ts`);
- the placing of names round the painted marks, and the larger realm names and arched sea name from round one;
- **today's antique with the new marks**: a finished sheet with its marks swapped and its names nudged. Its names were not placed again, so it shows the look and not the fit. It moved no river name. The Waters of Lalo stands exactly where today's sheet and the painted "as they fall" sheet have it, and lies 29 parts in 100 on the castle because the new castle is bigger (4 on today's). River Noa lies 22 parts in 100 on Lamahai the same way (1 on today's). `data/letters-inked.txt` and `data/name-boxes.json` hold both.

**Values I picked to make the picture:** the shade between ink and paper on the inked marks; the size of the eight marks, and how fast a castle, farm or mill grows on a close-up (the engine's own growth, without the extra half today's castle takes); the rows of the key; how large the paint is drawn on a close-up (2.6 and 3.6 times); 70 parts in 100 for a theme over faint paint. The painted sheets borrow antique's own theme colours.

**Not drawn:** a road strip painted to match.

## Mine, not asked for

- **The third rule for names, "look harder".** This is option C of decision 6.
- **Reeds in the marshes**, where the engine already seats today's tufts. The painter gives a marsh only a slightly greener ground, so the key's Marsh row would point at nothing. This is decision 8.
- **Flags**: a castle flies its realm's colour.
- **The key's little pictures of land** are made by the painter itself, so the key is a piece of the map.

## The code, and the exact-arithmetic rules

Nothing here is proposed for `src/prospect/`, so nothing answers to the prospect byte pins, and no new library is proposed. No file calls the clock, chance or an inexact function. Read all the same against `vellum/prospect-libm-clock-free` and `vellum/paint-libm-clock-free` at this sha (`probe/lint-bytes.ts`, `data/byte-rules.txt`):

- **Marks and reeds** (`mock/marks.ts`): pass both. They would ship in `src/render/`, outside `paint/`, where neither rule binds.
- **Lettering, name placing, borders and roads** (`mock/lettering.ts`, `mock/names.ts`, `mock/lines.ts`): pass the prospect rule. They too would ship where neither binds. The paint rule would stop them on plain globals alone: `Number`, `String`, `Set`, `Map`, `undefined`.
- **The key** (`mock/key.ts`): the prospect rule would stop `Float64Array` twice, `Int16Array` and `Uint8Array`; the paint rule only `undefined`. It would ship where neither binds.
- **The three seas** (`mock/looks.ts`, `mock/looks-round-one.ts`): colours and weights. Pass both.
- **Midwinter** (`mock/seasons.ts`, and the repaint in `mock/picture.ts`): the one that would ship in `src/render/paint/`, where the paint rule binds. The season's colours pass. In `mock/picture.ts` the rule stops one call, `Buffer.from`, which only wraps the finished picture for the page.

## Run it again

From a tree at `5956fb850193f0ee9bb65ef7aca8cc6a7ab61b03` with this folder's `mock`, `probe`, `sweeps` and `tsconfig.json` in its own `out/1616/`:

```
node out/1616/mock/charts.ts      # every chart, into charts/
node out/1616/mock/specimen.ts    # the marks on each ground, at the two sizes a sheet draws them
node out/1616/probe/measure.ts    # the names, into data/letters-*
node out/1616/probe/boxes.ts      # where each name stands
node out/1616/probe/today-names.ts  # why today's count is one short of round one's
node out/1616/probe/keys.ts       # what the key lies over
node out/1616/probe/themes.ts     # paint under a theme
node out/1616/probe/field-colours.ts  # a theme's colours against its key's
node out/1616/probe/validate.ts   # the probe against round one's counts
node out/1616/probe/checks.ts     # the season's copy against the shipped painter
node out/1616/probe/lint-bytes.ts
node out/1616/sweeps/names.ts 1 120
node out/1616/sweeps/worlds.ts 1 120
node out/1616/sweeps/kinds.ts 1 60
node out/1616/sweeps/deep-places.ts 42
node out/1616/mock/pages.ts       # the pages, into sheets/
node out/1616/mock/ask.ts         # the decision pages, into sheets/
node out/1616/probe/phone.ts      # the decision pages at 390 dots wide
node out/1616/mock/stills.ts      # the pictures, into stills/
```

`mock/out-root.ts` names the one folder all of it writes to. `data/edges.txt` is the sweep that picked the firm edge, taken before limned's letters were darkened; `data/letters-strength.txt` is the final count.
