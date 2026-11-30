# Issue #1492, pull request 2 of 2: the town in plan in the room, the Chart Table, the Portfolio and the bound atlas

**Planned at:** `origin/main` b8df967cee38dcb827c6bbda92a0a16a06827504 (`git fetch origin main`, then `git rev-parse origin/main`, 2026-11-29, read again when the plan was finished). Recon ran at 0e75c8373eb3105043624612f15a784b2f8916d0, and so did the first dry run (below); main then gained PR #1538 and PR #1539, and `git diff --stat 0e75c837 b8df967c` names only `handbook/plans/1500/1524/1524-plan.md`, `handbook/plans/1500/1527/1527-plan.md`, `handbook/specs/region-and-voyage.md`, `src/prospect/foreground.ts`, `src/society/hamlets.ts`, `test/prospect/geometry.test.ts`, `test/prospect/hamlet-plate.test.ts` and `test/society/hamlet-shore-names.test.ts`, none of which this plan edits; the tree was fast-forwarded to b8df967c, the staged change's assertions and `test/site/prospect-job.test.ts` were run again there (green), and every browser reading quoted below was retaken on a build of b8df967c. Issue #1492 read with `npm run --silent issue -- 1492`: **12 comments shown, 0 withheld** (the newest: 7267843410, the plate reader's three observations; 7268006313, the orchestrator's D1 call).

**Rulings this plan builds:** https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7266059288 (Alex, 2026-11-29): ruling 3, the press reads "in plan", the plate "The Plan of X", its line "drawn in plan, as a surveyor lays the town on paper"; ruling 4, `view=plan`, written only when the plan is drawn, and a sheet on the Chart Table carries it as it carries `view=above`, `src/site/shared/table-address.ts` owed a third word; ruling 6, the bound atlas prints the capital in plan as a third plate in the prospect row. https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7266456569: ruling 9, the Chart Table's drawer shows the plan as filed, its caption band over the town's foot, the town not drawn smaller. M2 (https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7264539940) put the plan in the Prospect room alone, for the four world-sheet kinds. The standing instruction (https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7267223877) has the orchestrating session take this plan's menu at its recommendations. Pull request 1 (PR #1534, merged at 0e75c837) built the plate with no caller: `planPlate` and `engravedPlanPlate` in `src/prospect/plan-view/plate.ts`.

**Open decisions: none.**

**What this pull request builds.** The Prospect room draws the place it shows in plan behind a third press, "in plan", after "from the rise" and "from above" at the head of the engraver's note; its address states it as `view=plan`; the Chart Table files it as `view-plan`, and the Explorer's drawer and the Portfolio draw it and name it "The Plan of X", "a plan, <dress>, <year>"; the bound atlas, the Print Room's and the served `/atlas/` page alike, prints the capital in plan as a third plate in the prospect's own row and section. A hamlet keeps the rise alone. The place card, the Reading Room, the Ribbon's road's end and the Primer keep opening the rise. **Nothing under `src/prospect/` and nothing under `src/styles/` changes.** It closes Issue #1492.

## What recon and the planner's probes found

`vellum-spec-recon` at 0e75c837 (claims file `out/1492-room-recon/claims.jsonl` in this planner's tree, named so it does not land over the earlier planners' `out/1492-recon/` and `out/1492-fold-recon/` in the main checkout): **30 claims, 30 CURRENT, 0 STALE, 0 UNVERIFIABLE** (triage `jev-1.14.0`: 8 asked, 22 settled by command). Two rows carry a wording note, neither changing the plan: `dressFields` "emits `view-above` alone" is true in substance (it emits `view-above` only for the bird's-eye, and nothing for the rise); R5's `text-overflow: ellipsis` was read in `src/styles/explorer/chart-drawer.css` beside the `nowrap` and `overflow: hidden` lines but not in a browser. What recon found that shapes this plan:

- **Four hand-written `=== "above"` tests the type checker cannot see**: `viewHash` in `src/site/prospect/address.ts`, the view's parse and emit in `src/site/shared/table-address.ts` (`readItem`, `dressFields`), `subOf` in `src/site/explorer/chart-drawer.ts`, and the engraver's choice in `prospectResultFor` (`src/site/explorer/prospect-job.ts`), where a `"plan"` view would silently engrave the rise and label it the plan. Folded: each becomes a choice keyed by the view (The design).
- **The type checker names only `NOUN` and `DRAWN`** (`src/site/prospect/note-lines.ts`) when `"plan"` joins `PLATE_VIEWS`, measured below.
- **PB15's keyboard step** (`e2e/suites/prospect/gestures.ts`) focuses "from above" and Tabs once to the filing press; a third press after "from above" takes that Tab. Folded (Tests, PB15).
- **The atlas's prospect row is counted in six places** (`test/atlas/compose.test.ts` four times, `test/site/astro-showcases.test.ts`, and B3 in `e2e/suites/fallback.ts`); nothing pins the download's size. Folded (Files).
- **The atlas's section heading** "The Prospect of the Capital" (`src/atlas/document.ts`, `src/site/print-room/bound-atlas.ts`) stands over all three plates, and the atlas plate's key name was open. Both are calls (Calls made, 5 and 4).
- **PR #1538 and PR #1539 touch none of this plan's files** (recon, `gh pr view --json files`), and both merged before the plan was finished (above).

The planner's own probes, each under `out/1492-room-dry-run/` in this planner's tree (the dispatcher copies the folder to the main checkout's `out/` when it retires the tree; nothing there is an input the build needs except where Files says), run on darwin arm64, Node v26.13.1:

- **The change, staged and taken out again.** The whole source change of this plan, as Files gives it, was staged in this tree at 0e75c837 and saved as `out/1492-room-dry-run/1492-room-src.patch` (sha256 `cb62a4bab49b94bebf367b8ff9058ae2ebf6c08652160bdd763ec5207cf61c84`; twin in the scratchpad as `1492-room-src.patch`), and commit 1's stub as `1492-room-stub.patch` (sha256 `fa10c0fa4e499c7d4db984c2b24b9217b46d0f93cf5d8529548683127ded3492`). Over the staged change: `npm run check` printed no error over its three passes (`tsc --noEmit`, the engine pass and the worker pass, so the plan engine loads in the worker's library alone); ESLint with the house flag over the seven changed TypeScript files exit 0 (`lint-full.log`); `npx prettier --check` clean on them. Then the tree was restored (`git status --porcelain --untracked-files=all` printed nothing) and fast-forwarded to b8df967c, where `git apply --check` took the patch, the planned assertions passed again (`reds-full-b8df967c.log`) and `npm test -- test/site/prospect-job.test.ts` exited 0; the patch was taken out with `git apply -R` and the tree printed clean again.
- **What the type checker names when only `"plan"` joins `PLATE_VIEWS`**: read from `npm run check`'s first pass (`tsc --noEmit`, which covers every TypeScript root; the `&&` chain stopped there), two errors, both TS2741, `src/site/prospect/note-lines.ts(6,7)` (`NOUN`) and `(23,7)` (`DRAWN`), "Property 'plan' is missing".
- **The whole unit suite over the staged change** at 0e75c837 (`npm test`, `unit-whole.log`): 4364 tests, 4357 pass, **7 fail**, each one this plan edits: in `test/atlas/compose.test.ts`, "#412 the atlas carries the capital's prospect at the present year", "#755 the atlas carries the capital from above, after its prospect, at the present year", "#412 the composer reads the world's own present year, not a fixed one" and "a single-realm world (city-state) still composes a banner and a survey" (each reads two prospects); "generateShowcases writes the atlas and gallery a deploy expects" in `test/site/astro-showcases.test.ts` (13 SVGs); the Prospect markup test in `test/site/built-pages.test.ts` ("the view's pair, a labelled group of two presses, the rise lit"); and **TS8 in `test/site/table-store.test.ts`**, whose prospect item is a cast literal with no `view`, so the new emit writes `view-undefined` and the item does not read back. The cast hid a required field (as CT3's did on PR #1502); Files gives it `view: "rise"`.
- **The planned unit assertions** (`out/1492-room-dry-run/1492-room-reds.ts`, sha256 `3cc7dfe412ee702c8b7ea81f60ccba1902856fb7dfcb38c6a2b048173095fa44`, twin in the scratchpad): on the staged change, all eleven pass (`reds-full.log`, `reds-full-b8df967c.log`); on the stub, each red on its own claim (`reds-stub.log`, quoted under Tests). With the stub staged, `npm run check` exit 0, ESLint over its four files exit 0, Prettier asks to reformat `src/site/explorer/chart-drawer.ts` only (the stub's longer record overruns the print width), and `test/site/prospect-view.test.ts`, `test/site/chart-drawer.test.ts`, `test/site/prospect-note-lines.test.ts` and `test/site/hamlet-address.test.ts` all pass (`stub-*.log`).
- **The bundle split holds**: over the staged change `npm test -- test/site/app-bundles.test.ts` passes 13 of 13, "no page downloads the plate's code before it draws a plate" among them (`unit-app-bundles.log`). The plate chunk's gzip growth was not read here (Evidence asks for it).
- **The bound atlas's download** of seed 42 (`node out/1492-room-dry-run/1492-room-download.ts`, the offline document with every plate a data URI): 17,319,554 bytes at main (`download-main.log`, at b8df967c), 17,597,353 with the plan (`download-staged.log`), 278 KB more, 1.6%; the capital in plan at the atlas's width 1500 is 208,206 bytes, beside the prospect's 224,251 and the bird's-eye's 482,613.
- **The browser readings** PB20, PB15 and B3 owe (`out/1492-room-dry-run/1492-room-probe.ts`, under Tests).

## Specs

The implementer reads these first, at the sections named, beside what `CLAUDE.md`'s table owes.

- `handbook/specs/ui-design.md`: The room and its furniture, the paragraph opening "The Prospect turns its plate" (edited here); The voice.
- `handbook/specs/explorer-doctrine.md`: the bullet opening "Every door lays a sheet through `layOnTable`" (edited here).
- `handbook/specs/site-architecture.md`: the paragraph opening "What a working page's surface owes beyond its files" (one glue for both transports); Build, check and deploy, the bullets opening "A job that draws a plate loads the plate's code on demand" and "`UNIT_SECONDS` is read from CI's own unit logs"; How a page is authored, the bullet opening "The rosters are found by grepping".
- `handbook/specs/conventions.md`: How a design decision is made (feel rulings are provisional, contract rulings are not; "Do not state a provisional ruling in the same voice as a ratified one"); The fidelity rule.
- `handbook/specs/engine-invariants.md`: Engine outputs a consuming surface must respect, the bullet "A town's plan is the world sheet's" (the room draws the plan for world-sheet indices only, which `prospectResultFor`'s hamlet branch, answered first, keeps).
- `handbook/specs/rulebook.md`: Golden and committed-chart discipline (the atlas is generated; nothing committed moves).
- `handbook/specs/check-placement.md`: The type checker; The unit suite; The browser lanes and a plate read, the bullets opening "A browser check is written" and "A claim goes to a unit test".
- `handbook/specs/settle-doctrine.md`: clauses 3 to 6; When a check leaves the run, the bullets "What a step holds" and "Who finds a slow step".
- No CSS is written, so `handbook/specs/cascade-traps.md` is not owed for authoring; the plate reader reads the frames.

## The design

### The contract

1. **A view is one of three words**: `export const PLATE_VIEWS = ["rise", "above", "plan"] as const;` in `src/site/shared/address-grammar.ts`. `PlateView` follows from it, so every `Readonly<Record<PlateView, ...>>` names the plan or fails `npm run check`.
2. **Every choice made by view is a record keyed by `PlateView`**, never a test of one word: the engraver (`ENGRAVE` in `src/site/explorer/prospect-job.ts`), the room's nouns and lines (`NOUN`, `DRAWN` in `src/site/prospect/note-lines.ts`, already records), the gathered sheet's band (`VIEW_NOUN` in `src/site/explorer/chart-drawer.ts`). A fourth view is then a type error at each, not a silent rise (call 1).
3. **The address and the sheet spell every view but the rise, off the roster, and the rise as no field at all**: `viewHash` writes `view=<view>` for any view but the rise (so `view=plan` replaces a `view=above` in place); `dressFields` emits `view-<view>` for any view but the rise; `readItem` reads an absent field as the rise, `view-rise` as no sheet (each sheet keeps one spelling, PV5), and any roster word through `allowed(..., PLATE_VIEWS)`, any other word dropping the item. Every address and every sheet written today reads and writes byte for byte as now (PV2 to PV6 stand unedited and pass, measured).
4. **One glue, both transports**: `prospectResultFor` draws `engravedPlanPlate` for `"plan"` with the same world, index, dress and year as the other two, and returns `view: "plan"`; the worker and the inline copy both call it, so the plan adds no job kind.
5. **A hamlet keeps the rise** (R3): `prospectResultFor` answers a hamlet before it reads the view, and `prospectItemFrom` and `readItem` already set a hamlet's view to the rise; nothing changes there, and PL7 holds it for `"plan"`.
6. **The roads out shed the view whatever its word**: `chartTarget` and `ribbonTarget` already drop `/^(i|year|view)(=|$)/` (and `a`, `b`), held by PV4; nothing changes.
7. **The names** (ruling 3, R2): `NOUN.plan` is `"Plan"`, so the folio's title is "The Plan of <name> · Chart № <seed>", the image's name "The plan of <name>, chart <seed>" (the plate's own aria-label, PR #1534 call 10, which PV11 holds for every view), a gathered sheet's title "The Plan of <name>"; `DRAWN.plan` is `"drawn in plan, as a surveyor lays the town on paper"`, the folio's line for a place with no former name; `VIEW_NOUN.plan` is `"a plan"`, the drawer's and the Portfolio's band "a plan, <dress>, <year>"; the atlas plate's title "The Plan of <capital>".

### The room

The third press is one more button in `#pp-view`, after "from above", in `src/pages/prospect/index.astro`:

```html
<button type="button" data-view="plan" aria-pressed="false">in plan</button>
```

It wears the pair's dress with no rule of its own (`#pp-view button`, `#pp-view button + button`, the lit `aria-pressed="true"` rules in `src/styles/prospect/index.css`), as `design/town-in-plan/stills/room-crop-presses-plan-a-capital-laukuwelua-antique.png` shows it: the three presses joined on one line, 110.5, 92.8 and 68.3 px wide in a 298.8 px group at 1280 by 2263 in the harness (the probe, below), as the round measured at 1280 by 800 and 1024 by 768. **`src/site/prospect/app.ts` does not change**: it collects its presses from the markup (`#pp-view [data-view]`), reads each press's word through `oneOf(press.dataset["view"] ?? null, PLATE_VIEWS)`, lights the drawn one in `paintView`, writes the address through `viewHash`, hides the group for a hamlet, and files `last.view`, so the third press is wired by existing. The room folio keeps its one control and the legend row its two roads.

### The bound atlas

`prospectPlates` in `src/atlas/compose.ts` returns three plates: the prospect (`prospect-capital`) and the bird's-eye (`birdseye-capital`) as today, then `{ key: "plan-capital", title: \`The Plan of ${name}\`, svg: planPlate(world, capital, dress, world.title.year, width) }`, in the banners' dress and at the atlas's width, at the world's present year. Every consumer takes the array whole: the served and downloaded document's section "The Prospect of the Capital" (`plateSections` in `src/atlas/document.ts`), the CLI's files (`buildAtlas` in `src/cli/atlas.ts`, which writes `plan-capital.svg` by `atlasPlateFilename`), the worker's serializer, and the Print Room's minting under the section `"prospect"` (`renderBoundAtlas` in `src/site/print-room/bound-atlas.ts`). The contents' row viii reads "The prospect of *Laukuwelua*, the bird's-eye of *Laukuwelua*, the plan of *Laukuwelua*" with three thumbnails, and the plan's plate line "plate viii of the bound atlas · the plan of Laukuwelua", both from `ofCapital` and `lowerNoun` in `src/site/print-room/contents-markup.ts` as they stand (`/^The ([\w'-]+) of (.+)$/` reads "The Plan of X").

### Alternatives rejected

- **A nested ternary in `prospectResultFor`** (`spec.view === "above" ? ... : spec.view === "plan" ? ... : ...`) and word tests in `viewHash`, `dressFields`, `readItem` and `subOf`, each naming `"plan"` beside `"above"`. Each is a test the type checker cannot see, which is how a third view would have drawn the rise and been named the plan; a record and a spelling off the roster make the next view a type error or free.
- **A job kind of its own for the plan.** `prospectResultFor` is the one glue both transports call (`handbook/specs/site-architecture.md`); the plan differs from the other views in one argument.
- **A dynamic import of the plan engine inside the job.** It makes the glue asynchronous for one branch; the plate's code already loads only when a plate is drawn (PR #1502's call 10, `test/site/app-bundles.test.ts`, passing over the staged change).
- **A contents row, a section or a heading of its own for the plan in the atlas.** No numeral is free (`NUMERALS` in `src/site/print-room/plate-numbers.ts`, PR #1502's recon) and ruling 6 rules "a third plate in the prospect row".
- **CSS for the third press, or the presses spaced apart.** Issue #1531 owns the spacing (R6); the round measured the three joined presses on one line.
- **A plan leg in PB20 that also opens the written `view=plan` address and files the plan.** The arrival and the filing run the same code for every view (`addr.view` at boot, `last.view` at the press), PB20 walks both for the bird's-eye, and PL2 and PL3 hold the plan's own spelling; settle-doctrine's needless-coverage ground ("one claim reached by several paths where one would do").
- **Editing PV1 to PV11 for the third view.** They hold the rise and the bird's-eye and pass unedited over the change (measured); PV11's loop over `PLATE_VIEWS` takes the plan by itself. The plan's tests are a file of their own.

## Files

**What the build reads from outside its tree.** Each file is in the shared scratchpad, `/private/tmp/claude-501/-Users-ahl-CodeProjects-Vellum/6b87fe92-aa2e-4606-b7c2-7d69e1b92090/scratchpad/`, and has a twin in the main checkout's `/Users/ahl/CodeProjects/Vellum/out/1492-room-dry-run/` once this planner's tree is retired; use whichever is present, after `shasum -a 256` prints the hash below for it, the scratchpad being shared and clearable. Copy each into the tree's `out/1492-room-dry-run/` and run from the tree root.

| file | scratchpad name | sha256 |
|---|---|---|
| the source change | `1492-room-src.patch` | `cb62a4bab49b94bebf367b8ff9058ae2ebf6c08652160bdd763ec5207cf61c84` |
| commit 1's stub | `1492-room-stub.patch` | `fa10c0fa4e499c7d4db984c2b24b9217b46d0f93cf5d8529548683127ded3492` |
| the planner's reading of the unit tests | `1492-room-reds.ts` | `3cc7dfe412ee702c8b7ea81f60ccba1902856fb7dfcb38c6a2b048173095fa44` |
| the download probe | `1492-room-download.ts` | `25ca639662212cce049f24ffa58693a8cc1dab02daa3b43568dec813ba68acba` |

Each source edit below is exactly the corresponding hunk of `1492-room-src.patch`, and the commits take them by command: commit 1 `git apply out/1492-room-dry-run/1492-room-stub.patch`; commit 2, once commit 1 is committed, `git checkout b8df967c -- src/site/shared/address-grammar.ts src/site/explorer/prospect-job.ts src/site/prospect/note-lines.ts src/site/explorer/chart-drawer.ts` (the stub's four files back to main; Prettier will have reformatted the stub's `VIEW_NOUN`, so `git apply -R` of the stub would not apply) and then `git apply --include='src/site/*' out/1492-room-dry-run/1492-room-src.patch`; commit 4 `git apply --include='src/atlas/*' out/1492-room-dry-run/1492-room-src.patch`; commit 5 `git apply --include='src/pages/*' out/1492-room-dry-run/1492-room-src.patch`. Each command is its own call. After each, `git diff` shows exactly the rows below for those files, and `npm run format` runs until `npm run format:check` passes.

### Source

| path | change |
|---|---|
| `src/site/shared/address-grammar.ts` | `export const PLATE_VIEWS = ["rise", "above"] as const;` becomes `export const PLATE_VIEWS = ["rise", "above", "plan"] as const;` |
| `src/site/prospect/note-lines.ts` | `NOUN` becomes `{ rise: "Prospect", above: "Bird's-eye", plan: "Plan" }`; `DRAWN` gains `plan: "drawn in plan, as a surveyor lays the town on paper",` after its `above` line |
| `src/site/explorer/prospect-job.ts` | `import { engravedPlanPlate } from "../../prospect/plan-view/plate.ts";` after the `engravedBirdseyePlate` import; above `settlementNote`, `const ENGRAVE: Readonly<Record<PlateView, typeof engravedProspectPlate>> = { rise: engravedProspectPlate, above: engravedBirdseyePlate, plan: engravedPlanPlate };` (Prettier sets it one entry a line); in `prospectResultFor`, the six-line `const plate = (spec.view === "above" ? engravedBirdseyePlate : engravedProspectPlate)(world, index, STYLES[spec.dress], year);` becomes `const plate = ENGRAVE[spec.view](world, index, STYLES[spec.dress], year);` |
| `src/site/prospect/address.ts` | in `viewHash`, `...(view === "above" ? ["view=above"] : [])` becomes ``...(view === "rise" ? [] : [`view=${view}`])`` |
| `src/site/shared/table-address.ts` | `PLATE_VIEWS,` joins the `./address-grammar.ts` import, before `type PlateView,`; in `readItem`'s `"p"` branch, `const viewRaw = fields.get("view");` and `const view: PlateView \| null = viewRaw === undefined ? "rise" : viewRaw === "above" ? "above" : null;` become `const stated = allowed(fields.get("view"), PLATE_VIEWS);` and `const view: PlateView \| null = stated === undefined ? "rise" : stated === "rise" ? null : stated;`; in `dressFields`, ``...(item.view === "above" ? [`view${PAIR}above`] : [])`` becomes ``...(item.view === "rise" ? [] : [`view${PAIR}${item.view}`])`` |
| `src/site/explorer/chart-drawer.ts` | `import type { PlateView } from "../shared/address-grammar.ts";` after the `./worker-client.ts` import; `const VIEW_NOUN: Readonly<Record<PlateView, string>> = { rise: "a prospect", above: "a bird's-eye", plan: "a plan" };` directly above `export function subOf`; in `subOf`, `const what = item.view === "above" ? "a bird's-eye" : "a prospect";` becomes `const what = VIEW_NOUN[item.view];` |
| `src/atlas/compose.ts` | `import { planPlate } from "../prospect/plan-view/plate.ts";` after the `birdseyePlate` import; `prospectPlates`'s array gains a third entry after the bird's-eye's: `{ key: "plan-capital", title: \`The Plan of ${name}\`, svg: planPlate(world, capital, dress, world.title.year, width) }` |
| `src/pages/prospect/index.astro` | `<button type="button" data-view="plan" aria-pressed="false">in plan</button>` after the "from above" button inside `#pp-view` (the room, above) |

Each file stays under 400 lines: `src/site/shared/table-address.ts` 350 now, gaining 1; `src/site/explorer/chart-drawer.ts` 224, gaining 2; `src/atlas/compose.ts` 263, gaining 6; `src/site/explorer/prospect-job.ts` 104, gaining 2 net. Nothing under `src/prospect/`, `src/styles/` or `src/site/prospect/app.ts` changes.

### Tests and checks

| path | change |
|---|---|
| `test/site/prospect-plan.test.ts` | created: PL1 to PL7 (Tests), about 95 lines |
| `test/site/prospect-job.test.ts` | `const PLAN: ProspectJob = { ...PROSPECT, view: "plan" };` directly after `const BIRDSEYE: ProspectJob = { ...PROSPECT, view: "above" };`; the loop of "the worker and the backup copy answer every kind of job alike, byte for byte (Issue #801, Issue #809)" becomes `for (const job of [PROSPECT, BIRDSEYE, PLAN, ATLAS, DRAW, REGION, RIBBON, tourFrom(drawn)])` |
| `test/site/table-store.test.ts` | in TS8, the prospect literal `{ kind: "prospect", seed: 42, overrides: {}, style: "antique", index: 3, hamlet: null, year: 1059 } as TableItem` gains `view: "rise"` after `year: 1059` |
| `test/atlas/compose.test.ts` | `import { planPlate } from "../../src/prospect/plan-view/plate.ts";` after the `birdseyePlate` import; `assert.equal(atlas.prospects.length, 2);` becomes `3` in "#412 the atlas carries the capital's prospect at the present year" and in "#755 the atlas carries the capital from above, after its prospect, at the present year"; `assert.equal(plates.length, 2);` becomes `3` in "#412 the composer reads the world's own present year, not a fixed one"; `assert.equal(atlas.prospects.length, 2, "the capital's prospect and the capital from above");` becomes `assert.equal(atlas.prospects.length, 3, "the capital's prospect, the capital from above and the capital in plan");` in "a single-realm world (city-state) still composes a banner and a survey"; AP1 to AP3 (Tests) directly after "#755 the capital from above reads the world's own present year". About 370 lines after |
| `test/cli/atlas.test.ts` | the test "#755 the atlas writes the capital from above beside its prospect, anchored like every plate" is renamed "#755 the atlas writes the capital from above, and in plan (#1492), beside its prospect, anchored like every plate" and gains AP4's assertions (Tests) after its `assert.match(svg, /^<svg/);` |
| `test/site/astro-showcases.test.ts` | in "generateShowcases writes the atlas and gallery a deploy expects": `13` becomes `14`, its message "atlas should hold 14 SVGs (hero + 3 draughtings + 4 themes + 2 regions + the capital's prospect, #412, + the capital from above, #755, + the capital in plan, #1492, + the road from the capital, #433)"; `assert.ok(atlasSvgs.includes("plan-capital.svg"), "the capital in plan is written (#1492)");` after the `birdseye-capital.svg` line |
| `test-support/built-reads/prospect-ribbon.ts` | in `pb12Faults`, the view's fault expects a third child, `["BUTTON", "button", "plan", "false", "in plan"]`, after the "from above" row, and its message becomes "the view's three presses, a labelled group, the rise lit" |
| `test/site/built-pages.test.ts` | the Prospect markup test's title: "with the view's pair at its head" becomes "with the view's three presses at its head" |
| `e2e/suites/prospect/view.ts` | PB20 gains its plan leg (Tests, PB20, the whole new text) |
| `e2e/suites/prospect/gestures.ts` | in `pb15Held`, `document.querySelector('#pp-view [data-view="above"]').focus();` becomes `[...document.querySelectorAll("#pp-view [data-view]")].at(-1).focus();`; nothing else |
| `e2e/suites/fallback.ts` | in `b3InlineAtlas`, `fb.prospects === 2` becomes `fb.prospects === 3`, and the check's words "(hero + plates + the lettered prospect and the capital from above + gazetteer)" become "(hero + plates + the lettered prospect, the capital from above and the capital in plan + gazetteer)" |

### Doctrine and records

| path | change |
|---|---|
| `handbook/plans/1400/1492/1492-room-plan.md` | created: this plan, copied unchanged from the scratchpad |
| `handbook/specs/ui-design.md` | the paragraph opening "The Prospect turns its plate" (Rosters and doctrine) |
| `handbook/specs/explorer-doctrine.md` | the bullet opening "Every door lays a sheet through `layOnTable`" (Rosters and doctrine) |

## Tests, in the order they are written

### Commit 1's stub

The right shapes and the wrong behaviour, exactly `1492-room-stub.patch`: `PLATE_VIEWS` with `"plan"`; `NOUN.plan` is `"Prospect"`; `DRAWN.plan` is `"drawn side-on from the town's own ground"` (the rise's); `ENGRAVE` in `prospect-job.ts` with `plan: engravedProspectPlate` and no `plan-view` import; `VIEW_NOUN` in `chart-drawer.ts` with `plan: "a prospect"`. `viewHash`, `readItem`, `dressFields`, `src/atlas/compose.ts` and the page stay as they are. `npm run check` and ESLint pass it (measured); run `npm run format` (Prettier breaks the stub's `VIEW_NOUN` line, measured).

### `test/site/prospect-plan.test.ts`

Imports: `test` from `node:test`; `assert` from `node:assert/strict`; `generateWorld`, `defaultRecipe` from `src/world/generate.ts`; `engravedPlanPlate` from `src/prospect/plan-view/plate.ts`; `STYLES` from `src/render/style.ts`; `prospectResultFor` from `src/site/explorer/prospect-job.ts`; `type ProspectJob, type ProspectResult` from `src/site/explorer/worker-client.ts`; `type PlateView` from `src/site/shared/address-grammar.ts`; `parseProspectAddress`, `viewHash` from `src/site/prospect/address.ts`; `plateName`, `prospectTitle`, `subLine` from `src/site/prospect/note-lines.ts`; `emitTable`, `parseTableValue`, `prospectItemFrom` from `src/site/shared/table-address.ts`; `layOnTable`, `subOf`, `thumbJobFor`, `thumbNames` from `src/site/explorer/chart-drawer.ts`. At the top: `const world = generateWorld(defaultRecipe(42));`, `const POAKOA = { ix: 35, iy: 19, sea: true, river: false };` (J1's hamlet in `test/site/prospect-job.test.ts`), and `const item = (view: PlateView) => prospectItemFrom({ seed: 42, overrides: {}, style: "ink", index: 3, hamlet: null, year: 814, view })!;`. Each test's assertions are written in the order given, with the message given; the planner's reading of each, red on the stub and green on the change, is `1492-room-reds.ts` (`reds-stub.log`, `reds-full-b8df967c.log`), whose test names here carry "(Issue #1492)" after their words.

- **PL1** "prospectResultFor draws the view in plan through engravedPlanPlate byte for byte, and names the view it drew (Issue #1492)": `const plan = prospectResultFor(world, { index: 1, hamlet: null, dress: "antique", year: null, view: "plan" })`; `engraved = engravedPlanPlate(world, 1, STYLES.antique, world.title.year)`; `assert.equal(plan.svg, engraved.svg, "the plan's svg is engravedPlanPlate's")`; `assert.equal(plan.view, "plan", "the plan names its view")`; `assert.deepEqual(plan.key, engraved.key.map(({ letter, label }) => ({ letter, label })), "the plan's key")`; then `prospectResultFor(world, { index: 1, hamlet: null, dress: "ink", year: 300, view: "plan" }).svg` equals `engravedPlanPlate(world, 1, STYLES.ink, 300).svg` ("the plan in the ink at An. 300"). Red on the stub: "the plan's svg is engravedPlanPlate's" (the rise's svg, `aria-label="The prospect of Paukilua, chart 42"`). Mutation: `plan: engravedPlanPlate` made `plan: engravedBirdseyePlate` in `ENGRAVE`; red on the same line.
- **PL2** "the Prospect's address reads view=plan, and viewHash writes it in place of any other view (Issue #1492)": `parseProspectAddress("#seed=42&i=1&view=plan").view` is `"plan"` ("the address reads view=plan"); `viewHash("#seed=42&i=1&year=900", "plan")` is `"#seed=42&i=1&year=900&view=plan"` ("viewHash writes view=plan"); `viewHash("#seed=42&view=above&i=1", "plan")` is `"#seed=42&i=1&view=plan"` ("in place of view=above"); `viewHash("#seed=42&view=plan&i=1", "rise")` is `"#seed=42&i=1"` ("and the rise drops it"). Red on the stub: "viewHash writes view=plan" (it reads `#seed=42&i=1&year=900`). Mutations: `viewHash`'s choice back to `view === "above" ? ["view=above"] : []` (red: "viewHash writes view=plan"); `PLATE_VIEWS` in `parseProspectAddress` replaced by `["rise", "above"] as const` (red: "the address reads view=plan").
- **PL3** "a gathered plan spells its view once, after its year, and reads back as the plan (Issue #1492)": `emitTable([item("plan")])` is `"k-p.seed-42.style-ink.i-3.year-814.view-plan"` ("a plan spells view-plan"); `const plan = parseTableValue("k-p.seed-42.style-ink.i-3.year-814.view-plan")[0]`; `assert.ok(plan?.kind === "prospect", "a gathered plan reads back as a prospect sheet")`; `assert.equal(plan.view, "plan", "and as the plan")`. Red on the stub: "a plan spells view-plan" (it emits no view). Mutations: `dressFields`'s choice back to `item.view === "above" ? [...] : []` (red: "a plan spells view-plan"); `readItem`'s `stated === "rise" ? null : stated` made `stated === "above" ? "above" : null` (red: "a gathered plan reads back as a prospect sheet").
- **PL4** "the three views of one place in one year are three sheets, and the plan filed twice is refused (Issue #1492)": `layOnTable([item("rise"), item("above")], item("plan")).refused` is `false` ("the plan is a third sheet beside the rise and the bird's-eye"); `layOnTable([item("plan")], item("plan")).reason` is `"already"` ("the plan filed twice is refused"). Red on the stub: the first (the plan emits as the rise, so it is refused). Mutation: `dressFields`'s choice back to the bird's-eye's alone; red on the first.
- **PL5** "a gathered plan draws the plan and names itself the plan of its town, in its title and its line (Issue #1492)": `(thumbJobFor(item("plan")) as ProspectJob).view` is `"plan"` ("the job draws the plan"); `thumbNames({ ok: true, name: "Paukilua", title: "The Isle of Rahai", svg: "", view: "plan" } as unknown as ProspectResult)` deep-equals `{ title: "The Plan of Paukilua", worldTitle: "The Isle of Rahai" }` ("the cutting's title"); `subOf(item("plan"))` is `"a plan, pen & ink, 814"` ("the cutting's line"). Red on the stub: "the cutting's title" ("The Prospect of Paukilua"). Mutations: `VIEW_NOUN`'s `plan: "a plan"` made `"a prospect"` (red: "the cutting's line"); `NOUN`'s `plan: "Plan"` made `"Prospect"` (red: "the cutting's title").
- **PL6** "the room's lines name the plan (Issue #1492)": `prospectTitle("Nailo", "plan")` is `"The Plan of Nailo"` ("the folio's title"); `plateName("Nailo", "plan")` is `"The plan of Nailo"` ("the image's name"); `subLine({ title: "The Isle of Rahai", view: "plan", hamlet: null })` is `"The Isle of Rahai · drawn in plan, as a surveyor lays the town on paper"` ("the folio's line"); `subLine({ title: "The Isle of Rahai", formerName: "Haitani", view: "plan", hamlet: null })` is `"The Isle of Rahai · once called Haitani"` ("a former name wins"). Red on the stub: "the folio's title". Mutation: `DRAWN`'s plan line made the bird's-eye's (red: "the folio's line").
- **PL7** "a hamlet asked for in plan is drawn and filed from the rise (Issue #1492, R3)": `plan = prospectResultFor(world, { index: null, hamlet: POAKOA, dress: "antique", year: null, view: "plan" })` and `rise` the same with `view: "rise"`; `assert.equal(plan.view, "rise", "a hamlet asked for in plan is drawn from the rise")`; `assert.equal(plan.svg, rise.svg, "byte for byte")`; `prospectItemFrom({ seed: 42, overrides: {}, style: "antique", index: null, hamlet: POAKOA, year: 1059, view: "plan" })?.view` is `"rise"` ("and files from the rise"); with `asRise` that call at `view: "rise"`, `const read = parseTableValue(\`${emitTable([asRise])}.view-plan\`)[0]`; `assert.ok(read?.kind === "prospect", "a hamlet's sheet stated in plan is read")`; `assert.equal(read.view, "rise", "a hamlet's sheet stated in plan reads as the rise")`. Red on the stub: "a hamlet's sheet stated in plan is read" (today's `readItem` drops `view-plan`). Mutations: the hamlet branch's `view: "rise"` in `prospectResultFor` made `view: spec.view` (red: "a hamlet asked for in plan is drawn from the rise"; J1 reds beside it); `readItem`'s `view: hamlet === null ? view : "rise"` made `view` (red: "a hamlet's sheet stated in plan reads as the rise"); `prospectItemFrom`'s `view: c.hamlet === null ? c.view : "rise"` made `view: c.view` (red: "and files from the rise").

The stub's reds as `1492-room-reds.ts` printed them (`reds-stub.log`): PL1 "the plan's svg is engravedPlanPlate's"; PL2 "viewHash writes view=plan"; PL3 "a plan spells view-plan"; PL4 "the plan is a third sheet beside the rise and the bird's-eye"; PL5 "the cutting's title"; PL6 "the folio's title"; PL7 its premise line, worded in the test as "a hamlet's sheet stated in plan is read".

### `test/site/prospect-job.test.ts`

- The loop of "the worker and the backup copy answer every kind of job alike, byte for byte (Issue #801, Issue #809)" gains `PLAN`, a strengthened test and not a new one: green from commit 1, since both transports call the one glue (measured over the staged change, 12 of 12). Mutation, the prover's: in `answerProspect` of `src/site/explorer/worker.ts`, `...prospectResultFor(world, msg)` made `...prospectResultFor(world, msg.view === "plan" ? { ...msg, view: "above" } : msg)`; the loop reds on `PLAN`.

### `test/site/table-store.test.ts`

- TS8's literal gains `view: "rise"`: not a new claim, the type's required field the cast left out (above). Without it TS8 reds once commit 2's `dressFields` lands (measured: it emits `view-undefined`).

### The atlas

Each reads `prospectPlates` directly (call 14) and generates seed 42 once, as its neighbours do.

- **AP1** (`test/atlas/compose.test.ts`) "#1492 the capital in plan is the prospect row's third plate, after the bird's-eye, at the present year": `const row = prospectPlates(world, "antique", 1500)`; `row.map((p) => p.key)` deep-equals `["prospect-capital", "birdseye-capital", "plan-capital"]`; `row[2]!.title` is `` `The Plan of ${world.settlements[capital]!.name}` ``; `row[2]!.svg` equals `planPlate(world, capital, STYLES.antique, world.title.year, 1500)`. Red at commit 3 (two plates). Mutation: the plan's entry left out of `prospectPlates`; red on the keys.
- **AP2** (same file) "#1492 the capital in plan wears the banners' dress, at the atlas's width": `prospectPlates(world, "ink", 750)[2]?.svg` equals `planPlate(world, capital, STYLES.ink, world.title.year, 750)`. Mutations: `dress` made `STYLES.antique` in the plan's entry; `width` made `1500`; each reds it.
- **AP3** (same file) "#1492 the capital in plan reads the world's own present year": with `const early = { ...world, title: { ...world.title, year: 400 } }`, `prospectPlates(early, "antique", 1500)[2]?.svg` equals `planPlate(early, capital, STYLES.antique, 400, 1500)`, and `assert.notEqual(planPlate(early, capital, STYLES.antique, 400, 1500), planPlate(world, capital, STYLES.antique, world.title.year, 1500), "year 400 predates the founding, so its plate must differ from the present one")`. Mutation: `world.title.year` made `1059` in the plan's entry; red.
- **AP4** (`test/cli/atlas.test.ts`, the strengthened #755 test): after its own assertions, `const plan = section.indexOf('<figure><a href="plan-capital.svg"><img src="plan-capital.svg"');`, `assert.ok(plan > above, "the capital in plan is anchored after the capital from above (#1492)")`, `assert.ok(plan < section.indexOf("</section>"), "and inside the section")`, and `assert.match(await readFile(join(dir, "plan-capital.svg"), "utf8"), /^<svg/)`. Red at commit 3. Mutation: the plan's entry left out; red.
- **The four length lines and the showcases count** red at commit 4's source until edited (measured), and the showcases count's `includes("plan-capital.svg")` reds under the same mutation.

### The built page

- **pb12Faults** (`test-support/built-reads/prospect-ribbon.ts`, run by the Prospect markup test in `test/site/built-pages.test.ts`): the view's fault with three presses. Red at commit 4 against today's page (two presses; measured, the fault "the view's pair, a labelled group of two presses, the rise lit" was the one red, reworded here). Mutations: the third press's `data-view` made `"plans"`; its words made "the plan"; each reds the fault.

### The browser checks

The readings below were taken with `node out/1492-room-dry-run/1492-room-probe.ts` (sha256 `80e38385b61ef6c11cda56b87133b5591d60441b606bebd4059ab3e747d85100`), log `out/1492-room-dry-run/1492-room-probe-b8df967c.log`, on the site `npm run build` made in this planner's tree at b8df967c (`build-b8df967c.log`), driven through `start` in `e2e/harness.ts`, which laid the page out at 1280 by 2263. The change is staged by what a probe reaches without editing source: the third press mounted in `#pp-view` after "from above" exactly as the change's markup writes it, a style or a mounted cover for each mutation, and the plates engraved through the harness's engine route, which serves `src/` as it stands. Each check reads one instance (one room, one place), so the nearest-to-failing reading is the one quoted. The same readings were first taken at 0e75c837 (`1492-room-probe.log`) and did not move.

#### PB20 (`e2e/suites/prospect/view.ts`, step "PB20" of the prospect suite), made longer

The file's new text, whole (the head comment, the reads and `pb20ViewSwitch`), replacing today's:

```ts
// What a press on the Prospect's view presses does (Issue #755 pull request 2, Issue #1492 pull request 2): the plate turned from the rise to the view from above, then in plan, and back, the address that keeps it, the Chart Table's filing of it.
import { escapeXml } from "../../../src/render/svg.ts";
import { parseTableValue } from "../../../src/site/shared/table-address.ts";
import { makeSettle } from "../../support/settle.ts";
import type { Payload } from "../../types.ts";
import { STATE, STORE, type Prospect, type ProspectKit } from "./kit.ts";

type Reach = { x: number; y: number; hit: boolean };
const reachOf = (selector: string): Payload<Reach> =>
  `(() => { const b = document.querySelector(${JSON.stringify(selector)}), r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { x, y, hit: document.elementFromPoint(x, y) === b }; })()`;
type Face = { title: string; alt: string; hash: string; lit: string[]; rows: string[] };
const FACE: Payload<Face> = `(() => ({ title: document.getElementById("folio-title").textContent, alt: document.getElementById("pp-plate").alt, hash: location.hash,
  lit: [...document.querySelectorAll("#pp-view [data-view]")].map((b) => b.dataset.view + "=" + b.getAttribute("aria-pressed")),
  rows: [...document.querySelectorAll("#pp-key li")].map((li) => li.querySelector(".cr-num").textContent + ". " + li.querySelector(".cr-text").textContent) }))()`;
const DEVICE: Payload<string | null> = `localStorage.getItem(${STORE})`;

export async function pb20ViewSwitch(k: ProspectKit): Promise<void> {
  const { evaluate, check, goto, opened, forget, parkMouse, pressAt, svgOf } = k;
  const settle = makeSettle(k);
  const drawnIn = (view: string) => (s: Prospect) => s.view === view && s.blob && s.status === "";
  await forget();
  try {
    await goto("#seed=42&i=1");
    await opened("Paukilua, for the view switch");
    const rise = await svgOf();
    const toAbove = await evaluate(reachOf('#pp-view [data-view="above"]'));
    await pressAt(toAbove.x, toAbove.y);
    const above = await settle(STATE, drawnIn("above"), "prospect-view-above");
    const pressedSvg = await svgOf();
    const pressed = await evaluate(FACE);

    await goto(pressed.hash);
    const arrived = await settle(STATE, drawnIn("above"), "prospect-view-arrival");
    const arrivedSvg = await svgOf();

    const toLay = await evaluate(reachOf("#pp-lay"));
    await pressAt(toLay.x, toLay.y);
    const device = await settle(DEVICE, () => true, "prospect-view-filed");

    const toPlan = await evaluate(reachOf('#pp-view [data-view="plan"]'));
    await pressAt(toPlan.x, toPlan.y);
    const plan = await settle(STATE, drawnIn("plan"), "prospect-view-plan");
    const planSvg = await svgOf();
    const planned = await evaluate(FACE);

    const toRise = await evaluate(reachOf('#pp-view [data-view="rise"]'));
    await pressAt(toRise.x, toRise.y);
    const back = await settle(STATE, drawnIn("rise"), "prospect-view-rise");
    const backSvg = await svgOf();
    const returned = await evaluate(FACE);

    const keys = new URLSearchParams(pressed.hash.slice(1));
    const planKeys = new URLSearchParams(planned.hash.slice(1));
    const wrong = [
      (toAbove.hit &&
        pressedSvg.includes('aria-label="The bird&apos;s-eye of Paukilua, chart 42"') &&
        pressed.title === "The Bird's-eye of Paukilua · Chart № 42" &&
        pressed.alt === "The bird's-eye of Paukilua, chart 42" &&
        keys.get("view") === "above" &&
        keys.get("i") === "1" &&
        keys.get("year") === String(above.presentYear) &&
        pressed.lit.join() === "rise=false,above=true,plan=false" &&
        pressed.rows.length > 0 &&
        pressed.rows.every((row) => pressedSvg.includes(`aria-label="${escapeXml(row)}"`))) ||
        "the press re-engraves the plate from above, names it, writes view, i and the year, lights itself and mirrors the key",
      (arrived.view === "above" && arrivedSvg === pressedSvg) || "the written address opens the same plate from above",
      parseTableValue(device)[0]?.kind === "prospect" &&
      (parseTableValue(device)[0] as { view?: string }).view === "above"
        ? true
        : "the filing press files the plate from above",
      (toPlan.hit &&
        planSvg.includes('aria-label="The plan of Paukilua, chart 42"') &&
        planKeys.getAll("view").join() === "plan" &&
        planKeys.get("i") === "1" &&
        planKeys.get("year") === String(plan.presentYear) &&
        planned.lit.join() === "rise=false,above=false,plan=true") ||
        "in plan, the third press, re-engraves the plate in plan, writes view=plan in place of view=above with i and the year, and lights itself",
      (toRise.hit &&
        backSvg === rise &&
        back.view === "rise" &&
        !/(^|&)view=/.test(returned.hash.slice(1)) &&
        returned.lit.join() === "rise=true,above=false,plan=false") ||
        "from the rise returns the rise byte for byte from the plan, drops the view key and lights itself",
    ].filter((f): f is string => f !== true);
    check(
      "PB20 the view switch answers a real press: from above re-engraves the plate from above in place, names it the bird's-eye in the folio and the image, writes view=above with i and the year to the address and lights itself, and the note's key mirrors the plate's lettered key; the written address opens the same plate from above; the filing press files it from above; in plan, the third press, re-engraves it in plan in place, writes view=plan in place of view=above and lights itself; and from the rise returns the rise byte for byte and drops the key (Issue #755 D1 (b), Issue #1492 rulings 3 and 4)",
      wrong.length === 0,
      JSON.stringify({ wrong, pressed, arrived: arrived.view, device, planned, returned }),
    );
  } finally {
    await forget();
    await parkMouse();
  }
}
```

The regex `/(^|&)view=/` is today's, in Node code outside any `evaluate` string, so Gate 2 item 5 does not reach it.

- **Ledger line.** Critical journey: the Prospect room's view switch (Issue #755 D1 (b)), now three views (Issue #1492 ruling 4), a reader turning the plate in plan and the address keeping it. Why no unit test holds the plan leg's claims: the third press must be reached at its own seat in a row of three and the room must answer that press, a draw and an address write through the page's wiring; the job (PL1), the address's spelling (PL2), the sheet's (PL3, PL4), the names (PL5, PL6) and the markup (pb12Faults) are unit tests'. What each read past the first runs: one room, one place (seed 42 index 1, Paukilua, a town whose plan carries a six-row key); the plan leg alone runs the third press at its seat and the room's answer to it; the way back now leaves the plan rather than the bird's-eye, which costs nothing new.
- **What the step holds**: five claims held nowhere else (from above answers a real press; the written address opens from above; the filing press files the view; in plan, the third press, answers a real press and rewrites the one view key; from the rise returns the rise and drops the key), in one room. No other browser check presses `#pp-view` (`git grep -n "pp-view" -- e2e` names only this file and `gestures.ts`, which focuses a press and never presses one). The step is not thin (more than two claims held nowhere else), so it is never too slow by the rule (`handbook/specs/settle-doctrine.md`, "Too slow"), and Evidence reads its seconds from the pull request's own CI run, once. The plan leg adds one press, one settle and one plan engraved in the worker: Paukilua's plan took 117 ms in the harness's browser through the engine route (`planMs` in the log).
- **Readings** (log `out/1492-room-dry-run/1492-room-probe-b8df967c.log`, command `node out/1492-room-dry-run/1492-room-probe.ts`, build of b8df967c):
  - Fault 1's lit read, edited to three entries: on the fixture, the third press mounted and "from above" pressed for real, FACE's `lit` reads `"rise=false,above=true,plan=false"`, so the fault passes; under the mutation "the plan press lit beside from above" (its `aria-pressed` set to `"true"`), `"rise=false,above=true,plan=true"`, so it fails.
  - Fault 4's reach: on the fixture the plan press is what stands at its own centre (`hit: true` at 1160.0, 300.9; the three presses on one line at y 287, 110.5, 92.8 and 68.3 px in a 298.8 px group, the filing press at y 661.5 inside the note's box, 146.7 to 732.8); under the mutation "a piece painted over the plan press at its seat" (a fixed `div` mounted over its rect), `hit: false` (`DIV#m-cover`). A second staging that does **not** red it, named so the reach is not read as a fit check: the row held to 203 px with `overflow: hidden` shrinks its presses to fit, and the plan press keeps its centre (`hit: true` at 1099.1, 309.4).
  - Fault 4's plate: on the fixture the plan engraved through the engine route carries `aria-label="The plan of Paukilua, chart 42"` (`label: true`); under the mutation "plan draws the bird's-eye" (an arm of `ENGRAVE` left as `engravedBirdseyePlate`), `label: false`; under "plan draws the rise", `label: false`. The bird's-eye's own key and the plan's are one key (`planKey`), and the folio's title and the image's name come from the view the job echoes, so neither would red an engraver left out; the svg's own name is the read that does, which is why the plan leg reads it and not the key's rows.
  - Fault 5's plate: on the fixture the rise engraved twice is byte-identical (`riseBack: true`); under the mutation "the press back leaves the plan", the plan's svg read against the rise differs (`riseBack: false`).
  - **UNVERIFIABLE**, since no probe stages them without the change's own code (today's page answers the mounted press with `oneOf("plan", PLATE_VIEWS) ?? "rise"`, which draws nothing new): the plan leg's re-engrave in the room, its address (`view` read once as `plan`, `i=1`, the year), its lit press after the press, and the way back's `lit` from the plan. Stop conditions name the implementer's first run of each falling on the wrong side.

#### PB15 (`e2e/suites/prospect/gestures.ts`), changed, not longer

Its keyboard step now starts from the last view press, whichever it is, and one Tab lands on the filing press; its claims, its label and its read (`held(k, "prospect-dim-keyed", (p) => p.active)`, the fault "the dim held under a keyboard focus") stand.

- **Ledger line.** Critical journey: the filing press, which PB15 already holds. The change moves where its keyboard walk starts and costs nothing; it reads no new room, window or place.
- **What the step holds**: unchanged; no seconds are added.
- **Readings** (same log and command; the capital filed so the press is dimmed, the third press mounted): **the red the change brings without this edit**: from "from above", one Tab lands on the mounted "in plan" (`active: "view:plan"`, `onLay: false`), so `held(..., (p) => p.active)` never settles and the step throws. On the fixture, from the last view press, one Tab leaves the filing press focused (`active: "pp-lay"`) and `:focus-visible`, its ground `rgb(248, 241, 224)` and rule `rgb(205, 189, 151)`, `--control-cream` and `--line-faint`, so the fault passes; under the mutation "the dim's focus rule gone", staged by a style giving `#note .pp-lay.dim:focus-visible` the gold ground and the ink-brown rule, the ground reads `rgb(240, 227, 189)` and the rule `rgb(107, 90, 64)`, `--control-gold` and `--ink-brown`, so it fails.

#### B3 (`e2e/suites/fallback.ts`), changed

The inline atlas job's prospect count reads 3.

- **Ledger line.** Critical journey: the bound atlas composed with the worker refused, which B3 already holds. It reads one more plate of the same job; it costs the composition of one plan at the atlas's width inline, 175 ms in the harness's browser through the engine route, beside 251 ms for today's two prospect plates (`planMs`, `rowMsToday` in the log).
- **What the step holds**: unchanged claims; one plan's seconds added.
- **Readings** (same log and command): on the fixture, today's row composed through the engine route with the plan beside it as `prospectPlates` will return it, `prospects: 3`, keys `prospect-capital, birdseye-capital, plan-capital`, the first lettered (`lettered: true`); under the mutation "the plan left out", `prospects: 2`.

#### B3 and R3, longer by the plan's seconds

Neither gains a claim, but each composes the capital in plan where it composed two prospect plates, so each is a check the change makes longer and is counted (`handbook/specs/settle-doctrine.md`, "Who finds a slow step").

- **What each step holds.** B3 is the step "B3" of the fallback suite (`step("B3", ...)` in `e2e/suites/fallback.ts`): one claim held nowhere else, the bound atlas composed inline when the worker is refused, on one page, the Explorer with its worker 404'd. R3 runs outside every step (`r0ToR4Worker` in `e2e/suites/render.ts`, called bare), so it is counted alone, as item 11 would wrap it: one claim, the atlas the browser's worker composes equal byte for byte to the inline copy's, on one page; the Node loop in `test/site/prospect-job.test.ts` holds the same arithmetic off the page, which does not hold it on the page. **Both are thin.**
- **Main's seconds** (lane A, job 141620201356 of CI run 46349718873 at b8df967c, read off the log's line stamps, saved as `out/1492-room-dry-run/ci-job-141620201356.log`): B3 4.3 s, from B2b's result line (03:57:31.708) to its own (03:57:35.986); R3 6.2 s, from R2's (03:53:48.885) to its own (03:53:55.099). Both already stand in the 4 to 20 second band. The change adds one plan's composition: the capital in plan at 1500 composed in 175 ms in the harness's browser through the engine route (B3's `planMs`), and R3 composes it on both transports at once (its comment: "the one compare costs one composition's time").
- **Ledger lines.** B3: the critical journey is the bound atlas with the worker refused, which B3 already holds; it reads no new page, and its count reads the third plate (Tests, B3). R3: the critical journey is the bound atlas composed off the page's thread (Issue #801), which R3 already holds; its code and its assertion do not change, and its input gains the plan on each transport. R3's reading on the change is **UNVERIFIABLE** here: only the change's `prospectPlates` puts the plan into the worker's atlas, which no probe stages without editing source.
- **Evidence** reads both steps' seconds from the pull request's own CI run and from two more runs of the CI workflow started by hand on the branch (`gh workflow run ci.yml --ref feat/1492-plan-room`, the second after the first finishes), lane A each time, as "What a step costs" reads them, and puts the three readings and the median of each in the body.

#### Every other check that reads the Prospect, its note or the atlas

`git grep -n "pp-view" -- e2e`, the atlas readers recon listed, and 755's own sweep: **read and moved, passing by design, named in Evidence so they run**: R3 (above); PR20, PR20c, PR31 and PR23 in `e2e/suites/print-room/atlas.ts` (`plates >= 8` and `thumbs === plates`, the prospect's heading's place, the prospect-capital turn; none counts the prospect row); SW1 in `e2e/suites/slide-away/rooms.ts` (the room's fill at 1280 by 800; the three presses stand on one line, all at y 287 in a group 27.8 px tall in the probe's layout, so the note's body should not grow, which SW1's run in Evidence confirms); RB20 in `e2e/suites/ribbon/courtesies.ts` (lands through the prospect kit's `opened`); the chart drawer's homes (`e2e/suites/chart-drawer/homes.ts`, the filing press by its own box, which stays inside the note); the Primer's prospect suite (reads the ladders, which this change leaves). **Read and not moved**: the reading room's addresses and the Ribbon's road's end write no view; `test/atlas/document.test.ts` builds its section from literal plates.

### What the prover owes, and what the implementer proves

`vellum-guard-prover`: PL1 to PL7, the worker-alike loop's `PLAN`, AP1 to AP4, pb12Faults' view fault, PB20 (fault 1's lit read by `paintView` in `src/site/prospect/app.ts` lighting the plan press too, `String(press.dataset["view"] === view)` made `String(press.dataset["view"] === view || press.dataset["view"] === "plan")`; fault 4 by `ENGRAVE`'s plan arm made `engravedBirdseyePlate`, and by `viewHash`'s choice back to `view === "above" ? ["view=above"] : []`; fault 5 by `viewHash` writing the rise as a key, `view === "rise" ? [] : [...]` made ``[`view=${view}`]``) and B3 (by the plan's entry left out of `prospectPlates`). Each of these reds an assertion of its fault, not a wait. Every mutation named above is its list. PB15's changed start and TS8's literal are proven by the same rule if the prover's round has run before they change; both are written in commit 5 and commit 1, before the round.

## Order of commits

Branch `feat/1492-plan-room`. Before the first commit, `git ls-tree -r --name-only origin/main -- handbook/plans/1400/1492/` lists `1492-plate-plan.md` alone.

1. `handbook/plans/1400/1492/1492-room-plan.md`; the stub (`1492-room-stub.patch`), formatted; `test/site/prospect-plan.test.ts` (PL1 to PL7); `PLAN` in the worker-alike loop of `test/site/prospect-job.test.ts`; TS8's `view: "rise"`. `npm run check` and `npm run lint` exit 0; `npm test -- test/site/prospect-plan.test.ts` reds PL1 to PL7, each on the line Tests quotes; `npm test -- test/site/prospect-view.test.ts`, `test/site/prospect-job.test.ts`, `test/site/chart-drawer.test.ts`, `test/site/table-store.test.ts` and `test/site/hamlet-address.test.ts` green. Push.
2. The grammar, the job and the names: `src/site/explorer/prospect-job.ts` (`ENGRAVE.plan = engravedPlanPlate` and its import), `src/site/prospect/note-lines.ts`, `src/site/explorer/chart-drawer.ts`, `src/site/prospect/address.ts`, `src/site/shared/table-address.ts` as Files gives them: PL1 to PL7 green, and every test of commit 1 green.
3. AP1 to AP3 in `test/atlas/compose.test.ts` and AP4 in `test/cli/atlas.test.ts`, red; the four length lines and `test/site/astro-showcases.test.ts`'s count and `includes`, red against commit 2's source.
4. `src/atlas/compose.ts`: AP1 to AP4, the length lines and the showcases count green; `pb12Faults`' view fault and the built-pages title, red against today's page.
5. The room: `src/pages/prospect/index.astro`; pb12Faults green; `e2e/suites/prospect/view.ts`, `e2e/suites/prospect/gestures.ts` and `e2e/suites/fallback.ts` as Files gives them. `npm run build`, then the prospect and fallback suites alone, green.
6. File the live-use issue (R7, below), then the two doctrine edits naming its number.

## Rosters and doctrine

- **`handbook/specs/ui-design.md`**, The room and its furniture: the paragraph opening "**The Prospect turns its plate between the view from the rise and the view from above with a pair of presses at the head of the engraver's note**" becomes, whole:

  "**The Prospect turns its plate between the view from the rise, the view from above and the plan with three presses at the head of the engraver's note** (Alex, 2026-11-26, Issue #755 comment 7203257230, D1 (b); its seat, words and the chart folio's line, comment 7208662448, D1 (c); the third press, its words and the plan's line, Issue #1492 comment 7266059288, rulings 3 and 4), "from the rise", "from above" and "in plan" in the display face, the drawn one lit dark with chart-paper words, the others cream (`#pp-view` in `src/styles/prospect/index.css`); the room folio keeps its one control, the year. A hamlet is drawn from the rise alone (Issue #793 comment 7179424246, ruling 2), so its room hides the presses through style, as it hides the road (Issue #1200). **Provisional until Alex's live use (Issue #<the live-use issue's number>):** the third press's words and the plan's line in the chart folio."

- **`handbook/specs/explorer-doctrine.md`**, the bullet opening "**Every door lays a sheet through `layOnTable`**": its last sentence, "A prospect sheet carries its view (`view` on `ProspectItem` in `src/site/shared/table-address.ts`), so one place in one year from the rise and from above are two sheets, and the view from above is spelled `view-above` alone.", becomes "A prospect sheet carries its view (`view` on `ProspectItem` in `src/site/shared/table-address.ts`), so one place in one year from the rise, from above and in plan are three sheets, and each view but the rise is spelled once, `view-above` or `view-plan`, the rise by no field at all."
- **`BUNDLE_ENTRIES`, the page rosters, `E2E_SUITE_ORDER`, `E2E_LANES`, `MEASURED_SECONDS`**: no entry; no page, bundle, suite or lane is added, PB20 is a step of the existing `prospect` suite.
- **`UNIT_SECONDS` in `scripts/ci/unit-shards.ts`**: no edit unless the new file's line under `per-file wall clock` in its `check & test` job's log reads 5 seconds or more, in which case it joins at its whole seconds in the table's order (`handbook/specs/site-architecture.md`, the `UNIT_SECONDS` bullet); estimated about 2 s (PL1 400 ms and one world). The files that grow (`test/atlas/compose.test.ts`, `test/cli/atlas.test.ts`, `test/site/astro-showcases.test.ts`, `test/site/prospect-job.test.ts`) keep their values ("a stale value makes CI slower and breaks nothing"); the PR body gives each one's CI line.
- **`SOURCE_READS`, `eslint.config.ts`, `scripts/review/copy-hunt/accepted-copies.ts`, `handbook/specs/chart-dress.md`, `handbook/specs/rulebook.md`, `handbook/specs/engine-invariants.md`**: no edit (no test reads a source file; no lint block or copy; no token; nothing the rulebook guards or the invariants state moves).
- **The live-use issue (R7)**, filed in commit 6's step before the doctrine edits. Search first: `gh api -X GET search/issues -f q='repo:ahl-gram/Vellum is:open "in plan" live use'` and `gh api -X GET search/issues -f q='repo:ahl-gram/Vellum is:open "town in plan"'` (the planner's search for "live use" plan found only Issue #1492, Issue #907 and Issue #193), and `git grep -n -i "town in plan" -- handbook/errata`. Then write the body below to the scratchpad as `1492-room-live-use.md` and file it with `gh issue create --title "The town in plan: its feel calls await Alex's live use" --body-file <that path> --label epic:engraved-prospects --parent 753`, one command (Issue #753 is open, filed 2026-10-04, so its subs nest natively, workflow "Sweeps the per-sub recon does not reach"; Issue #1492 is its sub with that label). Read the new number, and `gh api repos/ahl-gram/Vellum/issues/<number> --jq .parent_issue_url` ends `/issues/753`. The dispatcher puts it on the roadmap board; the lane does not. The body, exactly (it names the pull request by its branch, since the issue is filed before the pull request opens; the pull request's body names the issue back):

  ```markdown
  The town in plan's feel calls are provisional until Alex has used it live.

  The plan's look, its key and its words were ruled from stills, not from use: Issue #1492's design round (comments 7266059288 and 7266456569, 2026-11-29, archived under `design/town-in-plan/`), built by PR #1534 (the plate) and by the pull request that closes Issue #1492 from the branch `feat/1492-plan-room` (the room, the Chart Table, the Portfolio and the bound atlas). `handbook/specs/ui-design.md`, the paragraph opening "The Prospect turns its plate between the view from the rise, the view from above and the plan", names the room's half as provisional and points here.

  **What Alex confirms or changes once he has used the plan on his own charts:**

  - the dress, the coloured survey: red roofs on green yards with contour lines (ruling 1);
  - north at the top, not turned to the bird's-eye's facing (ruling 2);
  - the words: the press "in plan", the plate "The Plan of X", the folio's line "drawn in plan, as a surveyor lays the town on paper" (ruling 3);
  - the key's seat, the clearest corner (ruling 8);
  - the Chart Table's drawer showing the plan as filed, its caption band over the town's foot (ruling 9);
  - the key numerals' seats, each taking the first of eight seats round its landmark that touches no numeral already placed (carried in with ruling 8, comment 7266456569);
  - three observations the plate reader made on the built plates, each the ruled design as drawn (comment 7267843410): at Laukuwelua, in both dresses, the key at the bottom right covers the Noloatatani Gate and its number 7 prints over the key's "The Great Church" line; the keys stand 1.5 to 3.8 units from the view's frame line; at Laukuwelua the sea's name's ink comes within 2.0 units of the coast.

  **Done when:** Alex has used the plan and confirmed each call or ruled new values. Each is a small change under `src/prospect/plan-view/` or in `src/prospect/dress/plan-picture.ts`, re-pinned by `test/prospect/plan-view.test.ts`, so this wants a short post-use review, not a build. The sitting is a short list of addresses to try, each saying what to look for (`handbook/specs/conventions.md`, step 6 of how a design decision is made):

  - `/prospect/#seed=42&i=0&view=plan`: Laukuwelua, the key over the gate, the 7 over the key, the sea's name by the coast;
  - `/prospect/#seed=42&i=0&view=plan&style=ink`: the same in the ink;
  - `/prospect/#seed=1&i=1&view=plan`: Mectlan, its sea's name left to the key;
  - `/prospect/#seed=7&i=4&view=plan`: Tau, the key in the top left;
  - `/prospect/#seed=26&i=22&view=plan`: Voorea, the numbers that leave their north-east seat;
  - Laukuwelua, Mectlan and Tau laid on the Chart Table in plan, then the Explorer's drawer: the band over each town's foot;
  - the Print Room's bound atlas of seed 42, row viii: the capital in plan.

  A sub of Issue #753, in the form of Issue #1262.
  ```

- **The step 12 record**: one dated comment on Issue #1492 before the pull request opens, carrying Calls made verbatim and pointing at comments 7266059288 and 7266456569 for Alex's rulings and at comment 7267223877 for the standing instruction, rather than restating them.

## Golden and committed charts

Nothing the rulebook guards moves: no committed chart under `src/static/charts/`, no `src/static/og.png`, no golden checksum, no pin of the rise, the bird's-eye or the plan (`test/prospect/finished.test.ts`, `test/prospect/birdseye.test.ts`, `test/prospect/plan-view.test.ts` unedited), since nothing under `src/prospect/` changes. The served `/atlas/` page (`generate-showcases.ts` building seed 42 through `buildAtlas`) gains `plan-capital.svg`, generated per deploy and committed nowhere. No regen; the re-roll set is untouched.

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`.
- `npm test -- test/site/prospect-plan.test.ts`, `npm test -- test/site/prospect-view.test.ts`, `npm test -- test/site/prospect-job.test.ts`, `npm test -- test/site/table-store.test.ts`, `npm test -- test/site/hamlet-address.test.ts`, `npm test -- test/site/chart-drawer.test.ts`, `npm test -- test/site/table-address-prospect.test.ts`, `npm test -- test/atlas/compose.test.ts`, `npm test -- test/cli/atlas.test.ts`, `npm test -- test/site/astro-showcases.test.ts`, `npm test -- test/site/built-pages.test.ts`, `npm test -- test/site/app-bundles.test.ts`, then `npm test` whole (the planner's run over the staged change: 4364 tests, the 7 reds this plan edits and no other), then `npm run astro:generate`.
- `npm run build`, then each alone: `VELLUM_E2E_SUITES=prospect npm run test:e2e`, `VELLUM_E2E_SUITES=fallback npm run test:e2e`, `VELLUM_E2E_SUITES=print-room npm run test:e2e`, `VELLUM_E2E_SUITES=render npm run test:e2e`, `VELLUM_E2E_SUITES=slide-away npm run test:e2e`, `VELLUM_E2E_SUITES=chart-drawer npm run test:e2e`, `VELLUM_E2E_SUITES=ribbon npm run test:e2e`, `VELLUM_E2E_SUITES=primer-prospect npm run test:e2e`; never the full local lanes. Read `e2e/support/suites.ts` for each suite's `NEEDS_PREDECESSOR` before naming it alone, and run its predecessor first where it has one.
- `git diff --stat origin/main -- src/prospect src/styles src/static src/site/prospect/app.ts test/prospect test/world/golden-seed42.test.ts` prints nothing.
- `git grep -n -e engravedPlanPlate -e "planPlate(" -- src` names `src/prospect/plan-view/plate.ts`, `src/site/explorer/prospect-job.ts` and `src/atlas/compose.ts` alone.
- **The download.** `node out/1492-room-dry-run/1492-room-download.ts` (copied in as Files says) on the branch prints `"download":17597353` with three prospects (the planner's reading; 17,319,554 at main). Paste both into the pull request body.
- **The bundle.** After `npm run build` on the branch and on `origin/main`: the gzip size (`gzip -c <file> | wc -c`) of each chunk under `dist/explorer/chunks/` and `dist/explorer/chunks/worker/` that `grep -l "The plan of " ` finds, and of the page's plate chunk, in the body. Not a gate.
- **PB20's seconds** from the pull request's own CI run, read as `handbook/specs/settle-doctrine.md` ("What a step costs") says, in the body; it is not thin, so one run.
- **B3's and R3's seconds**, three readings each, as Tests ("B3 and R3, longer by the plan's seconds") says, the medians in the body beside main's 4.3 s and 6.2 s.
- `vellum-guard-prover` on the list under Tests.
- **`vellum-plate-reader` is owed** (workflow step 11: the deliverable is an appearance, ruled from stills). On the built branch, measured and set beside the ruled stills: the room at 1280 by 800 and 1024 by 768, all three views at Laukuwelua (seed 42 index 0) and Paukilua (seed 42 index 1), both dresses: the three presses' boxes, one line, clearances, targets and contrast in both states and on hover, the folio's title and line, the note's filing press against its visible box, against `design/town-in-plan/stills/room-crop-presses-plan-a-capital-laukuwelua-antique.png`; the Chart Table's drawer with Laukuwelua, Mectlan (seed 1 index 1) and Tau (seed 7 index 4) laid in plan, against `table-drawer-plan-a.png` and `table-crop-cutting-plan-a.png`; the Portfolio's row and sheet, against `portfolio-plan-a.png` and `portfolio-crop-row-plan-a.png`; the Print Room's bound atlas, row viii's three thumbnails and the plan turned onto the sheet, against `atlas-plan-a-prospect-row.png` (whose key stands top left by the first pass's rule; the build's stands bottom right by ruling 8, R4). The still judge is not owed: no world sheet changes.
- `vellum-pr-skeptic`, cold.
- The body closes Issue #1492 (`Closes #1492`), its last pull request, and `gh pr view <N> --json closingIssuesReferences` lists #1492 alone. It names the live-use issue, and the feel rulings it builds as provisional (rulings 3 and 9, and the room's half of R2).

## Calls made

Each a decision the issue and the rulings left open, with the rule it was taken on. The implementer copies them into the step 12 comment. R1 to R7, made in the plate's plan (comment 7267203180) and relayed, are built as written and listed last.

1. **Every choice made by view is a record keyed by `PlateView`** (`ENGRAVE`, `NOUN`, `DRAWN`, `VIEW_NOUN`), so a fourth view is a type error and never a silent rise. Rule: `handbook/specs/check-placement.md`, The type checker ("Make a wrong state unrepresentable before testing that it does not occur"); recon's finding that the choice in `prospectResultFor` would engrave the rise and name it the plan.
2. **The address and the sheet spell every view but the rise off the roster**, `view=<view>` and `view-<view>`, the rise as no key; `view-rise` stays no sheet. Rule: ruling 4 ("carries it as it carries `view=above`"), PR #1502's contract 3 (one spelling per sheet, PV5), and call 1's rule.
3. **The gathered sheet's band reads "a plan, <dress>, <year>"**, through `VIEW_NOUN` in `src/site/explorer/chart-drawer.ts`. Rule: R2 and the ruled stills `table-crop-cutting-plan-a.png` and `portfolio-crop-row-plan-a.png`; call 1's rule for the record.
4. **The atlas's plan is `plan-capital`, "The Plan of <capital>", third in the row after the bird's-eye**, in the banners' dress, at the atlas's width and the world's present year, written to `plan-capital.svg`. Rule: ruling 6 ("a third plate in the prospect row"), the still `atlas-plan-a-prospect-row.png` (after the bird's-eye), R2, the `<subject>-capital` keys beside it, and PR #1502's AB2 and AB3 contract.
5. **The atlas's section keeps its heading, "The Prospect of the Capital", over all three plates**, and row viii names them "The prospect of X, the bird's-eye of X, the plan of X". Rule: the fidelity rule (the ruled still drew the plan under today's section) and PR #1502's call 6 (the bird's-eye joined under it).
6. **The filing press keeps "Lay this prospect on the table" in plan; the Portfolio's download is named `vellum-<seed>-prospect-the-plan-of-<place>.svg`; no Primer step; the room's description unchanged.** Rule: PR #1502's calls 7, 8 and 9, which this view meets in the same place; M2 ruled the room alone and names neither the Primer nor the description.
7. **The third press is one more button in `#pp-view`, with no CSS of its own, and `src/styles/prospect/index.css` is not edited.** Rule: R6, and the round's measure (three joined presses on one line at 1024 and 1280), retaken by the probe in the harness.
8. **`src/site/prospect/app.ts` is not edited.** Rule: the room reads its presses from the markup and their words through `PLATE_VIEWS` (recon, section A), so the press is wired by existing.
9. **PB20 gains a plan leg between the filing and the way back, and the way back leaves the plan; the plan's arrival and filing are not walked again in a browser.** Rule: `handbook/specs/check-placement.md` (a browser check where a reader must reach a press and see it answer), and `handbook/specs/settle-doctrine.md`'s needless-coverage ground (one claim reached by several paths where one would do: the arrival and the filing read the view through code every view shares, PB20 walks it for the bird's-eye, PL2 and PL3 hold the plan's spelling).
10. **The plan leg reads the svg's own name, never the key's rows, to tell the plan from the bird's-eye.** Rule: the probe's readings (the two views share one key, and the folio's names echo the view asked, so only the engraved name reds an engraver left out).
11. **PB15 focuses the last view press, whichever it is.** Rule: PR #1502's call 15 (the shortest real key path to the filing press; a press written before it must not red the check), which a literal press would break again at a fourth.
12. **B3 counts three.** Rule: ruling 6.
13. **The plan's unit tests are a file of their own, `test/site/prospect-plan.test.ts`, and PV1 to PV11 stand unedited.** Rule: they pass over the change (measured), PV11 takes the plan through `PLATE_VIEWS`, and PR #1502's tests stay its record.
14. **The atlas's plan tests read `prospectPlates`, and the CLI's #755 test is strengthened rather than a second atlas built.** Rule: `composeAtlas` threads its dress and width into `prospectPlates`, which PR #1502's AB1 and AB2 hold; `test/atlas/compose.test.ts` and `test/cli/atlas.test.ts` are 133 s and 49 s on CI (`UNIT_SECONDS`), and one `buildAtlas(42)` holds both plates.
15. **PL7 holds R3 for the plan**: the job, the filing and the table's read each keep a hamlet on the rise. Rule: R3 ("its planner holds it with a test").
16. **TS8's cast literal gains `view: "rise"`.** Rule: the type requires the field, and the cast hid it (measured: the new emit writes `view-undefined`); PR #1502 gave CT3's cast the same field.
17. **The live-use issue is filed in this pull request before its doctrine commit, nested under Issue #753 with `epic:engraved-prospects`, and `handbook/specs/ui-design.md`'s provisional line names it.** Rule: R7; `handbook/specs/development-workflow.md`, the nesting rule for an epic filed from 2026-10-04 on; `handbook/specs/conventions.md`, "Do not state a provisional ruling in the same voice as a ratified one".
18. **`UNIT_SECONDS` is edited only if the new file reads 5 s or more on CI.** Rule: `handbook/specs/site-architecture.md`, the `UNIT_SECONDS` bullet.
19. **`vellum-plate-reader` is owed at step 11, the still judge not.** Rule: workflow step 11 (an appearance ruled from stills; no world sheet changes).
20. **Nothing committed moves; no regen.** Rule: `handbook/specs/rulebook.md`, Golden and committed-chart discipline; nothing under `src/prospect/` or `src/static/` changes.
21. **B3 and R3 are counted as checks made longer, though neither gains a claim, and each is read three times on CI.** Rule: `handbook/specs/settle-doctrine.md`, "Who finds a slow step" (a pull request that makes a check longer counts it; a thin step read from 4 to 20 seconds is near the line, and two more runs started by hand give the median); main's readings, 4.3 s and 6.2 s, already stand in that band.
22. **R1 to R7 as the plate's plan made them** (comment 7267203180): R1 `view=plan` written only when the plan is drawn, filed as `view-plan`; R2 the words, "The Plan of X" in the folio, the drawer, the Portfolio and the atlas, "a plan" on the band; R3 a hamlet with `view=plan` opens the rise; R4 the atlas's plan takes pull request 1's key; R5 the drawer's title keeps its ellipsis, nothing filed; R6 the third press meets Issue #1531 by whichever lands second; R7 this pull request files the live-use issue and closes Issue #1492.

## Open decisions

none. Rulings 3, 4, 6 and 9 settle the surfaces, R1 to R7 their details, and the standing instruction (comment 7267223877) has the orchestrating session take any menu at its recommendation; this plan opens no decision of its own.

## Stop conditions

Each is a hand-back, never an adaptation:

- A symbol is not where this plan names it: `PLATE_VIEWS`, `PlateView`, `oneOf` in `src/site/shared/address-grammar.ts`; `prospectResultFor`, `ProspectSpec` in `src/site/explorer/prospect-job.ts`; `engravedProspectPlate` in `src/prospect/finished.ts`; `engravedBirdseyePlate`, `birdseyePlate` in `src/prospect/birdseye/plate.ts`; `engravedPlanPlate`, `planPlate` in `src/prospect/plan-view/plate.ts`; `NOUN`, `DRAWN`, `prospectTitle`, `plateName`, `subLine` in `src/site/prospect/note-lines.ts`; `viewHash`, `parseProspectAddress` in `src/site/prospect/address.ts`; `readItem`, `allowed`, `dressFields`, `prospectItemFrom`, `emitTable`, `parseTableValue` in `src/site/shared/table-address.ts`; `subOf`, `thumbNames`, `thumbJobFor`, `layOnTable` in `src/site/explorer/chart-drawer.ts`; `prospectPlates` in `src/atlas/compose.ts`; `answerProspect` in `src/site/explorer/worker.ts`; `pb12Faults` in `test-support/built-reads/prospect-ribbon.ts`; `pb20ViewSwitch` in `e2e/suites/prospect/view.ts`; `pb15Held` in `e2e/suites/prospect/gestures.ts`; `b3InlineAtlas` in `e2e/suites/fallback.ts`.
- `git diff --stat b8df967c origin/main` names any file under `src/`, `test/`, `test-support/` or `e2e/` that Files names (the source patch's hunks were measured at b8df967c).
- `npm run check` names an error other than the two `NOUN` and `DRAWN` lines when only `"plan"` joins `PLATE_VIEWS`, or any error with commit 1's stub or the change staged.
- A test of commit 1 is green, or reds on a line other than the one Tests quotes; a test outside `test/site/prospect-plan.test.ts` reds on commit 1.
- `npm test` whole on the branch reds any test this plan does not edit.
- A named mutation leaves its test green.
- `npm run lint` refuses a line this plan writes. Never add to `accepted-copies.ts` or `SKIPPABLE_TESTS`.
- PB20, PB15 or B3, run for the first time, falls on the wrong side of a fault this plan read as UNVERIFIABLE or read at all: the plan press not at its own centre, the plan leg's svg without `aria-label="The plan of Paukilua, chart 42"`, its hash with a `view` other than one `plan` or without `i=1` and the year, its lit read other than `rise=false,above=false,plan=true`, the way back not byte-identical or not lit `rise=true,above=false,plan=false`, PB15's Tab not landing on the filing press, B3 not counting 3. Hand back with the run's `FAIL` line and payload.
- PB20's step is read over 20 seconds on its CI run, or the median of B3's or R3's three readings is 10 seconds or more (each is thin, so the rule finds it too slow), or R3 reds: reworking a step is a design call.
- A suite Evidence names reds.
- `node out/1492-room-dry-run/1492-room-download.ts` on the branch does not print three prospects, keyed `prospect-capital`, `birdseye-capital`, `plan-capital` in that order. Its byte counts are a report, not a bound: anything that moves the capital's plates before the build moves them.
- `git diff --stat origin/main -- src/prospect src/styles src/static src/site/prospect/app.ts` names any file.
- The live-use issue's search finds an open issue that already holds these calls: hand back, rather than file beside it.
- A comment on Issue #1492 newer than this plan's count of 12, other than a `Plan archive, not a ruling:` comment.
