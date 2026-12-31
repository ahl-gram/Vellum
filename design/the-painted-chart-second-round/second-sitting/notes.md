# The Painted Chart, second round, second sitting (Issue #1616)

Every chart here is a real world from the engine at sha `5956fb85`, and the chart number is the seed. The land and sea are painted by the shipped painter and pressed by the shipped encoder, except the two half-colour arms, which say so. The town marks, reeds, lettering, key, panels and name placing are this round's drawing.

This sitting covers items 6, 8, 9 and 10, and the redraws the first sitting asked for. It builds on the rulings in Issue #1616's comment 8238075017: the firm edge, limned in, deep first, pictures always, a pale vellum key, PAINTED with its sea, and the paint stepping aside under a theme.

## Look at these first

Each picture in `stills/` is one decision, laid out for a phone 390 dots wide and shot three dots to one. A gold letter is an option, "Today" is the control, and a red tag names anything made up. All 22 are under 8,000 dots tall.

1. `stills/ask-01a-marks-map.png` and `stills/ask-01b-marks-close.png`: the redrawn marks, both ways, beside the first sitting's.
2. `stills/see-01-names.png`: the name rule of ruling 6, drawn and counted. Nothing to choose.
3. The rest in number order, which is the order to ask them.

## Which picture shows which choice

1. **Painterly or inked (ruling 8).** `stills/ask-01a-marks-map.png`, then `stills/ask-01b-marks-close.png`. Behind them: `stills/ask-01c-marks-all.png`, all eight marks, the reeds, the keep-out boxes and the key; `stills/ask-01d-marks-explorer.png`, the Explorer's two sizes.
2. **Does ruling 6 govern today's maps too.** `stills/ask-02-today-names.png`.
3. **Which of today's maps get the pictures (Issue #1130's two open questions in one).** `stills/ask-03a-today-maps.png`. Behind it: `stills/ask-03b-today-close.png`. When it happens has no picture.
4. **The wait (item 6).** `stills/ask-04a-wait-map.png`, then `stills/ask-04b-wait-close.png`.
5. **The arrival (item 10).** `stills/ask-05a-arrival.png`, options A and B, then `stills/ask-05b-arrival.png`, option C and today's.
6. **Panels over places (item 8).** `stills/ask-06a-panels.png`, then `stills/ask-06b-panels-key.png` for the key. Only if the answer keeps the panels where they stand, `stills/ask-06c-kro.png`: may a panel cover a place that today's map names?
7. **How fast the land grows as you zoom (item 9).** `stills/ask-07-depths.png`.
8. **Castles half as big again close up, or not (item 9, Issue #1104).** `stills/ask-08-castles.png`.
9. **Lone trees (item 9).** `stills/ask-09-trees.png`.
10. **How fine the paint is (item 9).** `stills/ask-10-fineness.png`.
11. **How hard it is pressed (item 9).** `stills/ask-11-compression.png`.
12. **Half colour (item 9).** `stills/ask-12-half-colour.png`.
13. **The limned sea's words in the margin (ruling 9).** `stills/ask-13-margin.png`.

Each still was shot from the page of the same name in `sheets/`. Every sheet is in `charts/` as the drawing itself, every moment is in `frames/`, and the parts shown dot for dot are in `cuts/`. How large each close view stands is in `data/ask-crops.txt`, and the smallest words on each page in `data/phone.txt`.

## What each picture wears that is not ruled

A sheet has to wear something. Each page from `stills/ask-02-today-names.png` on says under its title which of my answers it is drawn with. Beyond those, every painted sheet has the paint as it is built today: every lone tree, one and a half times fineness, quality 80 and full colour (questions 9 to 12), each outside its own comparison.

**Where the panels stand.** They are moved off on `stills/see-01-names.png`, on the close-ups of `stills/ask-04b-wait-close.png`, and in the choice where a panel moves on `stills/ask-06a-panels.png`, `stills/ask-06b-panels-key.png` and `stills/ask-06c-kro.png`. Everywhere else a painted sheet has them where they stand today. That makes no difference on chart 42 whole, where nothing lies under one. It hides a place in two pictures outside question 6: Toatarautani, a farm, under the title on chart 42's deepest close-up (`stills/ask-01b-marks-close.png`, `stills/ask-01c-marks-all.png` and `stills/ask-09-trees.png`), and Nairza, a village, under the key on the small picture of chart 61 in `stills/ask-04a-wait-map.png`. Each of those pages says so.

## A. The marks and the reeds

- **Neither has a hard outline of the old kind.** Painterly is brushwork alone. Inked is a fine pen line over a light wash.
- **Both share the same keep-out boxes** (`MARK_BOX` in `mock/places.ts`), so names are laid out the same round either: the sweep over 120 charts gives one count for both, checked chart by chart.
- **They stand out from the land about equally, and less than the first sitting's.** Two measures say so. The light parts of a middling village read 1.3 to 1 against the land at 806 dots in both, against 1.7 for the first sitting's; a capital 2.0 painterly, 2.5 inked, 3.4 before; a farmstead at the deepest 1.4, 1.7 and 2.4 (`probe/stand-out.ts`, `data/stand-out.txt`). And each sheet was shot with its marks and without, at 806 across, and the dots counted that stand 1.5 to 1 or more off the very land under them (`probe/seen.ts`, `data/seen.txt`):

| The middling mark, dots seen | Painterly | Inked | First sitting's |
|---|---|---|---|
| Capital | 53 | 43 | 87 |
| Realm seat | 47 | 35 | 59 |
| Town | 31 | 22 | 32 |
| Village | 13 | 13 | 17 |
| Ruin | 16 | 7 | 12 |
| Hamlet, deepest | 40 | 42 | 85 |
| Farmstead, deepest | 27, the least 5 | 31, the least 16 | 36, the least 32 |
| Mill, deepest | 69 | 72 | 62 |
| Reeds, to a clump | 13 | 18 | 11 |

  Most marks are harder to see than the first sitting's in both directions. The mill and the reeds are easier in both, and the ruin is in painterly. The hardest to see on the whole map is the village in painterly and the ruin in ink, and the farmstead close up in both. That is the price of less cartoony, and it falls mostly on the farmstead and on the great castles. **The painterly reeds do not pay it**, as these notes once said: they show more dots than the first sitting's. By eye, though, on a plain screen many of a painterly clump's dots are its line of water, and the blades look like rough grass.
- **No village is lost to the land on charts 34, 47 and 61.** With the panels moved off, the faintest painterly village has 4, 7 and 5 such dots, and the faintest inked one 8, 6 and 7. Where the panels stand the faintest has none in either direction, because the key covers it: Duugbalik and Tengkebalik on chart 34, 100 and 74 parts in 100 under the key, and Nairza on 61, all of it. That is question 6. (Tengkebalik keeps a single dot in ink.)
- **The weak pairs, by shape alone**: colour taken away, 806 dots across. The figure is how many parts in 100 of the two outlines differ when one is slid over the other to fit best. A set is measured on what it stands on, so read across within a ground and not between grounds. Paper is `probe/pairs.ts` (`data/pairs.txt`); the painted land is chart 42's own, the middling pair of the marks that stand on it (`probe/seen.ts`).

| Pair | On paper: first, inked | On chart 42's painted land: first, inked, painterly |
|---|---|---|
| Village and ruin, whole map | 32, 51 | 50, 62, 48 |
| Hamlet and farmstead, deepest | 56, 58 | 52, 68, 67 |
| Hamlet and mill, deepest | 44, 55 | 27, 63, 67 |
| Farmstead and mill, deepest | 35, 45 | 40, 61, 60 |
| Village and hamlet, third depth | 56, 63 | not read |
| Realm seat and town, whole map | 51, 38 | 54, 49, 47 |

  On the land the three small marks are much further apart than they were. The hamlet is two cottages with a gap, the farmstead one barn beside a few furrows, the mill its wheel. **The realm seat and the town are nearer to one another than at the first sitting, on paper and on the land**, both now crowds of roofs behind a tall roof or keep. The seat keeps its flag. A village and a ruin are further apart in ink and about as they were painterly. `data/pairs.txt` also reads the marks on a made-up meadow, where every pair comes out further apart than on a real chart; the chart is the one to go by.
- **In the key**, the boxes the marks fill, at 806 dots: realm seat 11 by 11, town 9 by 8, village 9 by 4, hamlet 6 by 4. The seat was narrower than the town before, and the hamlet 4 by 4 beside an 8 by 5 village.
- **Weight.** Chart 42's deep sheet is 2.11 MB painterly, 1.78 inked and 1.74 with the first marks.
- **What painterly asks of a builder.** Its marks cannot be painted into the land's own picture, because roads and the coast are drawn over that and would cross them. They lie on top as small pictures with a clear ground. The house's encoder has no clear ground, so one that has would be needed.

## B. Today's maps

- `charts/42-antique-stay.svg` and `charts/42-antique-fall.svg` are truly placed, not a stand-in: the same layout code, checked to give today's own sheet byte for byte when nothing is changed (`probe/checks.ts`, `data/checks.txt`). No key is lit on either side.
- **The Waters of Lalo** lies 68 of its 272 dots on the new castle, against 11 on today's. It finds no other spot under ruling 6 either. River Noa lies 28 of 155 on Lamahai when names stay put, and none when they may move.
- **Chart 84** is where the marks bite: today LEAL and Liomiomere are printed over each other. With every place a picture, neither touches the other, and no name lies on a mark.
- **Printed over:** with names that move, 5 of the 4,859 names that today's maps print clear have one letter half covered by another name (Graund on 29, Mareramar on 54, Muatliaxco on 66, Stenurgfell on 28, The Rana Falls on 59); with names that stay, 4 do. None on either side loses half its letters (`probe/clear.ts`).
- On chart 84's deepest close-up the castle of Leal and Talair Mill stand on one another. Today's do too.
- **Faint lettering on antique is today's own fault.** 26 of 42 names on chart 42 read under 4.5 to 1 today at full size, and 28 of 44 with the new marks, two more names being drawn.
- **Issue #1130's second and third questions are one choice here**, because close up all three answers look the same.
- **A tension to know about.** The option Alex took for ruling 5 said every committed chart is drawn again. Option C here, close-ups alone, would draw none again. Ruling it is allowed, and it would narrow what he said.

## C. Ruling 6, counted

**Every word on the map**, over charts 1 to 120: places, rivers, lakes, woods, ranges, realms, seas and beasts, read off the finished sheets and set against today's own sheet, chart by chart (`probe/words.ts`, `data/words.txt`). A name today's map prints and the new sheet does not is a loss, whatever the totals say. **A name that is printed and cannot be read is counted too, further down.**

| | Lost, against today's with its key on | Lost, against today's with no key | Places half or more under a panel | Names on a mark |
|---|---|---|---|---|
| **Panels moved off** | none | 7 beasts' bynames or names | none | 71, on 54 charts |
| **Panels where they stand** | 1: Kro, chart 46 | the same 7, and 7 places under the key | 9, on 7 charts | 71, on 54 charts |
| **No key at all** | none | none | none | 69, on 52 charts |
| Names stay where they fall, today's maps | 39, on 32 charts | 39, on 32 charts | not counted | 480 |

- **Kro** is a village that lies wholly under the new key, which is larger than today's: 171 by 367 units on that chart against 190 by 330, and it starts 37 units higher. It is put as a question of its own, asked only if the panels stay: `stills/ask-06c-kro.png`. The new key alone also covers half of Elaelas on chart 89, whose name stands clear, and close up a panel would have to move on 50 of the 1,121. Counted there are the sheets where a panel, where it stands, covers half or more of a place's picture or of its name, and today's map prints that name clear of its own panels (`probe/clear.ts`, `data/clear.txt`). On 27 of the 50 the place's dot already lies under today's thin panel, with its name beside it in the clear; these notes once said 23, which left those out. Six more places lose their names under the key when the sheet is set against today's with no key (Fenen, Duugbalik, Brikditsa, Nairza, Casso and Cainean), and today's own key takes those six too.
- **The beasts.** A beast is drawn last, in the water the names have left. With a key on, today's map cuts Braukhjok (chart 32), Rauhoahai (42), Dathdra (52), Kred (81), Shechagi (98) and Ishirza (104) to the short name, and gives Pakgra (90) none, and the painted sheets do the same. With no key all seven stand in full. The Explorer opens with its beasts off. Two that were this round's own fault, Thilasli (72) and Metule (115), now keep their whole line (`mock/beasts.ts`).
- **Close up**, over 1,121 close-ups of charts 1 to 24: **none lost with the panels moved off, and 11 with them where they stand**, every one a place. Five are not printed: Litluantlan on chart 1, Bil on chart 2 twice, Azazar on 9 and Werilhollow on 16. Six are printed under a panel with half or more of every letter covered: Pen on chart 1, Soskin on 2, Zvu on 5, Len on 14, Gweiglade on 16 and Naxa on 20. Of the six, four have nothing showing, Zvu a hairline and Pen a sliver.
- **How that is judged, and what moves the figure.** Whole maps and close-ups are read by one counter, off each letter's own ink as a browser draws it (`probe/clear.ts`, `data/clear.txt`). A letter counts as covered when half or more of it is. Ask for every letter covered, or for half the letters, and the answer is 11 either way. Ask for a name with any part of its box under a panel and it is 19 (`sweeps/close-words.ts`, `data/close-words.txt`), because that also takes names whose tops a panel's edge only grazes, which can be read. These notes once said 5: the close-up counter took a name as present when it was in the drawing, panel or no panel, and could never count a realm's. Both are mended.
- **Printed over by another name.** Counted are names that today's map prints with every letter clear, and here another name's letters, or the dark edge round them, cover half or more of at least one letter (`probe/clear.ts`).

| | Panels moved off | No key | Panels where they stand |
|---|---|---|---|
| 120 whole maps, of 4,725 names | 8 | 8 | 8 |
| 1,121 close-ups, of 11,240 names | 1 | not counted | 3 |

  On the whole maps no name loses more than two letters: Graund on 29, The Waters of Kalai on 11 (two), Mareramar and Thimocove on 54, Muatliaxco on 66, Stenurgfell on 28, The Niodorvawater on 57 and The Hastsko Torrent on 85. Close up it is worse. **Chuanpec on chart 20 loses 7 of its 8 letters to The Empire of Pilel, with the panels moved off or not. Where they stand Xamual on chart 1 loses all 6 to The Fifth Sun of Tzanic, and Brei on chart 6 loses 2 of 4 to The Thiel Compact.** Two slighter cases fall under the measure and still look wrong: The Mandate of Taida cuts the tops of Taibaneikawa's letters on chart 24, and with the panels moved off The Fifth Sun of Tzanic runs over The Gulf of Tlo on chart 1, a name today's map does not print there. Today's own maps have 8 names on the whole maps, and 1 close up, with a letter covered so.
- **A moved key once lay on the name of The Vlidkrun Balka on chart 33**, a fault of this round's own, now mended.
- **On a mark, and where.** Of the 67 rivers, lakes and woods that stay on a mark with the panels moved off, 59 stand exactly where today's sheet prints them. The Dykva on chart 33 has stepped off a moved panel. The other 7 are names today's sheet does not print at all, which the new marks' own rule finds room for (`probe/spots.ts`, `data/spots.txt`). On 33 of the 71 a name covers half the smaller of itself and the mark, or more.
- **The worst is The Qaafara Flow on chart 119.** Its box covers 98 parts in 100 of Naimnaa's, and its letters and their edge change 68 in 100 of the dots of Naimnaa's picture. The page quotes the second.
- Pairs of names whose boxes overlap by more than the engine allows a river's: 167, against 165 on today's sheets. No name on a whole map is cut by the map's edge, where today's cuts 2. Close up the edge cuts 4 lakes' names with the panels moved off, where today's cuts 10; one of the 4, The Krygrel Ozero on chart 2, is whole today.
- On the round's four worlds only The Waters of Lalo is on a mark. The two directions gave the same layout on all 120 charts.
- **Counted the first way**, with no key: 3,074 of 3,075 places and 1,264 of 1,398 waters and woods are named, against 3,058 and 1,102 today, 3,037 and 1,120 if names stay where they fall, and 3,073 and 1,191 if one with no clear spot goes (`sweeps/names.ts`, `data/names.txt`).
- **Letters:** at full size and on a sharp screen no name reads under 4.5 to 1 on any painted whole sheet read, in all three seas. On a plain screen the deep sea leaves 0 to 3 a sheet, bright 5 and limned 13 of 44 on chart 42 (`probe/measure.ts`, `data/letters-*.txt`).

## D. The wait, timed

**The painter alone, first run in a browser's page** on this Mac, an Apple M4 Max (`timing/in-page.ts`, `data/times-page.txt`). Node agrees within 2 parts in 100 (`data/times-node.txt`). **How much slower a phone is: UNVERIFIABLE here.**

| Milliseconds | Survey | Lines and names | Paint | Press | All |
|---|---|---|---|---|---|
| Whole map, chart 42 | 344 | 61 | 1,502 | 131 | 2,038 |
| Close-up at the second depth, chart 34 | 743 | 35 | 2,311 | 113 | 3,202 |
| Deepest, chart 42 | 1,509 | 33 | 1,980 | 146 | 3,668 |

The lines and names there are today's. The issue's 2 and 3 seconds hold for the shipped painter.

**What the pictures say, each way run whole**, from asking to finished, five fresh runs of each and the middle one kept (`timing/sequence.ts`, `data/times-sequence.txt`). This has the names under ruling 6, the painterly marks and the reeds on it, laid by this round's code, which was written to be drawn from and not to be quick. It ran in Node, since the painterly marks are packed by Node here.

| Milliseconds | First lines, A | Finished, A and B | Rough painting, C | Finished, C |
|---|---|---|---|---|
| Whole map, chart 42 | 705 | 2,375 | 1,323 | 3,018 |
| Close-up at the second depth, chart 34 | 1,099 | 3,586 | 1,890 | 4,459 |
| Deepest, chart 42 | 2,026 | 4,086 | 2,692 | 4,761 |

- So the round's own marks and names bring the first lines 0.3 to 0.5 seconds later than the table above, and the painting about 0.4 later. Ruling 6's placing is about 100 of those milliseconds, and about 130 on the close-up, against today's 38 for the whole sheet, and the painterly marks about 100 the first time (`timing/plan.ts`, `data/times-plan.txt`). A builder should expect to win some of it back.
- The painter and what it needs come to 303 KB of code, 97 KB sent.
- **The rough painting in option C borrows the fine one's mountains.** The shipped painter stands them by the picture's own dots, so a rough painting alone puts most of them elsewhere: only 59 of chart 42's 139 stay where they were (`timing/rough.ts`, `data/rough.txt`). They would jump as the fine one came in. A builder taking C has to find the fine mountains first, and that time is in the figures.

## E. Panels over places

1,121 close-ups of charts 1 to 24, all five depths, with the key on (`sweeps/panels.ts`, `data/panels.txt`). Hidden means half or more of a mark's box under one panel.

- **Left where they are:** a place is hidden on 333 (30 in 100), a town or greater on 61. By depth, any place: 40, 13, 48, 13 and 35 in 100. The key hides most: 287 places, the title 101, the scale 43. On the 24 whole maps, one; on 120 whole maps, 9 places on 7 charts.
- **Moved off:** none hidden or touched anywhere. A panel moved on 377 of them (34 in 100). A moving panel also keeps off a realm's name, the sea's, and any name that would have nowhere else to go (`sweeps/close-words.ts`; `sweeps/panels.ts`, which looks at places alone, counts 360).
- **Thinned:** the panel is thinned to 55 parts in 100, the town and its name lie under it, and nothing is printed over it. Little of a town comes through. Of the part a panel covers, these are the dots still seen, against the same dots with the panel out of the way: Gor 23 in 100, Tatgan 3, Nairza 6, Duugbalik none, Tengkebalik 46, Toatarautani 8 (`probe/seen.ts`). Five lines of the panels' own words on chart 34's close-up fall to between 3.6 and 4.0 to 1.
- The places named in the brief: Gor 55 parts in 100 under the title, Tatgan 54 under the scale, Toatarautani 100 under the title, Nairza 100 under the key; on chart 34 Duugbalik 100, Tengkebalik 74 and Gangaibalik 15. Moved off: none of them.
- **Other honest answers, not drawn:** panels in the margin outside the map, which would make every sheet's map smaller; panels the reader folds away, which leaves them over the town until he does, and does nothing for a printed sheet; smaller panels, which hide fewer places and not none; and the mark printed again on top of the panel, which can be seen, and puts a town and its name among the panel's own words.

## F. By eye

**Growth.** The town marks grow by the engine's own step, 1.26 at each depth. "In step" gives the land the same. "Faster" carries round one's second-depth size on by the same rule. On the close-ups of Toatauhe the painter finds room for 94, 62, 26, 26 and 7 mountains in step, and 74, 31, 12, 5 and 0 the faster way (`probe/stamps.ts`, `data/stamps.txt`).

**Fineness, pressing and half colour** (`measure/fineness.ts`, `data/fineness.txt`, eight sheets). Sizes are as they stand in the sheet. Distance is from the paint before pressing, and higher is nearer.

| Chart 42, deep | Size | Paint | Distance |
|---|---|---|---|
| 1.5 times, quality 80 (now) | 850 KB | 1.6 s | 37.3 dB |
| 1 times | 417 KB | 0.8 s | 36.0 dB |
| 2 times | 1,402 KB | 2.7 s | 38.4 dB |
| Quality 70 | 649 KB | the same | 36.0 dB |
| Quality 90 | 1,330 KB | the same | 39.9 dB |
| Half colour | 680 KB | the same | 35.4 dB |

- Half colour is 16.8 to 22.6 parts in 100 lighter and 1.2 to 2.4 dB further off over the eight.
- **The trial encoder at full colour against the shipped one, same picture:** within 44 bytes and 0.00 dB on all eight. So half colour is the only thing that differs between the two arms.
- The Glass enlarges a sheet to 2,553 dots across at most on a sharp laptop before it draws the next close-up, against 2,250 painted. A phone (1,853) and a plain screen (1,277) never ask for more than is painted.
- Mountains stand elsewhere at each fineness, for the reason under D.
- **What moves the painter's pins** (`handbook/specs/rulebook.md`, the painter byte pins). They pin what the painter makes of a given fineness and quality. Another fineness or quality is asked for by the caller, so the painter's code is untouched, and the pinned pictures would be drawn again only to go on pinning the settings that ship. Half colour changes the encoder, which draws stage three again on purpose. Nothing ships a painted sheet yet, so none of the three draws a committed chart again.

## G. The arrival

Today's frames are the house's own style rules, stopped at each moment. The lengths of the painted ones are the house's too: 1.2 seconds to ink, 1.2 to dry, a third of a second to settle. **The paint running out from the coast is mine, and not in the issue.**

## What a builder must match, once ruled

- The world is untouched. Every mark stands on its foot where the engine put the place.
- The keep-out boxes in `mock/places.ts`, and the name rule in `layNames` in `mock/names.ts`: great places first, then small, and a name looks elsewhere before it lands on a mark. **Then the sheet is checked against today's own sheet, laid round today's own key** (`todaysSheet`), and every name of every kind that today's prints and this one lacks is held at today's spot before the rest are laid again. If a panel lies on that spot the name takes the nearest step off it.
- **A name that today's map shows clear is not printed over by another, realms' names included.** The mock does not hold this. A realm's name is set last, as large as it can go, and where nothing fits it takes the spot the engine gives it, whatever lies there. The builder has to set it with the rest, or make room for it. The names to test it on are under C.
- **The name rule and the panels go together.** No name is lost if the panels move off. If they stay, a place under one loses its name with its picture.
- A beast that today's sheet names in full keeps its full name (`mock/beasts.ts`): the names are laid again round it where they had cut it short.
- A moved panel takes the nearest clear corner, and failing that the nearest clear spot along the frame, clear of places first and then of the realms' names, the sea's and any name with nowhere else to go (`mock/panels.ts`, and the second look in `planSheet`).
- **To cure, not to match: the pale sea's margin line.** On a plain screen `VELLUM · CHART № 42 · PAINTED, LIMNED SEA` reads 4.2 to 1 against its margin under all three wordings, and the house's floor is 4.5 (`data/letters-worlds.txt`). The brown needs to be darker. The bright sea's line reads 9.2 and the deep sea's 8.7.
- **To cure: a moved scale bar stands too near the compass on some close-ups.** On chart 21 at the fifth depth (window 0.75 0.5859375) it stops 10 units above the N, and its shadow reaches it; on chart 24 at the third depth it is 1 unit from the ring. It lies on the compass on none of the 1,121 (`probe/clear.ts`). The mock keeps a moved panel off places and names and does not ask for room round the compass.
- The land's growth on a close-up is `zoomFor("step", depth)` in `mock/depths.ts`.
- In ink on a whole map the pen is heavier, and lighter on a close-up (`ANTIQUE_FAR` and `ANTIQUE_NEAR` in `mock/antique.ts`).

## What is NOT ruled

**Stand-ins, each tagged on its picture:**

- the flat land and sea colours before the paint comes, and under it while it comes, tagged in red on every picture of the wait and the arrival that shows them;
- the whole map enlarged while a close-up is drawn: enlarged by hand, since no painted sheet has been in the Explorer;
- the meadow behind the eight marks in `stills/ask-01c-marks-all.png`, said in the words above it.

**Stand-ins from the first sitting, still standing:** the compass in the water, the realm colours along the borders, the panels' shadow and aged corners, the larger realm names and the arched sea name.

**Values I picked to make the picture:** the eight marks' sizes; the small marks drawn 1.1 to 1.6 times larger in the key; how much a thinned panel lets through (it keeps 55 parts in 100); how far a name may step off a panel (32 units, and 12 for a place's); which lone trees go when half do; the first close-up as the step at which a dot turns to a picture, in option B of `stills/ask-03a-today-maps.png`; a third of the fineness for the rough painting; the word Painting in the status line.

**Not drawn:** a road strip (Issue #1633); a painted sheet moving in the real Explorer; the bright and limned seas for the wait and the arrival, which are drawn in deep alone.

## Mine, not asked for

- The paint running out from the coast.
- The rough painting first, then the fine.
- Castles, once asked whether they grow half again, as a question of its own.

## The code, and the exact-arithmetic rules

Nothing is proposed for `src/prospect/`, so nothing answers to the prospect byte pins. No library is proposed. No drawing code calls the clock or chance; the files in `timing/` and `measure/` read the clock, which is what they are for. Read against `vellum/prospect-libm-clock-free` and `vellum/paint-libm-clock-free` at this sha (`probe/lint-bytes.ts`, `data/byte-rules.txt`), these would be stopped:

- **Painterly marks** (`mock/solids.ts`, `mock/brush.ts`, `mock/dress.ts`): `**` twice, a squaring that can be written as a product. The prospect rule also stops `Float32Array` four times and `Uint8Array` once. The clear-ground pictures (`mock/png.ts`) use Node's own packer and would not ship as they are, so what a browser's page would take to pack them is UNVERIFIABLE here.
- **Inked marks and reeds** (`mock/pen.ts`, `mock/reeds.ts`): `Math.pow` three times, for how the pen thins as a mark grows. It needs a table of five depths in its place.
- **Growth at depth** (`mock/growth.ts`, `mock/depths.ts`): `Math.cbrt` once and `**` three times. A table of five numbers again.
- **The key** (`mock/key.ts`), for the patches of paint it shows: `Float64Array` twice, `Int16Array` and `Uint8Array` once each under the prospect rule. The painter's own rule allows them.
- **Half colour**, read in the trial encoder that has it (`design/the-painted-chart/measure/own-encoder/encode.ts`): the painter's rule stops `Number.parseInt` once and `Uint16Array` once, in the parts the shipped encoder has since rewritten. The half-colour path itself is averaging, and stops at neither.
- **The writing-out** (`mock/picture.ts`): `Buffer.from`, Node's own, once.
- **Name placing, beasts, panels, lone trees, lettering, lines and the three seas:** clean under the prospect rule. The paint rule stops some on plain globals alone, such as `Set` and `Map`.

**Which of these would land in `src/render/paint/`, where the painter's rule binds:** the lone trees, a painting that borrows another's mountains (option C of the wait), half colour, painterly marks and reeds if the painter makes them, and the number that growth at depth hands it. The rest are the renderer's or the site's.

## Run it again

From a tree at `5956fb850193f0ee9bb65ef7aca8cc6a7ab61b03`, with this folder's code in its own `out/1616-second/`, and with `node` before each:

```
out/1616-second/mock/charts.ts          # every sheet, into charts/ (--list names them)
out/1616-second/mock/specimen.ts        # the eight marks side by side
out/1616-second/mock/frames.ts          # the moments, into frames/
out/1616-second/mock/cuts.ts            # the dot-for-dot parts, into cuts/
out/1616-second/mock/ask.ts             # the pages, into sheets/
out/1616-second/probe/phone.ts          # each page at 390 dots, and its height
out/1616-second/mock/stills.ts          # the pictures, into stills/
out/1616-second/probe/checks.ts         # the copies against the shipped painter and today's sheets
out/1616-second/probe/measure.ts worlds # and names, antique, closeups: the letters
out/1616-second/probe/pairs.ts
out/1616-second/probe/seen.ts           # each mark against its own ground, and what shows through a panel
out/1616-second/probe/stand-out.ts
out/1616-second/probe/stamps.ts
out/1616-second/probe/crowded.ts        # marks that touch on charts 75 and 84
out/1616-second/probe/lint-bytes.ts
out/1616-second/probe/words.ts 1 120 > data/words.jsonl     # every word; then: words.ts sum data/words.jsonl
out/1616-second/probe/spots.ts > data/spots.txt
out/1616-second/probe/clear.ts plan world 1 120         # and: plan antique 1 120, plan close 1 24; then: clear.ts read; clear.ts sum
out/1616-second/sweeps/names.ts 1 120 > data/names.txt
out/1616-second/sweeps/close-words.ts 1 24 > data/close-words.jsonl   # then: close-words.ts sum data/close-words.jsonl
out/1616-second/sweeps/panels.ts 1 24 > data/panels.jsonl   # then: panels.ts sum data/panels.jsonl
out/1616-second/timing/node.ts
out/1616-second/timing/in-page.ts
out/1616-second/timing/plan.ts
out/1616-second/timing/rough.ts
out/1616-second/timing/sequence.ts      # each way of waiting, run whole
out/1616-second/measure/fineness.ts
```

`mock/out-root.ts` names the one folder all of it writes to.
