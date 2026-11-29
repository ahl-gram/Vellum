# Issue #809 plan: the backup copy of the engine loads only when the worker fails

Revision 1 of `809-plan.md` (archived as issuecomment-7260263134), named so by the dispatcher and committed by the build as `handbook/plans/800/809/809-plan.md` (workflow step 8). Against it, this revision folds Alex's rulings and drops the options he did not take; the design, the files, the tests and the calls are unchanged.

**Planned at**: `origin/main` f6a39696909804e35d26f232adabae757e53c959; Issue #809 read with 2 comments shown, 0 withheld (`npm run --silent issue -- 809`, 2026-11-29): the archive of the first plan and the rulings. The measurements below were pressed at 77383fe3 with the one source file main changed since (`src/prospect/birdseye/names.ts`, plate code that loads on demand on both arms) laid over both arms at f6a39696's text; no file this plan names differs between the two shas (`git diff --stat 77383fe3 f6a39696` prints only that file, its test and an archived plan).

**Rulings**: Alex, 2026-11-29, https://github.com/ahl-gram/Vellum/issues/809#issuecomment-7260279128. **Open decisions**: none.

## Specs

On top of what `CLAUDE.md`'s table owes for the work:

- `handbook/specs/site-architecture.md`: "What a working page's surface owes beyond its files" (one FIFO worker, one glue per kind), "The two contractual forms" (the worker spawn stays the literal form in `worker-client.ts`), and "Build, check and deploy", the bullets "One press, one pass" and "A job that draws a plate loads the plate's code on demand".
- `handbook/specs/check-placement.md`: "The unit suite" and "The browser lanes and a plate read", the bullet opening "A browser check is written".
- `handbook/specs/settle-doctrine.md`: "When a check leaves the run", for why no check is added, lengthened or deleted here.
- `handbook/specs/rulebook.md`: "Golden and committed-chart discipline" (no regen owed, and the command that says so).
- `handbook/specs/conventions.md`: the comment rules, for the five head comments below.

## Measured on today's main

Method: two `git archive` copies of the tree at the same depth under `out/809-dry-run/` (today's, and the design below laid over it), each pressed from its own root with `node scripts/build/build-app-bundles.ts <out>`, measured with `out/809-dry-run/809-measure.ts` (PR #810's per-page harness with the Writing Room and the Gallery added and each page's region marks listed) and `out/809-dry-run/809-depth.ts` (PR #810's depth harness). Logs: `base-measure.log`, `spike-measure.log`, `depth.log`, `table.log` beside them. Gzip level 9 per file, KB. At load is the page twin's static closure plus the worker bundle's when the page spawns it.

| page | today at load (page + worker) | after at load | change | files at load | the first backup job then fetches |
|---|---|---|---|---|---|
| Explorer | 380.5 (249.7 + 130.8) | 301.5 (170.7 + 130.8) | -79.0 (-21%) | 24 to 31 | 82.3 |
| Print Room | 341.8 (211.1 + 130.8) | 257.2 (126.4 + 130.8) | -84.6 (-25%) | 25 to 29 | 88.0 |
| Portfolio | 325.1 (194.4 + 130.8) | 208.1 (77.4 + 130.8) | -117.0 (-36%) | 20 to 20 | 120.4 |
| Reading Room | 358.8 (228.0 + 130.8) | 279.8 (149.1 + 130.8) | -79.0 (-22%) | 22 to 29 | 82.3 |
| Prospect | 332.5 (201.7 + 130.8) | 247.3 (116.5 + 130.8) | -85.2 (-26%) | 23 to 26 | 88.5 |
| Ribbon | 326.5 (195.8 + 130.8) | 265.9 (135.2 + 130.8) | -60.6 (-19%) | 21 to 29 | 64.0 |
| Writing Room | 322.0 (191.2 + 130.8) | 235.3 (104.5 + 130.8) | -86.7 (-27%) | 18 to 19 | 90.1 |
| Seed of the Day | 149.1 | 150.5 | +1.4 (+1%) | 15 to 23 | no worker |
| Home, Specimen, Gallery | 46.2, 33.2, 8.1 | unchanged | 0 | unchanged | no worker |

- The worker is untouched (130.8 on both arms).
- A page whose worker fails pays its at-load figure plus the last column, 3.3 to 3.4 KB more than today in all (the Explorer 170.7 + 82.3 = 253.0 against 249.7), in more files; a plate after that fetches the plate's chunks as today (103.1).
- The longest chain of static imports a page fetches one after another (`modulePreload: false`) is unchanged on every worker page (Explorer, Print Room, Reading Room, Prospect and Ribbon 7; Portfolio and Writing Room 6); Seed of the Day goes from 4 to 5. Seed of the Day draws on its own thread, so its engine is now split over more, smaller chunks the backup copy shares.
- Every page that spawns the worker loses 66 to 127 `src/` modules at load; the 59 every one of them loses include `src/render/map-renderer.ts`, `src/render/place-manifest.ts`, `src/world/region.ts` and every renderer layer. `src/render/survey.ts` stays at load on the Explorer and the Reading Room (the living chart reads `surveyFingerprint`), and `src/world/generate.ts` on every worker page but the Portfolio (`defaultRecipe`).
- What each page does between `initWorker()` and its first job, read from code: the Prospect page and the Ribbon draw at once, the Portfolio drafts at once, the Explorer awaits `readAddress`, the Print Room and the Reading Room await `foundAddress`, and the Writing Room founds its sentence (`readHash`). So at boot no page waits between learning its worker failed and asking for its first job, beyond reading its address.

## Design

The cut is `runInline`'s body, at the job boundary, all six kinds.

1. **A new module, `src/site/explorer/inline-jobs.ts`** (the name ruled, ruling 3), holds the page's own answer to every job kind: today's `inlinePlate` moved verbatim (lines 155 to 166 of `worker-client.ts`) and today's `runInline` implementation body moved verbatim (lines 176 to 216) as `export function answerInline(msg: RenderJob): JobResult | Promise<JobResult>`. The two plate kinds keep their own `import()` inside it, so a page whose worker fails and that draws no plate fetches no plate code.
2. **`runInline` in `src/site/explorer/worker-client.ts` stays the one entry** (`send`, the Explorer's and the Reading Room's hooks, the unit tests) and answers every kind with a promise: `export async function runInline(msg: RenderJob): Promise<JobResult>` imports `./inline-jobs.ts` and returns `answerInline(msg)`. It fetches the module at its first call, which is the page's next drawing after its worker fails (ruling 2), at boot or after a crash mid-visit alike; nothing fetches it earlier.
3. **`send`'s backup branch keeps its chain and its macrotask defer**; its `try`/`catch` around `resolve(runInline(msg))` goes, since an async function never throws synchronously and a rejection already reaches `next` through `resolve`.
4. **The worker, `src/site/explorer/worker.ts`, is not touched**, nor is any file outside `src/site/explorer/` under `src/`, so no chart byte can move.
5. **The test hook `__vellumRunInline` answers with a promise for every kind**, so each of its fifteen e2e reads awaits it, and BR12's read leaves its settle loop (below).

Rejected:

- **The worker calling `answerInline` too**, one module for both transports: it changes the worker's import graph and its plate order (the worker starts the plate's fetch before it builds the world, Issue #801's call 3), and it turns R2, R3 and the transport test below into a compare of one function with itself, so a slip in either transport could no longer show.
- **Keeping the hook synchronous by loading the backup copy when the hooks are installed**: `installExplorerHooks` and `installHostHooks` run on every Explorer and Reading Room visit in production, so it gives the saving back on both.
- **Keeping the draw kind eager**: `renderMap` and its layers are most of what leaves; the saving would mostly vanish.
- **Teaching `makeSettle` to await a promise** for BR12: shared settle code, for one read whose oracle does not change between polls.
- **A browser check that a page with a live worker fetches no backup copy**: see Tests, "No browser check is added".

## Files

- **Create `src/site/explorer/inline-jobs.ts`** (about 70 lines). Line 1: `// The backup copy: the page's own answer to every job kind, loaded on demand by runInline in ./worker-client.ts; it mirrors ./worker.ts exactly so the worker/inline byte-identity checks (e2e R2/R3, test/site/prospect-job.test.ts) stay a clean compare.` Value imports, each from where `worker-client.ts` takes it today: `renderMap` (`../../render/map-renderer.ts`); `buildPlaceManifest`, `regionPlaceManifest` (`../../render/place-manifest.ts`); `buildSurvey` (`../../render/survey.ts`); `generateRegionWorld`, `regionDetailLevel`, `regionTitle` (`../../world/region.ts`); `serializableAtlas` (`./serializable-atlas.ts`); `ribbonResultFor` (`./ribbon-job.ts`); `tourOrderFor` (`./tour-job.ts`); `worldFor` (`./world-cache.ts`); `regionChainCache` (`./region-chain-cache.ts`). One type import: `import type { AtlasJob, AtlasResult, JobResult, ProspectJob, ProspectResult, RenderJob } from "./worker-client.ts";`. Then `async function inlinePlate(msg: AtlasJob | ProspectJob): Promise<AtlasResult | ProspectResult>` and `export function answerInline(msg: RenderJob): JobResult | Promise<JobResult>`, bodies moved as design item 1 says, with no other change.
- **Edit `src/site/explorer/worker-client.ts`** (302 to about 245 lines):
  - line 1 becomes `// Render worker plumbing: world-gen + SVG render run in ./worker.ts off the main thread, falling back to the same engine inline, which runInline loads from ./inline-jobs.ts the first time it is asked.`
  - lines 2 to 11 become exactly these five, the rest of the import block unchanged: `import type { RenderOptions } from "../../render/map-renderer.ts";`, `import type { PlaceManifest } from "../../render/place-manifest.ts";`, `import type { Survey } from "../../render/survey.ts";`, `import type { PlateDress, ProspectPlateResult } from "./prospect-job.ts";`, `import type { RibbonPlateData } from "./ribbon-job.ts";`
  - `inlinePlate` and the `runInline` overloads and body (lines 155 to 217) become the overloads `export function runInline(msg: DrawJob): Promise<DrawResult>;`, the same for `RegionJob`/`RegionResult`, `AtlasJob`/`AtlasResult`, `ProspectJob`/`ProspectResult`, `RibbonJob`/`RibbonResult`, `TourJob`/`TourResult` and `RenderJob`/`JobResult`, then `export async function runInline(msg: RenderJob): Promise<JobResult> {`, `const { answerInline } = await import("./inline-jobs.ts");`, `return answerInline(msg);`, `}`.
  - in `send`, the executor becomes `new Promise<JobResult>((resolve) => { setTimeout(() => { resolve(runInline(msg)); }, 0); })`, the comment above it and the chain unchanged.
  This exact shape of both files, laid over a copy of main, was linted (`eslint --max-warnings 0` on `worker-client.ts`, `inline-jobs.ts` and `worker.ts`, `out/809-dry-run/lint-final.log`) and format-checked (`prettier-final.log`), and `test/site/prospect-job.test.ts` passed on it, 11 of 11 (`lint-prospect-job.log`). With T1 and T2 added, the root type pass reports exactly the twelve caller errors Stop conditions list, the engine and worker passes are clean (`c2-tsc-root.log`, `c2-tsc-engine.log`, `c2-tsc-worker.log`), and `test/site/app-bundles.test.ts` with `test/site/prospect-job.test.ts` pass 24 of 24 (`c2-tests.log`).
- **Edit three head comments** (line 1 of each), nothing else in those files:
  - `src/site/explorer/prospect-job.ts`: `// The prospect job's engine glue, shared by ./worker.ts and the backup copy in ./inline-jobs.ts so the two transports cannot drift apart.`
  - `src/site/explorer/ribbon-job.ts`: `// The ribbon job's engine glue, shared by ./worker.ts and the backup copy in ./inline-jobs.ts so the two transports cannot drift apart.`
  - `src/site/explorer/tour-job.ts`: `// The travel matrix as a job, called by ./worker.ts and by the backup copy in ./inline-jobs.ts, so the itinerary cannot depend on which thread computed it.`
- **Edit `test/site/app-bundles.test.ts`**: one new test, T1 below, after the Issue #801 press test; 390 to about 425 lines.
- **Edit `test/site/prospect-job.test.ts`**: T2 below replaces the test "the worker and the backup copy answer a plate job alike, byte for byte (Issue #801)"; to the import from `worker-client.ts` add `type DrawResult`, `type RegionJob`, `type RibbonJob`, `type TourJob`, and add `import { lodWindowFor } from "../../src/world/lod.ts";`. 236 to about 262 lines.
- **Edit `test/site/region-detail-wiring.test.ts`**: the tests at lines 64, 77, 83, 95, 103, 120 and 152 take `async`; every `runInline(...)` call is awaited, written `(await runInline(...)).svg` (lines 65, 78, 98, 105, 106, 109, 166, 170), `const res = await runInline(...)` (140), and `await runInline(...);` as a statement (88, 91, 107). Its line 15 comment stays.
- **Edit `test/atlas/compose.test.ts`**: the test opening "#450 each regional plate is the Glass's second close-up" takes `async`, its `plates.forEach((plate, i) => { ... })` becomes `for (const [i, plate] of plates.entries()) { ... }`, and `const glass = runInline({` becomes `const glass = await runInline({`.
- **Edit the e2e reads of `__vellumRunInline`**, fifteen calls in thirteen files at the planned-at sha. After the edit every call is written `await window.__vellumRunInline(`, inside an async function or an async arrow evaluated with `true`:
  - `e2e/suites/render.ts:69` (R2): `const i=window.__vellumRunInline(m);` becomes `const i=await window.__vellumRunInline(m);` (its evaluate already passes `true`). `:96` (R3) already reads so.
  - `e2e/suites/render/place.ts:13` (`PLACE_DRAWN`, read by R18 and B4, both with `true`): `const i = window.__vellumRunInline(m);` becomes `const i = await window.__vellumRunInline(m);`. Unedited, R18's `same` would read `undefined` and go false.
  - `e2e/suites/cards.ts:41`, `e2e/suites/turn.ts:37`: the expression becomes `` `(async()=>(await window.__vellumRunInline({...the same job...})).manifest.places.length)()` `` and the evaluate gains `true` as its second argument.
  - `e2e/suites/verso.ts:59`: the same with `.title`.
  - `e2e/suites/cards/overlay.ts:28`, `e2e/suites/room-address.ts:36`, `e2e/suites/room-voyage.ts:65`, `e2e/support/room.ts:99` (`scrubFacts`, read by the `room-instrument` suite): the payload's `(()=>{` becomes `(async()=>{`, `const r=window.__vellumRunInline(` becomes `const r=await window.__vellumRunInline(`, and the closing `` })()`); `` becomes `` })()`, true); ``.
  - `e2e/suites/room-voyage-route.ts:60` and `:62` (RV0b): the same, the second written `const refined=(await window.__vellumRunInline({kind:"tour",...})).order;`.
  - `e2e/suites/writing-room/carry.ts:296` (WR13): `(() => { const r = window.__vellumRunInline(` becomes `(async () => { const r = await window.__vellumRunInline(` and the evaluate gains `true`.
  - `e2e/suites/print-room/link.ts:207` (`OWN_FRACTION`, PRW7): `(()=>{const svg=window.__vellumRunInline({...}).svg;` becomes `(async()=>{const svg=(await window.__vellumRunInline({...})).svg;`, and line 219 `evaluate(OWN_FRACTION)` becomes `evaluate(OWN_FRACTION, true)`.
  - `e2e/suites/broadside/dress.ts:35` (BR12): `DRESS` is read through `makeSettle`, which evaluates without awaiting, so the oracle leaves it. Delete `want: string[];` from the `Dress` type, and from `DRESS` its `const run = ...` line, its `const y = ...` line and its `want: [...]` line. Add after `DRESS`: `` const WANT: Payload<string[]> = `(async () => { const run = await window.__vellumRunInline({ kind: "draw", seed: 42, overrides: {}, render: { style: "antique", widthPx: 1500, legend: true } }); const y = /in the year .+$/.exec(run.subtitle); return [run.title + " · Chart № 42", y ? "surveyed " + y[0] : run.subtitle]; })()`; `` `dressFaults` becomes `(d: Dress, want: readonly string[]): string[]`, its folio clause `JSON.stringify(d.folioText) === JSON.stringify(want)`. In `br12Dress`, after `await mouseMove(send, 1, 1);` add `const want = await evaluate(WANT, true);`, call `dressFaults(d, want)`, and print `JSON.stringify({ wrong, d, want, seat })`.
- **Edit `handbook/specs/site-architecture.md`**: one new bullet directly after "A job that draws a plate loads the plate's code on demand.", touching no other line:
  "- **The backup copy of the engine loads on demand too.** `runInline` in `src/site/explorer/worker-client.ts` reaches the engine only through `import()` of `src/site/explorer/inline-jobs.ts`, the page's own answer to every job kind, so a page whose worker is alive downloads none of it, and a page whose worker fails fetches it at its first job and waits for it. A new job kind's inline branch goes in that module, never in `worker-client.ts`. `test/site/app-bundles.test.ts` holds the split, and `test/site/prospect-job.test.ts` holds that the worker and the backup copy answer every kind alike."
  The paragraph "What a working page's surface owes" stands as written: `prospectResultFor` is still the one function both transports call for the prospect kind.

No other file. No roster joins: the new module is under `src/`, which `tsconfig.json` includes; the worker does not load it, so `tsconfig.worker.json` does not take it (its worker pass ran clean on the design). `UNIT_SECONDS` and `MEASURED_SECONDS` are not re-timed, as `handbook/specs/site-architecture.md` rules.

## Tests, in the order they are written

**T1, unit, `test/site/app-bundles.test.ts`, written first and red: "no page that runs its jobs in the worker downloads the backup copy of the engine when it opens, and each still reaches it on demand (Issue #809)".** It uses the file's own `press`, `reach`, `spawned`, `STATIC` and `ON_DEMAND`, and adds:

```ts
const BACKUP_COPY: ReadonlyArray<string> = [
  "src/site/explorer/inline-jobs.ts",
  "src/render/map-renderer.ts",
  "src/render/place-manifest.ts",
  "src/world/region.ts",
  "src/site/explorer/serializable-atlas.ts",
  "src/site/explorer/ribbon-job.ts",
  "src/site/explorer/tour-job.ts",
  "src/site/explorer/world-cache.ts",
  "src/site/explorer/region-chain-cache.ts",
];
const MODULE = /^\/\/ (src\/\S+)$/gm;
```

The test: `spawning` is every twin whose static closure spawns the worker, asserted non-empty ("no page spawns the worker, so this guard reads nothing"); for each, the region marks of its static closure carry none of `BACKUP_COPY` (message `` `${rel(twin)} downloads the backup copy of the engine when it opens, though only a failed worker runs it` ``), and the region marks of its static plus late closure carry every one (message `` `${rel(twin)} cannot reach the backup copy even on demand, so a page whose worker fails draws nothing, or the press no longer marks its modules` ``). The worker's own closure is not read: the spawn edge is not followed. The text as probed is `out/809-dry-run/809-u1.ts.txt`.

- The list is the moved module and every module it imports as a value but `src/render/survey.ts`, which the Explorer and the Reading Room keep at load for `surveyFingerprint` (measured above), so a derived list would red on correct code.
- Red at the first commit, on the assertion and not a missing module, since it reads built files and imports nothing new (`out/809-dry-run/u1-base.log`, and again at commit 1's whole shape with T2 green beside it, `c1-tests.log`): `explorer/app.bundle.js downloads the backup copy of the engine when it opens, though only a failed worker runs it` with actual `[ 'src/render/map-renderer.ts', 'src/render/place-manifest.ts', 'src/world/region.ts', 'src/site/explorer/serializable-atlas.ts', 'src/site/explorer/ribbon-job.ts', 'src/site/explorer/tour-job.ts', 'src/site/explorer/world-cache.ts', 'src/site/explorer/region-chain-cache.ts' ]`. Green on the design (`u1-spike.log`).
- Mutations, each run on the design (`out/809-dry-run/809-mutate.ts`, log `mutate.log`): M1, a static `import { answerInline } from "./inline-jobs.ts"` used in `runInline`, reds the first assertion with all nine; M2, `import { type answerInline } from "./inline-jobs.ts"` with a `typeof` use, reds the first with all nine; M3, the late import replaced by a throw, reds the second ("cannot reach the backup copy even on demand"); M4, a used static `renderMap` import in `worker-client.ts`, reds the first with `[ 'src/render/map-renderer.ts' ]`.
- Its blind spot, named, with its direction: it reads edges, so a late `import()` of the module called eagerly at boot passes it, erring toward passing a page that fetches the backup copy early. Nothing but `runInline` imports the module, and `runInline`'s callers are `send` with no worker and the two test hooks.
- The prover owes T1 (M1 to M4).

**T2, unit, `test/site/prospect-job.test.ts`, written second and green on today's code: "the worker and the backup copy answer every kind of job alike, byte for byte (Issue #801, Issue #809)"**, replacing the plate-only test. It adds `REGION` (`kind: "region"`, seed 42, `overrides: {}`, `window: lodWindowFor(0.5, 0.5, 0.25)`, `gridW: 320`, `gridH: 240`, `band: 2`, the file's `DRAW` render), `RIBBON` (`kind: "ribbon"`, seed 42, `overrides: {}`, `from: null`, `to: null`, `dress: "ink"`) and `tourFrom(drawn: DrawResult): TourJob` (seed 42, `sites` from `drawn.manifest.places` as `{ idx: p.idx, x: p.gx, y: p.gy }`, `survey: drawn.survey`, `ports` the first five places' `idx`); the loop runs over `[PROSPECT, BIRDSEYE, ATLAS, DRAW, REGION, RIBBON, tourFrom(drawn)]` with the old test's body, `drawn` being `await runJob(DRAW)`: `runJob` answers with a promise at both commits and runs the backup copy in Node, where `await runInline(DRAW)` would await a plain value at commit 1. The text as probed is `out/809-dry-run/809-t3.ts.txt`; at commit 1's shape it lints and format-checks clean (`c1-lint.log`, `c1-prettier.log`).

- Why: e2e compares the transports for the draw (R2), the atlas (R3) and a real place (R18) only; region, ribbon and tour answers are compared nowhere, and this pull request moves all of them. R2 and R3 stay beside it (Gate 1 item 21).
- Green on today's code and on the design (`out/809-dry-run/t3.log`); 5.8 s on the design, the file 9.6 s (`t3-spike-file.log`).
- Mutations, each run on the design's moved module (`809-t3-probe.ts`): `detail: true` made `false` in the region branch reds `the worker's region answer differs from the backup copy's`; the ribbon branch given `dress: "antique"` reds `the worker's ribbon answer differs from the backup copy's`; the tour order reversed reds `the worker's tour answer differs from the backup copy's`.
- The prover owes T2.

**The callers, written third with the move**: the unit callers and the e2e reads in Files. They are edits of existing checks, each keeping its assertion; the type checker and the lint hold the unit ones (the type check of the design listed exactly the twelve errors named in Stop conditions), and the e2e runs hold the strings. BR12 is the one whose read changes shape, its folio clause now held against a value read before its settle: the implementer proves it bites at step 15, as a guard the prover has not seen, by computing `WANT` for seed 7 in place of 42 and watching BR12 red on "the folio's title and survey lines written from the drawn world", then restoring it.

**No browser check is added, and none is made longer**, so no ledger line and no readings are owed (`handbook/specs/check-placement.md`, the bullet opening "A browser check is written"). "No page loads the backup copy before its worker fails" is held by T1 on the built graph; "the backup copy still draws" by B1, B3 and B4 in `fallback`, which run with the worker blocked and now fetch the backup copy before their first chart; byte identity by R2, R3, R18 and T2. Every page's first oracle read now also fetches the backup copy from the harness's own server, and BR12 draws seed 42 once rather than on every poll of its settle.

## Order of commits

1. This file, committed as `handbook/plans/800/809/809-plan.md`, with T1 red and T2 green. Push.
2. The move: `src/site/explorer/inline-jobs.ts`, `worker-client.ts`, the three head comments, the unit callers and the e2e reads. T1 green; T2 and every Issue #801 press test stay green.
3. The spec bullet in `handbook/specs/site-architecture.md`.

## Rosters and doctrine

- `handbook/specs/site-architecture.md`: the one new bullet above.
- Head comments: `worker-client.ts`, `prospect-job.ts`, `ribbon-job.ts`, `tour-job.ts`, and the new module's, as written above. The comment at `test/site/region-detail-wiring.test.ts:15` ("these run the real runInline") stays true.
- Checked and standing: "What a working page's surface owes", "The two contractual forms" (the spawn stays in `worker-client.ts`), the `admitPlace` sentence in the real-place bullet, and `scripts/build/build-app-bundles.ts`'s head comment. `git grep -n -i -e runInline -e "inline path" -e "backup copy" -- handbook/specs .claude CLAUDE.md handbook/errata handbook/agents scripts` finds no other line.
- No roster, `BUNDLE_ENTRIES`, `tsconfig` or `.gitignore` change.

## Evidence

- The per-page table again on builds of `origin/main` and of the branch head, each a `git archive` extracted at the same depth and pressed from its own root, measured with `809-measure.ts` and `809-depth.ts` (copied from `out/809-dry-run/` in the main checkout, where the dispatcher puts this tree's `out/`), posted as a PR comment with both harnesses, as on PR #810.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm test` (then `npm run astro:generate`).
- Nothing visible changes, and no regen is owed: `git diff --stat origin/main -- src ':!src/site'` and `git diff --stat origin/main -- src/static` print nothing; `npm test` holds `test/world/golden-seed42.test.ts`, `test/site/hero-charts.test.ts` and the plate pins; T2 and, in e2e, R2, R3 and R18 compare the two transports byte for byte.
- The inline fallback still works under the test hook: e2e after `npm run build`, one invocation at a time, never the full lanes: `VELLUM_E2E_SUITES=render,fallback`, then `broadside,cards,turn,verso`, then `hunt,print-room`, then `room-address,room-instrument,room-voyage,room-voyage-route`, then `writing-room`.
- `vellum-guard-prover` on T1 and T2 before the PR.
- `vellum-plate-reader` is not owed: nothing visible changes, and the still judge is not owed, since `git diff --stat <base> -- src ':!src/atlas' ':!src/itinerary' ':!src/layouts' ':!src/pages' ':!src/prospect' ':!src/site' ':!src/static' ':!src/styles'` prints nothing.

## Calls made

1. **The whole of `runInline`'s body moves, every kind at once**, the plate kinds keeping their own `import()` inside the new module, on the issue's ask and the measurement above.
2. **The worker is not touched**, on the issue ("the worker side is untouched by this") and Issue #801's call 3.
3. **`runInline` stays the one entry and the hook stays `runInline` itself**, so the Explorer's and the Reading Room's hook installers, `hooks.ts` and `host-hooks.ts` change no line.
4. **T2 widens the transport compare to every kind**, on `handbook/specs/check-placement.md` ("a claim goes to a unit test wherever one can hold it alone") and Gate 1 item 21; read in e2e, only the draw, the atlas and a place are compared today.
5. **T1's list is written out, nine modules, not derived**, because the derivation would include `src/render/survey.ts` (measured at load on two pages); its blind spot is named at T1.
6. **No browser check is added**, on the holders named under Tests.
7. **BR12's oracle read leaves its settle loop**, since `makeSettle` evaluates without awaiting and seed 42's title and subtitle do not change between polls; shared settle code is not touched.
8. **Every e2e oracle call is written `await window.__vellumRunInline(`**, so one grep (Stop conditions) shows none was missed; the type checker cannot see these strings.
9. **`send`'s dead `try`/`catch` goes**, the shape linted clean.
10. **Four head comments are rewritten and the new module carries one line**, on workflow step 8 ("doctrine and rosters move with the code").
11. **One new spec bullet**, beside the plate bullet it extends.
12. **No re-timing of `UNIT_SECONDS` or `MEASURED_SECONDS`**, on `handbook/specs/site-architecture.md`.
13. **The measurements and probes ran in `git archive` copies under this tree's `out/809-dry-run/`**, never in the tree's own source, and the copies were removed afterwards (the probes `809-mutate.ts` and `809-t3-probe.ts` name `base/` and `spike/`, so a rerun extracts them again). Three runs overlapped another lane's work that started as they began: the T2 probe (`t3.log`) a unit suite, the commit 1 lint (`c1-lint.log`) a one-file unit run, the commit 1 tests (`c1-tests.log`) a lint; every other build, test and lint run here waited for the machine to be free.

## Rulings

Alex, 2026-11-29 (issuecomment-7260279128), on the first plan's menu:

1. **Yes.** Chart pages stop downloading the backup copy until the worker fails. This extends three rulings of Issue #801 (issuecomment-6038515572), each made for the plate alone, to every kind of drawing:
   - ruling 2 (2a) is reversed for the draw, the region, the ribbon and the tour, which now answer from the backup copy a moment later too;
   - ruling 3 (3i) now covers every kind: a page whose worker fails and whose download of the backup copy also fails draws nothing until reloaded (the failed download staying failed is Issue #801's Brave measurement of 2026-10-07, cited and not re-run);
   - ruling 4 (4i) now covers a page's first backup drawing of any kind after a site update, the backup copy's files keeping fixed names.
2. **At its next drawing.** The backup copy downloads at the page's next drawing after the worker fails, which is design item 2 as written; no download is started when the failure is learned.
3. **`inline-jobs.ts`.** The new module is `src/site/explorer/inline-jobs.ts`.

## Open decisions

none

## Stop conditions

Hand back, rather than adapt, when:

- `git diff --stat f6a39696 origin/main -- src/site/explorer/worker-client.ts src/site/explorer/worker.ts src/site/explorer/prospect-job.ts src/site/explorer/ribbon-job.ts src/site/explorer/tour-job.ts scripts/build/build-app-bundles.ts test/site/app-bundles.test.ts test/site/prospect-job.test.ts test/site/region-detail-wiring.test.ts test/atlas/compose.test.ts e2e/suites/render.ts e2e/suites/render/place.ts e2e/suites/cards.ts e2e/suites/cards/overlay.ts e2e/suites/turn.ts e2e/suites/verso.ts e2e/suites/room-address.ts e2e/suites/room-voyage.ts e2e/suites/room-voyage-route.ts e2e/suites/writing-room/carry.ts e2e/suites/print-room/link.ts e2e/suites/broadside/dress.ts e2e/support/room.ts e2e/suites/fallback.ts e2e/support/settle.ts` prints any change, or `src/site/explorer/inline-jobs.ts` exists on main.
- T1 is not red at the first commit with the eight modules quoted above, or T2 is not green on today's code.
- After the move, T1 is not green, T2 or any Issue #801 test in `test/site/app-bundles.test.ts` or `test/site/prospect-job.test.ts` reds, or `vellum/no-word-for-word-copy` or `max-lines-per-function` reds on the new module.
- Before the caller edits, `npm run check` reports any error but these twelve: `test/atlas/compose.test.ts` 255 and 256; `test/site/region-detail-wiring.test.ts` 65, 78, 98, 105, 106, 109, 141, 147, 166 and 170. The lint reports a floating `runInline` call anywhere but `test/site/region-detail-wiring.test.ts` 88, 91 and 107.
- `git grep -c "__vellumRunInline(" -- e2e` at the planned-at sha does not total fifteen across thirteen files, or after the edit `git grep -n "__vellumRunInline(" -- e2e | grep -v "await window.__vellumRunInline("` prints anything.
- Any check in `fallback` (B1, B2, B2b, B3, B4) or R2, R3, R18 reds on its first local run. B2b's boot snapshot now holds the backup copy's chunks, which carry no plate lettering; a red there says otherwise.
- The rebuilt table puts any worker page's saving at load under 55 KB, or Seed of the Day over 3 KB heavier than today.
