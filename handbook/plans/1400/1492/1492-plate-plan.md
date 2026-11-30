# Issue #1492, pull request 1 of 2: the town in plan, the plate engine

**Planned at:** `origin/main` 2f15dd2aaf5389b2ca5b86f485edca8442716b5c (`git fetch origin main`, then `git rev-parse origin/main`, 2026-11-29, read when the plan was finished). Recon and every probe ran at c2d4201fb6554a78558f8d2f0a4dd41f8d692933, and `git diff --name-only c2d4201f 2f15dd2a` names only files under `design/hamlet-plates/` and `design/town-in-plan/` (PR #1533 and PR #1532, the two rounds' archives), none of which the probes read except the five mock files and the eleven key stills this plan hashes. Issue #1492 read with `npm run --silent issue -- 1492`: **6 comments shown, 0 withheld** (comment 7260262806, the earlier plan's archive; 7260379190, M1; 7264539940, M2; 7266059288, the sitting's rulings 1 to 7; 7266456569, rulings 8 and 9 and the numerals' seats carried in; 7266563670, the archive's name).

**Rulings this plan builds:** https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7266059288 and https://github.com/ahl-gram/Vellum/issues/1492#issuecomment-7266456569 (Alex, 2026-11-29, from the round's stills, now archived as `design/town-in-plan/`): ruling 1, the dress A, the coloured survey; ruling 2, north at the top; ruling 5, the limit 282.0 KB over both populations, no plate thins; ruling 7, the plan keeps every house, through `planHouses(plan, kind, "lean")`; ruling 8, the key takes the clearest corner (`visibleSeat` in `design/town-in-plan/mock/plan-plate.ts`); the numerals' seats carried in (`seatTags` and `TAG_SEATS` there). Rulings 3, 4, 6 and 9 (the words, `view=plan`, the atlas plate, the drawer) are pull request 2's; M2 (comment 7264539940) put the plan in the Prospect room alone.

**Open decisions: none.**

**What this pull request builds.** `planPlate(world, index, style, year, widthPx?)` and `engravedPlanPlate(world, index, style, year)` in `src/prospect/plan-view/plate.ts`: the plate of a capital, realm seat, town or village of a world sheet seen from directly above, drawn from its plan (`planTown`, Issue #793) on the world sheet's ground, north up, in the antique and the ink, at any year, under the built furniture the rise and the bird's-eye wear. It is the round's ruled arm ported byte for byte: at all 2,620 plates of the census the build equals the mock's `engravePlan(world, index, style, year, "a", { keyRule: "sea-first" })`, and at the eleven places of the ruled key sheet it equals the still Alex ruled from. **Nothing in the product calls it yet.** Pull request 2 puts it in the Prospect room behind a third press, in the Chart Table, the Portfolio and the bound atlas, planned by a later `vellum-planner` as `1492-room-plan.md` once this merges; its scope and the calls already made for it are the last section here.

## What recon and the planner's probes found

`vellum-spec-recon` at c2d4201f (claims file `out/1492-fold-recon/claims.jsonl` in this planner's tree, renamed from `out/1492-recon/` so it does not overwrite the earlier planner's copy in the main checkout): 20 ledger rows, **15 CURRENT, 5 STALE, 1 UNVERIFIABLE** (the UNVERIFIABLE is half of a CURRENT row: whether "The Plan of Grurgthohold" overflows the drawer's title needs a render). The STALE rows:

- **`leanHouses` does not exist**; it is `planHouses(plan, kind, tier)` in `src/prospect/birdseye/houses.ts`, as ruling 7 corrects. Folded: the port calls `planHouses(plan, kind, "lean")`, the mock's own call.
- **`PLATE_VIEWS` is read in three files, not five**, and the rest hard-code `"above"` or key a record by `PlateView`. Folded into pull request 2's scope, below, with recon's whole touch list.
- **`prospectResultFor` gained a hamlet branch** (Issue #1200, PR #1529) before its two-plate choice. Folded into pull request 2's scope.
- **Issue #1492 now has a parent and a label** (Issue #753, `epic:engraved-prospects`). Nothing to fold.
- **The close-up homes the earlier plan costed are superseded** by M2. Nothing of them is built.

The planner's own probes, each under `out/1492-fold/` in this planner's tree, run at c2d4201f on darwin arm64, Node v26.13.1 (the dispatcher copies `out/1492-fold/` and `out/1492-fold-recon/` to the main checkout's `out/` when it retires the tree; the scripts the build runs are also in the scratchpad, hashed below). The port was staged in `src/` to take them and moved to `out/1492-fold/port/` afterwards, with `src/` and `test/` restored (`git status --porcelain --untracked-files=all` printed nothing):

- **The port equals the ruled arm at every place of the census.** `1492-fidelity.ts` over every settlement of seeds 1 to 40 and 42 (with Laukuwelua also at An. 400) and the capitals of seeds 43 to 300, both dresses: "compared 1010 plates, seeds 1 to 20 (all) ... 0 differ", "compared 1094 plates, seeds 21 to 40 and 42 (all) ... 0 differ", "compared 516 plates, seeds 43 to 300 (capitals) ... 0 differ" (`fidelity-a1.log`, `fidelity-a.log`, `fidelity-c.log`; rows in `measure/fidelity-*.jsonl`).
- **The built antique plate is the ruled still, byte for byte.** `1492-stills.ts`: "11 of 11 built plates equal their ruled still" against `stills/plan-a-keyclear-<place>-antique.svg` (the nine places and the census witnesses Gru and Luachipec), the still's suffix `plan-a-` read as `plan-`. The archived copy of one still was checked equal to the delivered one (`shasum`, `f7415af0...` both).
- **The archive is the round.** The five mock files on `origin/main` under `design/town-in-plan/mock/` hash as the delivery's did (the `SOURCES` table in the port script), and the port run from `out/1492-fold/archived/` (copies `git show` took from `origin/main`) wrote the same five files.
- **The port passes the house's checks.** Staged with the two source edits: `npm run check` exit 0; `npm run lint` over the whole tree exit 0 (`vellum/no-word-for-word-copy` and `vellum/prospect-libm-clock-free` among its rules); `npx prettier --check` clean. The helper move to `test-support/plate-places.ts`, staged afterwards, passed ESLint on its two files and Prettier. The first lint refused one copy, the sea name's run (`spec` in `seaNameAt`, word for word in `src/prospect/dress/compose-c.ts`): the design below folds it into one function. The stubbed port of commit 1 passes ESLint on its five files and `tsc --noEmit`.
- **The bird's-eye does not move.** With the hand edits below staged, `npm test -- test/prospect/birdseye.test.ts` (5 pass) and `npm test -- test/prospect/birdseye-world.test.ts` (7 pass, with its two helpers moved to `test-support/plate-places.ts`).
- **The weight.** The heaviest built plate of the census is seed 78's capital, Gwiehollow, in the ink: 274,303 bytes (267.9 KB), 14,465 bytes under the ruled 282.0 KB (288,768 bytes, the census's KB being 1,024 bytes, `kb` in `design/town-in-plan/mock/census-read.ts`); in the antique 256,070. The heaviest of seeds 1 to 40 and 42 is seed 16's capital, Aeleiglade, 245,504 bytes in the ink. None of 2,620 plates passes the limit. The ruling's 268.5 KB was the first pass's key rule; the clearest corner moves the key and the plate is 0.6 KB lighter.
- **Render time** (the fidelity rows): a capital's plan at a median of 137 ms, 631 ms at most; every plate's median 36 ms.
- **The readings every test below stands on**: `1492-witness.ts` (`1492-witness.log`), each planned test's assertions run in order on the port (`1492-reds.ts`, `1492-reds-port.log`: all eleven green) and on the stubbed port (`1492-reds-stub.log`: each red on its own claim), and each named mutation run against its test (`1492-mutate.ts`, `1492-mutate.log`: every one red; the port restored after each, its hashes checked).

## Specs

The implementer reads these first, at the sections named, beside what `CLAUDE.md`'s table owes.

- `handbook/specs/rulebook.md`: Durable engineering constraints, the bullet "Prospect byte pins"; Golden and committed-chart discipline.
- `handbook/specs/conventions.md`: How a design decision is made (feel rulings are provisional, and a pull request names which of its choices await the re-review); The fidelity rule; How code is cited.
- `handbook/specs/engine-invariants.md`: Engine outputs a consuming surface must respect, the bullets "A town's plan is the world sheet's" and "A harbour place need not have a quay"; Measuring a world in a script.
- `handbook/specs/chart-dress.md`: the paragraph "The prospect plate's antique is hand-coloured, its ink is plain."
- `handbook/specs/ui-design.md`: The case, the paragraph "The prospect plate is lettered in neither."
- `handbook/specs/check-placement.md`: The lint (the bullet on `vellum/no-word-for-word-copy` under What no check holds); The unit suite, every bullet.

## The design

**A port, not a rewrite.** The round's drawer is five files under `design/town-in-plan/mock/` (`plan-frame.ts`, `plan-country.ts`, `plan-compose.ts`, `plan-dress.ts`, `plan-plate.ts`). The build is those files carried into `src/` one for one by a script whose every edit is an exact replacement, cutting what the rulings did not choose: direction B (the engraved plan, its hachures and its solid houses), the frame turned to the bird's-eye's view, the first pass's key rule (`keySeat`, the mock's default `keyRule: "drawn"`), the numbers all north-east (`tagRule: "north-east"`), the forced corner, the option to stand no house, and the diagnostics the census read (`houseBytes`, `keyCrowd`, `bottomRightCrowd`, `seaNamed`, `seaDropped`, `tagsClash`). What is left draws exactly the mock's direction A with `keyRule: "sea-first"`: the sea's name and the neighbours' names seated first, clear of the key as it would stand at the bottom right, then the key at the corner `visibleSeat` picks, the numbers seated by `seatTags`.

**The layout mirrors the bird's-eye's.** Geometry under `src/prospect/plan-view/` (as `src/prospect/birdseye/` holds the bird's-eye's), the picture in `src/prospect/dress/plan-picture.ts` (as `src/prospect/dress/birdseye-*.ts` hold its), the furniture assembled in `src/prospect/plan-view/plate.ts`, which keeps the mock's own split rather than lifting the assembly into `src/prospect/dress/` as `compose-c.ts` does, so the port stays one file for one file.

| mock (`design/town-in-plan/mock/`) | built | lines after format |
|---|---|---|
| `plan-frame.ts` | `src/prospect/plan-view/frame.ts` | 34 |
| `plan-country.ts` | `src/prospect/plan-view/country.ts` | 149 |
| `plan-compose.ts` | `src/prospect/plan-view/compose.ts` | 269 |
| `plan-dress.ts` | `src/prospect/dress/plan-picture.ts` | 333 |
| `plan-plate.ts` | `src/prospect/plan-view/plate.ts` | 288 |

**Where the port would copy, it imports.** The mock's `riverDirection` is `bridgeDirection` in `src/prospect/birdseye/town.ts` under another name, its wall's towers and gates are `wallOf` there, its `apart` is `apart` in `src/prospect/dress/compose-c.ts`, and its sea name's run is the closure `spec` inside that file's `seaNameAt`. So `bridgeDirection` and `wallOf` are exported, `apart` is exported, and the run becomes `seaNameSpec`, exported beside `apart` and called by both. Each is the same arithmetic, so the bird's-eye's bytes do not move (its pins hold, measured) and the plan's are the mock's (the census, measured). Through `wallOf`, the plan's wall also carries its grid points (`grid`, `gateGrid`), which reach no plate and let a test read north up off the frame.

**The entry takes the input**, `engravePlan(world, input, style, year, opts)`, where the mock's took the index: the pins are armless, as the bird's-eye's are, since the arms reach `Math.cos` (`handbook/specs/rulebook.md`, Prospect byte pins). `planPlate` and `engravedPlanPlate` build the input themselves, the shapes of `birdseyePlate` and `engravedBirdseyePlate`.

**The limit is a test's bound, not a product constant.** Rulings 5 and 7 rule that no plate thins and every house stands, so nothing in the product reads a limit; the test holds the census's heaviest under 282.0 KB.

**Rejected, with the reason:**
- *Writing the drawer afresh to the stills.* The mock is the ruled code and draws the ruled stills; a rewrite can only drift from them, and the fidelity rule forbids an invented improvement.
- *Moving the types into a `types.ts`* as `src/prospect/birdseye/types.ts` holds the bird's-eye's. It is the cleaner home, but every type edit is an edit the port does not need; the mock's split keeps the five files equal to the census's.
- *Lifting `seatTags`, `visibleSeat` and the sea name's search into `src/prospect/dress/`.* Same reason.
- *Renaming the mock's private helpers* (`riverDirection` kept as a second copy under its own name). `vellum/no-word-for-word-copy` reads the name, so a renamed copy passes the lint, but the copy hunt the cold review runs (Issue #1319) reports it, and the house folds copies.
- *A shared `standingHouses` under both `townLayer` and the plan*, so the two views stand one house list by construction. It would edit the bird's-eye's town layer, which interleaves its houses' heights with its draw order, for an agreement a test holds (IPW1).
- *A thinning step like the bird's-eye's.* Ruled out by rulings 5 and 7.

## Files

**What the build reads from outside its tree.** Each file is in the shared scratchpad, `/private/tmp/claude-501/-Users-ahl-CodeProjects-Vellum/6b87fe92-aa2e-4606-b7c2-7d69e1b92090/scratchpad/`, and has a twin in the main checkout once this planner's tree is retired and its `out/` copied across; read whichever is present, and check `shasum -a 256` prints the hash below for the copy you use, the scratchpad being shared and clearable. Copy each script into your tree's `out/1492-fold/` and run it from the tree root.

| file | scratchpad | main checkout twin | sha256 |
|---|---|---|---|
| the port | `1492-port.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/1492-port.ts` | `3c2824e2f07a925d2188f9c91a2cff52c773000c8da10469d19b73d8761f37ff` |
| the hand edits, as a diff | `1492-tracked-edits.diff` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/port/tracked-edits.diff` | `b3f8c9de03456c13bae706c35b151b7054be6915577528cca4cd74e55a8662f5` |
| `test-support/plate-places.ts` | `1492-plate-places.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/port/test-support/plate-places.ts` | `3012e54c5142977f1c61b6b8de1056b9020139d36f14bc1697fe61d2d38b2be5` |
| the planner's reading of each test | `1492-reds.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/1492-reds.ts` | `3c6072925b07b55413b68f4336f4cd25189377c9da008bd7e4228143c5bcfc82` |
| the fidelity probe | `1492-fidelity.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/1492-fidelity.ts` | `6b433ca91b3570dc3ed302863e06d66ee0e2de198dfe3563b3874c9c52ed82a3` |
| the stills check | `1492-stills.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/1492-stills.ts` | `71d2821c8c83c206f34fa0b1a02afcf5062bfd13ee04e6c7febf6e4b85546a4d` |
| the plate reader's plates | `1492-plates.ts` | `/Users/ahl/CodeProjects/Vellum/out/1492-fold/1492-plates.ts` | `46bde4721bd4c358eb94cc58282778191b09e239ac289ed171850cf91827740e` |

The built port itself, as the probes staged it, is under `/Users/ahl/CodeProjects/Vellum/out/1492-fold/port/src/` once copied: a record, not an input; the build makes its own with the port.

Every path is from the tree root. "The port" means `node out/1492-fold/1492-port.ts design/town-in-plan/mock .`. It refuses any input whose hash is not the round's and any edit that does not match, writing nothing. "Format" means `npx --no-install prettier --write src/prospect/plan-view src/prospect/dress/plan-picture.ts`, run until `npm run format:check` passes.

### Created by the port

Each is listed with what it exports; the edits that made it from the mock are the port script's `PORTS` table, readable without running it.

- **`src/prospect/plan-view/frame.ts`**: `type PlanFrame = { k: number; c: PlanPoint; to(p: PlanPoint): Pt; from(p: Pt): PlanPoint; halfW: number; halfH: number }` (all `readonly`), `planFrame(centre: PlanPoint, radius: number): PlanFrame` (north up: the plate's x grows east and its y south, the footprint and 1.2 cells of country filling the view's height), `inView(p: Pt, margin?: number): boolean`. Cut from the mock: the turned branch, `turned`, and the exports of `CXV`, `CYV` and `COUNTRY`, which nothing else reads.
- **`src/prospect/plan-view/country.ts`**: `type PlanScatter`, `type SeaGrid`, `heightsOver(world, F)`, `landRings(world, H, F)`, `contours(world, H, F)`, `seaGrid(world, F)`, `waysIn(world, F)`, `scatterIn(world, F, rng, radius, wall)`. Cut: `Stroke`, `HACHURE_FROM`, `hachures`, the turned spans.
- **`src/prospect/plan-view/compose.ts`**: `type PlanHouseQuad`, `type PlanMark`, `type PlanShip`, `type PlanNeighbour`, `type PlanTown` (its `wall` now `BirdseyeTown["wall"]`), `type PlanGeometry` (no `hachures`), and `composePlan(world: World, input: ProspectInput, year: number, surroundings: Surroundings): PlanGeometry`, which throws a `RangeError` for a hamlet and rounds its whole geometry to three decimals through `quantized` from `src/prospect/birdseye/compose.ts`. Private: `houseQuads` (the lean houses, a ruin's kept on the stream `spike-ruin:<index>` under 0.3, as `townLayer`), `townOf` (calls `bridgeDirection` and `wallOf`), `harbourIn` (ships only round the plan's `harbour` landmark, on the stream `prospect:<index>:plan:harbour`), `neighboursIn`.
- **`src/prospect/dress/plan-picture.ts`**: `type PictureParts = { before: SvgNode[]; houses: SvgNode[]; after: SvgNode[] }`, `planPicture(e: Engraver, g: PlanGeometry, fork: (name: string) => Rng): PictureParts`. Direction A alone: contours for relief, roofs washed `roof` on yards washed `grass` (in the ink, roofs at 0.78 ink and the yards hatched), the wall drawn double, the ink dress's river bed in a light ink tone. Cut: `Direction` and every `d === "b"` branch; `houseNodes` unexported.
- **`src/prospect/plan-view/plate.ts`**: `type Corner = "bottom-right" | "bottom-left" | "top-right" | "top-left"`, `type PlanOptions = { readonly widthPx?: number }`, `type SeatedTag = Tag & { readonly box: Box }`, `type EngravedPlan = EngravedProspect & { geometry: PlanGeometry; corner: Corner | null; seaBox: Box | null; keyBox: Box | null; names: ReadonlyArray<Box>; tags: ReadonlyArray<SeatedTag> }` (all `readonly`), `engravePlan(world: World, input: ProspectInput, style: MapStyle, year: number, opts?: PlanOptions): EngravedPlan`, `planPlate(world: World, index: number, style: MapStyle, year: number, widthPx?: number): string`, `engravedPlanPlate(world: World, index: number, style: MapStyle, year: number): EngravedProspect`. Private: `NORTH_UP` (Septentrio at the top, Meridies at the foot, Occidens left, Oriens right), `ORDER`, `cornerSeats`, `visibleSeat` (without the mock's `force` and diagnostics), `TAG_HALO`, `TAG_SEATS` with its one comment line, `seatTags` (without the north-east rule), `seaNameAt` (calling `seaNameSpec`), `neighbourNames`. The suffix is `plan-<dress>-<seed>-<index>` (the mock's without its direction letter), the label "The plan of <name>, chart <seed>" (the mock's). Every other comment of the round is dropped.

After format, `shasum -a 256 src/prospect/plan-view/*.ts src/prospect/dress/plan-picture.ts` prints exactly:

```
44cafc9e29d453e3e29ca217e0ec28febdb9d6784d5e9b9183414415311fe08b  src/prospect/plan-view/compose.ts
fd919de78650bc2a3d292285e7c29b7f3f28b53cc8a0c82e823c4cc9f1517b33  src/prospect/plan-view/country.ts
6d0e47013c95108a3771f6805b1d6721b4c373adf74bbffc30b7ed3bf907062b  src/prospect/plan-view/frame.ts
60ec081b64d99abd9836df96f045967ed4529d820b4c8ce7d649afdea2ed087e  src/prospect/plan-view/plate.ts
4e4eb5a2da66405ebeabdec40240e68efff4363574536b9f56f9554f54c5c578  src/prospect/dress/plan-picture.ts
```

With `--stub` (commit 1), the same files carry the stub swaps of the script's `STUBS` table, and after format the hashes are: `compose.ts` `db8078e5d295c3372bd0d4cd455935b7f68081f46505486b561cc46fe6a753ba`, `plate.ts` `3dccce1d730c6c18c32c6b763a1cbc743e4674885e0b96fa40f12b3c8f0dec5a`, `plan-picture.ts` `0f1f13eef7afc8392f9604069aefe3ceab35889880824141074495b9ec556fa2`, `country.ts` and `frame.ts` as above. The stub swaps, each the right shape and the wrong behaviour:

| swap | file | what it does wrong | the test it reds |
|---|---|---|---|
| T1 | `compose.ts` | stands the full houses, `planHouses(plan, kind, "full")` | IPW1 |
| T2 | `compose.ts` | drops `if (era === "before-founding") return null;` from `townOf`, so the town stands before its founding | IPW6 |
| T3 | `compose.ts` | mirrors the wall north to south about the plan's centre | IPW2 |
| T4 | `plate.ts` | the key takes the most crowded free corner (`crowd(b) > crowd(a)`) | IPW3 |
| T5 | `plate.ts` | every number keeps its north-east seat (`TAG_SEATS.slice(0, 1)`) | IPW4 |
| T6 | `plate.ts` | the sea's name reads no water (the open-water loop in `seaNameAt` dropped) | IPW5 |
| T7 | `plate.ts` | `planPlate` appends a comment counting its calls, padded to 300 KB | IP1, IPW7 |
| T8 | `plan-picture.ts` | the antique's land is washed `#123456`, no token | IP2 |

IP3 reds under T1, T2 and T3 (the geometry), and IP4 under every swap but T7, which reaches only `planPlate` (the plate).

### Edited by hand (commit 1)

The exact before and after of each is the hand edits' diff (the table above), which `git apply` takes at 2f15dd2a, as one command; written out:

- **`src/prospect/birdseye/town.ts`**: `function bridgeDirection(world: World, at: PlanPoint): PlanPoint {` becomes `export function bridgeDirection(...)`, and `function wallOf(plan: TownPlan, to: (g: PlanPoint) => Pt): NonNullable<BirdseyeTown["wall"]> | null {` becomes `export function wallOf(...)`. Nothing else. After: sha256 `33f1331e3d1b34fa5552d06edc6cd7e847f85e98557901a47f0a7e4f638cc260`.
- **`src/prospect/dress/compose-c.ts`**: `const apart = ` becomes `export const apart = `; directly after that line, a blank line and

  ```ts
  export const seaNameSpec = (e: Engraver, text: string, x: number, y: number): RunSpec => ({
    text,
    x,
    y,
    ...SEA_NAME_RUN,
    fill: e.ink,
    opacity: 0.8,
  });
  ```

  in `seaNameAt`, the line `const spec = (x: number, y: number): RunSpec => ({ text, x, y, ...SEA_NAME_RUN, fill: e.ink, opacity: 0.8 });` goes, and its three calls become `runBox(seaNameSpec(e, text, 0, 0))`, `runBox(seaNameSpec(e, text, x, band.y))` and `letters.run(seaNameSpec(e, text, x, band.y))` (Prettier then breaks the `return { node: ..., box: ... }` line over four). After format: sha256 `28f5235af38eece2e66eb12875265d6107e4b52cb285023f6e01e9d42a5f6f23`.
- **`test-support/plate-places.ts`**, created, exactly as the file of that name in the table above (sha256 `3012e54c...`): `places(seed: number)`, every capital, seat, town and village of `worldFor(seed)` as `{ w, index, input, year }` at the world's year, and `meets(a: Box, b: Box): boolean`, two boxes whose insides overlap, both moved word for word from `test/prospect/birdseye-world.test.ts`.
- **`test/prospect/birdseye-world.test.ts`**: its own `const places = ...` (seven lines) and `const meets = ...` (two lines) go, each with the blank line after it, and `import { meets, places } from "../../test-support/plate-places.ts";` joins its imports directly above the `road-walk.ts` import. After: sha256 `ecdcd2bcc21c0633a05641eef301bf06e072d6119853b799d99f3eb95d202149`.

### Created by the implementer

- **`test/prospect/plan-view.test.ts`**: IP1 to IP4, below.
- **`test/prospect/plan-view-world.test.ts`**: IPW1 to IPW7, below. It imports `places` and `meets` from `test-support/plate-places.ts`.
- **`handbook/plans/1400/1492/1492-plate-plan.md`**: this plan, unchanged.

### Edited for doctrine (commit 3)

`handbook/specs/rulebook.md` and `handbook/specs/engine-invariants.md`, under Rosters and doctrine.

## Tests, in the order they are written

Every one a unit test: a pure engine function run in Node (`handbook/specs/check-placement.md`, The unit suite). **No browser check is planned**, so no ledger line, probe reading or step count is owed. `worldFor` is `test-support/seed-worlds.ts`'s, `fnv1a` and `tokenColors` are `test-support/dress-svg.ts`'s, and `places` and `meets` are `test-support/plate-places.ts`'s. Each assertion below is written in the order given, with the message given, so the stub's red lands on the claim (`1492-reds-stub.log` printed the line quoted for each). The planner's reading of each, as code, is `1492-reds.ts` (the table under Files): the tests carry the same assertions in the house's `test(...)` form. Every `test(` reaches a check outside its loops, so `vellum/test-unskippable-check` holds. The prover owes every test below; nothing is left to step 15.

### `test/prospect/plan-view.test.ts`

**IP1**, "a plan is the same from a freshly generated world of the same seed". Two worlds, `generateWorld(defaultRecipe(42))` each. First, the precondition: indices 0, 10 and 22 read `["capital", "village", "village ruined"]` (`kind`, plus " ruined" when `input.ruined`). Then for each of the three: `first = planPlate(a, i, STYLES.antique, year)`, then `planPlate(a, 5, STYLES.antique, year)`, then `assert.equal(planPlate(b, i, STYLES.antique, year), first, "seed 42 index ${i}: the same plate from a second world")`.
- Stub: T7. Red: "seed 42 index 0: the same plate from a second world".
- Mutation: the scatter's stream drawn from one module-level `createRng(0)` in `compose.ts` (`createRng(input.seed).fork(\`prospect:${index}:plan:land\`)` replaced by it). Read red on the same line.

**IP2**, "every ink on a plan is a style token, a limner's wash or a heraldic tincture". `worldFor(42)`, indices 0 and 10, the antique then the ink, `planPlate` at the world's year: at least 3 hex inks (the bird's-eye test's two regexes); each in `tokenColors(STYLES[dress])` ("index ${index} ${dress}: ${c} is not a token"); the antique carries `fill="${STYLES.antique.limner.ground}"`; the ink carries none of the limner's washes.
- Stub: T8. Red: "index 0 antique: #123456 is not a token".
- Mutation: `e.wash.roof` in `houseNodes` (`plan-picture.ts`) replaced by `"#b03a2e"`. Read red: "index 0 antique: #b03a2e is not a token".

**IP3**, "pinned plan geometry checksums freeze the composer". For each pin, `fnv1a(JSON.stringify(composePlan(w, buildProspectInput(w, index), at, plateSurroundings(w, index, at))))` equals its sum ("geometry checksum for seed ${seed} index ${index} at ${at}"), `at` the year or the world's. The one comment line above the table: `// Pinned on darwin arm64, Node v26.13.1: the plan's geometry for the bird's-eye's pinned places, quantized to three decimals inside composePlan; a deliberate change to the composer re-pins these with the cause named in the commit.`

| seed | index | year | sum | |
|---|---|---|---|---|
| 42 | 0 | world's | 1139618516 | Laukuwelua, capital, harbour |
| 42 | 5 | world's | 196846066 | Loatunui, town, harbour |
| 1 | 1 | world's | 2996807491 | Mectlan, seat |
| 3 | 19 | world's | 2869279789 | Saharabad, village, inland and ruined |
| 7 | 3 | world's | 113063846 | Wutoanu, town, harbour |
| 42 | 0 | 400 | 3366209329 | Laukuwelua before its founding |

- Stub: T1 to T3. Red: "geometry checksum for seed 42 index 0 at 1059" (the first pin; seed 42's year is An. 1059).
- Mutation: `const COUNTRY = 1.2;` in `frame.ts` made `1.3`. Read red on the first pin.

**IP4**, "pinned armless plan checksums freeze the dress". For each pin, `fnv1a(engravePlan(w, { ...buildProspectInput(w, index), arms: null }, STYLES[dress], at).svg)` equals its sum ("plate checksum for seed ${seed} index ${index} ${dress} at ${at}"). The comment line: `// Pinned on darwin arm64, Node v26.13.1, armless, since the arms reach Math.cos in src/render/layers/heraldry/charges.ts, which the prospect lint does not read; a deliberate change to the dress re-pins these with the cause named in the commit.`

| seed | index | dress | year | sum |
|---|---|---|---|---|
| 42 | 0 | antique | world's | 316064688 |
| 42 | 0 | ink | world's | 1918365154 |
| 42 | 10 | antique | world's | 915461994 |
| 3 | 19 | ink | world's | 699218101 |
| 42 | 0 | antique | 400 | 3643885837 |

- Stub: every swap but T7. Red: "plate checksum for seed 42 index 0 antique at 1059".
- Mutation: the contours' `"stroke-width": 0.35` in `relief` (`plan-picture.ts`) made `0.4`. Read: IP3 stays green, IP4 red on the first pin, so the two pins hold apart.

### `test/prospect/plan-view-world.test.ts`

`SEEDS = [1, 7, 42] as const`. One memo in the file engraves each place once in the antique, `engravePlan(p.w, p.input, STYLES.antique, p.year)`, keyed by seed and index, and IPW2 to IPW5 read it.

**IPW1**, "a plan stands the bird's-eye's own lean houses and its key, letter for letter". For every place of `SEEDS`, with `s = plateSurroundings(...)`: `composePlan` and `composeBirdseye` at the world's year; `assert.deepEqual` of the plan's `town.houseGrid` as sorted `"x,y"` strings against the bird's-eye's house items' `grid` the same way ("seed ${seed} index ${index}: houses"); then the two keys as `"${letter}. ${label}"` lists ("...: key"). After the loops: 78 places compared, 6 of them ruins (`eraFor` reads `"ruined"`).
- Stub: T1. Red: "seed 1 index 0: houses".
- Mutations: `"lean"` made `"full"` in `houseQuads` (red: "seed 1 index 0: houses"); the ruin's stream `spike-ruin:` renamed `plan-ruin:` (red: "seed 1 index 14: houses", the first ruin).

**IPW2**, "a plan draws its whole wall inside the view, north at the top and east to the right". For every walled place of `SEEDS` (skip `geometry.town?.wall ?? null` that is null): every `wall.ring` point inside `VIEW_X0` to `VIEW_X1` and `VIEW_TOP` to `VIEW_BOTTOM` ("...: a wall point leaves the view"); then for each `i` from 1, with `g` the grid offset of `wall.grid[i]` from `wall.grid[0]` and `d` the plate offset of `wall.ring[i]` from `wall.ring[0]`: where `|g.x| > 0.01`, `Math.sign(d.x) === Math.sign(g.x)` ("...: east is not to the right"); where `|g.y| > 0.01`, the same for y ("...: south is not down"). After the loops: 30 walled places. Measured: no point outside, the nearest 19.351 units inside the frame; 5,611 offsets compared, none turned.
- Stub: T3. Red: "seed 1 index 0: south is not down".
- Mutations: `y: CYV + (p.y - centre.y) * k` in `planFrame`'s `to` made `CYV - ...` (red: "south is not down"); `COUNTRY` made `-0.5` (red: "a wall point leaves the view").

**IPW3**, "the key takes the corner covering the fewest houses and numbers, and never the sea's name or a neighbour". First, `CORNERS`, each place's `engravePlan(...).corner` in the antique, `assert.deepEqual` of the eleven ("the key's corner at the key sheet's eleven places") against:

| seed | index | year | place | corner |
|---|---|---|---|---|
| 42 | 0 | world's | Laukuwelua | bottom-right |
| 30 | 0 | world's | Grurgthohold | bottom-right |
| 1 | 1 | world's | Mectlan | bottom-right |
| 7 | 4 | world's | Tau | top-left |
| 42 | 10 | world's | Lokai | bottom-right |
| 42 | 25 | world's | Haireno | bottom-right |
| 26 | 22 | world's | Voorea | bottom-right |
| 42 | 22 | world's | Homaitani | bottom-right |
| 42 | 0 | 400 | Laukuwelua before its founding | null |
| 21 | 0 | world's | Gru | top-right |
| 271 | 0 | world's | Luachipec | bottom-left |

(the nine places of the round and its two census witnesses, as `design/town-in-plan/stills/sheet-key.png` draws them; the ink takes the same corner at all eleven, `1492-witness.log`). Then for every place of `SEEDS`: a key panel (`keyBox` not null, "...: a key"); where `seaBox` is not null, `!meets(seaBox, keyBox)` ("...: key over the sea's name"); `!meets(n, keyBox)` for every box of `names` ("...: key over a neighbour"). Measured: all 78 keyed, none over a name.
- Stub: T4. Red: "the key's corner at the key sheet's eleven places".
- Mutations, each red on that line: T4's most crowded corner; `const open = ORDER.filter(free);` made `const open = ORDER;` (Laukuwelua takes the top left, losing its sea's name as the first pass did, and Tau the top right); the houses left out of `crowd`'s first term (Laukuwelua and Tau take the bottom left).

**IPW4**, "no two key numbers meet, a number leaving its north-east seat where that one is taken". For every place of `SEEDS` and of seed 26: every pair of `tags` has `!meets(a.box, b.box)` ("...: numbers ${a.n} and ${b.n} meet"). Then the witness: at Voorea (seed 26, index 22), exactly one of its tags stands off its north-east seat, the seat being `clamp(entry.x, VIEW_X0 + 8, VIEW_X1 - 8)`, `clamp(entry.y, VIEW_TOP + 10, VIEW_BOTTOM - 4)` of the key entry the tag numbers (entries with `x` and `y` not null, in key order). Measured: 104 plates, no pair meets; 15 of them seat a number off its north-east seat, where north-east alone would make 15 pairs meet (`1492-witness.log`, which names them).
- Stub: T5. Red: "seed 1 index 0: numbers 4 and 5 meet".
- Mutation: T5's swap. Read red on the same line.

**IPW5**, "the sea's name lies on open water wherever it is lettered, and is left to the key where none is open". For every place of `SEEDS` (every one carries the harbour flag, 78 of 78, checked two ways in `1492-harbor-check.ts`): its key names the sea of `plateSurroundings(...).seaName` ("...: the key names the sea"); where `seaBox` is not null, `F = planFrame(plan.centre, plan.radius)` with `plan = planTown(w, index)`, and every point of the box every half unit, taken back to the grid by `F.from`, has `sampleBilinear(w.elev, g.x, g.y) <= w.seaLevel` ("...: the sea's name lies on land at ${x}, ${y}"). After the loops: at least 10 lettered and at least 1 left to the key, and Mectlan (seed 1, index 1) has `seaBox` null. Measured: 69 lettered, 9 left to the key; every sample at or below the sea, the highest 8.5e-4 below it.
- Stub: T6. Red: "seed 1 index 0: the sea's name lies on land at 37.237939453125, 114.806396484375".
- Mutations: T6's swap; the sea grid's `<= world.seaLevel` in `seaGrid` (`country.ts`) loosened to `<= world.seaLevel + 0.05` (red: "...lies on land at 307.23793945312497, 114.806396484375").

**IPW6**, "before its founding a plan has no town, no ship and no key, and a ruin keeps fewer houses and no landmark". Laukuwelua (seed 42, index 0) at An. 400 through `engravePlan` in the antique: `era` is `"before-founding"`; `geometry.town` null ("no town before the founding"); `geometry.ships` empty; `key` empty; `keyBox` null. Then every ruin of `SEEDS` (6): `composePlan` at the world's year and at `ruinedYear - 1`; the standing town has a church or a market among its `marks`; the ruin's `marks` are empty; the ruin's houses are fewer. Measured: the six are villages, keeping 5 of 11, 6 of 15, 3 of 16, 8 of 23, 5 of 15 and 4 of 7 houses.
- Stub: T2. Red: "no town before the founding".
- Mutations: T2's swap; `if (standing)` before the landmarks loop in `townOf` made `if (era !== "before-founding")` (red: "the ruin keeps no landmark").

**IPW7**, "no plan passes the ruled limit of 282.0 KB". `const LIMIT = 282 * 1024;` with the one line above it: `// 2026-11-29, ruled at Issue #1492 comment 7266059288 (ruling 5): the heaviest plan of every place of seeds 1 to 40 and 42 and the capitals of seeds 43 to 300, plus 5%; built, the heaviest is seed 78's capital in the ink at 274,303 bytes.` Then seed 78 index 0 and seed 16 index 0, the antique then the ink: `Buffer.byteLength(planPlate(...), "utf8") <= LIMIT` ("seed ${seed} ${dress} over the limit"). Measured: 256,070 and 274,303 bytes for seed 78, 241,204 and 245,504 for seed 16.
- Stub: T7. Red: "seed 78 antique over the limit".
- Mutation: `houseNodes`'s path drawn twice (`.join("").repeat(2)`). Read red: "seed 78 ink over the limit".

**Cost, measured on the staged port** (`1492-reds-port.log`, this Mac): IP1 to IP4 about 4.4 s, IPW1 to IPW7 about 11.1 s, beside about 3.5 s of world generation for the ten seeds the two files read.

**Left out on purpose:** a test that a hamlet throws (no world settlement is a hamlet, none of seeds 1, 7 and 42's 78; a close-up's hamlet is refused by `settlementIndexOf` before its kind is read; and `planTown` refuses one too, "a world sheet holds no hamlet", so no mutation of the plate's own refusal could red a test); a test of `engravedPlanPlate` (pull request 2 holds it through `prospectResultFor`, as `test/site/prospect-view.test.ts` holds `engravedBirdseyePlate`).

## Order of commits

Branch `feat/1492-plan-plate`. Before the first commit, `git ls-tree -r --name-only origin/main -- design/town-in-plan/mock/` lists `plan-compose.ts`, `plan-country.ts`, `plan-dress.ts`, `plan-frame.ts` and `plan-plate.ts` (the archive merged at 4c5fcfda), and the tree's copies are those.

1. `handbook/plans/1400/1492/1492-plate-plan.md`; the hand edits to `src/prospect/birdseye/town.ts`, `src/prospect/dress/compose-c.ts` and `test/prospect/birdseye-world.test.ts`; `test-support/plate-places.ts`; the port with `--stub`, formatted, its hashes checked; `test/prospect/plan-view.test.ts` with IP1 to IP4; `test/prospect/plan-view-world.test.ts` with IPW1 to IPW7. `npm test -- test/prospect/plan-view.test.ts` and `npm test -- test/prospect/plan-view-world.test.ts` red on every test, each on the line quoted above; `npm test -- test/prospect/birdseye.test.ts` and `npm test -- test/prospect/birdseye-world.test.ts` green; `npm run check` and `npm run lint` exit 0. Push.
2. The port without `--stub`, formatted, its hashes checked as Files gives them: every test of commit 1 green.
3. The two doctrine edits.
4. After the pull request's first CI run: `UNIT_SECONDS`, as Rosters and doctrine says.

## Rosters and doctrine

- **`handbook/specs/rulebook.md`**, Durable engineering constraints, the bullet "Prospect byte pins": its last sentence ends "which is what lets `test/prospect/birdseye.test.ts` pin its plates' bytes on real worlds, armless." It becomes "which is what lets `test/prospect/birdseye.test.ts` pin its plates' bytes on real worlds, armless; `composePlan` in `src/prospect/plan-view/compose.ts` rounds the town in plan's the same way, for the pins in `test/prospect/plan-view.test.ts`."
- **`handbook/specs/engine-invariants.md`**, Engine outputs a consuming surface must respect, the bullet "A harbour place need not have a quay": "the bird's-eye stands ships only round that landmark (`harbourOf` in `src/prospect/birdseye/harbour.ts`)" becomes "the bird's-eye and the town in plan stand ships only round that landmark (`harbourOf` in `src/prospect/birdseye/harbour.ts`, `harbourIn` in `src/prospect/plan-view/compose.ts`)".
- **`UNIT_SECONDS` in `scripts/ci/unit-shards.ts`**: after the pull request's first CI run, read each new file's line under `per-file wall clock` in its `check & test` job's log (`handbook/specs/site-architecture.md`, the bullet opening "`UNIT_SECONDS` is read from CI's own unit logs"); a file at 5 seconds or more joins at its whole seconds, in the table's order. Estimated here from the staged port's readings, about 6 s and 15 s with their worlds, so both are expected to join.
- **`eslint.config.ts`**: no edit; the Issue #759 block reaches `src/prospect/**`, the new files with it.
- **`scripts/review/copy-hunt/accepted-copies.ts`**: no edit; the port leaves no word-for-word copy (the whole-tree lint, measured).
- **`test-support/source-read-list.ts`**: no edit; no new test reads a source file.
- **`handbook/specs/chart-dress.md`**: no edit; the plan draws with the limner's existing washes (`roof`, `roofChurch`, `grass`, `wood`, `water`, `ground`, `hill`) and adds no token.
- **The step 12 record**, one dated comment on Issue #1492, before the pull request opens: this plan's Calls made, verbatim, pointing at comments 7266059288 and 7266456569 for Alex's rulings rather than restating them.

## Golden and committed charts

Nothing the rulebook guards moves: no committed chart under `src/static/charts/`, no `src/static/og.png`, no golden checksum, no pin of the rise (`test/prospect/finished.test.ts`, `test/prospect/compose-world.test.ts`) and none of the bird's-eye (`test/prospect/birdseye.test.ts`, unedited, green with the hand edits, measured). The plan reads a finished world and draws its own streams (`prospect:<index>:plan:*`), beside the lean houses' and the ruin's, which it only reads. No regen is owed and the re-roll set is untouched.

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`.
- `npm test -- test/prospect/plan-view.test.ts`, `npm test -- test/prospect/plan-view-world.test.ts`, `npm test -- test/prospect/birdseye.test.ts`, `npm test -- test/prospect/birdseye-world.test.ts`, then `npm test` whole, then `npm run astro:generate`.
- `git diff --stat origin/main -- src/static test/world/golden-seed42.test.ts test/prospect/finished.test.ts test/prospect/compose-world.test.ts test/prospect/birdseye.test.ts` prints nothing.
- `git grep -n -e planPlate -e engravedPlanPlate -- src` lists only `src/prospect/plan-view/plate.ts`.
- **The build equals the ruled arm.** With `1492-fidelity.ts` and `1492-stills.ts` in the tree's `out/1492-fold/` (the table under Files), one at a time: `node out/1492-fold/1492-fidelity.ts 1 20 all a1 design/town-in-plan/mock/plan-plate.ts`, `node out/1492-fold/1492-fidelity.ts 21 40 all a design/town-in-plan/mock/plan-plate.ts`, `node out/1492-fold/1492-fidelity.ts 43 300 capitals c design/town-in-plan/mock/plan-plate.ts` (about 80 s, 100 s and 280 s), each printing "... 0 differ" with the counts above, and `node out/1492-fold/1492-stills.ts design/town-in-plan/stills`, printing "11 of 11 built plates equal their ruled still". Paste the four outputs into a pull request comment with the probes' paths, since `out/` is gitignored (workflow step 10).
- **The pins on linux are UNVERIFIABLE until CI runs**: every reading above is darwin's, and this plate tests raw heights against more thresholds than the bird's-eye (fourteen contour levels, the sea grid, the land's rings) before it rounds, so the pull request's CI unit run is IP3's and IP4's first linux reading; a red there is a stop condition below.
- E2E suites: none touched.
- `vellum-guard-prover` on IP1 to IP4 and IPW1 to IPW7, with the mutations above.
- **`vellum-plate-reader`, owed**, since the deliverable is an appearance and the second pass's key was never plate-read (the archive's README). Write the plates with `1492-plates.ts` (the table under Files), run as `node out/1492-fold/1492-plates.ts`: 22 plates, both dresses at the nine places and the two witnesses, 1040 px wide, into `out/1492-build/` with its `notes.md`; then `npm run delivery -- out/1492-build`. Dispatch it on that folder to measure, on each plate: the key panel's clearance from the sea's name, the neighbours' names and the view's frame line; whether any two key numbers' ink meets; whether the sea's name's ink lies on water; nothing drawn past the frame line; and the ink plates' key against the antique's, since the second pass drew its key in the antique alone. It is not asked for the still judge: no world sheet changes.
- `vellum-pr-skeptic`, cold. Its copy hunt may report `houseQuads` beside `townLayer`'s house selection in `src/prospect/birdseye/town.ts`: the design's rejected shared `standingHouses` is the answer.
- **The pull request body** names the feel rulings it builds as provisional, awaiting Alex's live use once pull request 2 puts the plate in the room: ruling 1 (the dress), ruling 2 (north up), ruling 8 (the key's corner) and the numerals' seats carried in. Its closing line is the form for a pull request that leaves its issue open, since pull request 2 closes it, and `gh pr view <N> --json closingIssuesReferences` prints `[]`.

## Calls made

1. **Two pull requests: the plate engine first, with no caller, then the room and its surfaces.** Rule: the house's order for a new plate (Issue #755, PR #1498 then PR #1502; Issue #1200, PR #1529 then PR #1530), and the earlier plan's cost ("about two pull requests, the plate engine first"). This plan is named `1492-plate-plan.md`, since `1492-plan.md` names the round's brief (comment 7260262806); pull request 2's is `1492-room-plan.md`.
2. **The build is a mechanical port of the archived mock, its edits exact replacements, its output the ruled arm byte for byte.** Rule: the fidelity rule; Issue #793's build, which ported its planner the same way (`handbook/plans/700/793/793-build-plan.md`, The port).
3. **The ruled arm is the mock's `engravePlan(world, index, style, year, "a", { keyRule: "sea-first" })`**: direction A (ruling 1), north up (ruling 2), every house standing (ruling 7), the key by `visibleSeat` (ruling 8), the numbers by `seatTags` (carried in, comment 7266456569). Everything else the mock carried is cut. Rule: those rulings, and "A ruling made on a rendered preview is a ruling on exactly what the preview showed" (`handbook/specs/conventions.md`, The fidelity rule).
4. **The ink takes the same key rule as the antique**, though the second pass drew its key comparison in the antique alone: the ruling names a rule, not a dress, and the ink takes the same corner as the antique at all eleven places of the key sheet (measured). Rule: ruling 8's words ("It sits in the corner covering the fewest houses and key numbers..."), and the plate reader's ink read below.
5. **Where the port would copy a function the tree holds, it imports it**: `bridgeDirection` and `wallOf` exported from `src/prospect/birdseye/town.ts`, `apart` exported and `seaNameSpec` extracted in `src/prospect/dress/compose-c.ts`. Rule: `vellum/no-word-for-word-copy`, which refused the port's sea name run (measured), and the copy hunt (Issue #1319, Issue #1332).
6. **`engravePlan` takes the input**, so the pins are armless. Rule: `handbook/specs/rulebook.md`, Prospect byte pins.
7. **The files and the public names mirror the bird's-eye's**: `src/prospect/plan-view/` and `src/prospect/dress/plan-picture.ts`; `planPlate` and `engravedPlanPlate` in the shapes of `birdseyePlate` and `engravedBirdseyePlate`. Rule: pull request 2 then adds the same third branch the bird's-eye's PR #1502 added.
8. **No thinning and no product constant for the limit**; the test holds 282 times 1,024 bytes on the census's heaviest, seed 78's capital, and on seed 16's. Rule: rulings 5 and 7; the census's KB is 1,024 bytes (`kb` in `design/town-in-plan/mock/census-read.ts`).
9. **The round's comments go, but for one line at `TAG_SEATS`** naming its eight offsets. Rule: comments are the exception (`CLAUDE.md`, Process), and a table of numbers no test reads as compass words; Issue #793's port kept such lines.
10. **The suffix `plan-<dress>-<seed>-<index>` and the label "The plan of <name>, chart <seed>"**, the mock's less its direction letter. Rule: the fidelity rule; with one direction the letter means nothing.
11. **`places` and `meets` move from `test/prospect/birdseye-world.test.ts` to `test-support/plate-places.ts`**, so the plan's tests share them. Rule: the word-for-word lint and `vellum-footguns` Gate 1 item 8 (a shared helper goes in `test-support/`).
12. **Commit 1's stub is the port with eight swaps (`--stub`)**, the right shapes and the wrong behaviours, each test red on its own claim (measured). Rule: workflow step 8, the failing test first.
13. **`vellum-plate-reader` is owed at step 11 on the built plates**, the still judge not. Rule: workflow step 11 (the deliverable is an appearance); Issue #755's PR #1498, which owed it for a plate with no caller; the archive's README (the second pass was not plate-read).
14. **The feel rulings this pull request builds are named provisional in its body**; filing the issue that holds them for Alex's live use is pull request 2's, when the plate first reaches a surface. Rule: `handbook/specs/conventions.md`, "Do not state a provisional ruling in the same voice as a ratified one"; the house's form for such an issue (Issue #1262, Issue #960), since Issue #796, the epic's post-use review, is closed.
15. **The build waits for the archive** (`design/town-in-plan/mock/` on `origin/main`, merged at 4c5fcfda) and reads the mock there, hashed. Rule: Issue #793's build, which ported from its round's archive after it merged.
16. **Nothing committed moves; no regen.** Rule: `handbook/specs/rulebook.md`, Golden and committed-chart discipline, measured above.
17. **`UNIT_SECONDS` joins after the first CI run.** Rule: `handbook/specs/site-architecture.md`, the `UNIT_SECONDS` bullet, and Issue #793's build.

## Stop conditions

Each is a hand-back, never an adaptation:

- `design/town-in-plan/mock/` is not in the tree, or the port exits 1 (an input's hash, or an edit that does not match).
- A hash after format differs from Files', for the port, the stub or a hand-edited file.
- A pin differs from IP3's or IP4's table on this Mac.
- IP3 or IP4 red on the pull request's linux CI run while green on the Mac: hand back with both readings. Pinning per platform, or moving a threshold, is a design call.
- `1492-fidelity.ts` prints any difference, or `1492-stills.ts` any `DIFFERS`.
- A test in commit 1 is green, or reds on a line other than the one quoted; a named mutation leaves its test green.
- `npm run lint` refuses a ported or hand-edited file. Never add to `accepted-copies.ts`, `EXACT_MATH` or `PROSPECT_GLOBALS`.
- `test/prospect/birdseye.test.ts`, `test/prospect/birdseye-world.test.ts`, `test/prospect/finished.test.ts` or `test/prospect/compose-world.test.ts` reds.
- IPW7 reds on any plate: the ruled limit fails, and that goes to Alex.
- `git diff --stat 2f15dd2a origin/main -- src/prospect/birdseye/town.ts src/prospect/dress/compose-c.ts test/prospect/birdseye-world.test.ts design/town-in-plan` names any file (the hand edits' and the port's inputs).
- `git diff --stat 2f15dd2a origin/main -- src/prospect src/render src/core src/world test-support/dress-svg.ts test-support/seed-worlds.ts` names any other file: run the three fidelity runs, the stills check and `npm test -- test/prospect/plan-view.test.ts` on the built port; carry on only if they print "0 differ" three times, "11 of 11 built plates equal their ruled still", and IP3's and IP4's tabled sums; otherwise hand back. (The open strand issues, Issue #1524 to Issue #1527, are the likeliest to move the prospect's input or caption under this plate.)
- A symbol is not where this plan names it: `bridgeDirection`, `wallOf` and `townLayer` in `src/prospect/birdseye/town.ts`; `apart` and `seaNameAt` in `src/prospect/dress/compose-c.ts`; `planHouses` in `src/prospect/birdseye/houses.ts`; `quantized` and `composeBirdseye` in `src/prospect/birdseye/compose.ts`; `planKey` and `withinKey` in `src/prospect/birdseye/names.ts`; `planTown` in `src/prospect/town-plan/plan.ts`; `buildProspectInput` in `src/prospect/input.ts`; `plateSurroundings` in `src/prospect/surroundings.ts`; `eraFor` in `src/prospect/caption.ts`; `sampleBilinear` in `src/prospect/transect.ts`; `fnv1a` and `tokenColors` in `test-support/dress-svg.ts`; `worldFor` in `test-support/seed-worlds.ts`.
- A comment on Issue #1492 newer than this plan's count of 6, other than a `Plan archive, not a ruling:` comment.

## Pull request 2: the room, for its planner

Not built here and not a plan: the scope a later `vellum-planner` plans as `1492-room-plan.md` once this pull request merges, with a recon of its own, and the calls already made for it, relayed now so Alex can overrule them at this STOP.

**Scope.** The plan reaches its surfaces as the bird's-eye did in PR #1502:
- the address: `"plan"` joins `PLATE_VIEWS` in `src/site/shared/address-grammar.ts`; `viewHash` in `src/site/prospect/address.ts` writes `view=plan` (it writes only `view=above` today); the Chart Table reads and writes it (`src/site/shared/table-address.ts`, where a view word other than `"above"` drops the item today and where `dressFields` emits `view-above` alone), and the drawer's band (`subOf` in `src/site/explorer/chart-drawer.ts`) reads "a plan";
- the room: a third press in `src/pages/prospect/index.astro` (`#pp-view`), `NOUN` and `DRAWN` in `src/site/prospect/note-lines.ts`, and a third branch in `prospectResultFor` (`src/site/explorer/prospect-job.ts`) after its hamlet branch, through `engravedPlanPlate`;
- the bound atlas: a third plate in `prospectPlates` (`src/atlas/compose.ts`), through `planPlate` at the atlas's width;
- its browser checks: `e2e/suites/prospect/view.ts` (PB20, the view switch) walks the presses, and `e2e/suites/prospect/gestures.ts` focuses one, so a third press makes a check longer, which owes its ledger line and its two readings (`.claude/agents/vellum-planner.md`, the Tests line). Issue #664 (two spellings of one prospect in the table's address) is open and reads `table-address.ts`.

**Calls already made for it:**
- **R1.** `view=plan` is written only when the plan is drawn, and a sheet on the Chart Table carries it as it carries `view=above` (ruling 4, verbatim).
- **R2.** The press reads "in plan", the folio's title "The Plan of X", the note's line "drawn in plan, as a surveyor lays the town on paper" (ruling 3); the drawer's band "a plan", and "The Plan of X" in the drawer, the Portfolio and the atlas, as the ruled stills show them (`design/town-in-plan/stills/table-drawer-plan-a.png`, `portfolio-plan-a.png`, `atlas-plan-a-prospect-row.png`; the fidelity rule).
- **R3.** A hamlet's address carrying `view=plan` opens the rise, as one carrying `view=above` does today, since `prospectResultFor` answers a hamlet before it reads the view; its planner holds it with a test. Rule: M2's note that the third view is for the four world-sheet kinds only.
- **R4.** The atlas's plan takes this pull request's key (ruling 8), not the first pass's key its still drew. Rule: ruling 8 rules the key wherever the plate is drawn.
- **R5.** **The drawer's title keeps its ellipsis**: "The Plan of Grurgthohold" is cut short as "The Bird's-eye of Grurgthohold" is today, by the drawer's own one-line rule (`.cuttings .label b` in `src/styles/explorer/chart-drawer.css`, `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`). It is the drawer's design, not a defect, so nothing is filed: no open issue and no row of `handbook/errata/` names it (searched, `gh api -X GET search/issues` for "ellipsis" and "drawer title", and `git grep -i ellips -- handbook/errata`). Rule: Alex saw it and left it unruled (comment 7266059288, "Noted for the fold, not ruled").
- **R6.** **How the third press meets Issue #1531** (the view presses stand apart, not joined in one bar), filed and not scheduled. The third press is one more button in the same `#pp-view` group, with the same class, so whichever lands second makes the meeting: if Issue #1531 lands first, pull request 2 adds its button to the spaced group and the spacing reaches it with no rule of its own, and its browser check reads three presses standing apart; if pull request 2 lands first, Issue #1531's planner spaces three presses, not two, and the round's measure stands for it (the three joined presses fit one line at 1024 and 1280, 111, 93 and 68 px in a 299 px group, `design/town-in-plan/notes.md`). Neither folds the other in.
- **R7.** Pull request 2 files the issue that holds the plan's feel calls for Alex's live use (rulings 1, 2, 3, 8 and 9 and the numerals' seats), in the form of Issue #1262, and closes Issue #1492.
