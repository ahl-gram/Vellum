# Issue #1200: the engraved plate of a close-up's hamlet, the design round

Drawn from the designer tree at d37b7b0570d37f5e2910fba293a0397408b0982b (origin/main), with no source edited, for the sitting on the hamlet plate (Alex's rulings, Issue #1200 comment 7260365216: hamlets only; a hamlet named by its fixed lattice spot and drawn from the main chart; the water the close-up you came from drew; a round first). Every plate here is real engine output for a real hamlet on a real close-up, drawn on the very random streams the plan's build would give it (`hamlet:<ix>,<iy>`), so a built plate stands exactly as drawn.

## Look first

1. stills/sheet-overview.png: every hamlet in a row, today's engine (the control), direction A and direction B. Decisions 1 and 2.
2. stills/room-42-kaki-control-1280x800.png beside stills/room-42-kaki-b-1280x800.png: the Prospect room as a hamlet would open it, today's words against the round's. Decisions 1 and 3.
3. stills/sheet-strand.png: the inland hamlet whose ground in front is the main chart's coast. Decision 4.
4. stills/sheet-words.png: every hamlet's ribbon and note, today against the round's. Decisions 2 and 3.

## The directions

- **The control**: today's engine, unchanged. Three or so cottages small on the far horizon, a shepherd and two sheep on the near rise (a fisher and his dog by the sea), the ribbon "a hamlet under the greenwood" (or the pinewood, the open fields, the strand) whatever the water, and the engraver's note from the lists the room writes for a town.
- **A, today's picture with a hamlet's words**: the same picture; the ribbon names the water (by the sea "a fisher hamlet upon the Great Woaku", by a river "a river hamlet under the greenwood", inland as today); the note drawn from three new lists a few households can bear; the room's second line "drawn side-on from the hamlet's own ground".
- **B, a hamlet drawn as a hamlet**: the same households (the engine's own cottages for the place) brought down off the horizon onto the near meadow and drawn larger, loosely gathered with a byre and a hayrick, smoke from the hearths. Inland, about a green with its well, geese and a woman drawing water. By a river, the river runs in front at a ford of stepping stones, with a punt and washing on a line. By the sea, a shingle strand with boats drawn up, nets on poles, a fisher and a plank jetty. The key names what is drawn ("The Well", "The Ford", "The Jetty"). The ribbon as A, but "a hamlet at the ford" by a river, since B draws the ford.

## The places, and why each

Chosen by the round's sweep (measure/sweep-hamlets.log) and the planner's census, each a hamlet on the close-up named, with the water that close-up drew:

| sheet | hamlet | close-up | water | why |
|---|---|---|---|---|
| stills/sheet-42-kaki.png | Kaki, chart 42, hamlet:35,33 | Lamahai, band 5 | none | the hamlet the browser check reads |
| stills/sheet-42-taumotai.png | Taumotai, chart 42, hamlet:29,33 | Paukilua, band 3 | none | inland though the main chart sets the sea beside it |
| stills/sheet-42-poakoa-loatunui.png | Poakoa, chart 42, hamlet:35,19 | Loatunui, band 3 | the sea | by the sea |
| stills/sheet-42-poakoa-laukuwelua.png | the same Poakoa | Laukuwelua, band 3 | none | the tie, broken by the close-up you came from (ruled; shown, nothing to decide) |
| stills/sheet-7-woapua.png | Woapua, chart 7, hamlet:25,26 | Tau, band 3 | the sea | by the sea |
| stills/sheet-15-valgu.png | Valgu, chart 15, hamlet:24,17 | Stanbyl, band 3 | the sea | by the sea, a northern culture |
| stills/sheet-42-raukona.png | Raukona, chart 42, hamlet:24,35 | Paukilua, band 3 | a river | by a river |
| stills/sheet-2-bren.png | Bren, chart 2, hamlet:30,23 | Soskin, band 3 | a river | by a river, a northern culture |
| stills/sheet-26-talethi.png | Talethi, chart 26, hamlet:10,32 | Nonraihaven, band 3 | none | inland on a continent: the census's five charts are all island or archipelago worlds |
| stills/sheet-15-vlarvladov.png | Vlarvladov, chart 15, hamlet:46,36 | Stal, band 3 | none | its whole ground in front is the main chart's sea; the three ground readings all differ |
| stills/sheet-7-mamupau.png | Mamupau, chart 7, hamlet:35,7 | Numowopua, band 3 | none | strand today, fields under either new reading |

Chart 42's village Lokai closes the overview for scale (plates/plate-42-lokai-village-today-antique.svg).

Each place sheet shows both plate dresses, antique then ink, every plate at its true 520 px with its ribbon, note, key and size under it. Every plate is in plates/ as SVG with a 1400 px PNG twin in plates/png/. The 2x crops are stills/crop2x-<place>-<direction>-<dress>-hamlet.png (the hamlet and the ground round it) and stills/crop2x-<place>-<direction>-antique-words.png (the cartouche and ribbon). stills/sheet-small-sizes.png shows the plate at 400, 240 and 150 px (150 is a cutting in the Chart Table's drawer). The room stills are stills/room-*.png at 1280 by 800, and stills/room-42-kaki-b-1024x768.png, the 1024 by 768 desk frame a phone shows.

## The menu

Each decision's first option is the designer's recommendation, marked as mine; the ruling is Alex's.

1. **The picture.**
   - (a) *Recommended (mine).* B: a hamlet drawn as a hamlet, nearer, with its byre, rick, smoke and its water's own work (green and well, ford and washing, strand, nets and jetty). Costs: new drawing code under src/prospect/ (411 lines in the mock's code/mock/hamlet-b.ts, its plumbing included, which a build splits under the house's 400-line file limit), tests for its layout and its new key entries beside the armless byte pins every new hamlet plate owes, and plates about 11 KB larger (median 131 KB against 120 KB). Gives up: the hamlet no longer stands on the horizon as every other prospect's place does.
   - (b) A: today's picture, its cottages small on the far horizon. Costs nothing new to draw; gives up any sign that this is a hamlet and not a small village.
   - Stills: stills/sheet-overview.png, stills/crop2x-42-kaki-b-antique-hamlet.png beside stills/crop2x-42-kaki-a-antique-hamlet.png, stills/sheet-small-sizes.png.
2. **The ribbon's words.**
   - (a) *Recommended (mine).* Name the water: "a fisher hamlet upon <the sea's name>", "a river hamlet under the greenwood" (with A) or "a hamlet at the ford" (with B), inland as today.
   - (b) Today's, which ignore the water: Poakoa on the shore reads "a hamlet under the pinewood".
   - Stills: stills/sheet-words.png, stills/crop2x-42-poakoa-loatunui-a-antique-words.png beside stills/crop2x-42-poakoa-loatunui-control-antique-words.png.
3. **The note on the room's slip, and its second line.**
   - (a) *Recommended (mine).* Three short lists for a hamlet (by the sea, by a river, inland), drawn the same way as today's, and "drawn side-on from the hamlet's own ground"; the lines open to Alex's own pen.
   - (b) Today's lists, written for towns: Raukona gets "Willow baskets of palm wine wait at the landings for the spring rise", Vlarvladov "Known along the road for its stubborn mules and honest scales", and the room says "drawn side-on from the town's own ground".
   - Stills: stills/room-42-poakoa-loatunui-b-1280x800.png beside stills/room-42-poakoa-loatunui-control-1280x800.png, stills/sheet-words.png.
4. **The inland hamlet before the main chart's coast.** Drawn inland as its close-up draws it, such a hamlet already takes no water. But the ground in front of it is read from the main chart two cells toward the viewer, which for these hamlets is the main chart's sea and beach, so it gets dunes, palms and "a hamlet of the strand".
   - (a) *Recommended (mine).* The land behind the coast: leave the main chart's sea and beach out of the ground in front and read what land is left (fields, greenwood, pinewood, fens), else the hamlet's own ground, else the fields. Vlarvladov becomes "a hamlet of the fens", which its own note already says ("Reed-cutters work the fens at low water").
   - (b) The open fields, wherever the strand would be picked.
   - (c) Keep today's dunes, palms and "of the strand".
   - Stills: stills/sheet-strand.png, stills/room-15-vlarvladov-b-land-1280x800.png beside stills/room-15-vlarvladov-control-1280x800.png.

## What was measured, and the command behind each

All from the designer tree's root; logs in measure/.

- **How often each water comes up**: `node out/1200-round/measure/sweep-hamlets.ts` over the planner's census windows (charts 42, 7, 2, 15, 23; the first six towns of each; band 3 round the town and one lattice step over): 676 hamlet appearances on 60 close-ups, the same count as the planner's census; drawn by the sea 7, by a river 8, inland 661 (measure/sweep-hamlets.log, measure/hamlets.jsonl). Charts 26 and 33 (continents): 269, of which 267 inland (measure/sweep-hamlets-continent.log).
- **The strand case**: 49 of the 661 inland appearances are dressed as the strand today, 11 of them beside the main chart's sea and 38 not beside it but with the sea in their band; on charts 26 and 33, 37 of 267. Readings (a) and (b) of decision 4 each change exactly those and nothing else (the same sweep, its fieldsArm and landArm columns).
- **Towns are not in the same case**: `node out/1200-round/measure/town-strand.ts $(seq 1 40)`: charts 1 to 40 hold 40 standing main-chart places that are not harbours, all villages, and 1 of them (Gastkala, chart 32, a river village, whose plate draws its river and so shows only the word) reads its ground as the strand with sea in its band (measure/town-strand.log). A rule for hamlets alone leaves every town's plate as it is.
- **The control is today's engine**: the round's copied plate pipeline, with no direction hooked in, draws all 26 places of chart 42 in both dresses byte for byte as today's engine (`node out/1200-round/measure/copy-fidelity.ts`, 52 of 52, measure/copy-fidelity.log).
- **The stills are reproducible**: the build run a second time into another folder writes the same 80 plate SVGs (`diff -rq` of the two, empty).
- **Sizes**: manifest.json, per plate. Antique: the control 96.7 to 129.0 KB (median 120.4), A the same picture, B 105.5 to 137.4 KB (median 131.5). Ink within 1 KB of each.
- **Time**: `node out/1200-round/measure/time-b.ts`: in Node, warm, the median plate takes 1.5 to 1.7 ms for the control and 1.8 to 1.9 ms for B over three hamlets (measure/time-b.log); the mock works B's layout out three times per plate, so a build costs no more. A comparison on one loaded machine, never a bound.
- **The byte-identity rule**: `node out/1200-round/measure/prospect-rule.ts` runs the house's own `vellum/prospect-libm-clock-free` (`prospectLibmClockFree` in scripts/lint/source-shape.ts at this sha) over the round's code: hamlet-b.ts, words.ts, engrave.ts, picture.ts and hamlet-site.ts are clean, and the same harness reds 3 times on a witness carrying a libm read, the clock and a power (measure/prospect-rule.log). B reads `Math.floor`, `Math.min` and `Math.max` alone; its rotations and scales are SVG transforms, as the engine's beached hulls already are.
- **The room**: the plate shows 678 by 500 px at a 1280 by 800 window and 545 by 402 in the 1024 by 768 desk frame; with a hamlet laid in, the view switch and the Ribbon's road read `display: none` as the round's script staged them, per the plan's contract, which the build, not this round, delivers (sheets/room-shots-result.json).
- **The stills**: every shot through `scripts/design/shoot.ts` (sheets/shots.json, sheets/room-shots.json): no 4xx response, no console error, no page wider than the width it was shot at (sheets/*-result.json).

## For whoever builds it

Be faithful to: the ruled direction as drawn, with B's code in code/mock/hamlet-b.ts as the reference. Its streams are named forks, `prospect:hamlet:<ix>,<iy>:e:hamlet-seat`, `:e:hamlet` and `:e:hamlet-land`, and a port stands every cottage, stone and goose where these stills do only if it keeps both the fork names and the order of the draws on each (the `:e:hamlet` fork feeds, in turn, the strand's hatching and shingle, the ford's stones, the river's lines, the trees, the green, the smoke and the washing); the ribbon's words in code/mock/words.ts; the note lists there; and the ground rule decision 4 picks (`bandFor` in code/mock/hamlet-site.ts).

Not ruled, whatever the sitting picks, unless Alex says otherwise:
- Which line of a list a hamlet draws: the lore writer's draw on the room's fork, as for a town. The lists are what is ruled.
- The "pressed in 370ms" line in the room stills: the town's own press, left by the room before the hamlet was laid in.
- The room stills lay the plate in and write the slip by script (code/mock/room.ts), as the plan's job and `writeNote`, `writeFolio` and `writeRoads` would; the plan's contract half, not this round, rules the room's switch and road.
- B by the sea with a sea beast in the bay, or with the engine's one-in-twelve serpent, was never drawn: none of the three sea hamlets has either. Where B seats the beast (`serpentY` in code/mock/hamlet-b.ts) and the serpent (`geometryB`) is unseen code, not ruled.

Choices that are mine and ruled only if Alex rules them (B): how near (`DROP`) and how large (`S_FRONT`, `S_BACK`) the hamlet is drawn, where the cluster stands (`CLUSTER_CX`, right of the figures), the byre's and rick's size and their thatch wash, no trees on the strand or the bare hills. Bold delight, mine and flagged: the geese on the green, the woman at the well, the washing on the line and the woman at it, the smoke, the fisher at the nets, and the key's new entries.

Already true of the engine and kept: a hamlet drawn by a river stands its cottages otherwise than drawn dry, since the river bank lowers its ground; by the sea and inland its cottages are the same (the planner's out/1200-dry-run/1200-checks.log, 10 of 10 places).

## What could not be drawn truthfully

- **390 by 844**: shot and refused. The shared camera, asked for the room at 390 by 844 as a phone, answered "laid out 1024px wide, not the 390px asked for" (sheets/phone-shot.json, sheets/phone-shot-result.txt): the page's viewport is 1024 wide. A phone shows the 1024 by 768 desk frame (`handbook/specs/ui-design.md`, The room and its furniture), shot as stills/room-42-kaki-b-1024x768.png, where the plate stands 545 px wide before the phone scales the frame to its screen.
- **The room's gloss** "The same place, chart and year always press the same plate" stands untrue for the rare hamlet two close-ups disagree about (Poakoa presses two plates); left as it is in these stills.

## Left out

- No new references: the round leans on Issue #747's reading of the Civitates (design/prospects-after-braun-hogenberg/refs/NOTES.md), and no library was tried or proposed.
- The sheets link the house faces from `/design/kit/fonts.css` and were shot served from the main checkout; opened from the file system their captions fall back to the serif stack. The kit in the main checkout matches the designer tree's but for a stray `.DS_Store`.

The code as it ran is in code/ (mock/ draws, measure/ measures); it ran from the tree `.claude/worktrees/designer-1200`, so its paths name the main checkout's out/1200-round/ (`OUT_ROOT` in code/mock/build.ts, overridable with `OUT_1200=`).
