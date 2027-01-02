# The Vellum rulebook

**This is the rulebook, not the task list.** It holds the durable sequencing rules, invariants,
working agreements and rationale that a task board has no field for. How a design decision gets
made before any of it is scheduled, and how a rule is written down once made, are
`handbook/specs/conventions.md`'s.

It replaces the body of issue #193, which is now a pointer to this file. Other issues' citations
of #193 were deliberately left as they stand and resolve through that pointer, so an old one is not
drift to report.

Five other places carry what this one deliberately does not:

- **The roadmap Project** ("Vellum Roadmap", `gh project item-list 1 --owner ahl-gram`) is the
  backlog of record: what is open, its status, its phase, its order.
- **`CLAUDE.md`** holds process at the keyboard: feature to branch to PR, Alex merges, test first,
  no em-dashes, measure before you assert, and what each subagent is for.
- **`handbook/specs/development-workflow.md`** holds the order those steps happen in, from a filed issue to a
  pull request, and which subagent runs at which point in it.
- **`.claude/skills/vellum-footguns/references/flake-record.md`** holds the reds believed to be
  flakes until it closed on 2026-11-24, one row per failure; a flake shown since is an issue under
  the roadmap board's Flakes phase (`handbook/specs/settle-doctrine.md` item 12).
- **`RESUME-HERE.md`** (local, per-session, gitignored) is the hot pointer to where we are right now.

Its siblings under `handbook/specs/` hold what this file is not about: `conventions.md` how a design decision
is made and how a rule is written down (where it lives, the voice, the citation form, the comment
sweep), `ui-design.md` the look and feel itself (the ground, the case, the palette, the rooms, the
voice, motion and ceremony), `chart-dress.md` how a chart itself is dressed, `cascade-traps.md` what
the browser does to a declaration that reads as correct,
`engine-invariants.md` what the generator guarantees about a world and what a surface quoting it may
not assume, `explorer-doctrine.md` the living chart over the baked sheet (the engine boundary and the
host contract, the camera and gesture, counter-scale, the overlay lifecycle),
`region-and-voyage.md` its other half (region sheets, level of detail, the voyage),
`site-architecture.md` how the site is authored, bundled, discovered and shipped,
`development-workflow.md` the sequence a change moves through, `orchestration.md` how a session
runs several lanes of it at once, `settle-doctrine.md` how an e2e
wait is written and what the harness environment does, and `check-placement.md` which check holds
which kind of rule.

## How to read and update this file

**This file is normative and complete on the rules it owns.** A reader who reads only this file is
correctly informed about them. That property is the whole point, and it is worth what it costs to
keep. Where a sibling spec is the normative home, this file POINTS at it by name and section rather
than carrying a second copy, which is the routing rule (`handbook/specs/conventions.md`) applied to this file
itself.

**Where this file and `CLAUDE.md` overlap, this file wins**, and the overlap is now small and known:
the #378 comment doctrine is stated in both because it governs writing code, which is `CLAUDE.md`'s
half, as well as reading these rules. The goldens, regens, committed content and re-roll rules are
not stated in `CLAUDE.md` at all, the two copies having drifted apart in five places before the
duplicate went. `CLAUDE.md` keeps process at the keyboard; this file keeps the rules.

**A rule change edits the spec that owns the rule**, this file for the rules it owns, in a branch and
a pull request like any other tracked change. It may additionally leave a dated comment on the issue
the change came from, as an audit trail. It must never live only in a comment somewhere.

**Where a rule lives, how a spec is written, how code is cited and how a comment sweep is proven
are `handbook/specs/conventions.md`'s**, together with how a design decision is made and the fidelity rule
for building to one. This file keeps the rules it owns and points there for the conventions
behind them.

**Why the rulebook is a file and not an issue thread**, recorded so nobody moves it back. Everywhere
else in Vellum the convention is that a body is historical intent and a later comment supersedes it,
which is right for an epic where the original intent is worth preserving beside the ratification that
changed it. It is wrong for a rulebook, where a reader wants the current rules and nothing else. By
2026-08-17 issue #193 carried roughly seventy percent of the rulebook outside the rulebook: the
re-roll flight-exclusion set had been amended four times across three comments, and computing its
current value meant replaying them in order. Two separate sessions read the body, restated a stale
set as current, and each self-labelled "no rule changed". Append-only made a stale rulebook the
default outcome for anyone who did not replay the whole timeline. Inverting the convention on that
one issue fixed it; moving the rulebook into the repo removes the exception entirely, because a file
has no comments to drift into.

## Product direction

**Website and Explorer first** (ratified 2026-07-04). No new CLI-first features; visitors meet
features on the site, and the experience should be more visual. The Print Room epic (#132)
deliberately moved posters, atlas and PDF off the CLI onto dedicated pages, shrinking the CLI to one
`chart` verb, which is the reproducibility covenant's proof.

**Desktop only** (Alex, 2026-10-04 and 2026-10-06, Issue #760; worded 2026-10-07, Issue #764). Vellum is made for a desktop, a
laptop or a large tablet: no layout is built for a window narrower than the one
`handbook/specs/ui-design.md` lays every page out for. Touch input stays, for the tablets, but a
chart takes a finger only once the reader asks it to (Alex, 2026-10-13, Issue #778); until then a
pinch and a swipe move the page. Two
costs are accepted with it: a desktop zoomed far enough to go below that width scrolls sideways
rather than reflowing, and a search engine ranks a page that is not mobile-friendly lower. The way
back, if Vellum ever courts search traffic, is the home page alone with a device-width viewport and
a phone-friendly first screen, its notice pointing to the desktop; home's own narrow layout is
gone, so that screen would be built anew. How a narrower window and a phone are served is
`handbook/specs/site-architecture.md`'s.

**New interactive surfaces are DESTINATIONS** (the Print Room, the Reading Room #190), not more
Explorer panels. **One ruled exception** (2026-09-07, the #518 sitting): the Chart Table's drawer
(#401) is an Explorer-side surface, a drawer sliding out from behind a tab on the right edge holding
the gathered sheets. Its destination still complies, since the gathering lands on The Portfolio, its
own page, under the Explorer (Issue #521). The rule stands for everything else.

**A second ruled exception** (Alex, 2026-11-05, Issue #1155 comment 6664332669, N6): the Primer's pointing hand, a slip and a ring a room lays over its own furniture for the one step a reader arrived to do, and the slip alone, done, in the room a step's road opens (Issue #1258 ruling 1). Its destination is the Primer, its own page.

## How a design decision is made

**The six steps, the fidelity rule for building to a ruled still, and what a design round owes are
`handbook/specs/conventions.md`'s.**

## The cost axis and ordering principle

Vellum's true cost axis is the **seed re-roll**, not lines of code. Two tiers:

- **Cheap and additive** (site-only or render-only): byte-changing but seed-safe, with no determinism
  or Explorer-parity tax. This is the bulk of the work and it leads.
- **Expensive** (a re-roll): changes world identity, re-pins the golden checksum, and forces a
  showcase regen plus caption edits. A dedicated lift, saved for last.

Order of work: clear the cheap, isolated, low-risk wins first for momentum, then the foundational
items that unlock the most downstream value, then the re-roll tail.

## Golden and committed-chart discipline

**Committed content, because a hand-authored page embeds it:** `src/static/charts/chart-42-*.svg`,
`src/static/charts/arms-42-*.svg`, `src/static/og.png`, and `src/static/favicon.svg` plus
`src/static/apple-touch-icon.png` (#489; `npm run icons` is their single writer, and a test pins the SVG
to the Fell SC woff2). Everything else the site serves is generated into `generated/`, which nothing tracks, and rebuilt per deploy:
the atlas, the gallery, the Primer's pictures, the bundle twins and their chunks, and the fonts copied
from `design/kit/fonts/`.

**The committed list above is the rule; there is no shorter procedure that derives it.** "Referenced
by a hand-authored page" is the family resemblance, not a test: `src/pages/specimen/index.astro`
embeds `/gallery/chart-<seed>.svg` and `generated/gallery/` is generated with nothing tracked in it.
What separates the two halves is that the committed files are stable across deploys and the generated
trees are re-derived per deploy from a seed that moves. **Adding to the committed list is a
deliberate decision, not the output of applying a line**, so make it deliberately and add the file
here. Two tombstones so nobody goes looking: `docs/` retired at #206, and the tsc engine emit retired
at #260 (the clean, which deletes the build-output folder whole, removes any local leftover of it).

**Committed generated source:** `src/prospect/letter/face-roman.ts`, `face-caps.ts` and
`face-italic.ts`, the plate face's outline tables (Issue #754). `npm run plate-face` is their single
writer, from the woff2 files in `design/kit/plate-fonts/`, and `test/prospect/plate-face.test.ts`
regenerates them and refuses any drift, so a change to those faces, the glyph sets or the simplifier
owes the script and moves the prospect plate pins. `src/terrain/outline-places.json`,
`src/world/outline-place-ids.ts` and `src/world/outline-place-names.json` are the outline roster's
real places (Issue #853), and `design/kit/outlines/README.md` is their sources' record:
`npm run outlines -- build` is the single writer of all four, from the extracts in
`design/kit/outlines/`, and `test/terrain/outline-places.test.ts` rebuilds them and refuses any drift,
so a change to the extracts, the writer or its constants owes the build and moves the roster's pin.
`npm run outlines -- extract` writes those extracts from Natural Earth's downloads, which are not
committed, only ever appends, and records each run it makes in every extract it appends to.

**The golden checksum is `1792806240`** (seed 42 realm labels), pinned by
`test/world/golden-seed42.test.ts`. A seed re-roll re-pins it.

- **A render change that moves any label or path owes a regen**: `npm run charts:regen` and
  `npm run og` (since #205). `charts:regen` single-writes `src/static/charts`; `og` writes
  `src/static/og.png`. A font-subset change additionally owes `npm run icons`, and a change to the plate
  face owes `npm run plate-face`. **There is no `site` script**; it went at #206.
- **Verify a regen by diffing the committed charts old against new**, snapshotting them first. The
  **#40 hero drift guard** compares a fresh render against the committed one, so after a regen it is
  **circular and proves nothing**. A good regen is small and explicable: name the labels that moved.
- **Land a regen ALONE.** Bundled with any other chart-changing work a chart delta cannot be
  attributed to a cause, and the diff is the only non-circular check you have. A regen is
  checksum-safe, so it never occupies a re-roll slot.
- **NEVER byte-compare SVGs rendered in different environments**, across operating systems or across
  Node versions, Node to Node included. `Math.sin`, `Math.cos` and `Math.atan2` are not correctly
  rounded, so coordinates drift about 1e-13 and a 2-decimal rounding boundary can flip. Compare
  structure exactly and numbers with a tolerance. **A naive byte compare passes on a Mac and fails
  on linux CI.**
- **A seed re-roll** (terrain reshape, culture or name-template edits) is a different, larger cost:
  it changes world identity and re-pins the golden checksum. **Only one may be in flight at a time**,
  and the set that rule excludes against is the next section. **It also has a hand-fixed tail that no
  script covers**: hand-authored prose quotes the hero world, and the regen commands rewrite none of
  it. **The reds will tell you a re-roll happened; nothing tells you which prose to edit.** Expect
  `test/world/golden-seed42.test.ts` and `test/world/covenant-seed42.test.ts` to go red, a deliberate
  throw from `mooring` (`src/site/home/stations.ts`), and a spread of e2e suites that hard-assert the
  hero world's own strings. Do not size that last group from memory or from this line: it is most of
  the suites, and `git grep -l` for the world's title across `e2e/` is the only honest count.
  Loudness is not the problem. The problem is the prose those reds do not enumerate.
  **Sweep for the world's strings, plural, not for one of them.** The tail quotes the world's title,
  its realm names, its settlement names and its culture, in different places, so a grep for the title
  alone finds only some of it. Take the strings from the failing tests and search the authored
  surfaces for each. Known homes today, and this list is deliberately NOT closed, because nothing
  sweeps prose and the next page to quote the world will not appear in it: `src/pages/index.astro`
  (the atlas road, and the arms images' `alt` text, which names realms), `src/pages/faq/index.astro`,
  `src/site/home/stations.ts` (mooring names, the station title, and the realm the Primer's where-line names), `src/site/explorer/portfolio/folio-lines.ts` (the Portfolio plate's source line, which names the world) and `src/site/shared/primer/` (the Primer's ladders, whose steps name the world, its capital, the capital's founding year, the road from it, the towns that road reaches and its sea beast); the plate's crops in `src/site/explorer/portfolio/how-plate.ts` are coordinates on the committed antique chart, so a re-roll, or a regen that moves its labels, changes what they frame.
- **Some levers are golden-safe by construction, and a change behind one of them owes no regen and
  no golden re-pin.** The named ones are worth knowing before paying for a regen.
  - **A render gate that only region sheets pass.** `world.region !== undefined` selects
    `REGION_FONT_SIZE` in `src/render/layers/settlements.ts`, so a region-only render edit changes
    region sheets while every committed chart and the golden stand still. Growing a WORLD sheet's
    lettering is the opposite case: a full regen, landed alone.
  - **A DOM attribute whose scope is the whole idle-parity question.** The chronicle's reveal writes
    and removes `data-ink` in `src/site/shared/living-chart/chronicle.ts` and nothing else writes it, the
    grading predicates behind it are pure (`glyphRevealedBetween` and `inkGradeFor` in
    `src/render/chronicle-scrubber.ts`), and the baked sheet string `lastSvg` in
    `src/site/explorer/app.ts` is never touched. An attribute with a second writer is not this lever.
  - **A module that is render-only by construction.** `src/society/philology.ts` is reached only at
    read time, holds no rng, and is imported by neither `src/world/generate.ts` nor
    `src/society/names.ts`, so it can neither re-roll a world nor move a chart. The property is the
    absence of those imports, so a new import into the generator is what breaks it.
  - **A word the namer refuses where a name stands alone, when seed 42's tongue cannot spell it.**
    `baseRejected` in `src/society/names.ts` refuses a base that stands alone (an unsuffixed town,
    a bare name, a template slot `isStandaloneSlot` reads as standalone) when it is the article
    `ARTICLE` or a word of `ENGLISH_BLOCKLIST` in `src/society/names-blocklist.ts`, and draws
    again; `createBaseMaker` refuses a word of that list as a Roman-numeral spare name's base too. A
    word refused there changes a world only where one of its namers drew that very word, and
    every namer of seed 42 speaks `oromi` (`test/world/covenant-seed42.test.ts`), so a word that
    `oromi`'s onsets, nuclei and codas in `CULTURES` cannot form leaves the golden, the committed
    charts and the Primer's ladders as they stand. Read those sounds before calling a word one
    of these.
    It still renames every other world whose namer drew the word, every name that namer drew after
    it included, so run the unit suite and the browser lanes over it as over any change that moves
    a world.
- **An optional recipe field is guarded at every place the stamp touches it**, never written as a
  key that can hold `undefined`. Read `src/render/recipe-meta.ts` whole before adding one: the emit
  and the parse are conditional spreads, the human-readable metadata summary builds its fragment with
  a ternary, and the optional region is handled by a helper that returns an empty object. Patch only
  the spreads and the rest goes silently incomplete. The parse is the dangerous one: an absent
  attribute reads back as `null`, `Number(null)` is `0`, and an absent `coastWarp` means the 0.55
  default rather than 0, so an unconditional key rebuilds a real value where the chart recorded none,
  which is a different world for the same seed. The emit side is cheaper and still costs a regen.
  `test/render/recipe-meta.test.ts` guards the current fields with a `deepEqual` an `undefined` key
  breaks, and a new field owes its own case there.
- **Seed 42's culture draw is a covenant.** A world's culture is picked with
  `rng.fork("culture").pick(CULTURES)` unless its recipe names one (`culture` in `src/world/types.ts`),
  which skips the draw; a culture's ID is then world identity and is never renamed (the founding
  section of `handbook/specs/engine-invariants.md`). `pick` indexes `floor(u * length)`, so both the
  ORDER and the LENGTH of `CULTURES` in `src/society/names.ts` are load-bearing: seed 42's draw lands on
  `oromi` and must keep landing there. **What a moved draw breaks is names, not the checksum.**
  `partitionRealms` takes no rng and runs before the culture fork, so `w.realms.labels` and the
  checksum above are untouched by any culture change; what goes red is the title, the capital, the
  realm names and the sea name, which `test/world/golden-seed42.test.ts` asserts beside the checksum.
  Expect a second red as well: `blazonRealms` takes the culture too, so a moved draw redresses the arms, and `heroChartSvgs`
  re-renders the committed `chart-42-*` AND `arms-42-*` families, which the drift guard in
  `test/site/hero-charts.test.ts` diffs against what is on disk. **A culture change is still a
  re-roll**: it rewrites committed content and moves world identity, which is what the tier is for.
  What it does not do is move the checksum, so read the red for which assertion failed rather than
  assuming the checksum needs re-pinning. Adding or reordering a culture is not the append-only edit
  the roster looks like.
  `test/world/covenant-seed42.test.ts` pins the draw and the index separately, so a future
  re-derivation of the index still has to keep the draw.
- Watch the **Chronicle 14-event cap** (`events.slice(0, 14)` in `src/society/history.ts`), which starts dropping a line at a
  realm count of eight or more. The cap drops the LATEST events, because the slice runs after a sort
  by year and ruins are late by construction, so a ruin can silently lose its dated event and its
  place card its abandonment tale. Relevant whenever realm counts rise (#113) or new dated events are
  added (#407).

## The re-roll flight-exclusion set

**No two re-rolls may be in flight at once.** A re-roll regenerates the committed charts and changes
world identity. The loser rebases, re-pins, regenerates, then re-runs the regen commands.

**Current membership: `{#113}`** (more seats on empty islands, so realm counts can exceed five). It
is the only member, so the rule has nothing to exclude against today.

**#122 does not join this set, on the posture it is specced to take**: an opt-in `RenderOptions`
member (`src/render/map-renderer.ts`) off by default, plus an additive, draw-free field on
`HistoricalEvent` (`src/society/history.ts`). Built so, it moves neither the committed charts nor
world identity. **Re-judge the tier unless the golden holds on the pinned checksum, annals-off is
byte-identical, and the drift guard is green.**

## Scheduling rules

- **The Horizon tier is filed but unscheduled.** Filing an epic there does not enter it into the
  strategic order. **A slot is ratified in this file before any sub is drafted.** Membership of
  Horizon and of the numbered phases is board state; read it from the Project, not from here.
- **Horizon holds only epics whose subs are still to be specced out** (Alex, 2026-11-03, recorded on
  PR #1321). Any other newly filed issue goes into the theme phase it belongs to, meaning any phase
  on the board but Horizon and Parked, numbered or named (Alex, 2026-11-10); Parked takes only an
  issue moved there later. The session filing it names that phase to Alex.
- **Issue #1611 (The Painted Chart) has its slot** (Alex, 2026-12-26, Issue #1611 comment 8108066869):
  build it beside the upkeep in the board's other phases, and ahead of The Drift of Tongues (Issue #282)
  and the Horizon epics. What it may and may not do is in that issue's dated comments.
- **The Glass descends to band 5 and no further**: `LOD_BANDS` in `src/world/lod.ts` ends there, and a
  deeper band is a separate ratification. Issue #376 measured the parent-dominated fraction
  compounding 50% at band 1 to 92% at band 7, and going deeper means local guarantee enforcement. One
  piece of that enforcement is ratified (Alex, 2026-10-27, Issue #1036): the bridge rule cuts a fused
  bridge at its narrowest neck instead of sinking the whole patch a finer survey gained. The floor and
  its nearest-cell gate stay as they are, and nothing else of that enforcement is taken. The held
  sheet magnifies the deepest drawn sheet three times and adds no band.
- **The typed, combined place request belongs to version 2 of the founding**, as does any change to its
  word list, since version 1 is locked (`handbook/specs/engine-invariants.md`; Alex, 2026-10-31, Issue #393
  comment 6550522707 ruling 1, reversing Issue #844 comment 6281800234).
- Each epic carries its own contract, sub shape (a Sub 0 spike or mockup round first), open decisions,
  and golden or regen posture in its own issue, per the house pattern.
- **Delight and anytime work interleaves but never leads.** It is not the lead lane, and a delight
  item never displaces a foundational one.

## Cross-epic coordination

- **The shared Explorer substrate:** the voyage overlay, the chronicle scrubber, the zoom epic and the
  delight queue all touch the Explorer's controls row and the living-chart overlay-over-`#map` substrate.
  Whoever lands second reconciles. #191 extracted this into one importable module, so epics import it
  rather than fork it.
- **The `#sheet-inner` transform is shared** by the WAAPI style turn (#131) and the CSS verso flip
  (#116). Never let both drive `rotateY` at once; the `flipped` guard on `shouldTurn` plus the
  `.turning` button disable are the seams. Anything touching the sheet preserves this.
- **Renaming and sound drift are different phenomena** (ratified 2026-08-16, discharging the standing
  #282 and #49 coordination). A former name is a different word, a discrete dated event; the drift of
  tongues is an older phonetic shape of the current name, derived at read time. Neither subsumes the
  other and both may ship. Whoever builds #407 or a #282 sub inherits this distinction rather than
  re-litigating it.

## Durable engineering constraints from shipped work

Per the comment doctrine ratified at #378, a behavior a test already pins needs no comment: the test
is the record. An invariant earns a test first; only one no test can practically pin keeps a single
line at the line that breaks. The constraints below are each either guard-tested or carried as such a
comment. This is a convenience index, not their home.

- **Verso (#116, #174):** `#status` must be empty at rest, because the draw settle and e2e
  `waitSettled` both key on it. The back face's own rules (the ghost and its overlay from one draw,
  the overlay static and never live, one ghost object URL minted and revoked per redraw) are
  `handbook/specs/explorer-doctrine.md`'s, under the overlay lifecycle.
- **Realm labels (#145):** `realm-label-placement.ts` stage 1 stays first and unchanged on a world sheet (`placeOnWorldSheet`), or the
  golden-free property dies; a close-up slides each of its spots inside the sheet and takes a dry one first (Issue #1105). The dead `blob.length < 60` gate was removed after measuring that 0 of
  173 realms hit it, which is what lets "always named" survive #113.
- **Label order (#175):** the range name claims its box BEFORE the realm names, first refusal to the
  label that cannot move. Do not reorder that layer.
- **Mixed projections:** the chart plants profile marks on a plan view, which is the period
  convention. `glyphSymbolDefs` (`src/render/layers/glyph-symbols.ts`) draws the terrain glyphs
  standing on a baseline, and `castleGlyph` (`src/render/layers/settlement-marks.ts`) stands a capital on
  its point the same way, while the plan circles beside it are centred on that point and the seat
  halo sits above it. One settlement therefore carries several different centres, and **no bounding
  box centre is the town.** Anything anchoring geometry or a DOM transform to a settlement takes the
  point from the place manifest (`buildPlaceManifest` in `src/render/place-manifest.ts`); the
  invariant is carried as a comment at the press-origin assignment in
  `src/site/shared/living-chart/chronicle.ts`.
- **Prospect byte pins:** the plate pins hold only while all of `src/prospect/`, and
  `test-support/prospect-fixtures.ts`, which builds the pinned inputs, stay **libm-free and
  clock-free**, and `vellum/prospect-libm-clock-free` (`prospectLibmClockFree` in
  `scripts/lint/source-shape.ts`) refuses the rest at lint time. **Its approved lists are the list**:
  `EXACT_MATH`, the `Math` members that are exact or correctly rounded (`Math.sqrt` among them, since
  IEEE requires it correctly rounded), and `PROSPECT_GLOBALS`, the built-ins that compute from their
  arguments alone. Do not keep a copy of either here or in your head; read them. A built-in joins
  `PROSPECT_GLOBALS` only with its reason, in the pull request that needs it. **The rule reads those
  files alone, never a module they import**, so keep a pinned fixture on paths whose imports from
  elsewhere are libm-free too: the finished-plate pins in `test/prospect/finished.test.ts` are
  armless because the arms reach `Math.cos` in `src/render/layers/heraldry/charges.ts`. Its companion
  rule is that world-sourced geometry is quantized to three decimals before hashing, far above the
  cross-platform drift and far below any real composition change. The bird's-eye takes that rule into the
  plate itself: `composeBirdseye` in `src/prospect/birdseye/compose.ts` rounds its whole geometry to
  three decimals before the dress reads it, which is what lets `test/prospect/birdseye.test.ts` pin
  its plates' bytes on real worlds, armless; `composePlan` in `src/prospect/plan-view/compose.ts`
  rounds the town in plan's the same way, for the pins in `test/prospect/plan-view.test.ts`.
- **Painter byte pins:** everything in `src/render/paint/` stays **libm-free, clock-free and free of
  the house noise**, since what it makes is pinned to the byte on the Mac and on Linux
  (`test/render/paint/bytes.test.ts`, and `test/render/paint/mark-pictures.test.ts` for the small
  pictures). `vellum/paint-libm-clock-free` and `vellum/paint-no-house-noise`
  (`scripts/lint/paint-bounds.ts`) refuse the rest at lint time. `EXACT_MATH` is shared with the
  prospect rule; `PAINT_GLOBALS` is the painter's own list, and a built-in joins it only with its
  reason, in the pull request that needs it. Both rules read that folder alone, never a module it
  imports. **`readSheet` in `src/render/paint/reading.ts` is the one door from a world to the paint:**
  every number that can drift between machines is rounded there, to `READING_STEPS`, and nothing else
  in the folder takes a world or a projection. The pins stand in stages, so a red says which it was:
  stage one is the reading, stage two the planes, the seats and the colours, stage three the JPEG made
  of those colours. A change to the painter re-pins stages two and three on purpose, a change to the
  encoder stage three alone, a change to where the engine sets a marsh tuft (`marshTufts` in
  `src/render/layers/glyphs.ts`) or to the box a place's or a realm's name claims (`nameSetting` in
  `src/render/layers/settlements.ts`, `placeRealmLabel` in
  `src/render/layers/realm-label-placement.ts`) all three, since the painter's trees keep off those
  boxes, and its pull request says so; a red at stage one in a pull request that meant to change no
  world, no tuft and no name's box is a defect. A pin proves the worlds it pins and no other. **A
  picture leaves the paint by one of two doors:** `encodeJpeg` in
  `src/render/paint/jpeg.ts` for the land and the sea, and `markPicture` in
  `src/render/paint/mark-picture.ts` for one settlement's mark on a clear ground, which is a PNG.
  The rest of the painter knows nothing of how a picture is packed. Outside it, `stampPng` in
  `src/render/og-stamp.ts` writes the preview card's stamp with the second's own `chunk`
  (`src/render/paint/clear-png.ts`), so a part of a PNG is put together in one place. jpeg-js judges the
  first in `test/render/paint/jpeg.test.ts`, which holds its size and its closeness to the paint, and is a
  development dependency for that alone (Alex, 2026-12-26, Issue #1615 comment 8109121953). Node's own
  unpacker judges the second in `test/render/paint/clear-png.test.ts`, where every byte that goes in
  comes out. **A small picture takes no chart number and no position**, so one is the same bytes on
  every chart that wears it. A change to a mark or to its packing re-pins
  `test/render/paint/mark-pictures.test.ts` alone, whose two columns say whether the dots moved or
  only the packing.
- **Borders (#158):** the border attribute-order invariant is commented at its line; keep it.
- **The comment citation convention** is `handbook/specs/conventions.md`'s, under how code is cited.
- **A parameter property is refused by the type check, not by Node.** Node's type stripping accepts
  no enums, no namespaces and no parameter properties, but here `erasableSyntaxOnly` in
  `tsconfig.json` means `npm run check` rejects one before Node is ever involved. Read a red about it
  as a type-check result, not a runtime discovery.
- **Heavy lazy plates (#329):** a page embedding heavyweight lazy images gives each a reserved frame
  (width and height from the SVG root) and marks below-the-fold plates `fetchpriority="low"` so a
  clicked navigation wins bandwidth. The home style grid that consumed the priority half retired at
  #470, so this line is the rule's durable home until a lazy heavyweight embed returns; the atlas
  keeps reserved frames plus `loading="lazy"` in `src/atlas/document.ts`.
- **A box a script grows to fill a room (#1260):** Chromium lays every length out cut down to a
  64th of a pixel, the base and the share it is grown by together, so a grown box can lay out a
  fraction of a 64th past its share, and gaps grown to fill a room exactly pass it by a rounding,
  which a scroll container shows as a pixel's scroll. Write each share as a whole number of 64ths
  (`LAYOUT_UNITS_PER_PX` in `src/site/explorer/bill-spread.ts`, held by `SP10` in
  `test/site/bill-spread.test.ts`; since Issue #1273 no browser check reads the gap between the
  page's foot and its room to a layout unit, at one window height or across a turn of them).

## What `src/` holds, and what runs around it

**`src/` holds the product, the code Vellum runs**: the engine and the renderer, the CLI
(`src/cli/main.ts`), the site's pages and every module they run, in the browser or while the build
presses a page, the stylesheets, and the committed charts. **`scripts/` holds what runs around the
product**: the commands that produce, check, prove or deliver something, each run with `node`, from
a `package.json` script or by another command, the unit suite's runner among them, the house's lint
rules, the design rounds' tools, and the modules those commands, the lint and the tests share. `test/`, `test-support/` and `e2e/` hold the checks and their helpers, and `e2e/` the browser lanes'
runner.

**Place a file by what runs it.** Code the site or the CLI runs goes in `src/`, a module a page
runs while the build presses it included. A command run to produce, check, prove or deliver
something goes in `scripts/`. A command whose logic the product also needs keeps that logic in
`src/` and wraps it: `scripts/build/place-files.ts` writes each place under the name `placeFile` in
`src/site/explorer/place-fetch.ts` gives it, the name the site fetches. The onboarding book's two Astro config files stand with its pages in `handbook/book/` (Alex, 2026-11-30, Issue #1548 comment 7295012519), as the site's own `astro.config.ts` stands at the root, outside the type check and the lint, so they hold configuration alone and every function they call lives in `scripts/book/`.

**Inside `scripts/`, a file sits in the folder of who runs it, never loose at the top.** What the site build runs, and a command that rewrites a committed file the product carries, goes in `scripts/build/`; the unit suite's launcher and the steps CI runs go in `scripts/ci/`; a module that scripts of several kinds import and nothing runs on its own, a single file or a folder of its own, goes in `scripts/shared/`; a command that reads a change and reports on it to a review, the cold review of a pull request, a plate reading or the weekly sitting, goes in `scripts/review/`; whatever else the agents, and the sessions that dispatch them, run goes in `scripts/agent-infra/`; a script a session runs by hand to measure a world goes in `scripts/measure/`; and the code of the onboarding book, which a reader builds by hand to read the house's prose, goes in `scripts/book/`. The house's lint rules are `scripts/lint/` and the design rounds' tools `scripts/design/`, and a command of several files keeps them in a folder of its own inside the folder of who runs it, even where a script of another kind borrows one of them. `test/site/folder-layout.test.ts` holds the top of `scripts/` to this: no file stands there, and no folder but the ones its `SCRIPT_FOLDERS` names.

**The dependency points one way.** `src/` imports nothing from `scripts/`, `test/`, `test-support/`
or `e2e/`, a type included, so a type both sides use lives in `src/` and the script or the test
imports it from there. The four may import from `src/` and from one another.
`vellum/src-no-tooling-import` (`srcNoToolingImport` in `scripts/lint/import-bounds.ts`, its folders
`TOOLING_ROOTS`) refuses such an import in every TypeScript file under `src/`, a root-absolute
`import.meta.glob` pattern included, and `test/repo/import-bounds.test.ts` names what it cannot see.
The lint reads TypeScript alone, so hold every `.astro` file under `src/pages/` and `src/layouts/`
and every sheet under `src/styles/` to the rule by hand. The rule errs toward refusing: a
root-absolute piece inside an assembled source, as a `/test/` segment in a template that opens
with `./`, is read as a path from the repo root though the source lands under `src/`, and no file
under `src/` writes one today.

**A package the product runs is in `dependencies`.** A file under `src/` imports a package's code only
where `package.json` lists the package in `dependencies`. One in `devDependencies` serves the tests,
the build and the tooling, and `src/` takes its types alone, by an `import type`.
`vellum/src-package-installed` (`srcPackageInstalled` in `scripts/lint/package-imports.ts`) refuses
anything else in every TypeScript file under `src/`, and `test/repo/package-imports.test.ts` names
what it cannot see. Hold the `.astro` files under `src/pages/` and `src/layouts/` to it by hand.

## The accepted lint and type-check skips

**A skip in the linted tree is one of the entries below, or it does not exist.** A skip is any
inline directive that switches a check off at a line or a file: an `eslint-disable` comment in any
form, an inline `eslint` rule setting, a `@ts-expect-error`, `@ts-ignore` or `@ts-nocheck`, or a
`prettier-ignore` comment, which switches the formatter off for the code after it; an entry for one
names `prettier-ignore` as its rule. Fix the code rather than add one. Where the code cannot be
fixed, put the skip to Alex; the pull request that adds it adds its entry here, and the one that
removes it removes the entry. A marker stays at its line exactly as written, with no reason beside
it: the reason is the entry.

**`test/repo/ts-comment-form.test.ts` holds the tree to this list.** It reads every inline directive
in the linted tree through ESLint's own parser, the rule-off form included, and every
`prettier-ignore` comment in the form Prettier obeys, and reds on a skip no entry names and on an
entry no skip answers. It reads an entry's bold lead only: the FIRST
backticked token there is the rule, and every backticked path there is a file it is skipped in, so
write a new entry in that shape. It matches an entry by file and rule, never by line or form, so it
cannot tell an accepted line skip from the same rule switched off for the whole file; hold that
line yourself. A type-check skip passes only where the "Not skips" line below names it.

- **`no-implied-eval` on the `new Function(...)` call in `runPlateScript`
  (`test/atlas/document.test.ts`).** The atlas's linking script reaches the test as text inside the
  generated page, and a string-built function is the one way to run it under stubs outside a
  browser.
- **`no-unnecessary-condition` on `} while (refill);` in `fill`, inside `drawerFill`
  (`src/site/explorer/chart-drawer-bind.ts`).** `refill` is set by a second `fill()` that runs while
  the first waits at an `await`, which the checker's narrowing cannot see, so it reads the flag as
  always false.
- **`no-unnecessary-condition` on `document.fonts?.ready` in `bindRoom`
  (`src/site/shared/room.ts`).** A browser can switch the font-loading interface off by preference,
  and `lib.dom` types `document.fonts` as always present.
- **`max-lines` at the head of `test/site/astro-scaffold.test.ts`.** Its single `before()` cleans the
  generated assets and runs one full build that most of its tests read; split into two files, each
  would need that build and race the other on its output folder under `node --test`'s parallel
  files.

**Not skips:** the `@ts-expect-error` lines in `test/repo/e2e-read-types.test.ts`, each a negative
type test asserting the checker rejects a shape; directive text inside a string in a test fixture;
and the element parameters `no-param-reassign` lets a function write through, a scope set in
`eslint.config.ts` rather than a skip at a line. **The e2e tree carries no inline skip at all**, which
the accepted list holds by naming no e2e file: a read it doubts is written with a non-null mark or a
real check.

**No list stands outside the inline form.** ESLint applies its suppressions file
(eslint-suppressions.json at the repo root) on every lint run, lifting, file by file, the findings
of whatever rules it counts, so keep none: fix the code instead. `test/repo/lint-config.test.ts`
fails while the file exists, and ESLint's `--suppress-all`, `--suppress-rule` and
`--prune-suppressions` each write it, so a run of any of them reds the unit suite rather than
quietly lifting a rule (Alex, 2026-10-18, Issue #814).

## The comment sweep

**How a sweep is run and proven is `handbook/specs/conventions.md`'s**, beside the citation convention it
checks against.

## Retired rules, do not resurrect

- **The plan skeptic is retired** (Alex, 2026-10-26, Issue #1087). A count over 85 issues found the plans it had read were handed back by the implementer about as often as any, for causes only a browser, CI or the proof runner shows, which it does not run. Its definition is archived byte for byte at `handbook/retired/vellum-plan-skeptic.md`, out of `.claude/agents/` so the harness no longer loads it. To restore it, put its body under `handbook/agents/roles/`, give it a row in `ROLES` in `scripts/agent-infra/roles.ts` and a model under each harness in `.agents/model-policy.json`, and run `npm run agents:generate`. Workflow step 4 keeps its number as a stub.
- **The cloud quick-win routine is retired** (Alex, 2026-11-19, Issue #1400 comment 7017948819, retired by Issue #1410): "We will be retiring the Claude cloud tool/session for Vellum, so this is not something we have to plan around going forward." No issue is labelled for it, no session merges under its clearance, and no standing clearance to merge remains: Alex clears a merge as `handbook/specs/orchestration.md` says. Its spec is archived byte for byte at `handbook/retired/cloud-routine.md`, and the cloud environment's setup script beside it at `handbook/retired/cloud-setup.sh`, out of `handbook/specs/` and `scripts/`. The label `cloud-quickwin` stays on GitHub for the closed issues that carried it, and no issue is given it again. To restore the routine, move both files back, rejoin the spec to the reading lists `handbook/specs/conventions.md` names (Where a rule lives), and restore its clearance in `CLAUDE.md` and its carve-outs in workflow steps 2, 14 and 16 from the commit that retired it.
- **The nav-tax gotcha is retired.** The shared `BaseLayout` owns nav, footer and meta; adding a
  READING page is one `.astro` file plus its entries in `src/layouts/nav.ts`. That prices the
  reading-page kind only; a working page that mounts a bundle owes a good deal more, and
  `handbook/specs/site-architecture.md` writes both kinds out.
- **The flat top line is retired** (Alex, 2026-12-28, Issue #1351 comment 8164639883), with what it took to
  hold nine names on one line: the count of names that would reopen it, the nav's dots drawn in to 0.3em,
  the Print Room's controls on two lines at 1024, and two corners run under with scripts off, as past the
  browser's large text size they still are (`handbook/errata/site.md`; the dots and the
  controls undone by comment 8166641456 ruling 6). The top line is five names over the same tree, `TOP_LINE` in
  `src/layouts/nav.ts`: Today is a page, Explorer, Rooms and Help each open a menu, and Atelier opens the
  chart of the atelier. A new page takes a row in one of the three menus; another name on the line is Alex's to rule.
- **"Site-shell issues park behind the Scriptorium"** was a working agreement for the duration of that
  migration only. #201 closed 2026-07-23 and the agreement is discharged.
- **The old comment rule** ("a local invariant belongs in a code comment at the line that breaks") was
  superseded at #378; see the doctrine above.
- **Do not import this file into `CLAUDE.md`.** An `@` import line was tried and reverted the same
  day: it loads the whole file into every session, against the documented target for how long a
  `CLAUDE.md` should be, for a file only some sessions need. If it is ever revisited, trim this file
  to what every session needs BEFORE importing it, rather than importing it and trimming after.

---

*Companion to the roadmap Project (status, order, phase), to `CLAUDE.md` (process at the keyboard),
to `handbook/specs/conventions.md` (how a design decision is made, and how a rule is written down), to
`handbook/specs/ui-design.md` (the look and feel), to `handbook/specs/chart-dress.md` (how a chart itself is dressed),
to `handbook/specs/cascade-traps.md` (how the cascade breaks here), to `handbook/specs/engine-invariants.md` (what
the generator guarantees), to `handbook/specs/explorer-doctrine.md` (the living chart, its camera and its
overlays), to
`handbook/specs/region-and-voyage.md` (region sheets, level of detail, the voyage), to
`handbook/specs/site-architecture.md` (how the site is authored and shipped), to
`handbook/specs/development-workflow.md` (the order of operations), to `handbook/specs/orchestration.md` (running
several lanes at once), to `handbook/specs/settle-doctrine.md` (how an e2e
wait is written, and what the harness environment does), to `handbook/specs/check-placement.md` (which
check holds which kind of rule), and to the flake record at
`.claude/skills/vellum-footguns/references/flake-record.md` (the closed record of the reds believed to be flakes).
Rules change rarely; when one does, edit the spec that owns it, this file for the rules here.*
