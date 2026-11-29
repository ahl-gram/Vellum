# Issue #1200 plan, pull request 2 of 2, revision 1: a close-up's hamlet opens its plate

**Revision 1 of `1200-pr2-plan.md`** (archived on the issue as comment 7261671176, committed on `feat/1200-hamlet-way-in` at de72731b, which stays frozen). The implementer stopped on that plan's stop condition: `npm run check` refused files it did not name once the `hamlet`, `hamletKeys` and `PlateTarget` interfaces were applied (82 errors). Against that plan this revision changes:

1. **The type design is ruled and every site it touches is named.** `hamlet` is a required `HamletPlace | null` on every shape that carries a plate's subject (Calls made, 21). Every file and call site was found by applying these interfaces and the planned bodies to a scratch copy of 31e88209 until `npm run check` printed nothing, then running the full unit suite on it (What recon and the probes found).
   - New in Files: `test/explorer/address.test.ts`, `test/site/table-address-prospect.test.ts`, `test/site/table-address-culture.test.ts`, `test/site/prospect-view.test.ts` and `test/site/prospect-address.test.ts`.
   - Grown: `test/site/prospect-job.test.ts` (all 12 sites, not 1) and `test/site/chart-drawer.test.ts` (CT7's `filingAt` calls).
   - `test/site/table-store.test.ts` TS8 is required, not cosmetic: its cast literal crashes `emitTable` once the key exists.
   - LP4's and LP8's `laid` expectations change.
2. **The hamlet grammar lives in `src/site/explorer/address.ts`**, beside `seedFromHash` and `prospectTarget`, not in `src/site/shared/address-grammar.ts`, which would close an import cycle (Calls made, 22).
3. **The test hosts spell their links with the real `prospectTarget`.** No `targetPairs` helper is added (Calls made, 23).
4. **The Chart Table reader drops an item whose hamlet fields it cannot read**, as it drops an unreadable `i`. A hamlet's item is always from the rise (Calls made, 25 and 26).
5. **An empty lattice spot falls back to the capital** whatever `index` the spec carries, and a link naming a hamlet reads no `index` (Calls made, 27).
6. **The room finds its gloss by class in the slip**, so `src/pages/prospect/index.astro` and its built read are not edited (Calls made, 28). The old plan's `id="pp-gloss"` would have reddened `test/site/built-pages.test.ts`, whose read (`test-support/built-reads/prospect-ribbon.ts` line 77) pins the slip body as `"P.era-gloss"`.
7. **HK1, committed at de72731b, is lint-red** (`@typescript-eslint/no-unnecessary-condition` at lines 27 and 28 of `test/society/hamlet-keys.test.ts`). The first commit of this revision fixes it (Calls made, 29).
8. **`plateTargetOf` lives in `src/site/shared/living-chart/place-overlay-card.ts`**, not `src/render/place-manifest.ts`. The card calls it on the page, and `test/site/app-bundles.test.ts` (Issue #809) reds a page that loads `place-manifest.ts` when it opens. Measured on the full suite (call 31).
9. **`test/site/contents-row.test.ts`** joins Files. Its cast plate literal reaches the new gloss line in `writeNote`.
10. **The build continues on `feat/1200-hamlet-way-in`** after merging `origin/main` (Order of commits).
11. **Rulings** adds comments 7261688845 and 7262426615. Call 17 is now ruled.
12. **Z21d's two readings are retaken** on a build of 31e88209.

PR 1 (PR #1529, merged at 6dccd495) carries the plate engine's half: `hamletAt`, `HamletKey`, `HamletPlace`, the subject union, `buildHamletInput`, `hamletSiteOf`, `hamletSurroundings`, `engravedHamletPlate`, picture B, the epithets and the note lists. This pull request calls them and builds none of them.

**Planned at**: `origin/main` 31e88209ce6de8709ac74e02e339c1254353d750 (`git fetch origin main`, 2026-11-29, PR #1528 for Issue #1521 the newest). Issue #1200 read with `npm run --silent issue -- 1200`: 8 comments shown, 0 withheld.

**Rulings**:
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7260365216: Q1 "Hamlets only"; Q2 "Its fixed spot"; Q3, the water the close-up drew, the tie broken by "The close-up you came from"; Q4 "Design round first".
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7261188158: ruling 3's "the line under the title reads 'drawn side-on from the hamlet's own ground'" lands here.
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7261688845: "Two pull requests"; the hamlet gloss, "Use that wording" (call 17).
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7262426615: the plate reader step 11 owed PR 1 is "Defer to PR 2", read "in the room at 1280 by 800 and the 1024 by 768 desk frame" (call 20).

**Open decisions**: none.

## What recon and the probes found

Recon ran at 6dccd495: 54 claims, 44 CURRENT, 7 STALE (4 blocking, 3 cosmetic), 3 UNVERIFIABLE. The STALE rows, each folded in:
- **Blocking:**
  - "LP1 to LP8's expectations are unchanged" contradicts `laid` holding targets (LP4 line 186, LP8 line 274);
  - `test/explorer/address.test.ts` calls `prospectTarget` with a number (lines 167, 171, 177 and 178);
  - `filingAt` is called with `index:` in `test/site/chart-drawer.test.ts` (302, 312, 313) and `test/site/prospect-view.test.ts` (77 to 81);
  - the job, item and `subLine` literals the old plan did not name.
- **Cosmetic:** the comment count and the Rulings line; call 17 being ruled; TS8's literal. Measured, TS8 is not cosmetic (below).
- **Recon's open questions, settled as calls:**
  - the empty-spot fallback (call 27);
  - a hamlet link carrying `view=above` (call 26);
  - which seat "the line under the title" means. That is call 18, which Alex saw and let stand ("The plans' other calls stand unruled against", comment 7261688845).
- **Recon's "no new import cycle"** was judged against today's import graph: `address-grammar.ts` already imports `seedFromHash` from `src/site/explorer/address.ts`, so the old plan's home closes the loop once `prospectTarget` needs `hamletPairs` (call 22).

The PR 1 symbols are CURRENT at 6dccd495 as recon read them, and unchanged at 31e88209:
- `hamletAt(world, ix, iy): HamletCandidate | null` is `src/society/hamlets.ts` line 164;
- `HamletKey` is line 41 and `HamletPlace = HamletKey & { sea, river }` line 43;
- `hamletSiteOf(world, c, place): Site` is `src/prospect/input.ts` line 97, and `Site` is `World["settlements"][number]`;
- `engravedHamletPlate(world, c, place, style, year): EngravedProspect` is `src/prospect/finished.ts`, whose epithet is `plate.caption.epithet`;
- recon's probe read Poakoa `{ ix: 35, iy: 19, founded: 988 }`, Kaki `{ ix: 35, iy: 33 }`, `hamletAt(world42, 0, 0)` null, and J1's epithet and note.

**What 31e88209 moved** (PR #1528, Issue #1521): `src/prospect/finished.ts` passes the world to `engravedProspectPlate` and `prospectPlate` through a new `PlateOptions.world`. `engravedHamletPlate` is unchanged. None of the 14 files it changed is a file this plan edits (`git diff --name-only 6dccd495 31e88209`), so recon's ledger at 6dccd495 stands at 31e88209 for every file named here. The town path's call in `prospectResultFor` is unchanged, and its byte-for-byte tests in `test/site/prospect-job.test.ts` compare it with `prospectPlate`, which passes the world the same way.

**The type change, measured.** The interfaces of Files below and their planned bodies were applied to a scratch copy of 31e88209 with the branch's three commits, then measured:
- The evidence sits in this planner's `out/1200-dry-run/`, which the dispatcher copies into the main checkout's when it retires this tree. `1200-pr2r1-prototype.diff` there is the measured state, a record and not a patch: the build is written test first.
- `npm run check`: exit 0, nothing printed (`out/1200-dry-run/1200-pr2r1-tsc-5.log`).
- ESLint over the 39 changed files: exit 0 (`out/1200-dry-run/1200-pr2r1-lint-3.log`). Before HK1's fix it printed HK1's two errors.
- The 75 test files that reach a changed symbol were run first, in two batches (`out/1200-dry-run/1200-pr2r1-unit-1.log` and `-unit-2.log`). Their only runtime reds, now named in Files, were:
  - `test/site/prospect-address.test.ts` lines 16 and 32 (`deepEqual` of `parseProspectAddress` without `hamlet`);
  - `test/site/table-store.test.ts` TS8 (line 140's literal is cast `as TableItem`, so `item.hamlet` is `undefined` and `hamletPairs(undefined)` throws in `dressFields`).
- The full unit suite, `npm test -- --test-concurrency=4 --test-reporter=dot`, then ran on the prototype (`out/1200-dry-run/1200-pr2r1-unit-full.log`). Every file was green but two, both now named:
  - `test/site/app-bundles.test.ts`: "explorer/app.bundle.js downloads the backup copy of the engine when it opens", listing `src/render/place-manifest.ts`, because the card imported `plateTargetOf` from it (call 31);
  - `test/site/contents-row.test.ts` (line 149): `writeNote` threw on `roomEls.gloss`, its plate literal cast without `hamlet`.
- With `plateTargetOf` moved and that literal fixed, both files and the five card suites were green (`out/1200-dry-run/1200-pr2r1-unit-4.log`, `-unit-5.log`).
- Commit 3's stubbed state was then measured on its own (Order of commits).
- Every prospect literal under `test/`, `e2e/` and `test-support/` was found by `git grep -n 'kind: "prospect"'`. Every e2e read of a parsed table item, a prospect address or `__vellumProspectState` reads a town's field by name or an emitted town's string (`e2e/suites/chart-drawer/prospect.ts` lines 181 and 182, `e2e/suites/prospect/room.ts` line 74). No e2e file is edited for the key, and `npm run check` covers `e2e/`.
- `test-support/built-reads/prospect-ribbon.ts` pins the slip body's children by tag, id and class (line 77, `"P.era-gloss"`), so the gloss gains no id (call 28).

The Z21d readings were retaken on this planner's `npm run build` of 31e88209 (Tests, 8).

## Specs

On top of the reading `CLAUDE.md`'s table owes for the work:

- `handbook/specs/region-and-voyage.md`, "Region worlds and level of detail": the hamlet bullet, and "A region-only change leaves the world sheets byte-identical".
- `handbook/specs/explorer-doctrine.md`:
  - "Overlay lifecycle", the bullet "A card action names the place's WORLD settlement, never its place in the manifest" (rewritten below);
  - "The engine boundary and the host contract".
- `handbook/specs/engine-invariants.md`: "Engine outputs a consuming surface must respect", and "Measuring a world in a script".
- `handbook/specs/rulebook.md`: "Golden and committed-chart discipline".
- `handbook/specs/check-placement.md`:
  - "The type checker" (call 21 rests on it);
  - "The unit suite";
  - "The browser lanes and a plate read", with Z21d's ledger line.
- `handbook/specs/settle-doctrine.md`: "When a check is pulled out of the run" ("What a step holds", "Who finds a slow step").
- `handbook/specs/cascade-traps.md`: an author `display` beats `[hidden]`.
- `handbook/specs/ui-design.md`:
  - "The voice": the room's two hamlet lines;
  - the Prospect's view-switch paragraph (line 226, edited below).
- `handbook/specs/conventions.md`: "The fidelity rule", "How a spec ... is written", "How code is cited".

## The design

**A hamlet on a close-up is named by its fixed spot on the hamlet lattice, and the water that close-up drew beside it rides in its link.** Every room that takes the link draws the plate PR 1 built.

1. **The carry.** The region carry gains `hamletKeys`, one entry per region settlement. It is the lattice spot for a hamlet and null for a town, a farmstead or a mill, in the same order as `settlements` (`regionPeople`). Built on the branch at a65524d0.
2. **The manifest.** A close-up's `PlaceMark` gains `hamlet: HamletPlace | null`: the spot, with the close-up's own `harbor` and `onRiver` as `sea` and `river`. `plateTargetOf(mark)` names the plate a card opens: the main chart's settlement where `worldIdx` is set, else the hamlet, else nothing.
3. **The link.** `hx`, `hy`, then `sea=1` and `river=1` where true, in the hash and on the Chart Table alike.
   - Where a link carries both, `hx` and `hy` beat an `i`, and the address reads `index` null.
   - A link whose hamlet fields cannot be read reads no hamlet, as an unreadable `i` reads no index.
   - A Chart Table item whose hamlet fields cannot be read is dropped, as an item with an unreadable `i` is.
   - A spot the lattice does not hold draws the capital.
4. **The job.** A hamlet spec draws `engravedHamletPlate`, from the rise whatever the spec's view, with `roads` false and `index` null. Its note is the lore writer's for `hamletSiteOf`'s site, which PR 1's hamlet branch answers.
5. **The card.** A hamlet's card shows the action row, with "View the prospect" and the filing press, never "Take the road". A farmstead's or a mill's card hides the row, as today. The press lays whatever the card shows, read through the overlay's current place, not from its own `data-idx`.
6. **The Chart Table and the Prospect room** take the same identity and water. A filed hamlet is one sheet per (hamlet, water, year, dress), always from the rise. For a hamlet the room does four things:
   - it hides its view switch and its road;
   - its folio's second line reads "drawn side-on from the hamlet's own ground", as does the slip's where-line before the first plate;
   - its gloss reads Alex's ruled sentence (call 17).

**The type rule.** Every shape that carries a plate's subject carries `hamlet: HamletPlace | null`, required, beside its `index`: `PlaceMark`, `ProspectSpec`, `ProspectJob`, `ProspectPlateResult`, `ProspectItem`, `prospectItemFrom`'s argument, `ProspectAddress`, and the room's `__vellumProspectState`. A site that builds or forwards one without naming its hamlet is refused by the checker. That exactly one of `index` and `hamlet` names the plate is a runtime rule, not a type: `prospectItemFrom` refuses both and neither; the two readers null `index` where a hamlet is read; the job ignores `index` where a hamlet is named. A1 and J1 pin each.

### Alternatives rejected

Revision 1 of the whole issue (`1200-r1-plan.md`) rejected these, each with its reason there:

- naming a hamlet by window and region index, and drawing it from the close-up's ground (both Q2 (b));
- naming it by name (698 keys, 677 names);
- reading the water from the main chart (Q3 (b));
- a tier key for farmsteads and mills;
- the key on `NamedSettlement`;
- changing `placeHamlets`'s signature;
- a sentinel world index;
- two host functions;
- clamping the water by the main chart's 8-neighbour test.

The PR 2 plan rejected these:
- **Rewording the gloss for every place:** it would change every town's room, which nothing ruled.
- **Leaving the gloss for a hamlet as it stands:** it is untrue of Poakoa, which presses two plates.

New here:
- **`hamlet?: HamletPlace`, optional.** It would compile at every old site, so a forwarding site that forgets it (`thumbJobFor`, the room's job, `filedItem`) would silently draw the capital for a hamlet's sheet. The measured crash shows the same absence through a cast: TS8's literal reaches `dressFields` with `hamlet` undefined.
- **A discriminated union**, `{ index: number | null; hamlet: null } | { index: null; hamlet: HamletPlace }`, on the item, the spec and the result. TypeScript cannot narrow a value built from two separately typed fields into it. So the reader, `prospectItemFrom`, `prospectResultFor`, `filingAt` and the room's `last` would each need two return branches or a cast. The tests' `{ ...p1, index: 4 }` spreads would no longer type-check. The precedence rule already settles the both-set case at the job.
- **The hamlet grammar in `src/site/shared/address-grammar.ts`:** an import cycle (call 22).
- **A `targetPairs` helper in `test-support/`:** a second spelling of the link (call 23).
- **`id="pp-gloss"` on the page:** reddens the built read (call 28).
- **`plateTargetOf` beside `PlaceMark` in `src/render/place-manifest.ts`:** the card's value import loads that file with the Explorer, which `test/site/app-bundles.test.ts` refuses (call 31).

## Files

Every path is from the repo root. Line numbers are at 31e88209, before any edit. Where the branch has already made a change, the entry says so.

**Already on the branch, kept as built:**
- `src/society/hamlets.ts`: `placeHamletsKeyed` (de72731b).
- `src/world/types.ts`: `readonly hamletKeys: ReadonlyArray<HamletKey | null>;` in the `region?:` block (de72731b).
- `src/world/region.ts`: `regionPeople` returns `hamletKeys`, and `regionCarry` takes it as a sixth parameter (a65524d0).
- `src/render/place-manifest.ts` (05b319c8, WIP):
  - `PlaceMark.hamlet`;
  - the module-local `hamletOf`;
  - `export type PlateTarget = { readonly kind: "settlement"; readonly index: number } | { readonly kind: "hamlet"; readonly hamlet: HamletPlace };`;
  - `plateTargetOf` stubbed to `worldIdx` alone, which commit 3 moves to the card module (call 31);
  - `hamlet: null` in `test-support/chronicle-fixtures.ts` and `test/render/place-card.test.ts`.
- `test/society/hamlet-keys.test.ts`: HK1 and HK2 (de72731b).

**`test/society/hamlet-keys.test.ts`** (49 lines): line 26, `const key = keys[i]!;`, becomes `const key = keys[i] ?? null;`. The `!` strips null as well as undefined, so the lint reads `key !== null` (line 27) and `if (key === null)` (line 28) as unable to vary.

**`src/render/place-manifest.ts`**: `plateTargetOf` and its stub leave this file at commit 3, for `place-overlay-card.ts` below. `PlaceMark.hamlet`, `hamletOf` and the `PlateTarget` type stay. Page code imports a value from this file nowhere (call 31): `test/site/app-bundles.test.ts` (Issue #809) reds any page that loads it when it opens. Measured: with `plateTargetOf` here, the Explorer's load bundle carried `src/render/place-manifest.ts`.

**`src/site/explorer/address.ts`** (55 lines, about 80): it gains `import type { PlateTarget } from "../../render/place-manifest.ts";` and `import type { HamletPlace } from "../../society/hamlets.ts";`. The hamlet grammar sits here because this file holds `seedFromHash`, which it reads (call 22).
- `export const HAMLET_KEYS = /^(hx|hy|sea|river)(=|$)/;`
- `export function readHamletPlace(get: (key: string) => string | null | undefined): HamletPlace | null`:
  - `ix` and `iy` are `seedFromHash(get("hx") ?? null)` and `seedFromHash(get("hy") ?? null)`;
  - it returns null where either is null;
  - otherwise `{ ix, iy, sea: get("sea") === "1", river: get("river") === "1" }`.
- `export function hamletPairs(p: HamletPlace): ReadonlyArray<readonly [string, string]>`: `["hx", String(p.ix)]`, `["hy", String(p.iy)]`, then `["sea", "1"]` and `["river", "1"]` where true, in that order.
- `prospectTarget(hash: string, target: PlateTarget): string`:
  - the hash rides through as today;
  - the appended keys are `i=<index>` for a settlement, or `hamletPairs(target.hamlet)` joined `k=v` by `&` for a hamlet.

**`src/site/shared/address-grammar.ts`**: none.

**`src/site/explorer/prospect-job.ts`** (83 lines, about 107):
- It gains imports:
  - `engravedHamletPlate` beside `engravedProspectPlate` from `../../prospect/finished.ts`;
  - `hamletSiteOf` from `../../prospect/input.ts`;
  - `hamletAt` and `type HamletPlace` from `../../society/hamlets.ts`;
  - `type NamedSettlement` beside `World`.
- `ProspectSpec` gains `readonly hamlet: HamletPlace | null;` after `index`.
- `ProspectPlateResult.index` becomes `number | null`, and the result gains `readonly hamlet: HamletPlace | null;` after it.
- The module-local `settlementNote` becomes `(world: World, s: NamedSettlement): string`, calling the writer's `settlementNote(s)`.
- `prospectResultFor` opens with `const c = spec.hamlet === null ? null : hamletAt(world, spec.hamlet.ix, spec.hamlet.iy);`. Where `spec.hamlet !== null && c !== null` it returns:
  - `svg` from `engravedHamletPlate(world, c, spec.hamlet, STYLES[spec.dress], year)`, `year` being `spec.year ?? world.title.year`;
  - `name: c.name`, `index: null`, `hamlet: spec.hamlet`, `year`, `presentYear`, `title`;
  - `era`, `epithet` and `key` from the plate, as the town path takes them;
  - `founded: c.founded`;
  - `note: settlementNote(world, hamletSiteOf(world, c, spec.hamlet))`;
  - `roads: false`, `view: "rise"`.
- Otherwise it takes today's path with these changes:
  - its index is `resolveProspectIndex(world, spec.hamlet === null ? spec.index : null)`, so an empty spot draws the capital (call 27);
  - its result carries `hamlet: null`;
  - its note is `settlementNote(world, s)`.

**`src/site/explorer/worker-client.ts`**: `ProspectJob` (line 47) gains `readonly hamlet: HamletPlace | null;` after `index`, the type imported from `../../society/hamlets.ts`. `src/site/explorer/worker.ts` and `src/site/explorer/inline-jobs.ts`: none (both spread `prospectResultFor(world, msg)`).

**`src/site/shared/table-address.ts`** (333 lines, about 352):
- It imports `HAMLET_KEYS`, `hamletPairs` and `readHamletPlace` beside `seedFromHash` from `../explorer/address.ts`, and `type HamletPlace` from `../../society/hamlets.ts`.
- `ProspectItem` gains `readonly hamlet: HamletPlace | null;` after `index`.
- The `p` arm of `readItem` (line 185), after its existing refusal:
  - `const hamlet = readHamletPlace((k) => fields.get(k));`;
  - it returns null where `hamlet === null` and any key of `fields` matches `HAMLET_KEYS` (a lone `hx`, a `hy` that is not a whole number, a `sea` with no spot);
  - it returns null where `fields.get("sea")` or `fields.get("river")` is stated at a value other than `"1"`;
  - the item it returns carries `index: hamlet === null ? (index ?? null) : null`, `hamlet`, and `view: hamlet === null ? view : "rise"`.
- `dressFields`' prospect arm emits, after `i`, `...(item.hamlet !== null ? hamletPairs(item.hamlet).map(([k, v]) => `${k}${PAIR}${v}`) : [])`.
- `prospectItemFrom`'s argument gains `readonly hamlet: HamletPlace | null;` after `index`:
  - its index check becomes `if ((c.index === null) === (c.hamlet === null)) return null;` then `if (c.index !== null && (!Number.isInteger(c.index) || c.index < 0)) return null;`;
  - the item carries `hamlet: c.hamlet` and `view: c.hamlet === null ? c.view : "rise"`.
  - Its doc comment is unchanged.

**`src/site/prospect/address.ts`** (48 lines, about 52):
- It imports `HAMLET_KEYS` and `readHamletPlace` beside `seedFromHash`, and `type HamletPlace` from `../../society/hamlets.ts`.
- `ProspectAddress` gains `readonly hamlet: HamletPlace | null;` after `index`.
- `parseProspectAddress` reads `const hamlet = readHamletPlace((k) => p.get(k));` and returns `index: hamlet === null ? seedFromHash(p.get("i")) : null` and `hamlet`.
- `chartTarget` and `ribbonTarget` filter `keptKeys`' result through `(kv) => !HAMLET_KEYS.test(kv)`.

**`src/site/explorer/chart-drawer.ts`** (lines 63 to 77, 172 to 183):
- `filingAt`'s argument takes `readonly target: PlateTarget` in place of `readonly index: number`, and passes `index: at.target.kind === "settlement" ? at.target.index : null` and `hamlet: at.target.kind === "hamlet" ? at.target.hamlet : null`.
- `thumbJobFor`'s prospect job gains `hamlet: item.hamlet`.
- `PlateTarget` is imported as a type from `../../render/place-manifest.ts`.

**`src/site/shared/living-chart/index.ts`** (line 43): `prospectHref?: (target: PlateTarget) => string;`, `PlateTarget` imported beside `PlaceManifest`.

**`src/site/shared/living-chart/place-overlay.ts`** (373 lines, about 383; the lint's count stays under 400, measured):
- It imports `type PlateTarget` beside `PlaceManifest` and `PlaceMark` (line 3, a type import), and `plateTargetOf` beside `cardActs` from `./place-overlay-card.ts` (line 18).
- `LayProspectHost` is `{ state: (target: PlateTarget) => { label: string; refuses: boolean }; lay: (target: PlateTarget) => void }`.
- `PlaceOverlayDeps.prospectHref` (line 67) is `(target: PlateTarget) => string`.
- `paintLay(target: PlateTarget | null)`:
  - it returns early where the press or the host is absent or `target` is null;
  - it writes `data-idx` and deletes `data-hamlet` for a settlement;
  - it writes `data-hamlet` as `<ix>.<iy>` and deletes `data-idx` for a hamlet.
- `showPlaceCard` (line 121) and `relabelLay` (line 165) call `paintLay(plateTargetOf(place))`.
- `paintRoads` sets the prospect link's href from `const target = plateTargetOf(place)` where it is not null (line 156).
- `buildPlaceOverlay` (line 306) builds `const current = (): PlateTarget | null => { const place = placeOverlay?.places[placeOverlay.currentIdx]; return place ? plateTargetOf(place) : null; };` and passes it to `cardActs` as a fifth argument.

**`src/site/shared/living-chart/place-overlay-card.ts`** (135 lines, about 142):
- `export function plateTargetOf(mark: Readonly<PlaceMark>): PlateTarget | null`, after `ROAD_ON_CARD`:
  - `worldIdx` first: `{ kind: "settlement", index: mark.worldIdx }`;
  - then `hamlet`: `{ kind: "hamlet", hamlet: mark.hamlet }`;
  - else null.

  Commit 3 moves the stub here from `src/render/place-manifest.ts` (call 31).
- `makeLayPress(host: LayProspectHost, current: () => PlateTarget | null)`: the click lays `current()` where it is not null. It no longer reads `data-idx`.
- `cardActs` takes `current: () => PlateTarget | null` after `ribbonHref`.
- `paintActs` hides the row where `plateTargetOf(place) === null`.
- `paintRoad` opens with `if (pillEl) pillEl.style.display = place.roads && place.worldIdx !== null ? "" : "none";`. Its early return and its href follow as today, and today's display line after the href goes.
- Its import from `../../../render/place-manifest.ts` stays type-only: `import type { PlaceMark, PlateTarget }`.

**`src/site/explorer/app.ts`** (436 lines; the lint's count about 392, no line added):
- `PlateTarget` is imported beside `PlaceManifest` (line 43).
- `prospectAt = (target: PlateTarget): TableItem | null => filingAt({ turning: ..., sheet: lastSheet, target })` (lines 97 and 98).
- `prospectHref: (t) => prospectTarget(location.hash, t)` (line 105).
- The `layProspect` host's `state` and `lay` take `t` and call `prospectAt(t)` (lines 108 and 112).

**`src/site/reading-room/app.ts`** (line 270): the job gains `hamlet: null` after `index: s.index`.

**`src/site/prospect/note-lines.ts`** (30 lines, about 37):
- `export const HAMLET_DRAWN = "drawn side-on from the hamlet's own ground";` (ruling 3).
- `export const HAMLET_GLOSS = "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer.";` (ruled, comment 7261688845).
- `subLine` takes `Pick<Facts, "title" | "formerName" | "view" | "hamlet">`. Where there is no former name it writes `` `${r.title} · ${r.hamlet === null ? DRAWN[r.view] : HAMLET_DRAWN}` ``.

**`src/site/prospect/seats.ts`** (69 lines, about 71): `RoomFurniture` gains `readonly gloss: HTMLElement;`. The file imports `HAMLET_GLOSS` beside `subLine`, and `writeNote` ends with `if (res.hamlet !== null) roomEls.gloss.textContent = HAMLET_GLOSS;`.

**`src/pages/prospect/index.astro`**: none.

**`src/site/prospect/app.ts`** (247 lines, about 256):
- `furniture` gains `gloss: document.querySelector<HTMLElement>("#note .era-gloss")!`, as `noteWhere` is found (call 28).
- It imports `HAMLET_DRAWN` from `./note-lines.ts` and `type HamletPlace` from `../../society/hamlets.ts`.
- Right after `const addr = parseProspectAddress(location.hash);` (line 78): `if (addr.hamlet !== null) furniture.noteWhere.textContent = HAMLET_DRAWN;`.
- `window.__vellumProspectState`'s type (lines 35 to 47): `index: number | null;` and `hamlet: HamletPlace | null;`. `last` is built with `hamlet: res.hamlet`.
- `filedItem` passes `hamlet: last.hamlet` after `index: last.index`.
- The press's click handler (line 149) and the `pageshow` handler (line 161) write `if (last?.index != null) ribbonLink.href = ribbonTarget(location.hash, last.index);`.
- `writeRoads` takes `{ readonly index: number | null; ... }` and sets the ribbon's href only where `res.index !== null`. Its `style.display` line is unchanged, and a hamlet's `roads` is false.
- The job (line 176) sends `hamlet: addr.hamlet` after `index: addr.index`.
- `const viewSwitch = $("pp-view");` sits before `viewPresses` (line 224). After `paintView();` in `draw`'s handler: `viewSwitch.style.display = res.hamlet === null ? "" : "none";`.
- Its e2e readers are not edited, since they read towns' plates only:
  - `e2e/suites/chart-drawer/homes.ts`, `prospect.ts` and `reads.ts`;
  - `e2e/suites/prospect/kit.ts` and `room.ts`;
  - `e2e/suites/writing-room/carry.ts`;
  - `e2e/support/primer-rooms.ts`.

**Test files touched for the type change** (each `hamlet: null` goes right after the literal's `index`, measured by `npm run check` and the unit suite):
- **`test-support/living-chart-hosts.ts`** (lines 200 to 202): `barlessHost`'s `prospectHref?: (target: PlateTarget) => string` and `layProspect?: { state: (target: PlateTarget) => ...; lay: (target: PlateTarget) => void }`, `PlateTarget` imported beside `PlaceManifest`.
- **`test-support/living-chart-no-bar-card-fixtures.ts`** (lines 20 to 34): `layHost`'s `laid: PlateTarget[]`.
  - `state: (t: PlateTarget)` labels it `` `lay ${t.kind === "settlement" ? t.index : `${t.hamlet.ix}.${t.hamlet.iy}`}` ``.
  - `lay: (t: PlateTarget)` pushes `t`.
  - `import type { PlateTarget } from "../src/render/place-manifest.ts";` goes after the file's two opening comment lines.
- **Hosts:** each `prospectHref: (idx) => `/prospect/#i=${idx}`` becomes `prospectHref: (t) => prospectTarget("", t)`. Each file imports `{ prospectTarget }` from `../../src/site/explorer/address.ts`.
  - `test/site/living-chart-no-bar-card-actions.test.ts` lines 21, 52, 90, 119, 137 and 246.
  - Line 216 there becomes `prospectHref: (t) => prospectTarget(`#table=${table}`, t)`.
  - `test/site/living-chart-no-bar-card.test.ts` lines 28, 60 and 86.
  - `test/site/primer-hand-in-place.test.ts` line 216.
  - Every expected href is unchanged, since `prospectTarget("", { kind: "settlement", index: n })` is `/prospect/#i=<n>`.
- **`test/site/living-chart-no-bar-card-actions.test.ts`:**
  - LP4 line 186 becomes `assert.deepEqual(host.laid, [{ kind: "settlement", index: 1 }], <its message>)`;
  - LP8 line 274 becomes `assert.deepEqual(host.laid, [{ kind: "settlement", index: 8 }])`;
  - LP3's `"lay 0"` (line 155) and LP8's `"lay 8"` (line 262) are unchanged.
- **`test/explorer/address.test.ts`:** lines 167, 171, 177 and 178 pass `{ kind: "settlement", index: <n> }` for the number, with the expected strings unchanged.
- **`test/site/chart-drawer.test.ts`:**
  - line 175 (`p1`) and the `prospect` fixture (after line 199) gain `hamlet: null`; lines 178 and 179 then type-check;
  - CT7: line 302 becomes `filingAt({ turning: false, sheet: from, target: { kind: "settlement", index } })`, and lines 312 and 313 pass `target: { kind: "settlement", index: 3 }`.
- **`test/site/prospect-view.test.ts`:**
  - line 20 (`prospectItemFrom`) gains `hamlet: null`;
  - lines 23, 31 and 120 (`prospectResultFor` specs) gain `hamlet: null`;
  - PV7's `index: 3,` (line 80) becomes `target: { kind: "settlement", index: 3 },`;
  - lines 108 and 112 (`subLine`) gain `hamlet: null`.
- **`test/site/prospect-job.test.ts`:** the spec literals at lines 53, 63, 69, 78, 82, 89, 104, 109, 131, 132 and 134 gain `hamlet: null`, and `const PROSPECT: ProspectJob` gains it after line 175.
- **`test/site/table-address-prospect.test.ts`:**
  - TP1's `at` (line 18), TP4's `at` (line 46) and the literals at lines 27, 36, 37, 60 and after line 68 (TP5) gain `hamlet: null`;
  - TP4's name and messages are unchanged. With `hamlet: null` in its `at` it still holds a town's refusal. The hamlet's cases (both set, neither, hamlet alone) are A1's.
- **`test/site/table-address-culture.test.ts`:** line 21 gains `hamlet: null`.
- **`test/site/prospect-note-lines.test.ts`:** lines 28 and 32 (`subLine`) gain `hamlet: null`.
- **`test/site/prospect-address.test.ts`:** the expected objects at lines 16 to 27 and 32 to 42 gain `hamlet: null` after `index`.
- **`test/site/table-store.test.ts`:** TS8's literal (line 140) gains `hamlet: null`.
- **`test/site/contents-row.test.ts`:** `checkProspectKey`'s `plate` literal gains `hamlet: null` after `year: 1059,` (line 147).
- **`test-support/table-address-fixtures.ts`** (after line 28), **`test/site/lay-face.test.ts`** (after line 11) and **`test/site/place-fetch.test.ts`** (line 34) gain `hamlet: null`.

**`e2e/suites/zoom/inset-cards.ts`** (77 lines, about 90): Z21d's read and assertion (Tests, 8).

**`test/e2e/gesture-waits.test.ts`**: W1's recorded `INSET_CARDS` answer (lines 228 to 255) is rewritten so the new assertion passes on it:
- the town row gains `hx: null, hy: null, hamlet: null, ex: null, ey: null`;
- Kaki's row becomes `{ at: 1, tier: "hamlet", name: "Kaki", world: -1, shown: true, i: null, a: "6", lay: null, road: false, worldRoads: false, hx: "35", hy: "33", hamlet: "35.33", ex: 35, ey: 33 }`. Its `a` is the hidden road's stale `a=6`, as the fixture reading reads it; the assertion reads no hamlet's `a`;
- a third row is added, `{ at: 2, tier: "farmstead", name: "Haki", world: -1, shown: false, i: null, a: null, lay: null, road: false, worldRoads: false, hx: null, hy: null, hamlet: null, ex: null, ey: null }`.

Its assertions and W2 are unchanged.

**`handbook/specs/explorer-doctrine.md`**, **`handbook/specs/region-and-voyage.md`**, **`handbook/specs/ui-design.md`**: Rosters and doctrine.

**`handbook/plans/1200/1200/1200-pr2-r1-plan.md`** (new): this file, copied unchanged, beside the frozen `1200-pr2-plan.md` (workflow step 8, a revision of a later pull request's plan).

## Tests, in the order they are written

Fixtures (chart 42, `defaultRecipe(42)`; each close-up is `generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "fixture", detail: true })`):
- `PAUKILUA3 = { u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 }`: Taumotai inland, Raukona by a river.
- `LAMAHAI5 = { u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 }`: Kaki the hamlet, Haki a farmstead, Hauna a mill.
- `POAKOA_W = { u0: 0.453125, v0: 0.328125, u1: 0.578125, v1: 0.453125 }`: Poakoa inland.
- `POAKOA_E = { u0: 0.515625, v0: 0.375, u1: 0.640625, v1: 0.5 }`: Poakoa by the sea.

1. **HK1** and 2. **HK2** (`test/society/hamlet-keys.test.ts`): written and green on the branch (de72731b red, a65524d0 green), as the PR 2 plan specified. HK1's one-line lint fix (Files) changes no assertion. Both are owed by the prover:
   - HK1's mutations: `regionPeople` keys the farms instead of nulls; `regionPeople` drops the projected towns' nulls.
   - HK2's mutation: the key taken from the hamlet's cell on the close-up.
3. **PM2** (`test/render/region-place-manifest.test.ts`, new test): `PM2 a close-up's hamlet carries its lattice spot and the water that close-up drew; a town, a farmstead and a mill carry none (Issue #1200)`, through `buildPlaceManifest(region, 1500)` on all four fixtures.
   - **Assertions:**
     - `hamlet` is non-null exactly on the hamlets;
     - its `sea` and `river` equal the settlement's `harbor` and `onRiver`;
     - Poakoa's `sea` is false on `POAKOA_W` and true on `POAKOA_E`;
     - `plateTargetOf` (imported from `src/site/shared/living-chart/place-overlay-card.ts`) gives `settlement` for a town, `hamlet` for a hamlet, and null for Haki and Hauna.
   - **Stub:** commit 3's `plateTargetOf`, by `worldIdx` alone (Order of commits). Written at commit 4, red at the first hamlet's target.
   - **Mutations:** `sea` from `onRiver`; `hamletOf` reading a shifted index.
   - Owed.
4. **A1** (`test/site/hamlet-address.test.ts`, new): `A1 a hamlet is spelt one way in a link and on the Chart Table, and read back the same (Issue #1200)`. It imports the grammar from `src/site/explorer/address.ts`.
   - **Assertions, the link:**
     - `readHamletPlace` of `hamletPairs(p)` equals `p` for each of the four `sea` and `river` pairs;
     - `parseProspectAddress("#seed=42&hx=35&hy=19&sea=1")` reads `hamlet` `{ ix: 35, iy: 19, sea: true, river: false }` and `index` null;
     - `"#seed=42&hx=35&hy=19&sea=1&i=3"` reads the same hamlet and `index` null;
     - `#hx=-1&hy=19`, `#hx=35&hy=1.5` and `#hx=35` read `hamlet` null, and `#hx=35&hy=19&sea=yes` reads `sea` false;
     - `prospectTarget("#seed=42&style=antique", { kind: "hamlet", hamlet: P })` is `"/prospect/#seed=42&style=antique&hx=35&hy=19&sea=1"`, with `P` Poakoa's place by the sea;
     - `chartTarget` of that hash is `"/explorer/#seed=42&style=antique"`;
     - `ribbonTarget("#seed=42&hx=35&hy=19&sea=1&i=3", 3)` is `"/ribbon/#seed=42&a=3"`.
   - **Assertions, the table:**
     - `prospectItemFrom({ seed: 42, overrides: {}, style: "antique", index: null, hamlet: P, year: 1059, view: "rise" })` is an item with `index` null and `hamlet` `P`;
     - `emitTable` of it is `"k-p.seed-42.style-antique.hx-35.hy-19.sea-1.year-1059"`;
     - `parseTableValue` of that deep-equals `[item]`;
     - the same call with `index: 3` and with `hamlet: null, index: null` each gives null;
     - with `view: "above"` it gives an item whose `view` is `"rise"`;
     - the emitted value with `.hy-19` removed, with `sea-1` read `sea-yes`, and with `hx-35.hy-19.` removed each parse to `[]`;
     - with `.i-3` added after the style it parses to the hamlet item, `index` null;
     - with `.view-above` added before the year it parses to an item whose `view` is `"rise"`;
     - the same hamlet with and without `sea` emits two values;
     - `filingAt({ turning: false, sheet: { seed: 42, overrides: {}, style: "ink", presentYear: 1059 }, target: { kind: "hamlet", hamlet: P } })` files `index` null and `hamlet` `P`;
     - `thumbJobFor(item)` carries `hamlet` `P` and `index` null.

     Every value above was read off the measured prototype (`out/1200-dry-run/1200-pr2r1-a1-probe.ts`, its log beside it).
   - **Stub:** commit 3's grammar, readers, `prospectItemFrom`, targets, `filingAt` and `thumbJobFor` (Order of commits). Each assertion above is red against them. Written at commit 4, red at the first round trip with water.
   - **Mutations:**
     - `sea` read true at any value;
     - the table reader keeps `index` beside a hamlet;
     - the table reader keeps an item whose hamlet it cannot read;
     - `prospectItemFrom` accepts both set;
     - `thumbJobFor` drops `hamlet`;
     - the reader keeps a hamlet item's `view-above`;
     - `parseProspectAddress` keeps `i` beside a hamlet;
     - `chartTarget` keeps `hx`.
   - Owed.
5. **J1** (`test/site/prospect-job.test.ts`, new test): `J1 the prospect job draws a hamlet from its link as PR 1's plate, with its own note, no road and no view from above, and falls back to the capital where the lattice holds no hamlet (Issue #1200)`.
   - **Assertions on Poakoa's spec:** `prospectResultFor(world42, { index: null, hamlet: { ix: 35, iy: 19, sea: true, river: false }, dress: "antique", year: null, view: "above" })` gives:
     - `name` "Poakoa", `index` null, the `hamlet` echoed, `founded` 988, `roads` false and `view` "rise";
     - `epithet` "a fisher hamlet upon the Great Woaku";
     - `note` "A lantern in the last cottage is the only light on this shore.";
     - `svg` equal to `engravedHamletPlate(world42, hamletAt(world42, 35, 19)!, spec.hamlet, STYLES.antique, world42.title.year).svg`.
   - **Assertions on an empty spot:**
     - `hamletAt(world42, 0, 0)` is first asserted null;
     - with `{ index: 3, hamlet: { ix: 0, iy: 0, sea: false, river: false }, ... }` the result's `index` is the capital's, `hamlet` null, and `name` the capital's (the prototype read index 0, "Laukuwelua");
     - a town's spec (`index: 1, hamlet: null`) gives `hamlet` null.
   - **Stub:** commit 3's `prospectResultFor`, with no hamlet arm and today's fallback (Order of commits). Written at commit 6, red at Poakoa's name.
   - **Mutations:**
     - `roads` true;
     - the spec's view passed through;
     - the note taken from `world.settlements[0]`;
     - the fallback through `spec.index`, which draws town 3.
   - Owed.
6. **LP9** (`test/site/living-chart-no-bar-card-actions.test.ts`, new test): `LP9 a hamlet's card offers its plate and the filing press by its lattice spot and never the road, after a town's card too (Issue #1200)`.
   - **Fixture:** its own synthetic close-up, `insetOf(manifest)` with place 0 then given `hamlet: { ix: 35, iy: 19, sea: true, river: false }`. Hosts as the file's others: `prospectHref: (t) => prospectTarget("", t)`, `ribbonHref` and `layProspect: host.dep`.
   - **Assertions:** `show(1)` then `show(0)`:
     - the row is shown (`acts.style.display === ""`);
     - the prospect href is `/prospect/#hx=35&hy=19&sea=1`;
     - the road's `style.display === "none"`;
     - the press carries `data-hamlet="35.19"` and no `data-idx`;
     - its face is `lay 35.19`;
     - a click lays `{ kind: "hamlet", hamlet: { ix: 35, iy: 19, sea: true, river: false } }`;
     - `relabelLay()` keeps the href and the press.

     LP8 stands as it is, but for line 274 (Files).
   - **Stub:** commit 3's `paintActs`, `paintRoad`, `paintLay`, `paintRoads` and `makeLayPress` (Order of commits). Each assertion above is red against them. Written at commit 8, red at the row's display.
   - **Mutations:** `paintRoad`'s display set after its early return; `paintLay` leaves the stale `data-idx`; the press lays from `data-idx`.
   - Owed.
7. **RW1** (`test/site/prospect-note-lines.test.ts`, new test): `RW1 a hamlet's room says it is drawn from the hamlet's own ground, and its gloss holds for a hamlet two close-ups disagree about (Issue #1200)`.
   - **Assertions:**
     - `subLine({ title: "The Isle of Rahai", view: "rise", hamlet: { ix: 35, iy: 19, sea: true, river: false } })` is "The Isle of Rahai · drawn side-on from the hamlet's own ground";
     - the town's two cases are unchanged with `hamlet: null`;
     - `HAMLET_GLOSS` is exactly the sentence ruled in comment 7261688845.
   - **Stub:** commit 3's `subLine`, which ignores `hamlet` (Order of commits). Written at commit 10 with `HAMLET_DRAWN` and `HAMLET_GLOSS`, red at the hamlet's line.
   - **Mutation:** `HAMLET_DRAWN` used for every view.
   - Proved by the implementer at step 15 (a text guard).
8. **Z21d** (browser, rewritten in `e2e/suites/zoom/inset-cards.ts`, in the step `Z21c, Z21d` as today): `Z21d on a close-up, a town the main chart holds opens the main chart's own prospect, road and table press by its main-chart number, the road shown where the main chart's own road leaves it; a hamlet opens its own prospect and the press by its lattice spot and never the road; a farmstead or mill shows its card with no action row (Issue #403, Issue #1200)`.
   - **Ledger line** (`handbook/specs/check-placement.md`, the bullet opening "A browser check is written"): the worker's region job hands each hamlet its lattice spot through the real manifest. The real host spells it into the card's link and press, and the real cascade shows a hamlet's row and hides a farm's, on a real close-up. No unit test reaches the worker's arm or the cascade: LP9 holds the card on a shim, PM2 the manifest in Node.
   - **The read, `INSET_CARDS`:** today's, with imports and fields added.
     - It also imports `{ hamletCandidates, HAMLET_LATTICE_WORLD_CELLS }` from `/explorer/engine/society/hamlets.js`.
     - It reads the stamped window from the inset's `data-vellum-region-u0`, `-v0`, `-u1` and `-v1`.
     - It builds `spotOf`, which maps each candidate's name to `{ ix: Math.floor(c.u / stepU), iy: Math.floor(c.v / stepV) }`. The oracle reads the candidate's spot, never the code's `ix`.
     - Each row gains `hx` and `hy` (`param(prospect link, "hx")`, `"hy"`), `hamlet` (the press's `dataset.hamlet ?? null`), and `ex` and `ey` (the oracle's spot for a hamlet's name, else null).
     - The verbatim text is `READ` in `out/1200-dry-run/1200-z21d.ts` (the main checkout's copy), without its stage hook line.
     - `InsetCard` gains `hx: string | null; hy: string | null; hamlet: string | null; ex: number | null; ey: number | null`.
   - **The assertion**, with `towns` the rows whose tier is none of `hamlet`, `farmstead` and `mill`, `hamlets` those of tier `hamlet`, and `farms` those of `farmstead` or `mill`: `!!rows && rows.every((r) => r.tier !== null) && towns.length >= 1 && hamlets.length >= 1 && farms.length >= 1 && towns.some((r) => r.world !== r.at) && towns.every(<today's town clause>) && hamlets.every((r) => r.ex !== null && r.shown && !r.road && r.i === null && r.hx === String(r.ex) && r.hy === String(r.ey) && r.hamlet === `${r.ex}.${r.ey}` && r.lay === null) && farms.every((r) => !r.shown)`. Detail: `JSON.stringify({ towns, hamlets, farmsShown: farms.filter((r) => r.shown).map((r) => r.name) })`.
   - **The readings**, retaken by this planner on a quiet machine at 31e88209.
     - The probe is `out/1200-dry-run/1200-z21d.ts`, revision 1's, copied unchanged (`cp -p`) from the main checkout's `out/1200-dry-run/` into this planner's tree. Its logs below reach the main checkout's `out/1200-dry-run/` when the dispatcher retires this tree.
     - It ran from the tree root as `node out/1200-dry-run/1200-z21d.ts > out/1200-dry-run/1200-pr2r1-z21d.log 2> out/1200-dry-run/1200-pr2r1-z21d.err`.
     - The site was built by `npm run build` from 31e88209 with no source edited (exit 0, `out/1200-dry-run/build-pr2r1.log`).
     - It drives the built Explorer at `/explorer/#seed=42&style=antique` and enters `k` 32 at Z21c's target, Lamahai.
     - It waits for band 5 committed with one inset, window `{ u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 }`.
     - It runs the read with the change STAGED after each focus: a hamlet's row shown through style, its prospect link written with `hx`, `hy` and its close-up's water, the press's `data-idx` removed and `data-hamlet` written, the road hidden.
     - The instances:
       - 1 town (Lamahai, close-up place 0, world 6);
       - 1 hamlet (Kaki, close-up place 1, `hamlet:35,33`, inland);
       - 10 farmsteads and mills (Haki, Hauna, Noa, Woalopua, Roa, Pailua, Taikailua, Kan, Mokilua, Mawailua).

       The tiers read `town, hamlet, farmstead, mill`.
     - Console errors and 4xx: none.

     | arm | verdict | what it read |
     |---|---|---|
     | **Fixture** (the row as planned) | PASSES | The one hamlet, so the one nearest failing: Kaki `shown` true (row 212.5 px wide), `hx` "35", `hy` "33", press `data-hamlet` "35.33", `road` false, `i` null, `lay` null, against the oracle's `ex` 35 and `ey` 33. The town reads as Issue #403's clause; 0 of 10 farms shown. |
     | **Today's build, nothing staged** (`none`) | FAILS | Kaki `shown` false and `hx` null. Commit 8's build keeps every card body at main's, so it reads the same and reds on `shown` false. Its hidden row still holds Lamahai's `i` "6", `a` "6" and `lay` "6". |
     | **Mutation, the spot written wrong** (`m-off-spot`) | FAILS | Kaki `hx` "36" and `data-hamlet` "36.33", against `ex` 35. |
     | **Mutation, a town's road left on the hamlet's card** (`m-stale-road`) | FAILS | Kaki `road` true. |
     | **Mutation, the row shown for every small place** (`m-farms-shown`) | FAILS | 10 of 10 farms shown, rows 212.5 to 268.8 px wide. Every one is equally far from passing; Haki is first. |

     The log is byte-identical to the PR 2 plan's readings at 94c659ee (`cmp out/1200-dry-run/1200-pr2r1-z21d.log` against the main checkout's `out/1200-dry-run/1200-r2-z21d.log` printed nothing). No reading was UNVERIFIABLE.
   - **What the step holds and costs.** The step `Z21c, Z21d` holds Z21c's five claims and Z21d's three. It is not thin, so it cannot be found too slow. One reading of its seconds from the pull request's CI run is owed beside main's, with no bound (`handbook/specs/settle-doctrine.md`, "What a step holds", "Who finds a slow step").

## Order of commits

Subjects start `#1200`. Each red commit is pushed red and followed by its green. The build resumes on `feat/1200-hamlet-way-in` as it stands at 05b319c8, with no history rewritten:
- commit 1 (de72731b) and commit 2 (a65524d0) stand;
- the WIP commit 05b319c8 holds the start of commit 3: `PlaceMark.hamlet`, `hamletOf`, `PlateTarget` and the stubbed `plateTargetOf`.

**The whole type change lands in commit 3, and it changes no behavior.** Every interface, signature and call site Files names takes its final shape there, so every later commit compiles and changes only bodies. Every hamlet branch keeps main's behavior until the green commit that its red test precedes.

Each body below is stubbed at commit 3, with the right shape and the wrong behavior. Each stub reads its parameters, since the lint refuses an unused one (measured: `@typescript-eslint/no-unused-vars` on a stub that returns null). An import lands in the commit that first uses it, for the same reason.

| symbol | body at commit 3 | final body (Files), at |
|---|---|---|
| `readHamletPlace` | reads the spot and never the water: `ix === null \|\| iy === null ? null : { ix, iy, sea: false, river: false }` | commit 5 |
| `hamletPairs` | spells the spot and never the water: `[["hx", String(p.ix)], ["hy", String(p.iy)]]` | commit 5 |
| `HAMLET_KEYS` | absent | commit 5 |
| `readItem`'s `p` arm | today's, its item carrying `hamlet: null`: `return { kind: "prospect", ...world, style, index: index ?? null, hamlet: null, year: year ?? null, view };` | commit 5 |
| `dressFields` | today's: no hamlet field | commit 5 |
| `prospectItemFrom` | today's checks, refusing a null index: `if (c.index === null \|\| !Number.isInteger(c.index) \|\| c.index < 0) return null;`; the item carries `hamlet: c.hamlet` and `view: c.view` | commit 5 |
| `parseProspectAddress` | `index: seedFromHash(p.get("i"))` as today, and `hamlet: readHamletPlace((k) => p.get(k))` | commit 5 |
| `chartTarget`, `ribbonTarget` | today's: they keep the hamlet keys | commit 5 |
| `filingAt` | `index` from a settlement target, else null; `hamlet: null` | commit 5 |
| `thumbJobFor` | `hamlet: null` | commit 5 |
| `plateTargetOf` | `worldIdx` alone, as at 05b319c8, moved to `place-overlay-card.ts`: `return mark.worldIdx === null ? null : { kind: "settlement", index: mark.worldIdx };` | commit 5 |
| `prospectResultFor` | today's body, its result carrying `hamlet: null` and its note `settlementNote(world, s)`: no hamlet arm, and `resolveProspectIndex(world, spec.index)` as today | commit 7 |
| `paintActs`, `paintRoad` | today's: `place.worldIdx === null` hides the row, and the road's display is set after the early return | commit 9 |
| `paintLay` | returns early unless `target?.kind === "settlement"`, then writes `data-idx` as today | commit 9 |
| `paintRoads` | sets the prospect link's href only where `target?.kind === "settlement"` | commit 9 |
| `makeLayPress` | lays `current()` only where its `kind` is `"settlement"` | commit 9 |
| `subLine` | takes the four-key `Pick` and ignores `hamlet` | commit 11 |

Every other body Files gives is final at commit 3. That covers:
- `prospectTarget`, whose hamlet keys come from the stubbed `hamletPairs`;
- `cardActs`'s `current`, `showPlaceCard`'s and `relabelLay`'s `plateTargetOf(place)`;
- the explorer's host;
- the Reading Room's job;
- the room's job, `filedItem`, `last`, `writeRoads` and the ribbon's two guards.

Measured: this state, applied to a scratch copy of 31e88209 with the branch's three commits, passed `npm run check` (`out/1200-dry-run/1200-pr2r1-c3-tsc.log`) and ESLint over its 38 files (`out/1200-dry-run/1200-pr2r1-c3-lint.log`). Its full unit run, `npm test -- --test-concurrency=4 --test-reporter=dot`, exited 0 with no test red (`out/1200-dry-run/1200-pr2r1-c3-unit-full.log`). The state itself is `out/1200-dry-run/1200-pr2r1-c3.diff`, a record and not a patch.

0. `git merge origin/main`, the merge commit git writes (workflow step 10, never a rebase). No file in common with 31e88209's changes.
3. `#1200 A hamlet's way in, revision 1: the plan, and a hamlet in every shape that names a plate`:
   - the archived revision, `handbook/plans/1200/1200/1200-pr2-r1-plan.md`;
   - HK1's lint fix;
   - every edit Files names under `src/`, in the stubbed bodies above. `HAMLET_DRAWN`, `HAMLET_GLOSS`, `RoomFurniture.gloss`, the room's where-line and its view switch wait for commits 10 and 11;
   - every edit Files names under `test/` and `test-support/` for the type change (the list headed "Test files touched for the type change", and `test/site/contents-row.test.ts`).

   Green: `npm run check`, `npm run lint`, `npm run format:check` and `npm test`. It is a refactor. No expected value changes but these: the added `hamlet: null` keys (`test/site/prospect-address.test.ts` among them); the settlement-target arguments in `test/explorer/address.test.ts`, `test/site/chart-drawer.test.ts` and `test/site/prospect-view.test.ts`; and LP4's and LP8's `laid`.
4. `#1200 A hamlet's manifest and its link, red`. PM2 and A1. Red: PM2 at its first hamlet's target, A1 at its first round trip with water.
5. `#1200 A hamlet's manifest and its link`. Every body the stub table marks commit 5. Green.
6. `#1200 A hamlet's job, red`. J1. Red at Poakoa's name.
7. `#1200 The prospect job draws a hamlet from its link`. `prospectResultFor` final: the hamlet arm, and the fallback through `spec.hamlet === null ? spec.index : null`. Green.
8. `#1200 A hamlet's card, red`. LP9, Z21d's rewrite and W1's rows.
   - Red: LP9 at the row's display, with W1 and W2 green.
   - After `npm run build`, `VELLUM_E2E_SUITES=zoom npm run test:e2e` reds Z21d alone, on Kaki's row hidden.
9. `#1200 A hamlet's card offers its plate and the press, never the road`. Every body the stub table marks commit 9. Green, and the zoom suite green.
10. `#1200 The Prospect room takes a hamlet, red`. RW1, with `HAMLET_DRAWN` and `HAMLET_GLOSS` added to `src/site/prospect/note-lines.ts`. Red: RW1 at the hamlet's `subLine`.
11. `#1200 The Prospect room takes a hamlet`. Green. It holds:
    - `subLine` final;
    - `RoomFurniture.gloss` and `writeNote`'s gloss line;
    - the room's `gloss` furniture and its where-line before the first plate;
    - its view switch hidden for a hamlet.
12. `#1200 The doctrine: a hamlet is named by its lattice spot`. The three spec edits.

Every commit from 3 on passes `npm run check` and `npm run lint`.

## Rosters and doctrine

- **`handbook/specs/explorer-doctrine.md`**, the bullet opening at line 496.
  - The old sentence, wrapped over lines 502 to 505: "A hamlet, farmstead or mill has no world index, and its card hides the action row through style (`paintActs` in `src/site/shared/living-chart/place-overlay-card.ts`), never the `hidden` attribute, which the row's own `display` makes inert."
  - It becomes: "A hamlet has no world index: its card names it by its fixed lattice spot and the water its close-up drew beside it (`hamlet` on a `PlaceMark` in `src/render/place-manifest.ts`, `plateTargetOf` in `src/site/shared/living-chart/place-overlay-card.ts`), and offers the way in to its prospect and the filing press, never the road, since no road departs from one (Issue #1200). A farmstead or a mill names neither, and its card hides the action row through style (`paintActs` in `src/site/shared/living-chart/place-overlay-card.ts`), never the `hidden` attribute, which the row's own `display` makes inert."
  - Wrapped by hand at the file's width.
- **`handbook/specs/region-and-voyage.md`**, the hamlet bullet. After "append them after the projected settlements so seats and roads stay valid." (wrapped over lines 98 and 99), insert: "A hamlet's lattice spot rides the region carry beside `parentIdx` (`hamletKeys`, `generateRegionWorld` in `src/world/region.ts`), never a settlement, and names it in a link: its plate is drawn from the main chart around that spot, with the water the close-up the reader came from drew beside it (`buildHamletInput` in `src/prospect/input.ts`, Issue #1200)." Wrapped by hand at the file's width.
- **`handbook/specs/ui-design.md`**, line 226. After "the room folio keeps its one control, the year.", insert: "A hamlet is drawn from the rise alone (Issue #793 comment 7179424246, ruling 2), so its room hides the pair through style, as it hides the road (Issue #1200)."
- **Rosters:** none.
  - No new page, sheet, bundle, suite, lane, `E2E_SKIPS` entry or `MEASURED_SECONDS` value.
  - `e2e/suites/zoom/inset-cards.ts` is a part file.
  - The new unit file joins `UNIT_SECONDS` only once CI measures one at 5 s or more.
  - No `SOURCE_READS` entry: A1 imports modules and reads no file.
- **What moves:** no world sheet, close-up sheet, committed chart, `src/static/og.png`, golden checksum (`1792806240`) or plate pin. No regen is owed.

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`; `npm test` (then `npm run astro:generate`), at commit 3 and at the last commit.
- **Nothing drawn moves:**
  - The branch's three commits already move nothing drawn. Measured by this planner:
    - `node out/1200-dry-run/1200-sheets.ts <abs out dir>` and `node out/1200-dry-run/1200-r2-towns.ts <abs out dir>` were run at clean 31e88209, then with the branch's three commits applied;
    - each run printed `sheets 108, small places on the close-ups 248` and `plates 312, refused 0`;
    - `diff -rq` of the two sheet folders and of the two plate folders printed nothing (`out/1200-dry-run/1200-pr2r1-sheets-diff.log` and `-towns-diff.log`, both empty).
  - So the implementer's baseline is the merge commit (step 0). There, `node out/1200-dry-run/1200-sheets.ts <tree>/out/1200-sheets-before`; after the last commit, the same into `<tree>/out/1200-sheets-after`. Copy both probes from the main checkout's `out/1200-dry-run/`. Each prints `sheets 108, small places on the close-ups 248`, and `diff -rq` prints nothing.
  - The same before and after with `out/1200-dry-run/1200-r2-towns.ts`, which prints `plates 312, refused 0`, with `diff -rq` printing nothing.
  - `node --test test/world/golden-seed42.test.ts test/site/hero-charts.test.ts` green, and `git diff --stat origin/main -- src/static/` empty.
- `npm run build`, then one at a time and never the full lanes: `VELLUM_E2E_SUITES=zoom npm run test:e2e`, `VELLUM_E2E_SUITES=cards npm run test:e2e`, `VELLUM_E2E_SUITES=prospect npm run test:e2e`, `VELLUM_E2E_SUITES=chart-drawer npm run test:e2e`.
- The step `Z21c, Z21d`'s seconds from the pull request's CI run, beside main's.
- **Prover ledger rows for Z21d** on the proof runner (step 11, selection `zoom`, `Z21d` named):
  - `paintActs` on `worldIdx` alone;
  - `paintRoad`'s display set after its early return;
  - `prospectTarget` writing `hx` from the hamlet's `iy`.
- **`vellum-plate-reader` at step 11,** at 1280 by 800 and at the 1024 by 768 desk frame (comment 7262426615). It reads:
  - Kaki's, Poakoa's by the sea and Raukona's plates in the room;
  - the folio's second line and the gloss for a hamlet;
  - no view switch and no road;
  - a hamlet's card with its row, and a farm's without.

## Calls made

The implementer copies these into its step 12 comment. Revision 1 of the whole issue (`1200-r1-plan.md`) made calls 1, 3, 4, 6, 7, 8, 9, 10, 11, 13, 14 and 16. They stand as written there and are copied with their rules:
- the keys `hx` and `hy`;
- the carry, not `NamedSettlement`;
- the keyed sibling;
- one `PlateTarget`;
- no road;
- rise only;
- the water unclamped;
- the four keys;
- `hx` beats `i`, and the capital fallback;
- no hamlet plate in the bound atlas or the Reading Room;
- hidden through style;
- the tie is the link's.

Revision 1's calls 2, 5 and 12 are PR 1's. The PR 2 plan's calls stand:

17. **For a hamlet, the room's gloss reads "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer."** Every town's gloss is unchanged. Ruled: "Use that wording" (comment 7261688845).
18. **The slip's where-line reads the hamlet's line from the first frame, before the plate arrives.** Rule: ruling 3's line, and a room whose own first words would otherwise call a hamlet a town.
19. **The room's view switch is hidden for a hamlet, and `handbook/specs/ui-design.md` says so.** Rule: revision 1's call 8, and doctrine moves with the code (workflow step 8).
20. **The plate reader reads the 1024 by 768 desk frame for the phone.** Ruled with the deferral (comment 7262426615).

New in this revision:

21. **`hamlet` is a required `HamletPlace | null` on every shape that carries a plate's subject.** That is `PlaceMark`, `ProspectSpec`, `ProspectJob`, `ProspectPlateResult`, `ProspectItem`, `prospectItemFrom`'s argument, `ProspectAddress` and the room's state. "Exactly one of `index` and `hamlet`" is held at runtime by `prospectItemFrom`, the two readers and the job, and pinned by A1 and J1.
    - Rule: `handbook/specs/check-placement.md`, The type checker: "Make a wrong state unrepresentable before testing that it does not occur ... a field that cannot be absent". A site that builds or forwards a subject without its hamlet is refused everywhere at once.
    - Optional was measured to fail open: TS8's cast literal reaches `dressFields` with the key absent and throws.
    - The full union is rejected in The design, for its size and because TypeScript cannot correlate two separately typed fields.
    - Cost, measured: the test sites Files lists, each a mechanical `hamlet: null` or a `{ kind: "settlement", index }`.
22. **`readHamletPlace`, `hamletPairs` and `HAMLET_KEYS` live in `src/site/explorer/address.ts`.** Rule: no import cycle. `src/site/shared/address-grammar.ts` imports `seedFromHash` from that file, and `prospectTarget`, which needs `hamletPairs`, lives there. The grammar sits beside the `seedFromHash` it reads, which every reader already imports.
23. **The test hosts spell their links with the real `prospectTarget`, not a `targetPairs` helper.** Rule: one spelling of the link, the reason `prospectItemFrom`'s own doc comment gives for one builder (Issue #522). A helper in `test-support/` would be a second spelling, which the copy hunt reads as a copy.
24. **`layHost` records the targets it is handed, so LP4 and LP8 assert targets.** Rule: the press now lays a `PlateTarget`, and a fixture that turned a hamlet into a number would hide what was laid.
25. **The Chart Table reader drops an item whose hamlet fields it cannot read, and the link reads them as no hamlet.** An unreadable item is a lone `hx`, a `hy` that is not a whole number, a `sea` or `river` stated at other than `1`, or a `sea` with no spot. Rule: each reader follows its own grammar.
    - The table's is the line at `type Field<T>` in `src/site/shared/table-address.ts`: "null = stated and unreadable, which drops the whole ITEM rather than quietly drafting a different world".
    - The link's is design item 3 as the PR 2 plan gave it: an unreadable `i` in a link draws the capital.
26. **A hamlet's table item and `prospectItemFrom`'s item are always from the rise, and a hamlet link's `view=above` is ignored.** Rule: one plate is one sheet (Issue #522). The job draws a hamlet from the rise whatever the view (revision 1's call 8), so a `view-above` item would be a second sheet of the same plate.
27. **An empty lattice spot draws the capital whatever `index` the spec carries, and a link naming a hamlet reads `index` null.** Rule: design item 3's "falls back to the capital". With the address nulling `index`, the job and every link agree, where falling back through `spec.index` would draw a town the link never named.
28. **The room finds its gloss as `#note .era-gloss`, and the page gains no id.** Rule: the way `noteWhere` is found two lines above it, and touch only what the change needs. An id would change the slip body's pinned children in `test-support/built-reads/prospect-ribbon.ts` and red `test/site/built-pages.test.ts`.
29. **HK1's `keys[i]!` becomes `keys[i] ?? null` in this revision's first commit.** Rule: it is a defect in the build's own code, which the lint refuses (`no-unnecessary-condition`). It is written into the plan so the builder fixes it rather than meets it, and no assertion changes.
30. **The build resumes on `feat/1200-hamlet-way-in` and merges `origin/main` first.** Rule: workflow step 8 (a revision of a plan already on the pushed branch is committed beside it) and step 10 (merge, never rebase).
31. **`plateTargetOf` lives in `src/site/shared/living-chart/place-overlay-card.ts`, and the `PlateTarget` type stays in `src/render/place-manifest.ts`.** Rule: `BACKUP_COPY` in `test/site/app-bundles.test.ts` (Issue #809) lists `src/render/place-manifest.ts` as part of the engine's backup copy, which no page loads when it opens. A type import is erased and loads nothing. The card is the one page-side caller, and PM2 reaches it there from Node, as the LP suites already import `PROSPECT_ON_CARD` from it.

## Stop conditions

Hand back, with the command and what it printed, when:

- **The branch is not where this plan says:** `git ls-remote origin refs/heads/feat/1200-hamlet-way-in` prints a head other than 05b319c8, or the merge of `origin/main` conflicts.
- **A call site or symbol is not where this plan says:**
  - a `prospectHref` host exists beyond those listed (`git grep -n prospectHref -- test test-support src`);
  - a `filingAt`, `prospectTarget` (from `src/site/explorer/address.ts`), `prospectItemFrom`, `prospectResultFor` or `subLine` call exists beyond those listed (`git grep -n` for each, under `test`, `test-support`, `e2e` and `src`);
  - a symbol this plan names is not in the file it names (`git grep -n <symbol> -- <file>`). A line number that has only shifted is read by its symbol and is not a stop.
- **`npm run check` refuses a file this plan does not name**, at any commit from 3 on.
- **Any unit test reds at commit 3**, which changes no behavior. That includes `test/site/app-bundles.test.ts` naming a module the change made a page load when it opens. So does a red, at any later commit, in a unit test this plan does not name.
- **Something drawn moves:** either sheet run prints other than `sheets 108, small places on the close-ups 248`, or `diff -rq` of the two sheet folders prints anything, or the towns diff prints anything.
- **A fixture reads otherwise:**
  - `LAMAHAI5` lacks a hamlet, a farmstead or a mill;
  - Poakoa is not `hamlet:35,19`, inland on `POAKOA_W` and by the sea on `POAKOA_E`;
  - `hamletAt(world42, 0, 0)` is not null;
  - J1's Poakoa epithet or note, or A1's emitted value, reads otherwise than above.
- **`src/site/explorer/app.ts` or `src/site/shared/living-chart/place-overlay.ts` passes 400 lines** under the lint's count.
- **The browser runs go otherwise:**
  - Z21d's first run at commit 9 reads otherwise than the fixture reading above, or commit 8's run does not red it;
  - another check opening a card on a close-up reds at commit 9;
  - W1 or W2 reds at commit 8;
  - a suite named in Evidence reds on a check that reads the room's or the drawer's state.
- **`vellum-plate-reader` finds a look problem,** a decision for the planner and Alex: a hamlet's card clipped, its row unreachable, the room's switch shown for a hamlet, or the folio's line or the gloss wrapping past its frame.
