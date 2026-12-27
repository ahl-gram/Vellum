# Engine invariants

**What the generator guarantees about a world, what silently breaks those guarantees, and what a
surface quoting generated output may not assume.** This file is upstream of how a world is drawn. It
is about the world itself: what belongs to its identity, what order the pipeline settles it in, and
which engine outputs a consuming surface has to respect.

Its siblings under `handbook/specs/` hold what this one deliberately does not. `handbook/specs/rulebook.md` owns the
golden, the regen and the re-roll discipline, and keeps it; where this file touches that, it states
the engine fact and points there for what the fact costs. `handbook/specs/chart-dress.md` owns how a world is
drawn.

**Counts and seed-specific measurements are not here.** They live at the guards named throughout,
which is where a wrong number goes red. Nothing in this repo sweeps a claim in markdown, so a number written
here would be wrong silently and for good.

## Identity versus view

A world's identity is its embedded recipe. `defaultRecipe` in `src/world/generate.ts` builds it, and
`recipeAttrs` and `recipeFromSvg` in `src/render/recipe-meta.ts` stamp it into a chart and read it
back.

**Every option is deliberately one of two things**: a recipe field, which defines the world, or a
view option, which changes only the drawing. Decide which when you add it, and say which in the
pull request.

**The founding text is the one recipe field the world ignores.** `foundingText` in `src/world/types.ts` carries a founded world's sentence to its cartouche and into its stamp, and `generateWorld` builds the same world with it or without it (`test/world/founding-text.test.ts`), so two charts that differ only in it draw the same land under different words.

**A view option is byte-identical when off, or it is not a view option.**

**No guard holds this split, and the red you do get does not name it.** `recipeFromSvg` rebuilds the
recipe from its own fixed field list, so a view option stamped as an extra attribute is read back by
nobody and `test/render/recipe-meta.test.ts` stays green. What that file holds is that every
`WorldRecipe` field round-trips, and that an absent optional recipe field leaves a chart's bytes
unchanged. Both are adjacent to the rule and neither is the rule.

**What does go red is the hero drift guard, structurally, and its message points somewhere else.** A
new root attribute changes the committed charts' skeleton, so `test/site/hero-charts.test.ts` fails
and tells you to run the chart regen. A session that reads that red as unrelated drift will regen,
go green, and ship a view option stamped into world identity. **Read a structural drift red as a
question about what you just stamped, before you treat it as a regen**, and see `handbook/specs/rulebook.md`
for why a regen bundled into a feature branch is the wrong move regardless.

Treat a new option's classification as a review question, because nothing else will name it for you.

**Generating a thing is not the same as stamping it.** A world conjures its sea beast whether or not
any chart draws one: `conjureBestiary` in `src/society/bestiary.ts` runs on its own named fork, and
`beasts` is a field of `World` in `src/world/types.ts`. A world with no true deep sea conjures none,
so that field can be empty and a consumer checks rather than assumes. What makes the bestiary a view
option is
that it is absent from the recipe and its drawing is gated by an option of `renderMap` in
`src/render/map-renderer.ts`. The render options on that function are the live examples to copy.

**A view option may still change other drawing.** When the bestiary draws, the anonymous sea-decor
serpent stands down. That is a view interaction, not an identity change.

**The evidence that a view option leaves a chart alone is a construction argument plus a
drift-tolerant guard, never a byte pin.** `test/society/bestiary.test.ts` asserts the layer appears
only when summoned, and the drift guard in `test/site/hero-charts.test.ts` compares structure
exactly and numbers with a tolerance. Do not describe either as pinning bytes.

**Realm count is a world property, not a style one.** It is settled inside `generateWorld` with no
style input. `politicalTints` in `src/render/style.ts` decides only whether `realmTintsLayer` in
`src/render/layers/realms.ts` draws anything. Changing a tint is a view change; changing what makes
a realm is an identity change, and `handbook/specs/rulebook.md` says what that costs.

## A terrain input reaches every sheet through one mapper

**A recipe field that shapes the heightfield is a terrain input, and it is read in one place.** Add
it to `TERRAIN_INPUT_KEYS` in `src/world/terrain-inputs.ts`; `terrainInputsOf` there hands it to the
world sheet (`terrainStage` in `src/world/generate.ts`), to both arms of a close-up
(`regionElevation` in `src/world/region.ts`) and to the detail chain and its cache key
(`bareDetailField`, `buildChainedField` and `chainCacheKey` in `src/world/detail-chain.ts`). Never pass one to
`buildHeightfield` by hand: a field spread at one call and forgotten at another draws a close-up that
contradicts its own chart. A key's value is a number or a string, since `chainCacheKey` joins it into
a string. `test/world/terrain-inputs.test.ts` holds each arm of the close-up to its chart at the
values its fixture row gives each key, against a close-up of the same world without that key (the
type checker refuses a key with no row and a row with no value). A row may carry another key it
needs, as a looseness needs an outline and a size or a raggedness a count. It cannot see a field that never joined the list, nor a new call site of `buildHeightfield`
or `buildChainedField` that skips `terrainInputsOf`; `scripts/measure/region-detail/probes.ts`,
`partition.ts` and `cost.ts` build terrain by hand today, harmlessly, because each builds from
`defaultRecipe(seed)`.

## World identity is entry-point independent

**The same seed yields the same world through every entry point, and every new surface inherits this
contract.** The CLI's `chart` verb, the deploy's atlas and gallery builders, and the Print Room all
draw the same world for the same seed.

**There is one way to build a world and no other.** `defaultRecipe` then `generateWorld`, both in
`src/world/generate.ts`. `src/cli/main.ts`, `src/cli/atlas.ts` and `src/cli/gallery.ts` reach them
directly; the Print Room reaches them through `runJob` in `src/site/explorer/worker-client.ts` and
`worldFor` in `src/site/explorer/world-cache.ts`. A new surface joins that path rather than building
a world its own way. A sentence founds through the same path: `foundWorld` in
`src/world/founding/found.ts` produces only the seed and the overrides `defaultRecipe` takes.

**Never re-derive the grid from a surface's own output size.** A wider poster is the same world
drawn wider, never the same seed on a finer grid. A surface that sizes its grid from its canvas
produces a different world for the same seed, which is the defect this contract exists to prevent.

The guards: `test/cli/poster-parity.test.ts` holds the covenant at recipe level rather than byte
level, because a Print Room proof defaults its legend on and so is deliberately not byte-identical
to a plain chart; and the `R4` check in `e2e/suites/render.ts` compares the browser worker's
draw against the committed chart.

## Founding a world from a sentence

**A founded world is an ordinary recipe.** `foundWorld` in `src/world/founding/found.ts` turns a
sentence into a seed and recipe overrides and nothing else, and the world is built by `defaultRecipe`
then `generateWorld` like every other, the seed FIRST.

**A published founding version never changes.** `FOUNDING_VERSION` in `src/world/founding/lexicon.ts`
covers the whole procedure: the cleanup in `src/world/founding/normalize.ts`, the small words, the clash
rule, the strengths, the climate traditions, the word list, the number rule (`countAt` in
`src/world/founding/counts.ts`), the band words read anywhere (`scan` in `src/world/founding/found.ts`),
the shape phrases (`shapeAt` in `src/world/founding/shapes.ts`) and the place names they read. Version 1
is locked: Issue #393 made the written-world link public. A change is a new version added beside it, and
every old version stays foundable, so an old sentence keeps its world; the pins in
`test/world/founding-covenant.test.ts`, `test/world/founding-count-covenant.test.ts`,
`test/world/founding-shape-covenant.test.ts` and `test/world/founding-sample.test.ts` hold version 1 and
never move. The place names come from the gazetteer the host installs, so the name index
`src/world/outline-place-names.json` is part of version 1 with them: renaming, adding or removing a place
changes what an old sentence founds, and is version 2's. The Explorer's shape box alone lists and names
a place the index misnames by the name `EXPLORER_NAMES` in `src/site/explorer/place-renames.ts` gives
it, over the fetched rows: the index, what a sentence founds and the Writing Room keep version 1's names
(Alex, 2026-12-04, Issue #1142 comments 7410936151 and 7412618397).

**The constants and the rules in plain words live with the code, as data a page can render**: the
exports of `src/world/founding/lexicon.ts` and `src/world/founding/lexicon-shapes.ts`, `FOUNDING_RULES`
among them. Do not copy a number or a word from them into a spec or into a page's prose.

**A refusal is a value, never a throw.** `foundWorld` returns `{ ok: false, reason }` for an empty
sentence, one over the cap, one holding a control character or a character the platform does not know,
a version this build does not have, and a sentence asking for a real place's outline while no gazetteer
is installed (`places-not-loaded`; `setFoundingGazetteer` in `src/world/founding/shapes.ts`). A surface
shows the reason; it does not catch. `places-not-loaded` is the one reason a surface never shows: the
host installs the name index the shape box fetches and founds the sentence again. Every page that founds a sentence checks the fetched index against `NAMES_CHECKSUM` (`src/site/shared/founding-names.ts`) before it installs it, and refuses the sentence when the index cannot be read or does not match, so a stale or foreign list never founds a world.

**A founding never asks the terrain for what it refuses.** After the clash, a count with no archipelago
left steering, or beside a shape, is dropped with its sizes and the shape stays; beside a count or a
shape a land word is dropped, and beside a shape a coast word, since neither draws there; beside a count
a coast word sets the islands' raggedness and no coast warp (`refuse` and `overridesFor` in
`src/world/founding/found.ts`). `test/world/founding-drawable.test.ts` founds every listed phrase beside
a count, a band word and a shaped count and builds each through the terrain.

**A place's name counts only where English names a place.** After a shape phrase, the founding reads a
gazetteer name straight after the phrase, or after the one article English puts before a country, a
nation within one or a lake, and only for those kinds, whether the article is the sentence's or the
name's own; it never reads one after the other articles, and never a name made only of direction words
(`shapeAt`, `placeAt` and `setFoundingGazetteer` in `src/world/founding/shapes.ts`, the words and kinds
in `src/world/founding/lexicon-shapes.ts`). The gazetteer holds every province of the map data, many of
them named by an everyday word, and the founding folds every capital away, so a rule over the words
around the name is what tells them apart: never a list of the everyday names, and never a capital
letter. `test/world/founding-shape-covenant.test.ts` pins the names that found no outline.

**Founding agrees across platforms or refuses.** The cleanup reads the platform's own Unicode knowledge,
and a character the platform does not know is refused rather than read, so two platforms that disagree
about a newly assigned character refuse it on one and found it on the other, and never found two worlds.
Keep founding free of any locale-sensitive call, the clock, randomness and any `Math` member that is not
exact: `vellum/founding-locale-clock-free` (`foundingLocaleClockFree` in `scripts/lint/import-bounds.ts`)
refuses them at lint time, and its approved lists are the list: `FOUNDING_GLOBALS` there, the built-ins
founding may read, and `EXACT_MATH` in `scripts/lint/source-shape.ts`, the `Math` members, which the
prospect rule and the painter's (`vellum/paint-libm-clock-free`) share and which does not grow for any
one of them alone. A built-in joins `FOUNDING_GLOBALS` only
with its reason, in the pull request that needs it. The rule reads the founding modules alone, never a
module they import, so keep what founding calls from elsewhere (`hashString` in `src/core/rng.ts`,
`defaultRecipe` in `src/world/generate.ts`) free of them too. What no guard can hold is a character whose
classification Unicode itself revises.

**What a surface may read from a founding.** `sentence` is the display form: the text the cartouche
letters, only when at least one word was recognised (Issue #390 ruling 8), which a surface puts on the recipe as `foundingText` beside the overrides, and the text to
carry in a link, which founds itself again unchanged. A climate word here is a word that still sets the
climate after the clash. `steered` lists the words that steered, each with only the meanings it kept,
except that when the climate words name exactly one tradition between them, each climate word naming it
lists it too; `contested` lists the recognised words that lost every meaning to a clash and so count
toward the chart number, a tradition word among them even when its tradition is the world's by way of a
climate word. A recognised word is in exactly one of the two, and an empty `steered` means nothing
steered. A count or a shape is one recognised phrase in `steered`: the number with every word to its
island word, or the shape words with the name; a band word standing elsewhere is a recognised word of
its own. A count that gives way to a shape stays in `steered` with what it kept, and `contested` does not
show the count it lost. The founded `culture` comes from a tradition word that survives the clash; else from the one
tradition the climate words name; else, when they name none or several, from `CLIMATE_TRADITION` for
the climate; and with no word left setting the climate, from the chart number.

**An absent `culture` is the seed's own draw.** `cultureFor` in `src/world/generate.ts` takes
`rng.fork("culture")` only when the recipe names no culture, so a recipe without the field builds the
world it always built, and a named culture renames a world without moving its land, settlements, roads
or realms (`test/world/culture-pin.test.ts`). A culture ID is world identity: a founded chart stamps it
and a written link names it, so an ID in `CULTURE_IDS` (`src/society/culture-ids.ts`) is never renamed.

**An outline is world identity in the same way.** An ID in `OUTLINE_IDS` (`src/world/outline-ids.ts`)
is never renamed and its rings in `src/terrain/outlines.ts` never change, and the same holds for a
real place: its ID in `PLACE_ID_LIST` (`src/world/outline-place-ids.ts`) is never renamed and its
rings in `src/terrain/outline-places.json` never change. A corrected outline is a new ID;
`test/terrain/outlines.test.ts` pins each form and `test/terrain/outline-places.test.ts` pins the
places together. A place's rings reach the terrain only through the source a host installs
(`setPlaceSource` in `src/terrain/outline-store.ts`; the site's host is `admitPlace` in
`src/site/explorer/place-source.ts`, installed once in the page and once in the worker), and the
terrain refuses a place whose rings are not loaded, by name, rather than drawing anything in its
place. A looseness is world identity beside it, and means nothing
without an outline: the terrain refuses one alone. An absent outline is the dome the seed always
drew.

**A count is world identity too.** `islands`, `isleSize` and `raggedness` (`src/world/types.ts`) place a
counted world's islands from the seed and the world's aspect alone (`placeLobes` in
`src/terrain/lobes.ts`), so a close-up and every chain ancestor place the same islands, and
`test/world/land-mask-pins.test.ts` pins counted worlds beside the plain ones. A count is the
archipelago's alone: the terrain refuses one on another map type, beside an outline or out of its range,
and a size or a raggedness without one. An absent count is the world the seed always drew.

## What a terrain change moves, and what it does not

**Stability under a terrain change follows from where a value draws its randomness, not from where
its code sits in the pipeline.** Nothing is decided before terrain settles: the map title is made
after the heightfield, the waterline, settlement placement, realm partitioning and road building.
Reason about derivation, never about line order.

**The year never moves with terrain.** `makeMapTitle` in `src/society/names.ts` reads only its own
named fork, the culture, and the recipe's map type.

**The title moves with terrain only for a city-state world**, where it takes the capital's name as
its base.

**A capital's name is stable because it is drawn first.** `placeSettlements` in
`src/society/sites.ts` pushes the capital ahead of every other settlement, so it takes the first
draw off the names fork. Stability of the name is not stability of which place is the capital.

**A terrain change is free to move everything downstream of the heightfield and the waterline**: the
settlements, the roads, the per-cell realm partition, and therefore the golden checksum, which
hashes the per-cell realm label array in `test/world/golden-seed42.test.ts`.

**The realm seat roster is a different thing from that per-cell partition.** `partitionRealms` in
`src/society/realms.ts` takes no rng, and its seats are settlement indices chosen by `selectSeats`.
A terrain change can move the checksum while leaving the seat roster identical, and it can move
both. **Check with a scratch run. Do not assume in either direction.**

A culture or name-template change is the other axis and behaves differently. `handbook/specs/rulebook.md`
carries that covenant. Do not restate it here.

## Fork derivation

**A named fork's stream is determined by the seed and the fork's label, never by stream position.**
`fork` and `hashString` in `src/core/rng.ts`.

**So take a new named fork rather than appending a draw to an existing namer.** A feature on its own
fork cannot move any other feature's draws, and that holds by construction rather than by one block
staying last in the pipeline.

**The terrain's own randomness is seeded by the seed, bare or salted, never forked from `generateWorld`'s
rng**: the base field in `src/terrain/heightfield.ts` takes the bare seed, its other noise fields take
salts, and the islands' placement takes `LOBE_SEED_SALT` in `src/terrain/lobes.ts`. A
close-up and a chain ancestor rebuild the terrain from its inputs alone and hold no rng, so a stream
they cannot rebuild would draw a close-up that contradicts its chart.

**The hazard is inserting a draw mid-fork.** Every later value on that fork moves.
`simulateHistory` in `src/society/history.ts` is the one to watch: it runs on its own fork and its
output feeds every settlement's founding and ruin, so a draw inserted inside it moves committed
bytes. `handbook/specs/rulebook.md` says what that costs.

## Landmass labelling versus the drawn coast

**The flood and the drawn coast can disagree, and they disagree in both directions.**
`labelLandmasses` in `src/world/landmass.ts` floods four-connected, so it never joins two cells that
touch only at a corner. `marchingSquares` in `src/terrain/contours.ts` resolves its ambiguous cases
by the cell-centre average, so it bridges such a corner whenever that average clears the iso.
`closedIsoRings` wraps it and inherits the behavior.

**Therefore a coastline drawn as continuous is not evidence of one landmass, and a landmass boundary
is not evidence of a break in the drawn coast.** The drawing can join ground the flood splits, and
it can cut a local pinch the flood still joins by a longer four-connected path.

**A realm border can fall on ground the chart draws as joined.** `partitionRealms` in
`src/society/realms.ts` uses `labelLandmasses` and refuses to flood across such a pinch.

**A consumer that treats a landmass boundary as impassable says which of the two it means, and
measures.** The accept-and-pin censuses live in `test/terrain/detail-guarantees-world.test.ts` with
`fusingSaddles` in `test-support/saddle-probe.ts`, and they census one direction only. The other
direction is counted nowhere, so do not read that guard's silence as a bound on it.

**The road builder's shore grouping is a separate claim and holds on its own.** It groups shores by
that same four-connected labelling deliberately: a four-connected path is also eight-connected, so a
shore group can never strand from its anchor.

## What the generator does not do

**An off-edge continent is not reachable through the land fraction.** The land fraction moves the
waterline only: `pickSeaLevel` in `src/terrain/sealevel.ts` runs after the heightfield is built. The
edge sink and the falloff in `src/terrain/heightfield.ts` are what hold a sea margin on all four
borders, and they are upstream of any waterline choice. The CLI rejects a land fraction outside its
allowed range rather than clamping it, so do not go looking for clamp logic.

**On a world with an outline the land fraction does not move the waterline.** The waterline takes the
outline's own share of the sheet while the edge softens, then the map type's usual share as the
looseness reaches today's island (`landShareOf` in `src/world/generate.ts`), so at looseness 0 every
cell inside the outline is land and every cell outside is sea on the world sheet. The land fraction
is still checked, and draws nothing. A close-up is held to its chart, not to the outline. The
outline's inset from the sheet's edge, the falloff and the edge sink hold the sea margin there. Past
the soft end the waterline falls toward the map type's share, furthest for a thin place, so a world
with an outline sinks its edge deeper as it loosens, to the counted world's depth at full looseness
(`LOOSE_EDGE_SINK` in `src/terrain/heightfield.ts`).

**On a counted world the land fraction does not move the waterline either.** It takes the archipelago's
usual share (`landShareOf` in `src/world/generate.ts`); the land fraction is still checked and draws
nothing, and the coast warp draws nothing there, the islands' raggedness shaping their shores instead.
A few islands are big enough to reach the edge, so a counted world sinks its edge deeper than another
(`COUNTED_EDGE_SINK` in `src/terrain/heightfield.ts`), and that holds the sea margin at every count.

**This deferral is ruled. Do not implement an off-edge continent as a land-fraction tweak.**

**The domain-warped falloff lobes the coast and can grow offshore islets. It does not touch the
border guarantee.**

**The assumption everything downstream leans on: ocean always reaches the border, on all four
sides.** Lake and sea detection, drainage, sea naming and compass placement all rest on it.
`endsInOcean`, a property of a river in `src/hydrology/rivers.ts`, and `seaMask` in
`src/hydrology/sea-mask.ts` are two of the leaners. Breaking the border guarantee breaks all of them
at once, which is why true off-edge land is a rework of the edge treatment rather than an option.

**Do not cite the border tests as covering the land fraction.** The border tests in
`test/terrain/heightfield.test.ts` hold one recipe and sweep the coast warp, and none of them varies
the land fraction. Other tests in that same file do vary it, for other claims, so cite the border
tests and not the file. The strongest of them asserts the land mask is zero along all four borders,
at a single land fraction. The border test for outlines beside them samples the looseness and the
coast warp, and sweeps the land fraction, which draws nothing on a world with an outline, so it holds
the land slider out of that world's waterline. The border test for real places, in
`test/world/place-world.test.ts`, samples the charts a sweep of the whole roster found nearest the
border, each at its own seed. The border test for counted worlds, in
`test/terrain/lobes.test.ts`, samples the small counts where an island reaches the edge, both sizes and
both ends of the raggedness. The guarantee itself rests on the edge sink and the falloff, corroborated
by measurement. State it that way.

**The candidate path if the deferral is ever revisited** is the regional survey, which generates an
edge-spanning window as a `World` in its own right: `generateRegionWorld` in `src/world/region.ts`.
The closing of coasts against the window boundary is not in that file. It is `closedIsoRings` in
`src/terrain/contours.ts`, wrapped for every even-odd fill by `filledIsoRings` beside it, which adds
the frame where the ground holds the whole of it, and reached from `src/render/coast.ts`, the land
and water layers and `src/world/realm-carry.ts`.

## Gates run before selection

**The Daily Hunt's findability gates run before a clue is chosen, never as a prune afterwards.**
`buildClues` in `src/world/daily-hunt-clues.ts` builds its facts first and selects from them, and
`ClueFindability` with `isLabeled` and `hasGlyphNear` lives in `src/world/daily-hunt-clue-facts.ts`.

**A filter applied page-side to the delivered list silently breaks the narrowing and the floor
guarantees that walk provides.** A surface wanting a different clue population changes the candidate
pool, not the output.

The e2e halves are `H11` and `H12` in `e2e/suites/hunt.ts`.

**A new clue kind ships its whole kit**, or the guarantees above hold for every kind but it: its
candidate and `holds` predicate (`src/world/daily-hunt-clue-facts.ts`); its place in the test-support
mirror (`ALLOWED_KINDS` and `expectedClueText` in `test-support/daily-hunt-geometry.ts`) and its case
in the independent geometry re-check (`checkClueGeometry` in `test/world/daily-hunt-clues.test.ts`);
a drift-alarm entry there for every constant it mirrors; and, where its truth rests on what the chart
draws, a findability gate that the closed-gate test in that file covers and an e2e half beside `H11`
and `H12`.

## Engine outputs a consuming surface must respect

**Lore prose depends on call order.** `createLoreWriter` in `src/society/lore.ts` keeps a per-writer
used-map and draws from its own rng, so a fresh writer and the bound atlas's gazetteer can give the
same town different prose. A surface quoting lore states which of the two it is quoting and does not
assume they agree. `src/render/place-card.ts` is the worked case.

**The gazetteer's row order is what keeps the bound atlas byte-stable.** `gazetteerOrder` in
`src/atlas/compose.ts` sorts by settlement rank and then by name with `localeCompare`, so that
stability rests on the runtime's default collation rather than on a fixed one. **The order is
pinned; the collation is not.** `test/atlas/compose.test.ts` derives its expectation rather than
reading the composer back to itself, which is what makes it a real pin on rank-then-alphabetical,
but it derives that expectation with `localeCompare` too, so both sides would move together under a
different collation and the pin cannot see it.

**A ribbon result substitutes a refused departure or destination without announcing it.** `ribbonResultFor` in
`src/site/explorer/ribbon-job.ts` reassigns the departure to the capital when `roadReachable` in
`src/itinerary/route.ts` returns nothing, and the destination to the farthest place the departure reaches when the one asked for is not among them. The substitution is detectable in the result, which carries the resolved indices and names and a per-option road flag, but the job raises nothing and nothing fails. **So any surface offering "the road from X" owes a check that X has a road, and carries that answer**, and a surface that draws an address it was handed compares the resolved departure and destination with the ones it asked for and says so, as the Ribbon's slip does (`fallbackNote` in `src/site/ribbon/fallback-note.ts`). A non-empty result is not evidence that the ask was honoured.

**A road's far end need not be a town.** `roadSearch` in `src/society/roads.ts` stops at the first
cell already on the network, so a road runs from the place it wires to wherever it meets the web,
often the middle of another road. **A surface naming "the road to X" derives X by a walk over the
roads, never from a road's endpoint.** `townsReachedFirst` in `src/prospect/surroundings.ts` is the
strict walk, along each road's own points and stopping at the first settlement on each branch;
`roadReachable` in `src/itinerary/route.ts` is the lenient one, which floods the road mask by any of
eight neighbours, so roads that merely touch join, and walks on through every town.

**A town's plan is the world sheet's.** `planTown` in `src/prospect/town-plan/plan.ts` reads a world
sheet by its world index, on its own fork, and stands the plan on the town's world cell. A close-up
re-lays the roads along its own ground and draws a port's dot on its own shore or river, away from
that cell, so a surface that draws a plan on a close-up places it from the world cell and measures
it against the dot rather than assuming they agree.

**A harbour place need not have a quay.** `planTown` stands a `harbour` landmark only on a run of the
wall or outline on the shore, so a harbour place can have none (Issue #793's cold review, comment
7200399716 on Issue #755); the bird's-eye and the town in plan stand ships only round that landmark
(`harbourOf` in `src/prospect/birdseye/harbour.ts`, `harbourIn` in
`src/prospect/plan-view/compose.ts`), and a surface that draws a harbour reads the landmark, never the
world's `harbor` flag. The view from the rise is an exception: it draws its town from the plan and its
quay, mole, jetty, boats and ships by the flag (`composeSeaFront` in `src/prospect/foreground.ts`,
through `composeProspect`), as Issue #793's ruled skyline drew it (Issue #1521), so a harbour place with
no quay keeps them from the rise.

**A ribbon event can sit at a road's exact end**, past the arrival waypoint, where a half-open strip
filter drops it, a border whose realm the arrival town stands in included. `stripFor` in
`src/itinerary/dress/layout.ts` tests a half-open interval, so
`eventSeat` answers null there and the itinerary skips it. A seating surface answers null too rather
than inventing a seat.

**A world can name a forest the chart never letters.** `names.forest` is minted on the share of
forest in the land, the wood is the largest four-connected stand of the five forest biomes of 25
cells or more (`namedForestBlob` in `src/render/named-forest.ts`), and `forestLabelNodes` in
`src/render/layers/feature-labels.ts` tries five heights at the wood's centroid, then a sample of the
wood's own cells nearest the centroid first (`interiorProbes` in `src/render/layers/label-probes.ts`),
and drops the name only when every one of them is already claimed. It still happens, rarely: seed 400's wood
goes unlettered at 900, 1500 and 2400 wide (2026-11-03). A surface that quotes the forest's name
reads the wood from `namedForestBlob` and does not assume the chart prints it.

## Measuring a world in a script

A script that measures a world is an instrument, and these three traps are what silently break it.
None of them throws. Each hands back a plausible number instead of an error, so nothing downstream
says the measurement was broken, and the analysis built on it reads as confident and is wrong.

**The seed comes FIRST.** Build a world with `defaultRecipe(seed, overrides)` and then
`generateWorld`, both in `src/world/generate.ts`. Swapped arguments do not throw: `createRng` in
`src/core/rng.ts` takes a number, so a recipe object passed where the seed belongs coerces to seed 0
and every "seed" returns the same recipe. **Identical counts across different seeds is the tell**, and
in a script under a type-checked root `npm run check` is the other, since the parameter is a number.

**Chart space is not grid space.** `nx` and `ny` on the marks `buildPlaceManifest` returns
(`src/render/place-manifest.ts`) are 0..1 fractions of the RENDERED chart with the frame margin baked
in (`MARGIN_FRACTION` in `src/render/transform.ts`), so they cannot be used to sample terrain. Sample
with `world.settlements[i].x` and `.y`, which are grid space. The projection between the two is
affine, so a chart fraction looks like a grid fraction and is off by the margin.

**A `Field` is not a `Float64Array`.** `world.elev` is a `Field` (`Field` in `src/core/grid.ts`) and
is read with `.at(x, y)`. `world.oceanDist` is a bare `Float64Array` (`src/world/types.ts`), indexed
`y * W + x`. Calling `.at(x, y)` on that one resolves to `TypedArray.at(x)`, which ignores the second
argument and returns an unrelated cell rather than failing.

---

*Companion to `handbook/specs/rulebook.md` (the golden, the regen and the re-roll discipline) and
`handbook/specs/chart-dress.md` (how a world is drawn). This file sits upstream of both: it is the world
itself. Every rule about a FINER view of that world, and what resampling does and does not preserve,
is `handbook/specs/region-and-voyage.md`'s.*
