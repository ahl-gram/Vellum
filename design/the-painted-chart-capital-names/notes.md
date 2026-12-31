# Telling a capital's name from its realm's (Issue #1611, before Sub 4's lettering)

Every map here is a real world from the engine at sha `5956fb85`, and the chart number is the seed. The painted control is the ruled sheet of Issue #1616 (`42-move`), byte for byte. Today's control is what `node src/cli/main.ts chart --seed 42 --style antique` writes, byte for byte. Under A, B and C only the lettering of a capital, a castle town and a realm differs. D moves more than lettering: the names that lose room move, and on the painted map 60 realms' names move too. A realm's coat of arms can move with its name (the top of the shield goes from 376 to 428 sheet units on chart 59 and from 566 to 484 on chart 29, and on chart 42 it stays), and since the painted woods are thinned under a name, the painting under the lettering is itself a different picture on charts 42 and 59, by a few trees.

## Look at these first

1. `stills/ask-01-painted.png`: the painted map as it is, then A, B, C and D. Each has the whole of chart 42, then two pairs of names as a plain screen shows them. D has a third, chart 29's, as it is now and under D.
2. `stills/ask-02-today.png`: the same four on today's antique.

Both are laid out for a phone 390 dots wide and shot three to one. The strips under each map are a plain screen's own dots, each drawn four dots of the still wide, so on a phone they stand about a third larger than on the screen they show. The wide sheets have the whole map at life size. Behind them:

3. `stills/see-03-every-dress.png`: the four in all seven dresses, three painted seas and today's four styles.
4. `stills/see-04-also-tried.png`: A and C worn together, and three ways that are not offered.
5. `stills/wide-42-painted.png`, `stills/wide-59-painted.png`, `stills/wide-42-today.png`, `stills/wide-87-today.png`, `stills/wide-42-close.png`: for a large screen, everything side by side, the last one a close-up.

## Which picture shows which choice

- **Question 1, the painted map.** `stills/ask-01-painted.png`. A small letters for the towns, B another font for the realm, C another ink for the realm, D a step apart in size.
- **Question 2, today's maps.** `stills/ask-02-today.png`. The same four, or leave them as they are.

## What was measured

Sizes are in sheet units, 1500 to a sheet's width. In the Explorer on a plain screen a sheet is 806 dots across, so 19 is 10.2 dots and 16.5 is 8.9.

- **The figures handed to me hold**, and hold in all four of today's styles: a capital is 19 bold, spaced 0.8; a realm is 16.5, weight 700, spaced 4.0, opacity 0.9, in the same font and the same ink. On painted chart 42 both are 19. The painted realm's weight is written 600 and drawn bold, since the font has a regular and a bold and nothing between.
- **Charts 1 to 120.** 111 name a capital and its realm. The other 9 have a single realm, which no map names.
  - Painted: the realm's name is larger than its capital's on 41, the same size on 26, smaller on 44. So it is as large or larger on 67.
  - Today: smaller on all 111, by the same small step.
- **Near enough to be read together.** I took chart 42's own pair as the measure, since that is the one that confused a reader: 26.5 units (14 dots) between the letters on the painted map, 36.2 (19 dots) on today's.
  - Painted: 24 charts are as near or nearer. On 20 of those the realm is as large or larger, on 8 the same size.
  - Today: 30 charts, the realm always the smaller.
  - `data/counts.txt` has the same at other distances, 20 to 110 units.
- **The pairs pictured.** Painted, chart 59: the same size and only 13.2 units apart, the nearest of the 26 that are the same size. Charts 68 and 87 stand nearer, 11.9 and 12.8 units, each with a smaller realm. Today, chart 87: 11.7 units apart, the nearest of 111.
- **What each way does to the other names.** Over the 120 charts, painted (5,045 names printed) and today's four styles (4,748 each, with no key and no sea beast, as the command line draws them; `data/counts.txt` says 4,867 on three of them because that sweep drew the beast, and 119 charts name theirs):
  - A, B and C: none lost, none gained, none moved. Ruling 6's counts stand as they were. For A that follows from a choice of mine, that a name keeps the room it had; so its letters were counted too, next.
  - D, painted: the realm is the larger by a quarter or more on 10 charts and the capital is on the other 101, and 57 realm names come out smaller than the ruled picture, and 2 larger (charts 92 and 108). 11 other names move on 8 charts; one river name goes (chart 40) and one comes (chart 12). 60 realms' names move, on 59 charts: 47 of them by more than 16.5 units, the median 35, the most 145.5 (chart 29). Against today's own map none is lost, and 71 names stand on a mark as before, on 53 charts and not 54.
  - D, painted, the pairs: as near as chart 42's are 24 now and 21 under D. Four part (charts 60, 66, 68 and 82) and one is new: on chart 29 the realm's name stands 155 units from its capital's now, and 13 units straight under it in D. That is the pair in the last two strips of `ask-01`.
  - D, today: three river names go (two on chart 68, one on chart 96), and a river's and a lake's come (chart 40). Three other names move (charts 28, 40 and 80), and where the sea beast is drawn, chart 76's beast as well. Every realm keeps its size. One realm's name moves, chart 87's, by 15.4 units, and its gap goes from 11.7 to 19.5. On most of the other 110 the larger capital comes nearer its realm, by a median of 0.7 units and 3.4 at most.
- **Do A's letters touch anything new?** They are larger, and some hang below the line. Every letter's own box was read in the browser and laid against every other name and every other place's mark, on the 357 capitals and castle towns of the 120 charts (`data/touch.txt`); two meet when they overlap by more than half a unit.
  - Painted: 4 meet another name now, 2 under A, and neither is new. None meets another place's mark, now or then.
  - Antique: 23 meet something now, 20 under A. Three of those are new, each by a unit or less, which is half a dot (charts 44, 65 and 108), and six are gone.
  - Topographic: 26 now and 24 under A, two of them new and as slight.
  - B changes none of it. D is 4 painted as now, 27 on the antique and 28 on the topographic, and its new ones are deeper, up to 6 units.
- **Room.** A name's true letters against the room the engine keeps for it: on the painted map and today's antique, 60 of 120 capitals are wider than their room now and 3 under A. On the topographic it is 17 and 7 (`data/room.txt`).
- **How clearly a realm's name reads** at 806 across, a letter against what is round it, chart 42 (`data/contrast.txt`): see the table.

| the faintest of the three realm names | now | A | B | C | D | the plate's font |
|---|---|---|---|---|---|---|
| painted, deep sea | 11.9 | 11.9 | 10.5 | 8.0 | 11.9 | 10.6 |
| painted, bright sea | 7.9 | 7.9 | 6.2 | 5.9 | 7.9 | 8.8 |
| painted, limned sea | 14.4 | 14.4 | 14.6 | 7.1 | 13.5 | 11.2 |
| antique | 3.8 | 3.8 | 5.4 | 4.5 | 3.8 | 2.8 |
| topographic | 6.5 | 6.5 | 4.1 | 6.3 | 6.5 | 3.0 |
| pen and ink | 5.8 | 5.8 | 9.3 | 5.0 | 5.8 | 3.7 |
| nautical | 3.9 | 3.9 | 5.5 | 5.2 | 3.9 | 2.9 |

The antique's and the nautical's realm names are faint today, 3.8 and 3.9. A and D leave them so, for Issue #1634 to mend; B and C lift them. C's inks were picked on chart 42, where no realm's name reads under 4.5. On twelve more charts (1, 7, 12, 23, 40, 52, 61, 68, 77, 96, 104 and 119, which name 39 realms) that holds in six of the seven dresses and not on today's antique: there 7 of the 39 read under it, on charts 7, 12, 23, 61, 96 and 119, the faintest 4.3 (The Ketaunu Atolls, chart 12). The independent read, measuring its own way, found 6 of those 7. As the antique stands now, all 39 are under 4.5. B's loss on the topographic is not chart 42's alone either: on the same twelve, 11 of 39 read under 4.5, the faintest 3.8 (chart 23), where none does now. That last count is mine only (`data/inks-*.txt`).

## What it costs to build

- **A.** On the painted map no test holds the old way. On today's maps `test/render/settlements.test.ts` does (a castle town in capitals, on the antique) and goes red. It undoes the decision in Issue #59 that castle towns are set in capitals. The order Issue #59 wanted, capital over castle town over town, is kept by size and weight: 22 bold, 16, 13.
- **B.** No font is added: it is the topographic style's own (`'Avenir Next', 'Helvetica Neue', 'Arial', sans-serif`). A device without Avenir Next shows the next in that list, and how that looks is UNVERIFIABLE from here. The topographic trades the other way and wears the serif.
- **C.** Seven inks to choose, one to a dress, and the pen and ink style has only the one ink, so its realm can only go grey. `test/render/realm-legibility.test.ts` pins the realm's ink and opacity.
- **D.** `test/render/realm-legibility.test.ts` pins today's 16.5 too, which D leaves alone. Names move, so ruling 6 has to be proved again.
- **Any of them on today's maps** changes the four committed charts and the preview card, so it owes a regen, which lands alone (`npm run charts:regen`, `npm run og`; `test/site/hero-charts.test.ts` holds the charts). It would ride with Issue #1130's redraw and not come before it. No world changes, so the golden checksum stands: it is of the world and not of the drawing (`test/world/golden-seed42.test.ts`).
- **The house's old-style font** (the prospect plate's, `src/prospect/letter/`) was tried and not offered. Drawn as outlines it adds about 17,000 bytes to a painted chart and 16,000 to an antique one, and its table is 31,270 bytes, 13,113 zipped. `handbook/specs/ui-design.md` keeps that face for the plate alone. On a plain screen it only reads as fainter. The site's web fonts cannot be used at all: a chart is shown as a picture, which loads no font, and `test/site/fonts.test.ts` refuses them.

## For whoever builds it

Be faithful to:

- which names change, and which do not. A range's name and the painted sea's stay in capitals under A.
- under A, a name keeps the room it has now, though its letters are narrower. That is why nothing else moves. Room for its new width would move other names and lose one on chart 42's own antique.
- the realm's place, size and spacing, which A, B and C leave exactly as they are.

Not ruled, all mine, all in `mock/arms.ts`:

- A's sizes: a capital 22 and a castle town 16 on a whole map, 28 and 23 on a close-up, and their spacing, 0.3 and 0.2.
- C's seven inks, and that a realm in its own ink is drawn at full strength and not at 0.9.
- D's quarter, and a capital of 21, or 26.5 on a close-up.
- Close-ups were drawn for chart 42 only and never counted.
- The road strip (Issue #1633) and the prospect plate set a place's name in capitals by rules of their own. Nothing here touches them.
- Every other thing on the painted map that Issue #1616 left as a stand-in is still one.

## The files

- `stills/`, and `sheets/` they were shot from. `charts/` keeps the drawings a still or the table above uses, chart 29's two among them, and `mock/charts.ts` draws the rest again; `cuts/` is the plain screen's own dots.
- `mock/`, `sweeps/`, `probe/`: the code as it ran, from the tree at `5956fb85`, where it sat in `out/1611-capital-names/`. `mock/today/` holds copies of three engine files with the lettering opened up; `probe/same.ts` proves the copies draw the engine's own sheets when nothing is changed. The rest of `mock/` is Issue #1616's second sitting.
- `data/`: what the sweeps wrote. `moves.txt`, `no-beasts.txt`, `more-than-letters.txt` and the four `inks-*.txt` came after the independent read.

To run it again, from that tree:

```
node out/1611-capital-names/probe/same.ts
node out/1611-capital-names/sweeps/control.ts 1 120
node out/1611-capital-names/sweeps/near.ts
node out/1611-capital-names/sweeps/arms.ts 1 120
node out/1611-capital-names/sweeps/report.ts
node out/1611-capital-names/sweeps/on-marks.ts 1 120
node out/1611-capital-names/probe/room.ts
node out/1611-capital-names/sweeps/touch.ts 1 120
node out/1611-capital-names/mock/charts.ts
node out/1611-capital-names/mock/cuts.ts
node out/1611-capital-names/probe/contrast.ts 42-deep- 42-bright- 42-limned- 42-antique- 42-topographic- 42-ink- 42-nautical- 59-deep-
node out/1611-capital-names/probe/moves.ts
node out/1611-capital-names/probe/no-beasts.ts
node out/1611-capital-names/probe/more-than-letters.ts
node out/1611-capital-names/probe/inks.ts antique
node out/1611-capital-names/probe/inks.ts topographic
node out/1611-capital-names/probe/inks.ts others
node out/1611-capital-names/probe/inks.ts painted
node out/1611-capital-names/mock/ask.ts
node out/1611-capital-names/mock/wide.ts
node out/1611-capital-names/mock/stills.ts
node out/1611-capital-names/probe/phone.ts
```

## Corrected after the independent read, 2026-12-31

No way was drawn differently. The read is `out/1611-capital-names-read/notes.md`.

- C's inks: "no realm's name reads under 4.5" was true of chart 42 and not of today's antique on other charts. The sentence now says what was found on thirteen charts, in all seven dresses.
- D on the painted map: the `ask-01` caption and the notes now say that 60 realms' names move, that 4 near pairs part and that 1 new one forms.
- Chart 29's pair, as it is now and under D, is added to D on `ask-01`. It is the one new picture, and adding it was my choice. So D has four strips there and the others two.
- D on today's maps: "the realm stays" is now "the realm keeps its size", since chart 87's, pictured above it, steps aside.
- The names on today's maps are 4,748 and not 4,867, on `ask-02` and here: the 119 over were sea beasts, which the maps shown do not draw. With no beast, D moves 3 other names on the antique and not 4.
- What D moves beyond lettering is said: the shields of charts 29 and 59 and the painted woods on charts 42 and 59. So are the 2 realm names it makes larger.
- Room: 60 and 3 are the painted map's and the antique's; the topographic's 17 and 7 are added.
- Chart 59's pair is "the nearest of those 26", no longer "the worst".
- B on `ask-02` says that the topographic's faintest realm goes from 6.5 to 4.1, and the notes add what B does there on twelve more charts.
