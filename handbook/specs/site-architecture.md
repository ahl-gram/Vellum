# How the site is authored, bundled, discovered and shipped

**This is the site's construction, not its dress.** It holds what a session needs before adding or
restructuring a page, a stylesheet, a bundle or an inlined script: how a page is authored and what it
joins, what the build does to what you wrote, the forms that fail silently when written any other
way, how the site is discovered, and how it reaches the reader.

It carries rules that bind future work. A detail that applies to exactly one piece of code stays in
that code beside its test.

Its siblings hold what this file deliberately does not: `handbook/specs/ui-design.md` how any of it looks,
and `handbook/specs/cascade-traps.md` what the browser does to a declaration that reads as correct;
`handbook/specs/rulebook.md` the golden, the committed set, the regen and the
order of work; `handbook/specs/explorer-doctrine.md` and `handbook/specs/region-and-voyage.md` what an app surface
draws once it is mounted; `handbook/specs/settle-doctrine.md` how a wait on it is written; and
`.claude/skills/vellum-footguns/SKILL.md` the imperatives keyed to the moment of typing. Where this
file and the rulebook disagree about a rule, the rulebook wins.

**No counts live here.** Not the number of pages, sheets, bundles or suites. A count in a durable
document rots silently, because nothing in this repo sweeps a claim in markdown (only a backticked path is scanned). The rosters below are named by
symbol and path so the reader goes and looks.

## How a page is authored

- **A page is one `.astro` file under `src/pages/` rendered through one shared layout.** The file is
  `src/pages/<route>/index.astro`, home being `src/pages/index.astro`, and the layout is
  `src/layouts/BaseLayout.astro`, which owns the nav, the head cluster, the footer and the page
  meta. The tree is the roster of pages; no list of them is kept anywhere, including here.
- **A page's files share its route path in every tree that holds one.** Its markup is
  `src/pages/<route>/index.astro`, its own code, where it has any, sits under `src/site/<route>/`, and the sheet it
  authors is `src/styles/<route>/index.css`, served at `<route>/index.css`, which the layout links relatively; home, whose route is the
  root, is `src/pages/index.astro`, `src/site/home/` and `src/styles/index.css` with
  `src/styles/home-noscript.css`. A folder directly under `src/site/` is one page's own, named by its
  route, or `src/site/shared/`, and so is a folder directly under `src/styles/`: a sheet that is no one
  page's own, linked by the layout on every page or opted into through `extraCss` as a shared
  component's dress, is kept in `src/styles/shared/` and served under `/shared/`, and home's sheets
  are the only sheets at the top. `test/site/folder-layout.test.ts` holds the code's half and both trees'
  folders, and the head tests in `test/site/astro-scaffold.test.ts` hold the relative link to the sheet.
- **Two INDEPENDENT questions decide what a page joins, and mixing them up is how a page gets
  mis-budgeted.** The first is how the page is reached, which decides its place in the nav and the
  discovery files. The second is whether it mounts a bundle, which decides everything in the rule
  below. A page can be any combination of the two.
- **How a page is reached comes in four kinds.** A room under home has its entry in `TOP_ROOMS` in
  `src/layouts/nav.ts`. A child is seated under its room in `ROUTE_CHILDREN` beside it, and the trail names
  that room above it, which is how `/prospect/`, `/ribbon/` and the Portfolio are seated. Both kinds take a
  place on the top line (`TOP_LINE` there), a name of their own or a row in a menu, both are in the discovery
  routes, and the chart of the atelier lists both. A destination is off the tree but inside the discovery
  routes, which is how `/atlas/` is reached (the chart of the atelier draws it as an isle off home), and a new discovery route is either seated or named
  beside the atlas, which `test/site/route-tree.test.ts` holds. A page may also be deliberately off
  all of them, carrying the layout's `noindex` prop, which is what `/specimen/` is. A page that is
  off a list is a decision with a mechanism behind it, so do not "fix" one by adding it.
- **The nav's top line lists shell-wearing pages, and where a page stands on it is not its
  seat in the tree.** A menu gathers pages by what a reader looks for, so the Prospect has a row under
  Explorer beside the Explorer's own and the Print Room one under Rooms, while the trail and the chart of the
  atelier read the tree. The line reaches every seated route once (`test/site/route-tree.test.ts`). A name that
  opens a menu or the chart is a press and never a page. A route's seat is its first appearance in the tree
  and any later appearance is an alias. The atlas stays out of both, because it is one world's
  generated output rather than a room, with the home card and the chart of the atelier's isle as its ways in. **The home cards are modes
  of encounter**, one to a mode: making, watching, reading and browsing a world, and learning the
  rooms in the Primer (Alex, 2026-11-05, Issue #1155 comment 6664735683, M1). A page deliberately
  without a card is not an oversight, and How It Works is a pip and no mode.
- **The head cluster's links, and home's cards, carry the chart a reader has open, and are served bare**
  (Alex, 2026-12-28, Issue #1351 comment 8166641456 ruling 5, and comment 8169242653 rulings 8 to 10). At a
  press on a menu's row, a place on the chart of the atelier, the trail, the alias line or a card's way in on
  home, the shell's script lays the page's chart on the link (`bindChartCarry` in
  `src/site/shared/shell/chart-carry.ts`, its links by `ROADS`), so the room opens on it, in a tab of its own
  as well. The page's chart is the one its address names. A Prospect or a Ribbon whose address names none draws
  the day's and leaves the address as it was, so its folio's title names the chart it drew (`data-chart`, set
  by the room's `writeFolio`), and that chart rides with the rest of the address. A page that names none either
  way, as Today, the Glossary and home do not, hands on the last one the tab had, held in the tab's session
  storage until the tab closes. What rides is the chart, its dress and its zoom, every key of the address but
  what belongs to the page left: the survey and its year, a town, a view, a journey and the Chart Table's
  sheets. A new key that is not the chart's own joins `ON_THE_PLATE` or `STAYS_BEHIND` there. **The Prospect
  alone takes its own back**: a link to it opens on the town, the year and the view it was last left on while
  the chart is still the same world, however it has since been dressed, and on the capital once the world is
  another. A page that opens on a chart joins `TAKES_A_CHART` there, and one that draws a single chart and can
  rest on an address naming none names the one it drew as those two rooms do. The Writing Room takes a written
  sentence alone, since it opens on no other chart. The way back to the day's chart is Today, whose own links
  name it, and with scripts off every carried link opens it. Any other link in a page is the page's own, and
  keeps the address the page gave it.
- **A reading page is cheap and a working page is not.** A reading page is the `.astro` file plus,
  if it is a room, its entry in `TOP_ROOMS` or its seat in `ROUTE_CHILDREN`, its place in `TOP_LINE`, its name in
  `ROUTE_NAMES`, its place on the chart of the atelier (`PLACES` in `src/layouts/atelier-chart.ts`, which `test/site/atelier-chart.test.ts` reds without), its line in the onboarding book's tour of the rooms (`handbook/book/index.md`, which `test/repo/book.test.ts` reds without), and its own sheet. A working page that mounts a bundle owes
  all of that plus its entry in `BUNDLE_ENTRIES` (`scripts/build/build-app-bundles.ts`), whose
  twin the press writes into the build-output folder, and its own
  e2e suite, which then joins the suite order, the runner's map, a lane and that lane's measured
  budget. **Budgeting a working page as a two-file change is the mistake this rule exists to stop.**
- **The rosters are found by grepping, never by reading a list.** The mechanism is the footguns
  Gate 4 one: grep the nearest sibling's name across `src/`, `scripts/`, `e2e/`, `test/` and `.github/`, and
  join every list it appears in. A list written in prose is a starting point and goes stale; the
  grep does not. **Some rosters close themselves and some do not, so learn which before you rely on
  a red.** The stylesheets under `src/styles/` are no list anyone keeps: the stylesheet lint reaches
  every one by its glob, so a new sheet joins every rule by existing, and a rule that reads across
  sheets walks `src/styles/` through `sheetsOnDisk` in `scripts/lint/sheet-tokens.ts`. `SITE_SHEETS` in `test-support/site-sheets.ts` reads the
  same sheets from git for the tests, and `test/site/tip-affordance.test.ts` reds when git's list and
  the lint's walk disagree. A rule about how a sheet is written is a stylesheet lint rule, and a rule
  that holds for one sheet, or exempts one, names that sheet in the rule itself, by its file. A test
  that still sweeps the sheets imports `SITE_SHEETS` rather than typing a list of its own; the
  gallery's sheet is generated into `generated/gallery/` and is on neither, its CSS linted through `src/cli/gallery.ts`.
  The authored CSS under `src/` closes by a `deepEqual` between `SRC_CSS_FILES` and a fingerprint
  walk of `src/`, which reds by name and tells you what to add. A discovery route closes too, at
  build time, by throwing when it has no blurb. The lanes close against `E2E_SUITE_ORDER`
  (`test/e2e/lanes.test.ts`). The page and bundle rosters are hand-kept, and silent when missed save
  where this section names the test that reds, which is why the grep comes first, and so are the lists that
  name a sheet for what it does rather than for being a sheet: `HOUSE_SHEETS` in
  `scripts/lint/sheet-owners.ts`, the sheets linked on every page, which `vellum/css-kit-not-redressed`
  does not read as a page's own.
- **The rosters a page or a sheet joins**, by symbol: `TOP_LINE`, `TOP_ROOMS`, `ROUTE_NAMES` and
  `ROUTE_CHILDREN` in `src/layouts/nav.ts`; `TAKES_A_CHART` in `src/site/shared/shell/chart-carry.ts` for a page that opens on a chart; `PLACES` in `src/layouts/atelier-chart.ts`; `TOKENS` in `test/site/shell-css.test.ts`;
  `PAGES` in `test/site/astro-scaffold.test.ts`, with `ROADS`, `STAGES`, `LEGENDS` and `NOTICES` beside it for a page carrying a road out, the kit's stage, a legend row or a stage's notices, and RH32's browser copies of `ROADS` and `STAGES` in `e2e/suites/runninghead/room.ts` (`KIT_ROADS`, `CHART_ROOMS`, `FOG_ROOMS`, `STAGED`); `BUNDLE_ENTRIES` in `scripts/build/build-app-bundles.ts`;
  `ROUTE_ENTRIES` and
  `DISCOVERY_ROUTES` in `scripts/build/generate-discovery.ts`. A new suite additionally joins `E2E_SUITE_ORDER`
  (`e2e/support/suites.ts`), the runner's `SUITES` map (`e2e/support/suite-map.ts`, which the type
  check holds to `E2E_SUITE_ORDER`), `E2E_LANES` (`e2e/support/lanes.ts`), `MEASURED_SECONDS` (`test/e2e/lane-timings.test.ts`, CI seconds
  kept by hand as "`MEASURED_SECONDS` is read from CI's own lane logs" says), and `NEEDS_PREDECESSOR` or `OPENS_ON_HOME`
  (`e2e/support/suites.ts`) if it reads the page the suite before it leaves or navigates first to
  `/`. A new LANE joins three more: `ci.yml`'s job matrix, where
  `test/repo/e2e-tiers.test.ts` reds if the matrix and `E2E_LANES` disagree; `main`'s required
  checks, which no test can see at all; and the proof runner's `max-parallel` in
  `.github/workflows/proof-runner.yml`, which `test/repo/proof-runner-workflow.test.ts` reds when it
  and CI's jobs no longer leave room inside the account's concurrent-job limit. A change to the
  number of unit shards joins the same required checks, since each shard reports a check of its own,
  and the same proof-runner cap.
- **A component under `src/layouts/` keeps a piece of the room's furniture one shape, and the page keeps where the piece stands.** The order of a room's furniture inside the shell (the stage, the folios, the slip, the legend row, the Glass) is written in its page, and that order carries the room's stacking and its tab order.
- **A suite is one entry file at the top of `e2e/suites/`, named for the suite**, and that name is
  what every roster above holds. A suite with parts keeps its entry there and puts the parts in a
  folder of the same name beside it, which the entry imports (`e2e/suites/chart-drawer.ts` beside
  `e2e/suites/chart-drawer/`); the entry never moves into its folder, and a part joins no roster.
  The folder is its suite's home and not private to it: another suite may import a part from it,
  as `e2e/suites/room-address.ts` does from `e2e/suites/chart-drawer/`. Suites that belong together
  share a name prefix and stay flat, each a suite of its own (`e2e/suites/room-voyage-route.ts`,
  `e2e/suites/room-voyage.ts`).
- **A phone lays every page out at a fixed 1024 CSS pixels and shrinks it to fit.** The layout's
  viewport tag is exactly `width=1024`: no `initial-scale`, which defeats the fit, and nothing that
  stops pinch-zoom. The one other document that writes its own head, the served atlas (the `motion`
  arm of `atlasHead` in `src/atlas/document.ts`), carries the same tag; the offline download keeps its
  own, since its bytes are pinned. A desktop browser ignores the tag, so a narrowed or zoomed desktop
  window lays out at its own width: every page below 1024 keeps its 1024 layout at full size and the
  window scrolls sideways over it (the `min-width` on `body` in `src/styles/shared/shell.css`, Issue #762, and on
  the served atlas's `html` in `src/atlas/document.ts`, Issue #763). A staged chart room on a page set
  small that way also keeps a height, the desk frame's 768 (`handbook/specs/ui-design.md`, the room
  and its furniture). It is keyed on the page's own shrink, which the desk notice already reads,
  never on the window's width, and the layout stays 1024 wide, so the rule below does not reach it.
  `test/site/astro-scaffold.test.ts` and `test/atlas/document.test.ts` hold the tag. **No rule switches the layout at
  a fixed window width at or below the floor**, in a sheet or a script: `vellum/css-no-narrow-width`
  refuses one in a sheet under `src/styles/`, `vellum/no-narrow-width` in a TypeScript file under `src/`
  (both in `scripts/lint/narrow-width.ts`), and `CO1` in `e2e/suites/corners.ts` in any sheet the Print
  Room loads. A script inside an `.astro` page reaches none of them. A length that shrinks with the window, a height, the window's shape and a box's own size
  are outside the rule.
- **The shell dresses once.** Every shared shell rule lives in `src/styles/shared/shell.css`, save the dress of a component the shell seats on every page, which is its own sheet, linked on every page and named in `HOUSE_SHEETS` (the top line's, `src/styles/shared/top-line.css`, and the chart of the atelier's, `src/styles/shared/chart-of-the-atelier.css`); a page's own
  sheet carries page-specific rules only. Home's scripts-off rules are `src/styles/home-noscript.css`,
  linked from inside its `<noscript>`; both moved out of the pages so the stylesheet lint reads them
  (Alex, Issue #779 comment 6067462530).
- **Every page the site serves counts its visits through one tag that closes its head, unless the
  page is left off the tally.** The tag is what `visitCounter` in `src/layouts/visit-counter.ts`
  writes for the page's own address: GoatCounter's script pinned to one version with its integrity
  hash, loaded `async` so it holds nothing, and told the page's address so that a link carrying a
  query, as the Primer's step links do, counts under its page. Take a new version by changing the
  script's address and its hash together, in the module and in the test in
  `test/site/built-pages.test.ts` that spells both out beside the count address. The layout writes
  the tag last in every head through `set:html`, which passes it byte for byte; never write it as an
  `is:inline` tag with an expression, which entity-encodes its settings. A page leaves the tally by passing the layout's
  `uncounted` prop, which is a decision of Alex's like a page left off the nav, so do not add or
  remove one unasked. The served atlas's head closes on the same tag for `/atlas/` (the `motion` arm
  of `atlasHead` in `src/atlas/document.ts`), and the offline download carries none. It is the
  layout's script, no page's own and no inline script. `test/site/built-pages.test.ts` holds every
  built page to it, the pages left off included, and `test/atlas/document.test.ts` the atlas, and
  no browser run reaches it (`handbook/specs/settle-doctrine.md`, The environment).
- **A file the site serves as written is kept under `src/styles/` (the sheets) or `src/static/` (the
  committed charts, icons and card), at the path it is served from.** The build copies the kinds each
  folder keeps into the built site at the same paths, and nothing else in either, and the dev server
  serves them from there, so an edit shows on the next reload; both are `servedSources` in
  `scripts/build/served-sources.ts`, whose `SERVED_SOURCES` names the folders and their kinds. Everything
  else the site serves is written by `npm run astro:generate` into `generated/`, Astro's public
  folder, which nothing tracks.
- **Sheet order is a contract.** The layout links the sheets every page wears, save the shell's, then the sheets a page
  opts into through its `extraCss` prop, then the page's own sheet, `<route>/index.css`, so a page keeps
  the last word on its own layout. An `extraCss` href is validated at render and THROWS unless it is
  root-absolute. The layout links `/shared/shell.css` last of all, which is why a page override of a
  shell rule needs higher specificity; that trap belongs to `handbook/specs/cascade-traps.md` and is
  not restated here, and `test/site/astro-scaffold.test.ts` holds the order in every built head.
- **Authored CSS hides in more places than `src/styles/`.** A rule written against `src/styles/` alone
  misses every module elsewhere in `src/` that builds CSS, and passes. **The repo keeps its own roster of
  those**, `SRC_CSS_FILES` in `scripts/lint/sheet-tokens.ts`, including a card whose faces are built
  rather than authored, and `SRC_CSS` in `test/repo/css-beyond-sheets.test.ts` pairs each with a way
  to get its CSS as a string, typed against that list so neither can hold a source the other lacks,
  and lints that CSS through every stylesheet rule but the comment rules; `vellum/css-builder-token-by-name`
  reads the same modules' strings for a token's colour written as `rgb()`. Read that roster rather
  than any list written in prose, this one included: the sources are of several shapes (a constant
  written verbatim to a generated sheet, constants that only exist once the document is composed)
  and each needs its own way in. Every entry is a TypeScript module, since a page's CSS lives in a
  sheet under `src/styles/`.
- **Link form is scoped, and the flat rule is false.** Root-absolute is the form for the links the
  SHELL owns: the routes in `src/layouts/nav.ts`, which `test/site/discovery.test.ts` holds to the trailing-slash
  directory form, the shared sheets, the icons and fonts, and the discovery routes.
  A page's OWN in-body links are RELATIVE and pinned that way: home's chart embeds, its seed form's
  action, its room doors, and every working page's bundle twin. Write a new link in the form its
  neighbours use, and expect a test to hold you to it.
- **The room name and its card twin are TWO props, never one.** The layout takes the room and its
  open-graph twin separately, with the page title computed from the room, and the same split exists
  for the description. They are ratified apart, so do not collapse them or derive one from the other.

**What a working page's surface owes beyond its files.** The surfaces that draw share ONE render
worker, first in first out, with no job cancellation, so an ordered plate that is then redrawn
settles order-first on every run; a concurrency check may rely on that. A job that crosses the
worker boundary is serializable, and one function is the single glue both transports call, which is
`prospectResultFor` in `src/site/explorer/prospect-job.ts` for the prospect kind and the pattern a
new kind follows. **PNG is outside the determinism covenant and is never byte-compared**: a canvas
raster bakes the viewer's own installed fonts, as `src/site/shared/rasterize.ts` states at its head.
The Primer's pictures are the same kind of raster, pressed by a browser at each build
(`scripts/build/primer-pictures/main.ts`), so they letter the chart in that machine's own serif and are never
byte-compared either.
SVG remains the byte-faithful artifact.

## First paint and inlined scripts

- **Only a synchronous inline script can dress FIRST PAINT.** A deferred module bundle always
  flashes the page on a fresh sitting, so the pre-paint dress is written as an `is:inline` script on
  the page, which is a re-ratified exception to the #289 inline-script rule rather than a licence to
  add more. Home's pre-paint veil is the standing example, at `src/pages/index.astro`.
- **An unadopted veil releases itself.** The module adopts the veil when it boots; if it never
  boots, the veil lifts on its own timer so a failed bundle can never trap the page. The timer's
  value lives at the `setTimeout` and nowhere else. The e2e check "the safety release lifts an
  unadopted veil" is what proves it still happens.
- **A layout `<script>` MAY import a `.ts` module.** This corrects how #289 is usually cited. An
  Astro-processed script, meaning one WITHOUT `is:inline`, is inlined into every page's html and
  emits no file while its chunk stays under the bundler's inline limit, which `astro.config.ts`
  raises above Vite's default (`vite.build.assetsInlineLimit`, its value and its reason at the line),
  so the Primer's own script stays in its page (Issue #1392). #289's own precedent is an `is:inline` script with no imports, which can never
  import anything, so it settles nothing about a processed one.
- **The cliff is guarded, not silent.** If such a chunk ever crosses the inline limit, the build
  emits a module file and the test "the deploy artifact serves no raw app source, no `.d.ts`, and no
  engine emit (#260)" in `test/site/astro-scaffold.test.ts` reds on it. That test builds its own
  tree, so it runs under the unit suite rather than only where a build already exists.
- **A page's processed script imports nothing another processed script on the page imports.** A
  module two of them share is split into a chunk of its own, and every script importing it is then
  emitted as a file rather than inlined: on the Primer's first build, its script's import of
  `src/site/shared/storage.ts`, which the shell's script imports, turned the shell's own script into
  a file on every page. The same test as the cliff above reds on it.

## What the build does to authored markup, and what that costs a test

- **Authored markup is NOT minified, and that is a contract.** `compressHTML` is set false in
  `astro.config.ts` with its reason stated there, and `test/site/astro-scaffold.test.ts` pins the
  setting, because the migrated pages' markup has to stay near-verbatim. **Not minified is not the
  same as untouched**: the build still adds slot whitespace, entity-encodes expressions and expands
  self-closing SVG children, which is what the two bullets below are about. What it MINIFIES is the
  Astro-processed script, which is what the quote-style bullet is about.
- **The minifier picks the quote style**, so a marker matching an inlined page script is written as
  a quote-agnostic pattern accepting backtick, double and single quotes, never as a quoted literal.
  The `pageScript` patterns in `test/site/astro-scaffold.test.ts` are the shape to copy.
- **A markup lift into components cannot be pinned byte-identical.** The build adds slot whitespace,
  entity-encodes text, and expands self-closing SVG children. Pin the rendered SHAPES instead, the
  way the `KIT_` patterns in `test/site/astro-scaffold.test.ts` do, and compare two builds only after
  collapsing whitespace between tags and decoding entities, which is what that file's own `normalize`,
  and the `decode` it imports from `test-support/built-reads/documents.ts`, exist for.
- **The escaping rule is about EXPRESSIONS, not about props versus slots.** Text that reaches the
  page through an expression is entity-encoded, whether it arrived as a prop or was interpolated into
  a slot; literal markup you authored passes through as written. The same possessive ships escaped
  where a page's data supplies it through an expression and raw where it is authored as prose, in
  one built page. Where byte identity matters, hand the text through as literal markup rather than
  through an expression.
- **CSS that travels as a STRING keeps its comments, and they ship as public page bytes.** The
  distinction is whether the build's CSS pipeline ever sees it. A sheet under `src/styles/` is copied as
  written, comments included, so the same holds for it. `ATLAS_SHEET_CSS` in `src/atlas/document.ts`
  is a string: interpolated into the generated atlas document, and assigned to a style element's
  text content at runtime by the Print Room's bundled code. Neither path is minified, so prose
  written there is visible in the live page source and greppable by anyone, and a placeholder string
  in such a comment reads to a stranger like a rendering defect.

## The two contractual forms

Two pieces of authored code must be written in one exact shape. Both fail SILENTLY when written any
other way, which is what earns them a section of their own.

- **The worker spawn is the literal static form.** `src/site/explorer/worker-client.ts` spawns with
  `new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })`, written out in full at
  the call. The bundler rewrites only the statically analyzable form, so hoisting the target into a
  variable or a parameter emits no worker chunk and kills the worker at runtime for every surface
  that runs a job through that client. It is held by `vellum/worker-spawn-static` (`scripts/lint/source-shape.ts`),
  which `npm run lint` runs over `src/site`, holding every bare `new Worker` and `new SharedWorker`
  to the static form and refusing a worker constructor reached any other way (through a member, a
  variable, an alias or a string naming it; the name assembled from pieces still passes), and by a
  floor in `test/repo/constant-contracts.test.ts`, so the rule cannot pass over a tree with no
  spawn in it.
- **A bare relative worker URL resolves against the DOCUMENT base**, not the module URL, so it does
  not throw. It 404s, and the client falls back to running the job inline, which looks like a slow
  page rather than a broken one. That is the failure the literal form above exists to prevent.
- **`is:inline` on a working page's bundle-twin script tag changes no built byte** (measured on the
  four app pages, Issue #600), so the word is not a contract and has no guard of its own. What is
  checked is that each app page keeps its bundle-twin script tag rendered verbatim in the built
  output, over `PAGES` in `test/site/astro-scaffold.test.ts`, which a new working page joins. Copy a
  sibling page's script tag whole, and join the roster.

## Discovery and indexes

- **The discovery files are DERIVED, and that is the anti-drift mechanism.**
  `scripts/build/generate-discovery.ts` writes them from `DISCOVERY_ROUTES`, which is home, `TOP_ROOMS`
  and the routes named after them there, and every origin resolves against the `site` value in
  `astro.config.ts`. A domain move therefore updates all of them at once, which is exactly why
  `generated/robots.txt` is generated rather than hand-written: a hand-written sitemap line survives such a
  move still pointing at the retired domain, which is what a domain move here would have stranded.
- **A route with no blurb is a build error.** Adding a route without its `ROUTE_ENTRIES` line throws
  by name, and the generator also throws if `site` is unset.
- **The sitemap carries locations only, deliberately.** The only timestamp it could honestly carry
  is build time, which would churn on every deploy and tell a crawler nothing.
- **The head carries only allowlisted links and, on a page that counts its visits, one script.**
  The links are matched in `test/site/astro-scaffold.test.ts` as icon, apple-touch icon,
  stylesheet and prefetch. The prefetch list is home and `LINE_ROUTES` (`src/layouts/nav.ts`) with the current page
  excluded, and its own guard reds on a hand-copied route list. The script is the visit counter,
  last in the head (How a page is authored), and `test/site/built-pages.test.ts` reds on a second.
- **A room's index is derived at build time** from the page's own source, by `roomSections` in
  `src/layouts/room-sections.ts`, or, where the page is rendered from data, from that data (the
  Primer's, through `primerPage` in `src/site/primer/page.ts`), and rendered through
  `src/layouts/IndexSlip.astro`, so the index cannot drift from what it indexes. In `roomSections`,
  an entry or a section without an id throws at build; the Primer's ids are held by a built-page
  test. **That mechanism is the rule for any new document room**: derive the index from the page or
  from the data the page renders, never maintain a second copy beside it.
- **Why a page pauses before navigating is usually bandwidth.** A click's html request queues behind
  still-streaming plate bytes, which is what the reserved frames and the low fetch priority for
  below-the-fold plates in `handbook/specs/rulebook.md` are for. That rule lives there; this line is only the
  diagnosis, so the next session stops looking for slow rendering.

## Tokens outside the palette join

`handbook/specs/ui-design.md` states the join for colours and states no exception. The exception is here,
precisely, because a token that falls outside it looks identical at the point of use.

- **A colour goes in BOTH places, which is `ui-design.md`'s own wording**: declared once in
  `src/styles/shared/shell.css` and mirrored in `SITE_PALETTE` in `src/atlas/palette.ts`. The
  guard is a `deepEqual` against `TOKENS` in `test/site/shell-css.test.ts`, so the ratified roster is
  a third place the pair is measured against. The phrase "the three-place join" belongs to
  `test/atlas/document.test.ts`, which uses it in its own title for the arrangement below, and is not
  `ui-design.md`'s wording for the colour rule.
- **The rule for what is outside is a DERIVATION, not a list.** `SITE_PALETTE` carries flat
  name-to-hex colours only, so a token whose value is not a flat hex is not in the join. Where it
  lives is then wherever declares it: `src/styles/shared/shell.css` holds the deep, the depth shadows
  and the room-furniture lengths; `src/styles/shared/fonts.css` and `src/styles/shared/motion.css` declare their
  own; and a page sheet may declare one in its own `:root`, where the SAME token name legitimately
  holds a different value on different pages. Check the declaration, not a remembered home.
- **A self-contained generated document declares its own copy, in one of two shapes.** The atlas
  declares the deep and the sheet depth in a screen-dress constant inside `src/atlas/document.ts`,
  which is module-local and reached by composing the document rather than by importing a symbol, and
  `test/atlas/document.test.ts` pins those declarations EQUAL to the shell sheet's. For the motion timings
  it uses the other shape, an inline `var()` fallback carrying a literal, because the standalone
  download links no motion sheet. **Nothing pins those literals, so that shape drifts silently**;
  prefer the pinned one, and if you use the fallback shape, know that a change to the sheet will not
  reach it.
- **The rule is about a document that stands alone**, which the atlas download does. The gallery
  writes a sheet consumed through the layout, so it declares none of these and is not an example.

## Build, check and deploy

- **One press, one pass.** `scripts/build/build-app-bundles.ts` is a single multi-entry Vite build over
  `BUNDLE_ENTRIES`, compiling the TypeScript entries and the engine graph they import together, so
  there is no separate emit step and nothing orders against one. Twins are staged in a temporary
  directory and copied into the build-output folder, `generated/`; shared chunks take fixed names with no hashes; one worker
  chunk serves the surfaces that spawn it. `publicDir` is false in each press config, guarded, since
  a truthy value copies a public folder into the press's own output.
- **A job that draws a plate loads the plate's code on demand.** Today those are
  `prospectResultFor` in `src/site/explorer/prospect-job.ts` and `composeAtlas` in
  `src/atlas/compose.ts`: a page and the worker reach them only through `import()`, so a page that
  draws no plate downloads none of the plate's code, and a new job kind that draws one joins them.
  Import anything else from such a module with `import type`, since a `type` specifier inside braces
  keeps the import and the module with it (`no-import-type-side-effects` in `eslint.config.ts`
  refuses that form). The worker's own chunks land in `explorer/chunks/worker/`, apart from the
  page's, because the press lets the two builds overwrite a chunk of the same name without a word.
  `test/site/app-bundles.test.ts` holds the split and the separation.
- **The backup copy of the engine loads on demand too.** `runInline` in
  `src/site/explorer/worker-client.ts` reaches the engine only through `import()` of
  `src/site/explorer/inline-jobs.ts`, the page's own answer to every job kind, so a page whose worker
  is alive downloads none of it, and a page whose worker fails fetches it at its next job and waits
  for it. A new job kind's inline branch goes in that module, never in `worker-client.ts`.
  `test/site/app-bundles.test.ts` holds the split, and `test/site/prospect-job.test.ts` holds that the
  worker and the backup copy answer every kind alike.
- **`npm run check` is three passes, and code that runs where no page does may not name the page.**
  `tsconfig.json` checks every TypeScript root with the browser libraries. `tsconfig.engine.json`
  checks every `.ts` under `src/` outside `src/site/` without the DOM libraries: the generator, the
  renderer, the CLI, `src/layouts/` and every directory added there, and not the living chart under
  `src/site/shared/living-chart/`, which `handbook/specs/explorer-doctrine.md` calls the engine. Nothing in
  that tree names `document`, `window`, an element type or any other DOM-only global.
  `tsconfig.worker.json` checks everything `src/site/explorer/worker.ts` loads against the language
  and the worker library alone, with no Node types, so nothing the worker loads names the DOM,
  `localStorage`, `sessionStorage` or a Node-only global such as `process`. A new worker joins that
  file's `files`, and `test/repo/type-check.test.ts` reds until it does. No file either pass reads,
  Node's own types in the engine pass aside, may write the global scope (a lib or types reference directive, a `declare global`, a
  script-shaped declaration file), which would bring back names the pass removed. Known gaps: a
  browser name Node's own type files also declare (`localStorage`, `sessionStorage`, `navigator`)
  passes the engine pass in code the worker does not load; a Node-only global passes every pass in
  any code the page loads and the worker does not, since the engine pass and the root pass both
  carry Node's types; and `src/site/explorer/worker-client.ts`, page code, sits in the worker pass
  through a type-only import, so a DOM use there reds falsely until `WorkerRequest` and
  `WorkerResponse` move to a module of their own.
- **`astro:generate` is clean, fonts, places, bundle, showcases, discovery, the Primer's steps and the Primer's
  pictures, in that order**, and several suites pin its exact command string. A reordered or added step reds
  all of them at once: that is the pin working, not a break, but budget the edits.
- **The Primer's pictures need a browser where the site is built.** `scripts/build/primer-pictures/main.ts` draws each
  pictured step's chart with the engine and presses it with the browser `findBrowser` (`src/cli/raster.ts`) finds.
  Where `VELLUM_REQUIRE_BROWSER` is set, as on the deploy's build, every e2e lane's build and the proof runner's,
  a build that finds none fails and the site stays as it was (Issue #1155 comment 6664735683, M3);
  elsewhere it skips with a warning and the page shows its frames empty. A browser that is found but opens
  no page, as a snap-confined Chromium cannot with a profile under the temporary folder, fails the build at the
  press once it has been launched as the e2e harness launches one (`launchWithRetry` and `LAUNCH_TUNING` in
  `e2e/support/launch.ts`, three attempts on fresh profiles), naming itself and every attempt's own output:
  point `VELLUM_BROWSER` at another. A browser that dies or stops answering once the press holds it fails the
  build too, naming the call it left unanswered (`<call>: the browser's DevTools connection closed (code <n>)`,
  or `<call>: no reply in <ms> ms` once `PICTURE_REPLY_MS` in `scripts/build/primer-pictures/main.ts` has passed), and
  the step writes its manifest only once every picture is on disk, so a build never goes on to publish a page
  whose pictures are missing. The unit suite's builds
  (`test/site/astro-scaffold.test.ts`, `test/site/built-pages.test.ts`) never run `astro:generate`, so they press none.
- **The site's fonts are generated, from the design kit.** `scripts/build/kit-fonts.ts` copies
  `design/kit/fonts/`, the one copy the site reads, into `generated/fonts/`, so a face is
  added or changed in the kit and never in the build-output folder. Nothing under test reads `generated/fonts/`:
  `test/site/astro-scaffold.test.ts` deletes the build-output folder while other files run, so a reader
  there races it; read `KIT_FONTS` from `scripts/build/kit-fonts.ts` instead.
- **A real place's outline is served one file to a place, never bundled.** `scripts/build/place-files.ts`
  writes each place's rings from `src/terrain/outline-places.json` to `generated/outlines/`, one
  file each, and the one loader is `loadPlace` in `src/site/explorer/worker-client.ts`, which `runJob`
  and the Explorer's place picker share: before `runJob` sends
  a job that draws a place it loads that place (`createPlaceLoader` in
  `src/site/explorer/place-fetch.ts`), hands the text to the worker with the job and admits it into
  the page for the inline path (`admitPlace` in `src/site/explorer/place-source.ts`). The address is
  root-absolute (`placeUrl` there), because every surface at every depth fetches through that
  function. A plain job sent while a place is still being fetched waits its turn (`createPlaceGate`
  in `src/site/explorer/place-gate.ts`), so the worker stays first in first out. The name index the
  place picker searches is served beside the places as one file (`writePlaceNames` in
  `scripts/build/place-files.ts`, at `namesUrl` in `src/site/explorer/place-fetch.ts`), fetched the first
  time the picker needs a name, or the first time a page founds a sentence asking for a real
  place's shape, never bundled and never sent to the worker.
- **Clean before regenerate.** The generators overwrite and never delete, so without the clean a
  renamed module leaves an importable orphan that masks a missing file locally while CI, always a
  fresh checkout, stays fine. The clean deletes the build-output folder, `generated/`, whole
  (`cleanGenerated` in `scripts/build/clean-generated.ts`, which refuses a folder of any other name), so no
  list of generated trees is kept; nothing in the folder is tracked, and `.gitignore` names it in one
  line, which `test/site/app-bundles.test.ts` holds.
- **The dev server needs its dev-only middleware.** `astro.config.ts` registers a middleware that
  serves the surfaces' canonical trailing-slash URLs from `generated/` in dev, because the dev public middleware serves
  exact file paths only. Removing it looks harmless and 404s every working page in dev, while build
  and preview are untouched.
- **The e2e harness serves the engine by type-stripping the real source.** `serveEngineModule` in
  `e2e/site-server.ts` strips types from `src/*.ts` on demand, which is how a suite
  computes an expected value in-browser and dodges cross-engine float drift. It is e2e only; the
  deploy artifact carries none of it, and a test that proves the artifact carries none of it exists.
- **CI is parallel jobs on the same triggers**, one per unit shard, each running the typecheck, the
  lint, the format check and its own slice of the unit files, and one per browser lane, each of which builds `dist/` and
  runs that single lane on a runner of its own. A pull request therefore waits for the LONGEST job,
  not the sum, and the repeated install and build are the price of that. Every lane rebuilds rather
  than downloading a shared artifact, and prints a hash of its own `dist/` so a disagreement between
  two lanes is visible instead of silent.
- **A pull request runs every check `main` runs, except that one whose every changed file is a doc
  passes each browser lane without building or running it** (Alex, 2026-11-10, Issue #1306). A doc
  is a path `isDoc` in `scripts/ci/docs-only.ts` names, house prose that neither `npm run build` nor any
  browser check reads. Each lane job still starts and reports its check, since main's required
  checks wait on every one: its scope step reads the changed files off the merge commit's first
  parent, and every step after it runs unless the reading is docs only, so a reading that fails runs
  the lane in full. A push to `main` and a run started by hand run every lane whatever they change,
  and the unit jobs run on every diff, since the unit suite reads the docs. Never filter the
  workflow's triggers by path or skip a lane job whole: a required check that never reports holds
  every merge. A change that makes the build or a browser check read a file the list names takes
  that file off the list in the same pull request, since nothing else notices: a later pull request
  editing only that file would pass its lanes unbuilt and turn main red at its merge.
- **A pull request's newest run, a re-run included, cancels any of its own runs still going, and no
  other run is ever cancelled that way.** A push to `main` and a run started by hand each take a
  concurrency group of their own, so every merge's own run finishes and none waits behind another;
  the `concurrency` block in `.github/workflows/ci.yml` holds this and
  `test/repo/proof-runner-workflow.test.ts` pins it. A re-run, even of a single job, enters the pull
  request's group as its newest run, so re-running a run of an older head while a run of the current
  head is going cancels the current head's run, whose checks then read cancelled until it is run
  again. A run started by hand is a second full run of one commit, useful for re-timing, and it does
  not replace the pull request's own run in the commit's check list, which is what merging reads.
- **`MEASURED_SECONDS` is read from CI's own lane logs.** No pull request re-times a suite, whatever it changes: the table is kept by hand, and whoever notices a lane grown lopsided edits it (Alex, 2026-10-25, Issue #785). It feeds only the lane-balance check in `test/e2e/lane-timings.test.ts`, so a stale value makes CI slower and its lanes lopsided and breaks nothing else. Read a suite's seconds as the median, over three runs of one commit, of its line under `per-suite wall clock` in each lane job's log (`gh api --allow-escape-sequences repos/ahl-gram/Vellum/actions/jobs/<job>/logs`), take the job's total from that line, and take the seconds a set of suites takes in a job as that total less the suites outside the set. A pull request that edits a value names the jobs it read in its own body, never at the constant.
- **`UNIT_SECONDS` is read from CI's own unit logs.** `shardOf` in `scripts/ci/unit-shards.ts` deals the files under `test/` heaviest first onto the lightest of the `check & test` jobs, weighing each by `UNIT_SECONDS` and every file the table does not name by `UNLISTED_SECONDS`, so each job carries an even share of the suite's seconds and a test file added or removed moves little; `npm test -- --test-shard=<k>/<n>` runs the `k`th of `n` parts and prints its files' seconds under `per-file wall clock` (`scripts/ci/unit-file-clock.ts`). The table is kept and read as the `MEASURED_SECONDS` bullet above says, from each file's line under `per-file wall clock` in its `check & test` job's log, and names every file whose median is at or over 5 seconds, at its whole seconds, and no other. A stale value makes CI slower and breaks nothing, and a key naming a file `npm test` no longer runs reds `test/repo/unit-shards.test.ts`.
- **Required checks are matched by JOB NAME, and that roster lives outside the tree.** Renaming a job
  in the workflow looks cosmetic and blocks EVERY merge, because the required context never reports
  again until branch protection is updated to match; ADDING a job that ought to be required is the
  same two-part change with the failure inverted, since the new job is simply not required and
  nothing in the repo can red. Nothing here can read branch protection, so both directions are
  deliberate, and the pull request that changes the job list names the exact check names in its body.
- **Deploy is a workflow, not a branch.** Pages builds from `.github/workflows/deploy.yml`, which
  installs, runs the build and publishes the built tree on a push to `main` or on demand. What is
  committed rather than rebuilt is the rulebook's rule and is not restated here. A deploy whose
  publish step fails is redeployed by starting a fresh run of the workflow on demand, never by
  re-running the failed run.
- **The onboarding book is a second Astro project, and nothing the site ships builds it.** `npm run book`
  builds it through `scripts/book/main.ts` from its own root, `handbook/book/`, which holds its
  `astro.config.ts`, its `content.config.ts` and the guide's pages, into `out/book/`, and serves it;
  `npm run book -- build` builds it alone. It reads its pages where they stand (`bookPages` in
  `scripts/book/pages.ts`): the guide and every spec under `handbook/specs/`, so an edit reaches the book
  at its next build and nothing is copied into it. Its dress takes the faces from `design/kit/fonts.css`
  and the colours from `SITE_PALETTE` in `src/atlas/palette.ts` (`bookCss` in `scripts/book/house.ts`),
  so neither is written twice. Neither the site's build nor any browser check reads the book's folder,
  and nothing in CI or the deploy builds the book, so `handbook/book/` stays a doc to `isDoc`; the unit
  suite reads it (`test/repo/book.test.ts`), and the test "the deploy carries no page of the onboarding
  book, which only npm run book builds (Issue #1548)" in `test/site/built-pages.test.ts` holds that the
  site's build carries none of it. Keep it off the deployed site: putting it there is Alex's ruling to
  make (Issue #1548).

---

*Companion to `handbook/specs/ui-design.md` (how it looks), `handbook/specs/cascade-traps.md` (how the cascade breaks
here), `handbook/specs/rulebook.md` (the golden, the committed
set, the order of work), `handbook/specs/explorer-doctrine.md` and `handbook/specs/region-and-voyage.md` (what a
mounted surface draws), `handbook/specs/settle-doctrine.md` (how a wait on it is written), and
`handbook/specs/development-workflow.md` (the order a change moves through).*
