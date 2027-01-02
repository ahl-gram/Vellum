# The chart's own dress

The charts are the thing the site exists to show, and they are dressed on their own terms.

This file holds how a chart is dressed, in the renderer and in what the site does with a drawn
sheet. The world the chart draws is `handbook/specs/engine-invariants.md`'s; what a change to the dress
costs (a regen, the golden, a re-roll) is `handbook/specs/rulebook.md`'s; the site's own look around the
chart is `handbook/specs/ui-design.md`'s, and its preamble's rule that the guard pinning a named value is
right if the two disagree holds here too. Read it before any change to a chart's dress: a style, a
layer's ink, a label's treatment, or how the site mounts a sheet.

**A style is a palette over identical geometry.** Antique, topographic, ink, nautical and painted
draw the same world; only the colours, the paper, the lettering, the marks and whether the land and
the sea are painted change. Antique is the default and is what a bare request draws.

**A style also names its marks.** A capital and a realm seat wear the style's `seatMark`, one row of
`SEAT_MARKS` in `src/render/seat-marks.ts`: the castle in antique, ink and painted, the star in topographic
and nautical. The row holds the mark's box, which its name stands off, its halo, and whether the
feature names keep out of that box (`featureNamesKeepOff`); no row asks for that today.

**Ask of a new dress which one it replaces; the answer may be none.** On the Ribbon the limner's
colour took the place of the antique dress rather than becoming a third option, because an Ogilby
plate was sold plain or hand-coloured, which is ink and antique already (Alex, 2026-09-03,
Issue #426). The painted chart replaces none of the four it stands beside (Alex, 2026-12-26,
Issue #1611).

**Painted is one chart style's name and no other dress's.** A plate the limner's washes colour, the
town in antique or the Ribbon in antique, is hand-coloured.

**A painted sheet is one picture with lines over it.** A style that carries the `paint` group
(`PaintDress` in `src/render/painted-style.ts`) has its land, relief, woods, reeds, rivers and sea made
by the painter in `src/render/paint/`, as one picture under everything else and out to the sheet's edge;
every other style carries `paint: null`. **No layer may hide the picture.** `mapLayersFor` in
`src/render/map-renderer.ts` gives every layer its answer on a painted sheet, with a theme and with
none, and `test/render/painted-sheet.test.ts` holds the list, so a new layer turns it red until it has
one. Under a theme the land's own path is filled with plain ground, which takes the paint off the land
and leaves it on the sea, and the rivers are drawn as lines. The coast stays one path in `layer-land`.

**A painted sheet is drawn in two parts, its lines and then its picture**, since the lines are ready at
once and the paint takes seconds (`drawInTwoParts` in `src/render/map-renderer.ts`). The names are
settled once, before both, and the painter is handed their boxes, so its trees keep off them. The two
parts joined are the whole sheet to the byte, which is what `renderMap` returns. The picture is one and
a half dots to a unit of a 1500 sheet (`PICTURE_VIEW` in `src/render/picture.ts`).

**A painted sheet of any width has the 1500 sheet's mountains, hills and reeds**, each in its place and
at its size for that sheet; only its trees differ, by the few that keep off names standing elsewhere. The
picture is painted at 1500, with all its dots, and laid by the map inside the margin, not by the
sheet's edges, because a margin is a whole number of units and two widths are not quite one scale apart
(`pictureFrame` in `src/render/picture.ts`). Its reeds are the marsh tufts of an engraved sheet 1500
wide (`marshTufts` in `src/render/layers/glyphs.ts`), and a sheet under a theme has none.

**A part of a painted sheet that lies off the land wears inks of its own**: the open water, the panels,
the compass, the margin and a theme's rivers, each a row of `inks` in the `paint` group.

**Every name on a painted sheet is written twice in one place**: a wide faint edge, and over it the name
on a narrow strong one, so it reads on forest, snow and sea alike with no plate behind it, which would
hide the paint (`nameNodes` in `src/render/layers/lettering.ts`). The edge copy is `aria-hidden`, so a
name is read aloud once. A name's ink says what it names: a place, a range and a wood wear the land's
letter, a realm its gold, water and the sea their own, all at full strength, each a row of `lettering`
in the `paint` group. A capital and a castle town are in capitals and small letters, each at a size of
its own, and stand where their capitals would. A small word on a panel or in the margin is thickened in
its own colour (`smallPrint` in the same file); the map's title is not. A theme changes none of it.

**A painted sheet changes how a name is drawn, never the room it claims.** Every name claims the box it
claims on an engraved sheet, so no name, mark or tree moves for the lettering, and a new rule for a
painted name keeps to that unless it means to move names (`test/render/painted-lettering.test.ts` holds
it).

**The sea's name and the great compass of a painted sheet take the open water that is left**, once every
other box is claimed (`seatOpenWater` in `src/render/layers/open-water.ts`). The name goes first, in
capitals on a rising curve, at the largest of its sizes that has a clear place and at the clear place
furthest from land. The compass is then as wide as the water allows between the boxes, the slanted
name's room among them even where the name stands on its curve, lies under the land and is cut by
the shore. Where no curve has room the name stands slanted in the spot every other style gives it, and
where no great compass has room the small one is drawn. Both read the boxes the other names claim, so a
change that moves a name may move them. A sheet of any other width keeps both where the 1500 sheet has
them (Alex, 2026-12-31, Issue #1641), and one looks again only where something of that sheet's own stands
in its place, which for the compass means inside its outer ring.

**A painted sheet's roads and borders lie on a casing each**, wider than the line, whose colour, width
and strength are that group's too. A road's is pale on the painted land, where it is easiest to find,
and dark under a theme, where a pale one is lost on the theme's pale ground (Alex, 2026-12-31,
Issue #1641). A border's is pale on both, and a theme's rivers have none.

**A close-up is refused in a painted style** (`layOut` in `src/render/map-renderer.ts`), with a
sentence that says to draw it in another.

**A derived plate falls back through the dresses in order**: an ink chart yields an ink plate,
anything else yields antique. That two-dress rule is why a mixed collection reads honestly, and each
sheet keeps the dress it was drawn in rather than being harmonized to its neighbours.

**The prospect plate's antique is hand-coloured, its ink is plain.** The engraved town (Issue #754)
lays a limner's washes over its hatching on the antique dress alone: roofs, grass, wood, water, the
far hills, the ground a bird's-eye looks down on, the people's skin, the rider's horse, the ships'
pennants and the cartouche, each a token in the `limner` group on `MapStyle` in
`src/render/style.ts`, and every other dress carries `limner: null` and draws the plate in line. The
people's clothes are the realm's tinctures, through the same heraldic palette the arms use.

**The ribbon plate's antique is hand-coloured, its ink is plain.** The Wayfarer's Ribbon draws its
antique dress as the ribbon of `design/ribbon-limner/c-painted-42.png`: cloth-edged strips in a land
wash between gamboge bands, every league numbered in the road, vermilion roses and roofs, verdigris
woods, azurite water and a swallow-tailed title banner. Its pigments are tokens in the
`ribbonLimner` group on `MapStyle` in `src/render/style.ts`, beside the `limner` group's vermilion,
the style's `river` for azurite and its `road` for the sepia shading, and every other dress carries
`ribbonLimner: null`. The ink dress draws the plain impression: the same layout, events and captions
in line, with no wash, no band and no banner. `ribbonDress` in `src/itinerary/dress/context.ts`
resolves which, and a hex colour on either dress that is not one of those pigment tokens, the dress's
own paper, inks or land, or its road or river, fails `test/itinerary/ribbon-dress.test.ts`. In both
dresses each caption is seated inside its own strip by `seatCaption` in `src/itinerary/dress/seats.ts`:
its house-estimated box stays 9 units inside the strip's long edges and under the continuation line,
clear of the compass rose, the towns' houses, the league numbers, the road and the other captions; it
keeps today's seat where that fits, and otherwise moves inward or along the road, to the road's other
side, onto shorter lines if it is a description, across the road under its town on a backing of the
dress's ground, or down to seven tenths of its size; a caption with no clear seat takes the least
crowded one inside its strip, backed; and a decoration glyph under a caption gives way to it.
`test/itinerary/ribbon-seats.test.ts` holds the class over the frame guard's sweep. A border the road
crosses into another named realm is captioned where the road enters it, in the traveller's voice (one
of three phrasings the road's own fork picks, "here you enter", "here begins" or "the road passes
into", then the realm's own name as the world spells it), and ruled straight across its strip in the
dress's border tokens (`borderStroke`, `borderDash`, `borderOpacity`) at a width of 1.1 written at the
layer, the road casing's, not `borderWidth`, which the chart scales by its own k and the plate does not,
the line giving way to every town, summit, crossing mark, rose, league number and continuation line it
would cross and running under lettering, which stands on its backing where the line meets it (`borderLines` in `src/itinerary/dress/border-line.ts`); the road's entry into the
chart's named forest is captioned the same way ("the road enters", "the way runs into" or "into the
shade of", then the forest's name), the forest being the wood the chart's own gate names, its largest
stand of the five forest biomes, 25 cells or more (`namedForestBlob` in `src/render/named-forest.ts`),
whether or not the chart found room to letter it. On the hand-coloured dress the realm names ride the left
gamboge band at each border, the old realm's ending just below the line and the new realm's starting
just above it, a name with no room on its own strip standing on the neighbouring strip where the road
meets the line, and a name with no room there and no neighbouring strip is not drawn, which leaves the
arrival's realm off the band on a road whose last border lies on the last strip (2 of the 99 roads with
a border in the frame guard's sweep and the capital's roads of seeds 2, 7, 11, 15, 42, 99, 123 and 2024,
2026-11-03: seed 11 Laihe to Lomowe and seed 2024 Velel to Taliomaro); a road that
crosses no border names its realm at the plate's two ends, the departure's on the first strip and the
arrival's on the last (`bandNames` in `src/itinerary/dress/bands.ts`).
`test/itinerary/ribbon-borders.test.ts` holds the band and the line. **Provisional until the post-use
review** (Issue #1207): the across-the-road seat and its backing, the size floor, the shorter lines, a
side road's name crossing to the road's other side, the ink departure name set smaller at the strip's
foot, the decoration giving way, and from Issue #431 the border line, its width and its giving way, the
lettering backed where the line meets it, the band names at the line and their move to the
neighbouring strip, the six phrasings, and the rules for when a border and an entry into the wood are
told (three cells of the new realm; six cells of the wood after twenty-four clear of it).

**The dress gates what the engine will do.** The finer redraft is enabled on the antique dress alone,
so every collectible survey is antique and the only other dress that can reach a gathered sheet is a
prospect's pen and ink. A feature that gathers charts inherits that gate whether it means to or not.

**A sheet stands on the desk in one dressing**: a single hairline in the pale tan and the house sheet
shadow, cast in chart ink. The shadow's depth is deeper than it looks like it should be, and
deliberately so: it was arrived at from a bug where an armed survey wore the hairline and shadow
twice in exact register, which read better than the single pass and was ratified at the doubled
value (#367). The mount is qualified on the marker the renderer stamps on a chart and nothing else
carries, so keep that qualifier or the doubling comes back.

**The chart's lettering ink is not the site's prose ink** and the two are not to be unified: the
chart side is inside the byte-determinism contract, and the site quotes it as a token instead.

**A value that changes with the dress is a style token; a value that holds across every dress is
written at the layer.** A border is tokenized whole, its ink and its geometry alike (`borderStroke`,
`borderWidth`, `borderDash` and `borderOpacity` in `src/render/style.ts`; the Ribbon's border line takes
all but the width, as its paragraph above says), because a dress changes
how a border is drawn and not only what colour it is. A realm name takes its ink and its halo from
tokens too, but its type size, tracking, weight, opacity and halo width sit inline in
`featureLabelsLayer` (`src/render/layers/feature-labels.ts`): that treatment is what keeps the name
legible over any dress, so it is one decision rather than a handful. Do not promote such a literal to a
token to look tidy, and do not add a style-varying value to a layer. Over paint that one decision is
made again and whole, for every name at once: the edges and the strength come from `lettering` in the
`paint` group, and a realm name keeps its size, its tracking and its weight.

**A founded world engraves its founding text in the cartouche**, under the subtitle and above the chart number, from the recipe's `foundingText` (`src/render/layers/cartouche-founding.ts`). It is set upright in the style's `fontFamily` and `ink`, inside curly quotation marks; the opening mark and the first letter, uppercased, are set together in the style's `fontFamilyTitle` at a larger size, so the mark's top lines up with the capital's, and the closing mark ends the last line at the body size. The sizes, pitch and gaps are literals at the layer. `foundingLines` there wraps the text at `FOUNDING_LINE_UNITS` width units, a wide character (Han, kana, Hangul, an emoji, a fullwidth form) counting two and a mark or joiner none, and breaks a word longer than a line between two characters rather than let it run past the frame. A character is a grapheme cluster, what a reader sees as one, as `Intl.Segmenter` gives it: a flag, an emoji with its skin tone or selector, a letter with its marks; neither a break nor the opening capital parts one. `CHARACTER_UNITS` is the width of the widest emoji sequence Unicode had named when it was set (its dated line gives the version), so a joined cluster wider than that, which no font draws as one glyph, is broken after each joiner, and a part still wider between code points; the opening capital is the first character, so a wider chain lends it only its first emoji. The clusters follow the platform's Unicode version, so two platforms may break a cluster Unicode has since revised (an Indic conjunct) differently: that moves a line on the sheet, never the world. The box grows by the block, so the chart number keeps its place below it, and a chart without the field draws the cartouche it always drew. A close-up letters no founding text, though its stamp carries it. **Provisional until the post-use review:** the opening capital inside quotation marks, built as ruled without a still of the pairing (Issue #392, Alex, 2026-10-28); a close-up lettering none; the block's upright full ink, its sizes, pitch and gaps, and the 48-unit line.

**The title takes clear sea, and the scale bar gives way to the title.** The title box stands where `cornerChoice` in `src/render/layers/cartouche.ts` puts it, the corner holding the least land as sampled, unless on a world sheet its box there covers a land cell; then it takes the first seat that covers none (`seatOnSea` in `src/render/layers/cartouche-seat.ts`): the four corners, then the seven seats along the top edge and the seven along the bottom, nearest that corner first, at full size, then at nine tenths and at eight tenths of it (`CARTOUCHE_SCALES` there), and it keeps the corner at full size where none is clear. A shrunk title draws every line of it at its own size. A close-up keeps its corner. The scale bar keeps its seat at the bottom left unless the title box, where the title finally stands, meets its paper; then it stands beside the title on its own line or just above the title, whichever covers fewer land cells, beside on a tie (`planScalebar` in `src/render/layers/scalebar.ts`), on a world sheet and a close-up alike, a founded title included. **Provisional until the post-use review** (Alex, 2026-11-13, Issue #1108 comment 6867839339): the bar's two seats and its choice between them, the edge seats and their order, the shrink to nine and eight tenths, and a plain chart's title moving and shrinking for any land under it.

**Ink arms hatch the FIELD, after Petra Sancta, and the charges keep the grey value ladder.** One
pattern per field tincture, built by `inkHatch` in `src/render/layers/heraldry/hatch.ts`. These
things about it are load bearing. Every pattern id is scoped by the document's existing suffix, so
many arms sharing one sheet cannot collide. Every tile opens on an opaque paper rect, so nothing
below bleeds through. And the charges stay on the grey ladder rather than joining the hatching,
because a stroke-drawn device shatters into dashes at small sizes and an argent charge disappears
outright. `armsNode` (`src/render/layers/heraldry.ts`) emits the pattern defs only where the palette
carries a hatch, which is what keeps every colour dress byte-identical to a chart drawn before the
hatching existed.

**The realm tint is ONE dress decision, not several.** Where a dress wears it, the wash, the seat halo
and the legend swatch are all drawn; where it does not, they go together. A dress that shows one
without the others is the defect. On a painted sheet the wash is a band of the realm's colour along its
own side of each border (`realmBandsLayer` in `src/render/layers/realm-bands.ts`). Whether the layer
draws at all is the style's own flag (`politicalTints` in `src/render/style.ts`); what that means for
the world underneath is `handbook/specs/engine-invariants.md`'s.

**Close realms differ before colour-vision separation does.** Up to `BASE_TINTS` realms each take
their own tint. Past that, a realm's tint neighbours are the realms it borders OR whose centroid lies
within `confusionDist` of its own, since two close island realms share no border (`tintNeighbours`
and `realmTintIndices` in `src/render/realm-tints.ts`), and `pickTint` gives way in order: it drops
the colour-vision constraint first, and falls back to the colour farthest away only when the
neighbours between them hold every tint.

**A name is given the room its letters take, in the widest of the faces the styles list.** A place's, a
river's, a lake's and a wood's name claims a box as wide as its letters in that face
(`letterShare` in `src/render/letter-widths.ts`), and never narrower than the share of its
length that `WIDTH_FACTOR` in `src/render/geometry.ts` gives. A realm's, a range's, the sea's and a
beast's name, and the ribbon plate's captions, claim that share alone. One table of widths serves every
style, since a style is a palette over one geometry, so a face added to a style's `fontFamily` is
measured into it, and may move a name on every style's sheet. The `serif` or `sans-serif` that ends a
style's list is the device's own choice of face and has no row in that table, so a device with none of
the faces named before it may draw a name wider than its box.

**A river keeps its name over a graze.** A river yields only where it would truly bury a neighbour, never where it merely touches
one. The bar is `RIVER_MAX_OVERLAP` in `src/render/layers/feature-labels.ts`, tested against the river's true rotated ink rather than an upright box. **What it yields to is
everything already claimed in the arena**, which is more than the labels: the cartouche and the
scalebar are claimed before any label layer runs, and the legend and compass are claimed too when
they are drawn. The label layers claim in the order they run, and that order IS their priority
(`labelledLayers` in `src/render/map-renderer.ts`): the settlements claim before the feature labels,
so a river's name yields to every settlement label as well, except the names of a close-up's
farmsteads and mills, which claim after the feature labels and before the sea beasts, so they give
way to every other word on the sheet; a reorder moves labels wherever two claims collide. The marks
of those farmsteads and mills claim their own boxes before any label is placed, so every label
placed by search steps around them, though a settlement's or realm's name forced into place when no
spot is free can still cover one, and a river's name may graze one as it may any claim. A capital's
or a seat's mark claims its box only where its row in `SEAT_MARKS` asks (`featureNamesKeepOff`),
after every settlement's name but a farmstead's or a mill's and before the feature labels, so a
feature's name and a farmstead's or a mill's give way to it and no other settlement's name moves; no
row asks today, and no other settlement mark reserves room. Terrain glyphs are the exception that
reserve nothing, so grazing a
stand of trees costs a river nothing at all. A residual graze just under the bar is correct behaviour, not a defect.

**On a close-up, a terrain mark gives way to a place or realm name.** Once every name on a region sheet is placed, each mark of the glyph layer (a mountain, hill, tree, marsh or dune) whose box, its symbol's extent (`SYMBOL_EXTENT` in `src/render/layers/glyph-symbols.ts`) times its scale, comes within `MARK_NAME_PAD` of a place name's or a realm name's box is slid the shortest straight way clear of it, no farther than `NUDGE_REACH` of its kind's spacing (`MARK_SPACING` in `src/render/layers/glyphs.ts`), onto a cell its own kind stands on (`markStandsOn` there), and is dropped where no such spot is free (`marksClearOf` in `src/render/layers/glyph-clearance.ts`). The yield runs after every draw the layer makes, so a mark that meets no name stands exactly where it was drawn. A name's box is the one its placement claimed, or was forced into. A place's is as wide as its letters in every face the styles list, so in those faces the name is not wider than its box; on a device with none of them it may be. A realm's keeps the share of its length, so on a device that draws it in a wider face than the first its style lists it may be too. The end of a name wider than its box can still graze a mark. The marks still reserve nothing in the arena: a mark gives way to a name and never a name to a mark, and a river's, a lake's or the sea's name is not one a mark gives way to. A world sheet does none of this.

**On a close-up, a place name steps off its river.** A settlement's name takes the first of its candidates that covers no cell a river of the close-up is drawn through (`boxMeetsRiver` in `src/render/layers/river-clearance.ts`) and that it can claim, before any candidate on a river; only where every dry candidate is taken does it take the first it can claim, and a capital's, seat's or town's name forced into place keeps its forced spot, so no name is lost to its river (`placeSettlementLabel` in `src/render/layers/settlements.ts`). A world sheet does not do this, so the committed charts stand still.

**On a close-up, a name stays whole on the sheet, and a realm name steps off its river.** A realm's name is tried at the spots it always was, in the same order, each first slid the shortest straight way inside the sheet by `SHEET_INSET` (`slideInsideSheet` in `src/render/layers/sheet-room.ts`), so a spot that fits does not move; it claims the first of them that covers no cell a river of the close-up is drawn through (`boxMeetsRiver` in `src/render/layers/river-clearance.ts`) before any on a river, and one forced into place when no spot is free takes the first of them clear of the cartouche, the scale bar's paper, the key and the compass (`clearOfFurniture` in `src/render/layers/sheet-room.ts`), else its centre slid inside the sheet (`placeRealmLabel` in `src/render/layers/realm-label-placement.ts`). A capital's, seat's or town's name forced into place takes the first of its spots off its own mark and inside the sheet, else its first spot (`forcedSpot` in `src/render/layers/settlements.ts`). So a forced name may still cover another name, and where what it names stands under a panel it stands there whole with it, faded, as its mark does (Alex, 2026-10-30, Issue #1105). A world sheet does none of this, so the committed charts stand still. **Provisional until the post-use review** (Alex, 2026-10-30, Issue #1105, ruled on numbers without stills): the slide inward, and a realm name stepping off its river.

**On a close-up, a settlement's mark takes its tier's size on the ladder and grows with the survey's depth.** A region sheet draws a capital and a realm seat half as big again as a world sheet draws them, a town, a village and a hamlet as a world sheet does, and a farmstead and a mill to a box 3.6 across at a 1500 px sheet, under the village, each stroke with its mark (`markLadder` in `src/render/layers/settlement-marks.ts`). A detailed close-up draws every mark a third of a doubling larger for each level of its survey's detail, and no larger past the Glass's deepest band, so band 5 draws them about 3.2 times the ladder; a bare survey draws the ladder alone (`markGrowth` there, over the region world's `detail`), and the bound atlas's regional plates, drawn at band 2's depth, grow as band 2 does. The key draws the ladder at every depth, never the grown mark, in today's rows. A ruin keeps today's mark and today's gap. A name stands off its mark by its tier's gap and however far that mark's own half-width grew, a castle's or a star's read from its box in `SEAT_MARKS`, and on a close-up never on a spot that meets its own mark (`nameSetting` and `placeSettlementLabel` in `src/render/layers/settlements.ts`). A world sheet draws none of this, so the committed charts and the golden stand still. **Provisional until the post-use review** (Alex, 2026-10-30, Issue #1104): the ladder's sizes, the rate of growth and where it stops, the key at the ladder, and the gap.

**A scale bar is ruled in leagues at every band.** Where two leagues outrun the bar's claimed box, a close-up's bar totals one league or a half and marks its halves and quarters with their own glyphs, never a second unit (`REGION_NICE_TOTALS` and `FRACTIONS` in `src/render/layers/scalebar.ts`), and every tick stands inside the box the bar claims before any label runs.

**A sea beast is drawn last and yields to everything.** `beastsLayer`
(`src/render/layers/beasts.ts`) claims the arena after the settlements and the feature labels, keeps
its ink off the land, and escalates as the sheet fills: the full label, then the name alone, then the
glyph alone. On a world sheet it searches near its haunt first and then the whole sheet before it
drops, so a legend drawn over the haunt moves the beast rather than losing it; a close-up searches
only near the haunt, and what it carries is `handbook/specs/region-and-voyage.md`'s. What a beast
is, and what it does to the anonymous sea decor, is `handbook/specs/engine-invariants.md`'s.

**The decor ship takes the first free berth.** `seaDecorLayer` (`src/render/layers/sea-decor.ts`) lays its deep berths in open sea clear of the cartouche and the compass, deepest first, and draws the anonymous ship at the first whose square the arena grants (`firstBerth` there), more than 260 px from the decor serpent on a 1500 px sheet, so a sheet whose names take the deepest water still carries its ship, and a ship whose first berth is free stands on it. The decor serpent tries the deepest berth alone and is drawn only where it is free. Like the beast, neither forces a berth: a sheet with none free draws neither.

---

*Companion to `handbook/specs/ui-design.md` (the site's look around the chart), `handbook/specs/engine-invariants.md`
(the world the chart draws), `handbook/specs/rulebook.md` (what a change to the dress costs), and
`handbook/specs/explorer-doctrine.md` (the living chart the dress is worn on).*
