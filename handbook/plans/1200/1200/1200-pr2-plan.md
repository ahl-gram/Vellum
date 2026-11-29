# Issue #1200 plan, pull request 2 of 2: a close-up's hamlet opens its plate

**The second pull request of Issue #1200.** It is revision 1's contract half (`1200-r1-plan.md`, archived on the issue as comment 7260549899): the region carry's lattice keys, the manifest, the link, the card, the job, the Chart Table and the Prospect room. Against revision 1 it changes the following:

- PR 1 (`1200-plan.md`, revision 2) already carries the plate engine's half: `hamletAt`, `HamletPlace`, the subject union, `buildHamletInput`, `hamletSurroundings`, `engravedHamletPlate`, picture B, the epithets and the note lists. This pull request calls them and builds none of them.
- It adds the round's room-side words (ruling 3's line under the title, and the room's gloss).
- It folds in recon's STALE rows at 94c659ee.
- It carries Z21d's two readings retaken on a build of 94c659ee.

**It is built only after PR 1 has merged**, from `origin/main` as it then stands (Stop conditions).

**Planned at**: `origin/main` 94c659eee364e39dbca81b1e48db0f4a0d065257 (`git fetch origin main`, 2026-11-29). Issue #1200 read with `npm run --silent issue -- 1200`: 4 comments shown, 0 withheld.

**Rulings**:
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7260365216: Q1 "Hamlets only"; Q2 "Its fixed spot"; Q3, the water the close-up drew, the tie broken by "The close-up you came from"; Q4 "Design round first".
- https://github.com/ahl-gram/Vellum/issues/1200#issuecomment-7261188158: ruling 3's "the line under the title reads 'drawn side-on from the hamlet's own ground'" lands here.

**Open decisions**: none.

## What recon and the probes found

Recon at 94c659ee found these STALE rows in revision 1, each folded into Files below:
- **Missing from revision 1's file list:** `test-support/living-chart-hosts.ts`, whose `barlessHost` types `prospectHref` and `layProspect` by index (lines 200 to 202). It is now on the list.
- **Seven hosts, not one:** `test/site/living-chart-no-bar-card-actions.test.ts` builds hosts at lines 21, 52, 90, 119, 137, 216 and 246.
- **Moved lines:**
  - `test/site/primer-hand-in-place.test.ts`'s host is at line 216;
  - `test/site/prospect-job.test.ts`'s job literal is `const PROSPECT: ProspectJob` at line 171.
- **The inline prospect job moved:** it is now `inlinePlate` in `src/site/explorer/inline-jobs.ts` (#809). It spreads `prospectResultFor(world, msg)`, as `worker.ts` does, so neither file is edited.
- **Ids not unique:** revision 1's `H1` and `H2` names exist in `test/site/place-card-hold.test.ts`, so here they are `HK1` and `HK2`.

Every other row of revision 1 is CURRENT. That covers its paths, its line counts and the doctrine sentences it rewrites (`handbook/specs/explorer-doctrine.md` line 496, `handbook/specs/region-and-voyage.md` line 98). The keys `hx`, `hy`, `sea` and `river` are still free in the hash.

The Z21d readings were retaken on this planner's `npm run build` of 94c659ee (`out/1200-dry-run/build-r2.log`), on a quiet machine (Tests, 8).

## Specs

On top of the reading `CLAUDE.md`'s table owes for the work:

- `handbook/specs/region-and-voyage.md`, "Region worlds and level of detail": the hamlet bullet, and "A region-only change leaves the world sheets byte-identical".
- `handbook/specs/explorer-doctrine.md`:
  - "Overlay lifecycle", the bullet "A card action names the place's WORLD settlement, never its place in the manifest" (rewritten below);
  - "The engine boundary and the host contract".
- `handbook/specs/engine-invariants.md`: "Engine outputs a consuming surface must respect", and "Measuring a world in a script".
- `handbook/specs/rulebook.md`: "Golden and committed-chart discipline".
- `handbook/specs/check-placement.md`:
  - "The type checker";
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

1. **The carry.** The region carry gains `hamletKeys`, one entry per region settlement. It is the lattice spot for a hamlet and null for a town, a farmstead or a mill, in the same order as `settlements` (`regionPeople`).
2. **The manifest.** A close-up's `PlaceMark` gains `hamlet: HamletPlace | null`: the spot, with the close-up's own `harbor` and `onRiver` as `sea` and `river`. `plateTargetOf(mark)` names the plate a card opens: the main chart's settlement where `worldIdx` is set, else the hamlet, else nothing.
3. **The link.** `hx`, `hy`, then `sea=1` and `river=1` where true, in the hash and on the Chart Table alike. Where a link carries both, `hx` and `hy` beat an `i`. A spot the lattice does not hold falls back to the capital, as an unreadable `i` does.
4. **The job.** A hamlet spec draws `engravedHamletPlate`, from the rise whatever the spec's view, with `roads` false and `index` null. Its note is the lore writer's for `hamletSiteOf`'s site, which PR 1's hamlet branch answers.
5. **The card.** A hamlet's card shows the action row, with "View the prospect" and the filing press, never "Take the road". A farmstead's or a mill's card hides the row, as today.
6. **The Chart Table and the Prospect room** take the same identity and water. A filed hamlet is one sheet per (hamlet, water, year, dress). For a hamlet the room does four things:
   - it hides its view switch and its road;
   - its folio's second line reads "drawn side-on from the hamlet's own ground", as does the slip's where-line before the first plate;
   - its gloss reads true of a hamlet two close-ups disagree about (Calls made, 17).

### Alternatives rejected

Revision 1's stand, each with its reason there:

- naming a hamlet by window and region index, and drawing it from the close-up's ground (both Q2 (b));
- naming it by name (698 keys, 677 names);
- reading the water from the main chart (Q3 (b));
- a tier key for farmsteads and mills;
- the key on `NamedSettlement`;
- changing `placeHamlets`'s signature;
- a sentinel world index;
- two host functions;
- clamping the water by the main chart's 8-neighbour test.

New here:
- **Rewording the gloss for every place:** it would change every town's room, which nothing ruled.
- **Leaving the gloss for a hamlet as it stands:** it is untrue of Poakoa, which presses two plates.

## Files

Every path from the repo root; line counts by `wc -l` at 94c659ee, before PR 1, which edits none of these files except `src/society/hamlets.ts`. That file's line numbers are read after PR 1 merges.

**`src/society/hamlets.ts`**: new `export function placeHamletsKeyed(world: World, window: UvWindow, land: { readonly elev: Field; readonly seaLevel: number; readonly riverCells: Uint8Array }): ReadonlyArray<{ readonly settlement: NamedSettlement; readonly ix: number; readonly iy: number }>`. Its body is today's `placeHamlets` body, pushing `{ settlement, ix: c.ix, iy: c.iy }`. `placeHamlets` becomes `placeHamletsKeyed(world, window, land).map((p) => p.settlement)`, its signature unchanged.

**`src/world/types.ts`**: in the `region?:` block, after `readonly parentIdx: ReadonlyArray<number | null>;` (line 88), add `readonly hamletKeys: ReadonlyArray<HamletKey | null>;`, the type imported from `src/society/hamlets.ts`.

**`src/world/region.ts`** (356 lines, about 360):
- `regionPeople` calls `placeHamletsKeyed` (line 285) and builds `peopled` from its `settlement`s and the farms as today.
- It returns `hamletKeys = [...settlements.map(() => null), ...hamlets.map(({ ix, iy }) => ({ ix, iy })), ...farms.map(() => null)]` beside `parentIdx`.
- `regionCarry` takes it as a sixth parameter and stores it after `parentIdx`.

**`src/render/place-manifest.ts`** (78 lines, about 100):
- `PlaceMark` gains `readonly hamlet: HamletPlace | null;` after `worldIdx`.
- `buildPlaceManifest` sets `hamlet: hamletOf(world, idx)`. `hamletOf` is module-local: the carry's `hamletKeys[idx]`, else null; for a key, `{ ix, iy, sea: s.harbor, river: s.onRiver }`.
- `export type PlateTarget = { readonly kind: "settlement"; readonly index: number } | { readonly kind: "hamlet"; readonly hamlet: HamletPlace };`
- `export function plateTargetOf(mark: Readonly<PlaceMark>): PlateTarget | null`: `worldIdx` first, then `hamlet`, else null.

**`src/site/explorer/prospect-job.ts`** (83 lines, about 110):
- `ProspectSpec` gains `readonly hamlet: HamletPlace | null`.
- `ProspectPlateResult.index` becomes `number | null`, and the result gains `readonly hamlet: HamletPlace | null`.
- The module-local `settlementNote` takes `(world: World, s: NamedSettlement)`. The town path passes `world.settlements[index]!`.
- `prospectResultFor`: where `spec.hamlet` is set and `c = hamletAt(world, spec.hamlet.ix, spec.hamlet.iy)` is not null, it returns:
  - `svg` from `engravedHamletPlate(world, c, spec.hamlet, STYLES[spec.dress], year)`;
  - `name: c.name`, `index: null`, `hamlet: spec.hamlet`, `year`, `presentYear`, `title`;
  - `era`, `epithet` and `key` from the plate;
  - `founded: c.founded`;
  - `note: settlementNote(world, hamletSiteOf(world, c, spec.hamlet))`;
  - `roads: false`, `view: "rise"`.

  Otherwise it takes today's path with `hamlet: null`.

**`src/site/explorer/worker-client.ts`**: `ProspectJob` (line 47) gains `readonly hamlet: HamletPlace | null`. `src/site/explorer/worker.ts` and `src/site/explorer/inline-jobs.ts`: none.

**`src/site/shared/address-grammar.ts`** (112 lines, about 130):
- `export function readHamletPlace(get: (key: string) => string | null | undefined): HamletPlace | null`: `hx` and `hy` read by `seedFromHash`, null where either is absent or unreadable; `sea` and `river` true only at `"1"`.
- `export function hamletPairs(p: HamletPlace): ReadonlyArray<readonly [string, string]>`: `hx`, `hy`, then `["sea", "1"]` and `["river", "1"]` where true.
- `export const HAMLET_KEYS = /^(hx|hy|sea|river)(=|$)/;`

**`src/site/prospect/address.ts`** (48 lines): `ProspectAddress` gains `hamlet: HamletPlace | null` (`readHamletPlace((k) => p.get(k))`). `chartTarget` and `ribbonTarget` also drop the keys `HAMLET_KEYS` matches.

**`src/site/explorer/address.ts`**: `prospectTarget(hash: string, target: PlateTarget): string`: `i=<index>` for a settlement, `hamletPairs` joined `k=v` by `&` for a hamlet.

**`src/site/shared/table-address.ts`** (333 lines, about 345):
- `ProspectItem` gains `readonly hamlet: HamletPlace | null`.
- The `p` arm of the reader reads it with `readHamletPlace((k) => fields.get(k))`, and where it is set sets `index` null.
- `dressFields` emits `hamletPairs` joined by `PAIR` after `i`.
- `prospectItemFrom` takes `hamlet: HamletPlace | null` and returns an item only where exactly one of `index` and `hamlet` is set.

**`src/site/explorer/chart-drawer.ts`**: `filingAt` takes `target: PlateTarget` in place of `index` and passes `index` or `hamlet`. `thumbJobFor` passes `hamlet: item.hamlet`.

**`src/site/shared/living-chart/place-overlay.ts`** (373 lines, about 378), **`place-overlay-card.ts`** (135 lines, about 140) and **`index.ts`** (line 43):
- `LayProspectHost` becomes `{ state: (target: PlateTarget) => { label: string; refuses: boolean }; lay: (target: PlateTarget) => void }`. `PlaceOverlayDeps.prospectHref` (place-overlay.ts line 67) and the host type in `index.ts` become `(target: PlateTarget) => string`.
- `makeLayPress(host, current: () => PlateTarget | null)`: the click lays `current()` where it is not null. `cardActs` passes the overlay's current target.
- `paintActs` hides the row where `plateTargetOf(place)` is null.
- `paintRoad` sets `pillEl.style.display` to `""` only where `place.roads && place.worldIdx !== null`, BEFORE its early return.
- `paintLay(target: PlateTarget | null)` writes `data-idx` for a settlement and `data-hamlet` (`<ix>.<iy>`) for a hamlet, deleting the other.
- `paintRoads` sets the prospect link's href from `plateTargetOf(place)` (line 157). `showPlaceCard` and `relabelLay` paint by `plateTargetOf(place)`.

**`src/site/explorer/app.ts`** (436 lines; the lint's count under 400; no line added): `prospectAt` takes a `PlateTarget`; `prospectHref: (t) => prospectTarget(location.hash, t)` (line 105); the `layProspect` host's two functions take `t`.

**`src/site/reading-room/app.ts`** (line 270): the job gains `hamlet: null`.

**`src/site/prospect/note-lines.ts`** (30 lines, about 36):
- `export const HAMLET_DRAWN = "drawn side-on from the hamlet's own ground";` (ruling 3).
- `export const HAMLET_GLOSS = "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer.";`
- `subLine` takes `Pick<Facts, "title" | "formerName" | "view" | "hamlet">`. Where there is no former name it writes `` `${r.title} · ${r.hamlet === null ? DRAWN[r.view] : HAMLET_DRAWN}` ``.

**`src/site/prospect/seats.ts`** (69 lines): `RoomFurniture` gains `readonly gloss: HTMLElement;`. `writeNote` ends with `if (res.hamlet !== null) roomEls.gloss.textContent = HAMLET_GLOSS;`.

**`src/pages/prospect/index.astro`** (line 55): the `<p class="era-gloss">` gains `id="pp-gloss"`. Its text and the slip's `where=` (line 46) are unchanged.

**`src/site/prospect/app.ts`** (247 lines, about 258):
- `furniture` gains `gloss: $("pp-gloss")`.
- Right after `const addr = parseProspectAddress(location.hash);`, it adds `if (addr.hamlet !== null) furniture.noteWhere.textContent = HAMLET_DRAWN;`.
- The job sends `hamlet: addr.hamlet`.
- `last` carries `index: number | null` and `hamlet`; `filedItem` passes `index: last.index, hamlet: last.hamlet`.
- The three `ribbonTarget` calls (the press's click handler, line 149; the `pageshow` handler, line 161; `writeRoads`, line 167) set the ribbon's href only where the index is not null.
- The view switch (`#pp-view`) is hidden through `style.display` where `res.hamlet !== null`.
- `window.__vellumProspectState`'s type gains `hamlet`.
- Its e2e readers (`e2e/suites/chart-drawer/homes.ts`, `prospect.ts` and `reads.ts`, `e2e/suites/prospect/kit.ts` and `room.ts`, `e2e/suites/writing-room/carry.ts`, `e2e/support/primer-rooms.ts`) read towns' plates only and are not edited.

**Test files touched for the type change**:
- **`test-support/living-chart-hosts.ts`:**
  - `barlessHost`'s `prospectHref?: (target: PlateTarget) => string` and its `layProspect` on `PlateTarget` (lines 200 to 202);
  - new `export const targetPairs = (t: PlateTarget): string => t.kind === "settlement" ? `i=${t.index}` : `hx=${t.hamlet.ix}&hy=${t.hamlet.iy}`;`.
- **Hosts:**
  - In `test/site/living-chart-no-bar-card-actions.test.ts`, the 7 hosts (lines 21, 52, 90, 119, 137 and 246) become `(t) => `/prospect/#${targetPairs(t)}``, and line 216 becomes `(t) => `/prospect/#table=${table}&${targetPairs(t)}``. LP1 to LP8's expectations are unchanged.
  - `test/site/living-chart-no-bar-card.test.ts` (lines 28, 60 and 86) and `test/site/primer-hand-in-place.test.ts` (line 216) take the same form.
- **`test-support/living-chart-no-bar-card-fixtures.ts`:** `layHost` on `PlateTarget`, `laid` holding targets, its label `` `lay ${t.kind === "settlement" ? t.index : `h${t.hamlet.ix}.${t.hamlet.iy}`}` ``.
- **`hamlet: null` after `worldIdx`:** `test-support/chronicle-fixtures.ts` and `test/render/place-card.test.ts`.
- **`hamlet: null` on the item:** `test-support/table-address-fixtures.ts`, `test/site/chart-drawer.test.ts` (lines 175 and 195), `test/site/lay-face.test.ts` and `test/site/table-store.test.ts` (line 140).
- **`hamlet: null` on the job:** `test/site/place-fetch.test.ts` (line 34) and `test/site/prospect-job.test.ts`'s `const PROSPECT: ProspectJob` (line 171).
- **`hamlet: null` on `subLine`'s argument:** `test/site/prospect-note-lines.test.ts`'s two `subLine` calls.

**`e2e/suites/zoom/inset-cards.ts`** (77 lines, about 90): Z21d's read and assertion (Tests, 8).

**`test/e2e/gesture-waits.test.ts`**: W1's recorded `INSET_CARDS` answer (lines 228 to 255) is rewritten so the new assertion passes on it, exactly as revision 1 says:
- the town row gains `hx: null, hy: null, hamlet: null, ex: null, ey: null`;
- Kaki's row becomes `{ at: 1, tier: "hamlet", name: "Kaki", world: -1, shown: true, i: null, a: null, lay: null, road: false, worldRoads: false, hx: "35", hy: "33", hamlet: "35.33", ex: 35, ey: 33 }`;
- a third row is added, `{ at: 2, tier: "farmstead", name: "Haki", world: -1, shown: false, i: null, a: null, lay: null, road: false, worldRoads: false, hx: null, hy: null, hamlet: null, ex: null, ey: null }`.

Its assertions and W2 are unchanged.

**`handbook/specs/explorer-doctrine.md`**, **`handbook/specs/region-and-voyage.md`**, **`handbook/specs/ui-design.md`**: Rosters and doctrine.

**`handbook/plans/1200/1200/1200-pr2-plan.md`** (new): this file, copied unchanged (workflow step 8, a later pull request's plan).

## Tests, in the order they are written

Fixtures (chart 42, `defaultRecipe(42)`; each close-up is `generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "fixture", detail: true })`):
- `PAUKILUA3 = { u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 }`: Taumotai inland, Raukona by a river.
- `LAMAHAI5 = { u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 }`: Kaki the hamlet, Haki a farmstead, Hauna a mill.
- `POAKOA_W = { u0: 0.453125, v0: 0.328125, u1: 0.578125, v1: 0.453125 }`: Poakoa inland.
- `POAKOA_E = { u0: 0.515625, v0: 0.375, u1: 0.640625, v1: 0.5 }`: Poakoa by the sea.

1. **HK1** (`test/society/hamlet-keys.test.ts`, new): `HK1 every hamlet a close-up draws carries its lattice spot in the carry, and nothing else does (Issue #1200)`.
   - **Assertions,** for `PAUKILUA3` and `LAMAHAI5`:
     - `region.region.hamletKeys` has the length of `region.settlements`;
     - an entry is non-null exactly where the settlement's kind is `"hamlet"`;
     - `hamletAt(world, key.ix, key.iy)` gives that hamlet's `name` and `founded`;
     - one close-up's keys are distinct.

     Witnesses first: `LAMAHAI5` holds a hamlet, a farmstead and a mill.
   - **Stub** (commit 1): `hamletKeys` all null. Red at the first hamlet.
   - **Mutations:** `regionPeople` keys the farms instead of nulls; `regionPeople` drops the projected towns' nulls.
   - Owed by the prover.
2. **HK2** (same file): `HK2 a hamlet's key is the same from two close-ups that both draw it`.
   - **Assertion:** Poakoa on `POAKOA_W` and `POAKOA_E` carries `{ ix: 35, iy: 19 }` on both.
   - **Mutation:** the key taken from the hamlet's cell on the close-up.
   - Owed.
3. **PM2** (`test/render/region-place-manifest.test.ts`, new test): `PM2 a close-up's hamlet carries its lattice spot and the water that close-up drew; a town, a farmstead and a mill carry none (Issue #1200)`, through `buildPlaceManifest(region, 1500)` on all four fixtures.
   - **Assertions:**
     - `hamlet` is non-null exactly on the hamlets;
     - its `sea` and `river` equal the settlement's `harbor` and `onRiver`;
     - Poakoa's `sea` is false on `POAKOA_W` and true on `POAKOA_E`;
     - `plateTargetOf` gives `settlement` for a town, `hamlet` for a hamlet, and null for Haki and Hauna.
   - **Mutations:** `sea` from `onRiver`; `hamletOf` reading a shifted index.
   - Owed.
4. **A1** (`test/site/hamlet-address.test.ts`, new): `A1 a hamlet is spelt one way in a link and on the Chart Table, and read back the same (Issue #1200)`.
   - **Assertions:**
     - `readHamletPlace` of `hamletPairs(p)` equals `p` for every `sea` and `river`;
     - `parseProspectAddress("#seed=42&hx=35&hy=19&sea=1")` reads Poakoa's place by the sea;
     - `hx=-1`, `hy=1.5`, a missing `hy` and `sea=yes` read as no hamlet or no sea;
     - a link with `i=3` and a hamlet reads the hamlet;
     - `prospectTarget("#seed=42", { kind: "hamlet", hamlet })` carries the four keys, and `chartTarget` of the result drops them;
     - `parseTableValue(emitTable([item]))` deep-equals an item with a hamlet;
     - the same hamlet with and without `sea` emits two items.
   - **Stub:** `readHamletPlace` returns null.
   - **Mutations:** `sea` read true at any value; the table reader keeps `index` beside a hamlet.
   - Owed.
5. **J1** (`test/site/prospect-job.test.ts`, new test): `J1 the prospect job draws a hamlet from its link as PR 1's plate, with its own note, no road and no view from above, and falls back to the capital where the lattice holds no hamlet (Issue #1200)`.
   - **Assertions on Poakoa's spec:** `prospectResultFor(world42, { index: null, hamlet: { ix: 35, iy: 19, sea: true, river: false }, dress: "antique", year: null, view: "above" })` gives:
     - `name` "Poakoa", `index` null, the `hamlet` echoed, `founded` 988, `roads` false and `view` "rise";
     - `epithet` "a fisher hamlet upon the Great Woaku";
     - `note` "A lantern in the last cottage is the only light on this shore." (revision 2's `1200-r2-oracle.log`);
     - `svg` equal to `engravedHamletPlate(world42, hamletAt(world42, 35, 19)!, spec.hamlet, STYLES.antique, world42.title.year).svg`.
   - **Assertion on an empty spot:** with `{ ix: 0, iy: 0, sea: false, river: false }`, which `hamletAt` is first asserted to find empty, the result is the capital's.
   - **Mutations:** `roads` true; the spec's view passed through; the note taken from `world.settlements[0]`.
   - Owed.
6. **LP9** (`test/site/living-chart-no-bar-card-actions.test.ts`, new test): `LP9 a hamlet's card offers its plate and the filing press by its lattice spot and never the road, after a town's card too (Issue #1200)`.
   - **Fixture:** its own synthetic close-up, `insetOf(manifest)` with place 0 then given `hamlet: { ix: 35, iy: 19, sea: true, river: false }`.
   - **Assertions:** `show(1)` then `show(0)`:
     - the row is shown (`acts.style.display === ""`);
     - the prospect href is the host's for the hamlet target (`/prospect/#hx=35&hy=19`);
     - the road's `style.display === "none"`;
     - the press carries `data-hamlet="35.19"` and no `data-idx`;
     - a click lays the hamlet target;
     - `relabelLay()` keeps it.

     LP8 stands as it is.
   - **Stub:** `paintActs` and `paintLay` by `worldIdx` alone.
   - **Mutations:** `paintRoad`'s display set after its early return; `paintLay` leaves the stale `data-idx`.
   - Owed.
7. **RW1** (`test/site/prospect-note-lines.test.ts`, new test): `RW1 a hamlet's room says it is drawn from the hamlet's own ground, and its gloss holds for a hamlet two close-ups disagree about (Issue #1200)`.
   - **Assertions:**
     - `subLine({ title: "The Isle of Rahai", view: "rise", hamlet: { ix: 35, iy: 19, sea: true, river: false } })` is "The Isle of Rahai · drawn side-on from the hamlet's own ground";
     - the town's two cases are unchanged with `hamlet: null`;
     - `HAMLET_GLOSS` starts "The same hamlet, chart and year always press the same plate" and carries "the close-up you came from".
   - **Stub:** `subLine` ignores `hamlet`.
   - **Mutation:** `HAMLET_DRAWN` used for every view.
   - Proved by the implementer at step 15 (a text guard).
8. **Z21d** (browser, rewritten in `e2e/suites/zoom/inset-cards.ts`, in the step `Z21c, Z21d` as today): `Z21d on a close-up, a town the main chart holds opens the main chart's own prospect, road and table press by its main-chart number, the road shown where the main chart's own road leaves it; a hamlet opens its own prospect and the press by its lattice spot and never the road; a farmstead or mill shows its card with no action row (Issue #403, Issue #1200)`.
   - **Ledger line** (`handbook/specs/check-placement.md`, the bullet opening "A browser check is written"): the worker's region job hands each hamlet its lattice spot through the real manifest. The real host spells it into the card's link and press, and the real cascade shows a hamlet's row and hides a farm's, on a real close-up. No unit test reaches the worker's arm or the cascade: LP9 holds the card on a shim, PM2 the manifest in Node.
   - **The read, `INSET_CARDS`:** today's, with imports and fields added.
     - It also imports `{ hamletCandidates, HAMLET_LATTICE_WORLD_CELLS }` from `/explorer/engine/society/hamlets.js`.
     - It reads the stamped window from the inset's `data-vellum-region-u0`, `-v0`, `-u1` and `-v1`.
     - It builds `spotOf`, which maps each candidate's name to `{ ix: Math.floor(c.u / stepU), iy: Math.floor(c.v / stepV) }`. The oracle reads the candidate's spot, never the code's `ix`.
     - Each row gains `hx` and `hy` (`param(prospect link, "hx")`, `"hy"`), `hamlet` (the press's `dataset.hamlet ?? null`), and `ex` and `ey` (the oracle's spot for a hamlet's name, else null).
     - The verbatim text is `READ` in `out/1200-dry-run/1200-z21d.ts`, without its stage hook line.
     - `InsetCard` gains `hx: string | null; hy: string | null; hamlet: string | null; ex: number | null; ey: number | null`.
   - **The assertion**, with `towns` the rows whose tier is none of `hamlet`, `farmstead` and `mill`, `hamlets` those of tier `hamlet`, and `farms` those of `farmstead` or `mill`: `!!rows && rows.every((r) => r.tier !== null) && towns.length >= 1 && hamlets.length >= 1 && farms.length >= 1 && towns.some((r) => r.world !== r.at) && towns.every(<today's town clause>) && hamlets.every((r) => r.ex !== null && r.shown && !r.road && r.i === null && r.hx === String(r.ex) && r.hy === String(r.ey) && r.hamlet === `${r.ex}.${r.ey}` && r.lay === null) && farms.every((r) => !r.shown)`. Detail: `JSON.stringify({ towns, hamlets, farmsShown: farms.filter((r) => r.shown).map((r) => r.name) })`.
   - **The readings**, retaken by this planner on a quiet machine. The probe is `out/1200-dry-run/1200-z21d.ts`, revision 1's, copied unchanged from the main checkout's `out/1200-dry-run/`. It ran as `node out/1200-dry-run/1200-z21d.ts > out/1200-dry-run/1200-z21d.log 2> out/1200-dry-run/1200-z21d.err` from the tree root, on the site `npm run build` made from 94c659ee (exit 0). Its log and the build's were then renamed `1200-r2-z21d.log`, `1200-r2-z21d.err` and `build-r2.log`, so they sit beside revision 1's readings at 77383fe3 without replacing them.
     - It drives the built Explorer at `/explorer/#seed=42&style=antique` and enters `k` 32 at Z21c's target, Lamahai.
     - It waits for band 5 committed with one inset, window `{ u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 }`.
     - It runs the read with the change STAGED after each focus: a hamlet's row shown through style, its prospect link written with `hx`, `hy` and its close-up's water, the press's `data-idx` removed and `data-hamlet` written, the road hidden.
     - The instances: 1 town (Lamahai, close-up place 0, world 6), 1 hamlet (Kaki, close-up place 1, `hamlet:35,33`, inland), and 10 farmsteads and mills (Haki, Hauna, Noa, Woalopua, Roa, Pailua, Taikailua, Kan, Mokilua, Mawailua). The tiers read `town, hamlet, farmstead, mill`.
     - Console errors and 4xx: none.

     | arm | verdict | what it read |
     |---|---|---|
     | **Fixture** (the row as planned) | PASSES | The one hamlet, so the one nearest failing: Kaki `shown` true (row 212.5 px wide), `hx` "35", `hy` "33", press `data-hamlet` "35.33", `road` false, `i` null, `lay` null, against the oracle's `ex` 35 and `ey` 33. The town reads as Issue #403's clause; 0 of 10 farms shown. |
     | **Today's build, nothing staged** (`none`) | FAILS | Kaki `shown` false and `hx` null: the red commit 8 expects. Its hidden row still holds Lamahai's `i` "6", `a` "6" and `lay` "6". |
     | **Mutation, the spot written wrong** (`m-off-spot`) | FAILS | Kaki `hx` "36" and `data-hamlet` "36.33", against `ex` 35. |
     | **Mutation, a town's road left on the hamlet's card** (`m-stale-road`) | FAILS | Kaki `road` true. |
     | **Mutation, the row shown for every small place** (`m-farms-shown`) | FAILS | 10 of 10 farms shown, rows 212.5 to 268.8 px wide. Every one is equally far from passing; Haki is first. |

     The same five verdicts and values as revision 1's readings at 77383fe3. No reading was UNVERIFIABLE.
   - **What the step holds and costs.** The step `Z21c, Z21d` holds Z21c's five claims and Z21d's three. It is not thin, so it cannot be found too slow. One reading of its seconds from the pull request's CI run is owed beside main's, with no bound (`handbook/specs/settle-doctrine.md`, "What a step holds", "Who finds a slow step").

## Order of commits

Subjects start `#1200`. Each red commit is pushed red and followed by its green.

1. `#1200 A hamlet's way in: the plan and the first failing test`. The archived plan; `placeHamletsKeyed`; `hamletKeys` on the carry, filled with nulls; HK1 and HK2. Red: HK1.
2. `#1200 The region carry names each hamlet by its lattice spot`. `regionPeople`. HK1 and HK2 green, and `npm test -- test/world/region.test.ts test/society/hamlets.test.ts test/society/hamlet-flags.test.ts test/society/farmsteads.test.ts` green.
3. `#1200 A hamlet's manifest and its link, red`. `PlaceMark.hamlet`, `plateTargetOf` stubbed to `worldIdx` alone, the grammar stubbed; PM2 and A1. Red: PM2, A1.
4. `#1200 A hamlet's manifest and its link`. Green.
5. `#1200 A hamlet's job, red`. The spec and result types; the job's hamlet arm stubbed to today's path; J1. Red: J1.
6. `#1200 The prospect job draws a hamlet from its link`. Green.
7. `#1200 A hamlet's card, red`. The host types, the card stub, LP9, the type-change fixtures, Z21d's rewrite and W1's rows. Red: LP9, with W1 and W2 green. After `npm run build`, `VELLUM_E2E_SUITES=zoom npm run test:e2e` reds Z21d alone, on Kaki's row hidden.
8. `#1200 A hamlet's card offers its plate and the press, never the road`. Green, and the zoom suite green.
9. `#1200 The Chart Table and the Prospect room take a hamlet, red`. RW1, with `subLine` ignoring `hamlet`. Red: RW1.
10. `#1200 The Chart Table and the Prospect room take a hamlet`. The table, the drawer, the room: its switch and road hidden, its two lines and its gloss. Green.
11. `#1200 The doctrine: a hamlet is named by its lattice spot`. The three spec edits.

## Rosters and doctrine

- **`handbook/specs/explorer-doctrine.md`**, the bullet at line 496.
  - Old sentence: "A hamlet, farmstead or mill has no world index, and its card hides the action row through style (`paintActs` in `src/site/shared/living-chart/place-overlay-card.ts`), never the `hidden` attribute, which the row's own `display` makes inert."
  - It becomes: "A hamlet has no world index: its card names it by its fixed lattice spot and the water its close-up drew beside it (`hamlet` on a `PlaceMark`, `plateTargetOf` in `src/render/place-manifest.ts`), and offers the way in to its prospect and the filing press, never the road, since no road departs from one (Issue #1200). A farmstead or a mill names neither, and its card hides the action row through style (`paintActs` in `src/site/shared/living-chart/place-overlay-card.ts`), never the `hidden` attribute, which the row's own `display` makes inert."
- **`handbook/specs/region-and-voyage.md`**, the hamlet bullet, after "append them after the projected settlements so seats and roads stay valid." (line 98), insert: "A hamlet's lattice spot rides the region carry beside `parentIdx` (`hamletKeys`, `generateRegionWorld` in `src/world/region.ts`), never a settlement, and names it in a link: its plate is drawn from the main chart around that spot, with the water the close-up the reader came from drew beside it (`buildHamletInput` in `src/prospect/input.ts`, Issue #1200)." Wrapped by hand at the file's width.
- **`handbook/specs/ui-design.md`**, line 226, after "the room folio keeps its one control, the year.", insert: "A hamlet is drawn from the rise alone (Issue #793 comment 7179424246, ruling 2), so its room hides the pair through style, as it hides the road (Issue #1200)."
- **Rosters:** none.
  - No new page, sheet, bundle, suite, lane, `E2E_SKIPS` entry or `MEASURED_SECONDS` value.
  - `e2e/suites/zoom/inset-cards.ts` is a part file.
  - The new unit files join `UNIT_SECONDS` only once CI measures one at 5 s or more.
- **What moves:** no world sheet, close-up sheet, committed chart, `src/static/og.png`, golden checksum (`1792806240`) or plate pin. No regen is owed.

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`; `npm test` (then `npm run astro:generate`).
- **Nothing drawn moves:**
  - Before the first commit, `node out/1200-dry-run/1200-sheets.ts <tree>/out/1200-sheets-before`, and after the last, the same into `out/1200-sheets-after`. Copy the probe from the main checkout's `out/1200-dry-run/`. Each prints `sheets 108, small places on the close-ups 248`, and `diff -rq` prints nothing.
  - The same before and after with `out/1200-dry-run/1200-r2-towns.ts`, which prints `plates 312, refused 0`, with `diff -rq` printing nothing.
  - `node --test test/world/golden-seed42.test.ts test/site/hero-charts.test.ts` green, and `git diff --stat origin/main -- src/static/` empty.
- `npm run build`, then one at a time and never the full lanes: `VELLUM_E2E_SUITES=zoom npm run test:e2e`, `VELLUM_E2E_SUITES=cards npm run test:e2e`, `VELLUM_E2E_SUITES=prospect npm run test:e2e`, `VELLUM_E2E_SUITES=chart-drawer npm run test:e2e`.
- The step `Z21c, Z21d`'s seconds from the pull request's CI run, beside main's.
- **Prover ledger rows for Z21d** on the proof runner (step 11, selection `zoom`, `Z21d` named):
  - `paintActs` on `worldIdx` alone;
  - `paintRoad`'s display set after its early return;
  - `prospectTarget` writing `hx` from the hamlet's `iy`.
- **`vellum-plate-reader` at step 11,** at 1280 by 800 and at the 1024 by 768 desk frame a phone shows (the round found 390 by 844 laid out 1024 wide, `handbook/specs/ui-design.md`, The room and its furniture). It reads:
  - Kaki's, Poakoa's by the sea and Raukona's plates in the room;
  - the folio's second line and the gloss for a hamlet;
  - no view switch and no road;
  - a hamlet's card with its row, and a farm's without.

## Calls made

The implementer copies these into its step 12 comment. Revision 1's calls 1, 3, 4, 6, 7, 8, 9, 10, 11, 13, 14 and 16 stand as written there and are copied with their rules:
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

Revision 1's calls 2, 5 and 12 are PR 1's. New here:

17. **For a hamlet, the room's gloss reads "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer."** Every town's gloss is unchanged.
    - Rule: today's sentence is untrue of the hamlet two close-ups disagree about. Poakoa presses two plates (revision 1's census, 1 in 470).
    - The new sentence takes Alex's own words for the tie ("The close-up you came from", comment 7260365216).
    - It is copy, so his to re-pen; the round left the gloss as it stood, so this is named in the PR body as a change the stills did not show.
18. **The slip's where-line reads the hamlet's line from the first frame, before the plate arrives.** Rule: ruling 3's line, and a room whose own first words would otherwise call a hamlet a town.
19. **The room's view switch is hidden for a hamlet, and `handbook/specs/ui-design.md` says so.** Rule: revision 1's call 8, and doctrine moves with the code (workflow step 8).
20. **The plate reader reads the 1024 by 768 desk frame for the phone.** Rule: the round measured the room at 390 by 844 laid out 1024 wide, and the house's room spec seats a phone in the desk frame.

## Stop conditions

Hand back, with the command and what it printed, when:

- **PR 1 has not merged.** That is, `git grep -n "export function engravedHamletPlate" origin/main -- src/prospect/finished.ts`, `git grep -n "export function hamletAt" origin/main -- src/society/hamlets.ts` or `git grep -n "export const HAMLET_SEA_NOTES" origin/main -- src/society/lore.ts` prints nothing.
- **A call site or symbol is not where this plan says:**
  - `placeHamlets` has a caller beyond `src/world/region.ts`, `test/society/hamlets.test.ts` and `test/society/hamlet-flags.test.ts`;
  - a `prospectHref` host exists beyond those listed (`git grep -n prospectHref -- test test-support src`);
  - a symbol this plan names is not in the file it names (`git grep -n <symbol> -- <file>`). A line number that has only shifted is read by its symbol and is not a stop.
- **`npm run check` refuses a file this plan does not name** after the `hamlet`, `hamletKeys` or `PlateTarget` change.
- **Something drawn moves:** either sheet run prints other than `sheets 108, small places on the close-ups 248`, or `diff -rq` of the two sheet folders prints anything, or the towns diff prints anything.
- **A fixture reads otherwise:**
  - `LAMAHAI5` lacks a hamlet, a farmstead or a mill;
  - Poakoa is not `hamlet:35,19`, inland on `POAKOA_W` and by the sea on `POAKOA_E`;
  - `hamletAt(world42, 0, 0)` is not null;
  - J1's Poakoa epithet or note reads otherwise than above.
- **`src/site/explorer/app.ts` or `src/site/shared/living-chart/place-overlay.ts` passes 400 lines** under the lint's count.
- **The browser runs go otherwise:**
  - Z21d's first run at commit 8 reads otherwise than the fixture reading above, or commit 7's run does not red it;
  - another check opening a card on a close-up reds at commit 8;
  - W1 or W2 reds at commit 7.
- **`vellum-plate-reader` finds a look problem,** a decision for the planner and Alex: a hamlet's card clipped, its row unreachable, the room's switch shown for a hamlet, or the folio's line or the gloss wrapping past its frame.
