# Issue #1258 pull request H (`road`), revision 1: a road carries its step into the room it opens

**Revision 1 of `1258-road-plan.md`** (archived in Issue #1258 comment 7259139265). It folds in Alex's rulings on that plan's menu (comment 7259162831):
- **Menu 1, "Build as shown":** the room a road reaches shows the Primer's note done, with what the step did, Back to The Primer, "‹ Back a step" and Next, and no ring or hand; before the press the note reads not done, the ring on the road. All 16 roads.
- **Menu 2, "Carry it too":** the Gallery's "Press any plate that catches your eye" carries its step; the Explorer it opens shows the note done, and the step counts when a plate is pressed, not on arrival in the Gallery.
- **Calls C1 to C16 stand.**

Nothing in the design changes. The options not taken are gone. The spike's control-arm switch (the `localStorage` key `h1258-arm`) was the planner's alone, for the stills and readings; no file below carries it and the build writes none of it.

**Planned at:** origin/main `77383fe3`, fetched again and unmoved since the first plan (`77383fe3` is PR #1517, pull request G, merged; its tree is G's last pushed head `9f062d4c` exactly, `git diff --stat 9f062d4c origin/main` printing nothing). Issue #1258 read at 53 comments shown, 0 withheld, the newest 7259162831 (the rulings on this plan's menu); the one before it, 7259139265, is the first plan's archive.

**Rulings:**
- Ruling 1, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022: "A road carries the guide along. The road a step names carries the step: the room it opens shows the note with that step done, what it did, Back to The Primer and Next step, and the step is sealed at the press of the road, no longer on arrival. Reverses Issue #1253 E1 ("a road reads done on arrival") and amends Issue #1155 N3."
- Ruling 12, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551: what rulings 1 to 11 change is provisional until used.
- This plan's menu, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7259162831: menu 1, "Build as shown"; menu 2, "Carry it too".
- G's rulings that bear on H: comment 7258073941 (Next moves in place on eight presses; Back a step is always a fresh page) and comment 7258621258 (the in-place Next never reaches the room's own click handling).

**Builds after:** nothing. A to G, I, J1, J2 and K are on main.

## Recon

`vellum-spec-recon` at `59dbbb59` and G's head `8a84da2f` (claims `1258-road-recon-claims.jsonl` in the scratchpad): the H rows of `1258-plan.md` and `1258-r1-plan.md`, and G's section "What H needs", checked against the ladders, G's branch and the tests. Its ledger: 7 CURRENT, 5 STALE (three that changed this plan, two cosmetic), 1 UNVERIFIABLE (the sitting's `n4` stills, not re-run by recon; this plan re-took them). Folded:
- **STALE, it changed the design:** G's plan says the road step's Next in the room it reaches never moves in place. It does for two roads. `movesInPlace(explorer-view-prospect, explorer-take-road)` and `movesInPlace(explorer-take-road, explorer-lay-prospect)` are both true (same `at`, a `first`), so G's `move` would mount an Explorer step in the Prospect or the Ribbon. H gates `move` to a step mounted in its own room (PK49, mutation M11).
- **STALE, it widened the census:** the sitting counted nine roads and ten steps. The ladders hold 13 presses that leave a room, carrying 16 steps (Recon's table counted 15 and missed `ribbon-pill`). Every one but `#table-road` is a link; the stop condition of `1258-plan.md` ("a road other than `#table-road` and the Journal's that is not a link") does not fire. Table under Design.
- **STALE, pins:** the arrival pin is `test/site/primer-hand-steps.test.ts` line 99, not 95, and seven more tests pin a road sealing on arrival (Files 12 to 14), plus the tail of G's PK43 (File 15), written after recon ran.
- **STALE, cosmetic:** the pointing-hand paragraph is `handbook/specs/ui-design.md` line 269.
- **CURRENT:** `bootHand` finds a step only on its own route; `buildNote` makes Back a step a plain link; PH1 (d) reads only `a[href]`; no spec line states E1 or N3.
- **Recon's open questions:** the Journal's question (call C4), the button road (C6), the roads outside Alex's notes (C1, and the Gallery's plates as menu 2 ruled), a reload in the room reached (C9), a press with a modifier key (C5).

## What the planner measured

All on the site `npm run build` made in this planner's tree from G's head `8a84da2f` with the uncommitted spike on top (the spike is Files 1 to 17 below, plus a throwaway switch, `localStorage` key `h1258-arm` = `today`, that seals a road on arrival and carries nothing, as main does, for the control arm). Main at `77383fe3` differs from `8a84da2f` in H's files only by G's `e.stopPropagation()` in `move`'s listener and G's later tests: no reading below presses an in-place Next. The spike's later change to `watchRoad` (a modifier key exempts a link only) touches no press a reading makes. The probe is `out/1258-road-dry-run/1258-road-probe.ts`, run as `node out/1258-road-dry-run/1258-road-probe.ts <part> [arm]`, logs beside it.

- **Every road carries** (part `census`, logs `1258-road-probe-census.log` and `1258-road-probe-census-table.log`, 1280 by 800): for all 16 road steps, before the press the step is not sealed, its key stays and no link outside the note carries it; a real press opens the room the road names, where the note shows the step done with its own `see` sentence, its row (Back to The Primer, ‹ Back a step where it has one, the press onward where it has one), no ring and no manicule, the store holding the step and the key gone from the address. The Journal's first press asks "Leave the voyage?" and seals nothing; its second carries. The room reached showed its note 100 to 600 ms after the press.
- **The browser's Back from the room reached** (part `back`, `1258-road-probe-back.log`): the Explorer comes back from the page cache with explorer-to-print's note done, `#order-plates` back on its own address `../print-room/#seed=...`, no link carrying the key, no key in the address.
- **linkedom has no capture phase** (`out/1258-road-dry-run/1258-road-capture.ts`): a document listener added with capture runs after the target's own listener, with `defaultPrevented` already true. So no unit test can tell the watch's phase; PW1 holds it.
- **The plate read over the spike** (`vellum-plate-reader`, `out/1258-road-plate/`, logs `measure-proposed.log`, `measure-today.log`, `summary.txt`): in the Prospect, the Print Room and the Explorer reached from the Writing Room, at 1280 and 1024, the note lies wholly in the window, covers nothing and is covered by nothing (30 of 30 hit probes land in it), every press of its row lies inside it, no page scrolls sideways, no ring or manicule shows, the note's text reads 8.72 to 9.89 to 1 on its ground, no console error or 4xx. The cost: the note is part of the head cluster, so the room's chart is fitted under it, 17 to 22 percent narrower than the control's, its top 69 to 102 px lower. That is how every step's note already seats in those rooms. Before the press the note reads undone, "Next step" dim, the ring round the road.

## Specs

- `handbook/specs/ui-design.md`: The Primer's pointing hand (269).
- `handbook/specs/explorer-doctrine.md`: the Primer's `step` key (313), "The address is a photograph" (295).
- `handbook/specs/rulebook.md`: the second ruled exception (100).
- `handbook/specs/conventions.md`: The fidelity rule; "Do not state a provisional ruling in the same voice as a ratified one".
- `handbook/specs/check-placement.md`: The unit suite (assert the outcome; a claim about what the browser computes is a browser check); The browser lanes, the bullets opening "A browser check is written" and "A claim goes to a unit test".
- `handbook/specs/settle-doctrine.md`: item 4 (a wait across a navigation passes `tolerant: true`); "What a step holds" and "Who finds a slow step".

## The design

**A step that leaves names the press it leaves by.** The ladder's `Step` gains `leaves?: string`, the css of the press that takes the reader to another room. `HandStep` carries it (`leaves: string | null`), so `/primer/steps.json` grows by one field. Sixteen steps carry it:

| step | `leaves` | the room it opens |
|---|---|---|
| `explorer-view-prospect` | `#place-card .pc-prospect` | `/prospect/` |
| `explorer-take-road` | `#place-card .pc-ribbon` | `/ribbon/` |
| `explorer-to-print` | `#order-plates` | `/print-room/` |
| `explorer-to-journal` | `#journal-link` | `/reading-room/` |
| `explorer-to-portfolio` | `#table-road` (a button) | `/explorer/portfolio/` |
| `prospect-enter` | `#place-card .pc-prospect` | `/prospect/` |
| `prospect-road` | `#pp-ribbon-link` | `/ribbon/` |
| `ribbon-enter` | `#place-card .pc-ribbon` | `/ribbon/` |
| `ribbon-pill` | `#rb-itinerary .row-prospect` | `/prospect/` |
| `ribbon-end` | `#rb-prospect-link` | `/prospect/` |
| `explorer-portfolio-take` | `#table-road` (a button) | `/explorer/portfolio/` |
| `writing-room-explore-it` | `#wr-explorer` | `/explorer/` |
| `reading-room-road` | `.journal-dock .cr-road` (asks first) | `/ribbon/` |
| `print-room-back` | `#pr-explorer` | `/explorer/` |
| `seed-of-the-day-to-explorer` | `[data-road="explorer"]` | `/explorer/` |
| `gallery-open` | `.grid figure a` (menu 2, "Carry it too") | `/explorer/` |

**When it is sealed.** `sealWhen` gives the new mode `"road"` to a step with `leaves`, after the device test. The hand arms `watchRoad` (in `hand-watch.ts`) for it: one `click` listener on the document, at the bubble, so it runs after the room's own listeners. A press counts when it is not held back (`defaultPrevented` false) and lands inside an element matching `leaves`, save that a press on a link with another button or a modifier key does not count: the browser opens that link apart and this page stays. The Chart Table's button leaves in this tab whatever key is held, so every press of it counts. Then:
1. the hand writes the step's key onto that link's own address, made root-absolute (`keyRoad` in the new `hand-road.ts`; the road's hrefs are relative, as `../print-room/#...`, and `stepAddress` refuses those), and gives the link its own address back a frame later;
2. `finish` runs as for any step: the seal, the note marked done, the key dropped from this room's address.

The browser then follows the link to the keyed address.

**The one road that leaves by script.** `#table-road` is a button whose own handler (`chart-drawer-bind.ts`) sets `window.location.href` to `./portfolio/` plus the table, built from `window.location.hash`, so nothing written onto the button can reach that address. The handler passes its address through `roadOut(drawerEls.road, url)` in `hand-road.ts`. While a road step stands undone, the hand holds it (`holdRoad`, released when the step is done, set aside or moved off). `roadOut` returns the address with that step's key when the press is that step's road, and the address unchanged otherwise. The room calls the hand; the hand writes the key. The room's handler runs at its target, before the hand's bubble listener seals the step, so the key is still held when it asks.

**The room it opens.** `bootHand` finds a step on its own route as today; failing that, `roadStep(steps, id)` finds a step with `leaves` by id alone, and `mountStep` mounts it with `arrived` true:
- the note is built and marked done at once (`markDone`), saying what the step did;
- no ring and no manicule (`place` takes no targets), though the frame loop still sets the note's width;
- no seal is written (the press wrote it);
- the key is dropped, the hash kept;
- `move` is not wired, so its Next is a page load to the next step's own address, as is ‹ Back a step (in the room the road left) and Back to The Primer.

**Alternatives rejected:**
- **The road read from the words' `read: "road"`:** it misses `.pc-prospect`, `.pc-ribbon`, `.row-prospect` and the Journal's label, and takes in presses that stay in the room (`#verso-turn`, `#pf-next`, `#pf-download`, `#wr-plate`).
- **The room reached checked against a destination field:** a second datum per road that no unit test can hold against the page, for a case (a hand-made address) that only shows a done note in an odd room.
- **The hand preventing the link and navigating by script:** it changes how every road leaves (a new tab, the cross-document view transition) to save the one-frame restore.
- **The watch at the capture:** it would seal the Journal's road at its question, before the room holds the press back (measured: PW1's mutation reading).
- **The Chart Table's road carrying the address's own search:** the room would carry any step's key, which `handbook/specs/explorer-doctrine.md` 313 forbids, and a stale key would ride to the Portfolio.
- **A storage handoff:** a second channel beside the address, lost wherever storage is blocked.
- **The Navigation API's navigate event:** not in every browser the site serves.

## Files

Every path is on main at `77383fe3`. Run `npm run format` after each commit's edits; Prettier's own layout of any line here stands.

1. **`src/site/shared/primer/shape.ts`:**
   - In `Step`, after `readonly only?: "touch" | "motion";`, add `readonly leaves?: string;`.
   - The comment line above `export interface Step` ends "which the build draws for its picture." Make it end "which the build draws for its picture; leaves is the press that takes the reader to another room, which carries the step there."
2. **The ladders:** directly after each step's `id:` line, the `leaves:` line of the Design table, in the step's own indent: `explorer-sheet.ts` (the five Explorer roads), `prospect.ts` (two), `ribbon.ts` (three), `portfolio.ts` (`explorer-portfolio-take`), `writing-room.ts`, `reading-room.ts`, `print-room.ts`, `seed-of-the-day.ts`, `gallery.ts` (one each), all under `src/site/shared/primer/`. Example, in `print-room.ts`: `leaves: "#pr-explorer",` after `id: "print-room-back",`. `[data-road="explorer"]` is written `'[data-road="explorer"]'`.
3. **`src/site/shared/primer/hand-steps.ts`:**
   - `HandStep` gains `readonly leaves: string | null;` after `kind`; `handSteps` maps `leaves: step.leaves ?? null,` after `kind`.
   - After `handStepFor`, add:
     ```ts
     export const roadStep = (steps: readonly HandStep[], id: string): HandStep | null =>
       steps.find((s) => s.id === id && s.leaves !== null) ?? null;
     ```
   - `export type SealWhen = "never" | "arrival" | "use" | "outcome" | "road";`
   - In `sealWhen`, after the `applies` line: `if (step.leaves !== null) return "road";`
   - Commit 1's stubs: `roadStep` is `(_steps: readonly HandStep[], _id: string): HandStep | null => null`, and `sealWhen` has no `road` line.
4. **`src/site/shared/primer/hand-road.ts`** (new; the name must match `hand-*`, the `OWN` pattern in `test/site/app-bundles.test.ts`, or the Explorer's bundle reads as reaching a ladder):
   ```ts
   import { stepAddress, type HandStep } from "./hand-steps.ts";

   const ORIGIN = "http://road.invalid";

   export function rooted(href: string, from: string): string {
     const u = new URL(href, `${ORIGIN}${from}`);
     return `${u.pathname}${u.search}${u.hash}`;
   }

   export function keyRoad(link: Element, id: string, from: string): (() => void) | null {
     const was = link.getAttribute("href");
     if (was === null) return null;
     const keyed = stepAddress(id, rooted(was, from));
     link.setAttribute("href", keyed);
     return () => {
       if (link.getAttribute("href") === keyed) link.setAttribute("href", was);
     };
   }

   type Held = { readonly step: HandStep; readonly from: () => string };
   let held: Held | null = null;

   export function holdRoad(step: HandStep, from: () => string): () => void {
     const mine: Held = { step, from };
     held = mine;
     return () => {
       if (held === mine) held = null;
     };
   }

   export function roadOut(press: Element, url: string): string {
     if (held === null || held.step.leaves === null || !press.matches(held.step.leaves)) return url;
     return stepAddress(held.step.id, rooted(url, held.from()));
   }
   ```
   Commit 1's stub: `rooted` returns `href`, `keyRoad` returns `null`, `holdRoad` returns `() => {}`, `roadOut` returns `url`, with each parameter it does not read prefixed `_`.
5. **`src/site/shared/primer/hand-watch.ts`:** directly before `const matches = (e: Event, watch: UseWatch)`, add:
   ```ts
   export function watchRoad(doc: Document, step: HandStep, pressed: (road: Element) => void): () => void {
     const css = step.leaves;
     const listener = (e: Event): void => {
       const m = e as MouseEvent;
       if (css === null || e.defaultPrevented) return;
       const target = e.target as Element | null;
       const road = typeof target?.closest === "function" ? target.closest(css) : null;
       if (road === null) return;
       if (road.matches("a[href]") && (m.button > 0 || m.metaKey || m.ctrlKey || m.shiftKey || m.altKey)) return;
       stop();
       pressed(road);
     };
     doc.addEventListener("click", listener);
     function stop(): void {
       doc.removeEventListener("click", listener);
     }
     return stop;
   }
   ```
   Commit 1's stub: the body is `return () => {};` with the parameters prefixed `_`.
6. **`src/site/shared/primer-hand.ts`** (commit 2; about 235 lines after):
   - Imports: add `import { holdRoad, keyRoad } from "./primer/hand-road.ts";` after the `hand-note.ts` import; add `roadStep` to the `hand-steps.ts` list after `movesInPlace`; add `watchRoad` to the `hand-watch.ts` list after `watchOutcome`.
   - In `bootHand`, `const step = handStepFor(steps, id, env.location.pathname);` becomes two lines, `const own = handStepFor(steps, id, env.location.pathname);` and `const step = own ?? roadStep(steps, id);`, and `mountStep(env, steps, chrome, step);` becomes `mountStep(env, steps, chrome, step, own === null);`.
   - `mountStep` takes a fifth parameter, `arrived = false`.
   - In `place`, `const around = ringsOf(...)` becomes `const around = arrived ? [] : ringsOf(controlBoxes(doc, ringTargets(step, stands), lift, s));`.
   - Directly before `const dropKey`, add `const address = (): string => \`${env.location.pathname}${env.location.search}${env.location.hash}\`;`.
   - `move("a.primer-slip-next", step.next);` becomes `if (!arrived) move("a.primer-slip-next", step.next);`.
   - `if (when === "arrival") finish();` becomes:
     ```ts
     if (arrived) {
       markDone(note, step, readSeals(env.store));
       dropKey();
     } else if (when === "arrival") finish();
     ```
   - After `else if (when === "outcome") stops = [watchOutcome(doc, step, finish)];`, add:
     ```ts
     else if (when === "road")
       stops = [
         holdRoad(step, address),
         watchRoad(doc, step, (road) => {
           const restore = keyRoad(road, step.id, address());
           if (restore !== null) env.frame(restore);
           finish();
         }),
       ];
     ```
   - Nothing else in the file changes; `move`'s listener, with G's `e.stopPropagation()`, stays as merged.
7. **`src/site/explorer/chart-drawer-bind.ts`** (commit 2): add `import { roadOut } from "../shared/primer/hand-road.ts";` above the `table-address.ts` import, and in the road's click handler `window.location.href = \`./portfolio/${...}\`;` becomes `window.location.href = roadOut(drawerEls.road, \`./portfolio/${tableHash(window.location.hash, emitTable(items()))}\`);`.
8. **`test-support/hand-boot.ts`** (commit 1): append
   ```ts
   export function press(
     b: Pick<ReturnType<typeof booted>, "document" | "Event">,
     css: string,
     init: Record<string, unknown> = {},
   ): Event {
     const e = new b.Event("click", { bubbles: true, cancelable: true });
     for (const [k, v] of Object.entries(init)) Object.defineProperty(e, k, { value: v });
     b.document.querySelector(css)?.dispatchEvent(e);
     return e;
   }
   ```
   It is G's `press`, moved: `vellum/no-word-for-word-copy` refused a second copy (`out/1258-road-dry-run/lint-planned.log` before the move).
9. **`test/site/primer-hand-in-place.test.ts`** (commit 1): delete the six-line `const press = (b: Pick<Booted, "document" | "Event">, ...` helper, and add `press` to the `test-support/hand-boot.ts` import (`booted, placeAt, press, rect`). The pin in its PK43 is File 15.
10. **`test-support/chart-drawer-harness.ts`** (new, commit 1): `export function drawer(opts...)`, the `drawer` function of `test/site/chart-drawer-ceremony.test.ts` moved verbatim, with the imports it needs: `bindChartDrawer` from `../src/site/explorer/chart-drawer-bind.ts`, `type TableItem` from `../src/site/shared/table-address.ts`, `El` from `./element-shim.ts`.
11. **`test/site/chart-drawer-ceremony.test.ts`** (commit 1): delete its `drawer` function and the `bindChartDrawer` import, and import `drawer` from `../../test-support/chart-drawer-harness.ts`. No test changes. The file drops from 392 to 355 lines.
12. **`test/site/primer-hand-steps.test.ts`** (commit 1), the pins of the reversed ruling:
    - PK6's title: "a commission with no outcome and a step with an act and no outcome on use, any other step on its outcome" becomes "... on use, a road step at its road's press, any other step on its outcome"; line 99's `"arrival"` becomes `"road"`.
    - PK20's title: "the Journal and the road are sealed on arrival (Issue #1253 pull request 3)" becomes "the Journal on arrival, and the road at its press (Issue #1253 pull request 3; Issue #1258 ruling 1)"; its loop over the two becomes `assert.equal(sealWhen(stepOf("reading-room-journal"), DESK), "arrival", "reading-room-journal");` and `assert.equal(sealWhen(stepOf("reading-room-road"), DESK), "road", "reading-room-road");`.
    - PK21's title: "and the road back on arrival (Issue #1253 pull request 4)" becomes "and the road back at its press (Issue #1253 pull request 4; Issue #1258 ruling 1)"; `print-room-back`'s `"arrival"` becomes `"road"`.
    - PK23's title: "the engraver's note and the road on arrival (Issue #1253 pull request 5)" becomes "the engraver's note on arrival, and the road at its press (Issue #1253 pull request 5; Issue #1258 ruling 1)"; its loop becomes one `"arrival"` line for `prospect-note` and one `"road"` line for `prospect-road`.
    - PK24's title: "the pill and the road's end on arrival (Issue #1253 pull request 6)" becomes "the pill and the road's end at their press (Issue #1253 pull request 6; Issue #1258 ruling 1)"; its loop's `"arrival"` becomes `"road"`.
    - PK25's title: "the survey notes, Draft dispatch and the road on arrival (Issue #1253 pull request 7)" becomes "the survey notes and Draft dispatch on arrival, and the road at its press (Issue #1253 pull request 7; Issue #1258 ruling 1)"; the loop keeps `seed-of-the-day-notes` and `seed-of-the-day-dispatch` at `"arrival"`, and a line after it gives `seed-of-the-day-to-explorer` `"road"`.
    - PK26 becomes `test("PK26 the Gallery's read step, one with nothing to see, is sealed on arrival as ruling N2 has it, and its open step, a road to another room, at the press of a plate (Issue #1253 pull request 8; Issue #1258 ruling 1)", ...)` with `gallery-look` `"arrival"` and `gallery-open` `"road"`.
    - PK27's title: "the bare table, the road to the Portfolio and the address to copy on arrival (Issue #1253 pull request 9)" becomes "the bare table and the address to copy on arrival, and the road to the Portfolio at its press (Issue #1253 pull request 9; Issue #1258 ruling 1)"; the loop keeps `explorer-portfolio-bare` and `explorer-portfolio-keep` at `"arrival"`, and a line after it gives `explorer-portfolio-take` `"road"`.
13. **`test/site/primer-hand-note.test.ts`** (commit 1), PK14: its title's "or a key for another room alone" becomes "or a key for another room's step that no road carries alone"; `booted("/explorer/?step=explorer-to-print#seed=42")` becomes `booted("/prospect/?step=prospect-note#seed=42&i=0")`, the store's `"explorer-to-print"` becomes `"prospect-note"`, and `"/explorer/#seed=42"` becomes `"/prospect/#seed=42&i=0"`. It stays green at both commits (a fixture swap: the arrival step it read is now a road).
14. **`e2e/suites/primer-explorer/hand.ts`** (commit 3), PH9:
    - After the `FIT` payload, add `const HOLD_ROAD: Payload<boolean> = \`(document.addEventListener("click", (e) => { if (e.target.closest("#order-plates")) e.preventDefault(); }), true)\`;`.
    - PH9's comment line above `const toPrint` ends "the cases PH9 needs." Make it end "the cases PH9 needs; it is done only at its road's press (Issue #1258 ruling 1), so PH9 presses the road and holds the page back."
    - After `await open(k, toPrint, "PH9");`, add `await k.evaluate(HOLD_ROAD);` and `await perform(k, click("#order-plates"), "PH9 the road");`. The hand's listener was added at boot, so it runs before HOLD_ROAD's, seals the step and marks the note done; HOLD_ROAD then keeps the page.
15. **`test/site/primer-hand-in-place.test.ts`** (commit 1), the tail of PK43 (main's lines 148 to 166, `const arrivals = ...` through its loop) pins the four in-place moves onto a road sealing on mount. It becomes:
    ```ts
    const roads = MOVES.filter(([, to]) => sealWhen(to, { touch: false, motion: false }) === "road");
    assert.deepEqual(
      roads.map(([, to]) => to.id),
      ["explorer-view-prospect", "explorer-take-road", "explorer-to-portfolio", "writing-room-explore-it"],
      "the moves onto a road step",
    );
    for (const [from, to] of roads) {
      const m = roomBooted(from.id);
      await m.run();
      const booting = m.replaced.length;
      press(m, "a.primer-slip-next");
      assert.deepEqual(
        m.replaced.slice(booting),
        [stepAddress(to.id, from.at)],
        `${to.id}: its key is written and stays until its road is pressed`,
      );
      assert.equal(m.store.held[PRIMER_STORE_KEY]?.includes(to.id) ?? false, false, `${to.id}: not sealed on mount`);
      assert.equal(m.document.querySelectorAll(".primer-slip").length, 1, `${to.id}: one note`);
    }
    ```
16. **`e2e/support/primer-acts.ts`** (commit 3): `const press = async (k: PrimerKit, act: Extract<Act, { kind: "click" }>)` becomes `export const press = ...`, so PW1 presses the road that navigates without `perform`'s rest, whose read would throw across the navigation.
17. **`e2e/suites/primer-reading-room.ts`** (commit 3): PW1, under Tests.
18. **`handbook/specs/ui-design.md`**, **`handbook/specs/explorer-doctrine.md`**, **`handbook/specs/rulebook.md`** (commit 2): Rosters and doctrine.

The planner's tree held Files 1 to 17 (its `out/1258-road-dry-run/1258-road-spike.diff`, taken against `8a84da2f` and holding G's later lines too, and `spike-new/` for the new files). On it: `npx tsc --noEmit`, ESLint and Prettier pass over every changed file (`tsc-planned.log`, `lint-planned.log`, `prettier-planned.log`); the 13 neighbouring unit files pass, 122 of 122 (`units-spike.log`), and `test/site/app-bundles.test.ts` with PK15, 13 of 13 (`units-bundles.log`); the whole `npm test`, File 18's doctrine applied, passes 4324 of 4325 (`npmtest-spike.log`), the one red `test/e2e/launch.test.ts`'s "each attempt reports only its own browser's output", which reads browser launches H does not touch and passes alone, 13 of 13 (`launch-alone.log`); on commit 1's stubs exactly the 15 tests Order of commits names red, each on its assertion (`units-stub.log`); `VELLUM_E2E_SUITES=primer-reading-room` and `VELLUM_E2E_SUITES=primer-explorer` pass, 18 and 134 checks (`e2e-primer-reading-room-spike.log`, `e2e-primer-explorer-spike.log`). No file passes 400 lines.

## Tests, in the order they are written

T1 to T7 go in commit 1, with Files 1, 2, 8 to 13 and 15 and the stubs of Files 3 to 5; T8 and T9 go in commit 3. DOM nodes are compared with `assert.ok(a === b)` or `=== null`, never `assert.equal` on a node.

**New file `test/site/primer-hand-road.test.ts`** (about 160 lines). Imports: `test` from `node:test`, `assert` from `node:assert/strict`; `roadOut` from `hand-road.ts`; `sealWhen` and `stepAddress` from `hand-steps.ts`; `headOf` and `onward` from `hand-words.ts`; `PRIMER_STORE_KEY` from `seals.ts`; `booted`, `placeAt`, `press` and `rect` from `test-support/hand-boot.ts`; `STEPS` and `stepOf` from `test-support/hand-steps.ts`. It opens with:

```ts
const DESK = { touch: false, motion: true };
const ROADS = [
  "explorer-view-prospect",
  "explorer-take-road",
  "explorer-to-print",
  "explorer-to-journal",
  "explorer-to-portfolio",
  "prospect-enter",
  "prospect-road",
  "ribbon-enter",
  "ribbon-pill",
  "ribbon-end",
  "explorer-portfolio-take",
  "writing-room-explore-it",
  "reading-room-road",
  "print-room-back",
  "seed-of-the-day-to-explorer",
  "gallery-open",
];
const PRINT_ROAD = `<a id="order-plates" href="../print-room/#seed=42&amp;style=antique"><span class="verb">Take to</span><span class="room">The Print Room</span></a><a id="journal-link" href="/reading-room/#seed=42">Read the journal</a>`;
const CARD = `<button class="place-hit" data-idx="0" aria-label="Laukuwelua"></button><div id="place-card"><a class="pc-prospect" href="/prospect/#seed=42&amp;i=0">View the prospect</a></div>`;

function ticking(address: string, body: string) {
  const due: (() => void)[] = [];
  const b = booted(address, STEPS, true, { body, frame: (fn) => due.push(fn) });
  const tick = (): void => {
    for (const fn of due.splice(0)) fn();
  };
  return { ...b, tick };
}
type Booted = ReturnType<typeof booted>;
const hrefOf = (b: Pick<Booted, "document">, css: string): string | null | undefined =>
  b.document.querySelector(css)?.getAttribute("href");
const shown = (b: Pick<Booted, "document">, css: string): number =>
  [...b.document.querySelectorAll<HTMLElement>(css)].filter((e) => !e.hidden).length;
```

**T1. PK47.**
```ts
test("PK47 every step whose road leaves its room names that press as the press it leaves by, and those steps alone are sealed at the press of their road: each such press is one the step names or leans on, or the press round one (Issue #1258 ruling 1)", () => {
  assert.deepEqual(STEPS.filter((s) => s.leaves !== null).map((s) => s.id), ROADS, "the steps a road carries");
  assert.deepEqual(STEPS.filter((s) => sealWhen(s, DESK) === "road").map((s) => s.id), ROADS, "sealed at the press of their road");
  for (const s of STEPS.filter((x) => x.leaves !== null)) {
    const css = [...s.words, ...s.relies].map((w) => w.css);
    assert.ok(
      css.some((c) => c === s.leaves || c.startsWith(`${s.leaves} `)),
      `${s.id} leaves by ${s.leaves}, which it neither names nor leans on`,
    );
  }
});
```
- Red at commit 1: `sealed at the press of their road`.
- M1: in `sealWhen`, delete `if (step.leaves !== null) return "road";`. Reds PK47, PK48, PK50, PK51, PK6, PK20, PK21, PK23 to PK27 and PK43.
- M2: in `ribbon.ts`, delete `leaves: "#rb-itinerary .row-prospect",`. Reds `the steps a road carries`, and PK24.
- M3: in `prospect.ts`, `leaves: "#pp-ribbon-link"` becomes `leaves: "#pp-ribbon-lnk"`. Reds `prospect-road leaves by #pp-ribbon-lnk, which it neither names nor leans on`.

**T2. PK48.**
```ts
test("PK48 a road step waits for its road: on arrival nothing is sealed, the key stays and the road keeps its own address; a press with a modifier key or another button, a press the room holds back, as the Journal's road holds its first to ask, and a press on another link carry nothing; a plain press seals the step, says it done, writes its key onto the road's own address made root-absolute, drops it from the room's, and gives the road its own address back a frame later (Issue #1258 ruling 1)", async () => {
  const b = ticking("/explorer/?step=explorer-to-print#seed=42", PRINT_ROAD);
  await b.run();
  const own = "../print-room/#seed=42&style=antique";
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "not sealed on arrival");
  assert.deepEqual(b.replaced, [], "the key stays");
  assert.ok(b.document.querySelector(".primer-slip-act") !== null, "the note says the step");
  for (const init of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    press(b, "#order-plates .room", init);
    assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, `${JSON.stringify(init)} is the browser's`);
  }
  const ask = (e: Event): void => {
    e.preventDefault();
  };
  b.document.querySelector("#order-plates")?.addEventListener("click", ask);
  press(b, "#order-plates .room");
  b.document.querySelector("#order-plates")?.removeEventListener("click", ask);
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "a press the room holds back carries nothing");
  press(b, "#journal-link");
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "another link carries nothing");
  assert.equal(hrefOf(b, "#order-plates"), own, "the road keeps its own address until it is pressed");
  press(b, "#order-plates .room");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "explorer-to-print", "sealed at the press");
  assert.equal(hrefOf(b, "#order-plates"), "/print-room/?step=explorer-to-print#seed=42&style=antique", "the key rides on the road");
  assert.deepEqual(b.replaced, ["/explorer/#seed=42"], "the key leaves the room's address");
  assert.ok(b.document.querySelector(".primer-slip-said") !== null, "the note says it done");
  b.tick();
  assert.equal(hrefOf(b, "#order-plates"), own, "the road's own address comes back");
});
```
- `b.replaced` is read whole with `deepEqual`: `assert.equal(b.replaced.at(-1), ...)` trips `@typescript-eslint/no-confusing-void-expression` in this file (measured).
- Red at commit 1: `not sealed on arrival`.
- M4: in `watchRoad`, delete ` || e.defaultPrevented`. Reds `a press the room holds back carries nothing` (`1258-road-mutate-m4.log`).
- M5: delete `m.metaKey || `. Reds `{"metaKey":true} is the browser's`.
- M7: in `mountStep`'s road branch, delete the two lines `const restore = keyRoad(...)` and `if (restore !== null) env.frame(restore);`. Reds `the key rides on the road`, and PK50.
- M8: delete `if (restore !== null) env.frame(restore);`. Reds `the road's own address comes back`.
- M9: in `keyRoad`, `stepAddress(id, rooted(was, from))` becomes `stepAddress(id, was)`. PK48 reds on the throw of a relative address.

**T3. PK49.**
```ts
test("PK49 the room a road opens shows its step done: the note says what the step did and holds the road back to the Primer, Back a step and the press onward, which the browser takes; no ring and no manicule, though what the step names stands there; no seal written, since the press wrote it; and the key leaves the address with the hash kept (Issue #1258 ruling 1)", async () => {
  const step = stepOf("explorer-view-prospect");
  const b = ticking("/prospect/?step=explorer-view-prospect#seed=42&i=0", CARD);
  await b.run();
  placeAt(b.document, '.place-hit[data-idx="0"]', rect(300, 300, 12, 12));
  placeAt(b.document, "#place-card .pc-prospect", rect(320, 360, 110, 24));
  b.tick();
  b.tick();
  const note = b.document.querySelector(".primer-slip");
  assert.ok(note !== null, "the note comes");
  assert.equal(note.querySelector(".primer-slip-title")?.textContent, headOf(step.lesson, step.n, step.of));
  assert.equal(note.querySelector(".primer-slip-said span")?.textContent, step.see, "it says what the step did");
  assert.ok(note.querySelector(".primer-slip-act") === null, "the instruction is gone");
  assert.deepEqual(
    [...note.querySelectorAll(".primer-slip-row a")].map((a) => [a.textContent, a.getAttribute("href")]),
    [
      ["Back to The Primer", `/primer/#${step.id}`],
      ["‹ Back a step", stepAddress(step.back?.id ?? "", step.back?.at ?? "")],
      [onward(step.next?.word ?? null), stepAddress(step.next?.id ?? "", step.next?.at ?? "")],
    ],
  );
  assert.equal(shown(b, ".primer-ring") + shown(b, ".primer-hand"), 0, "no ring and no manicule");
  assert.deepEqual(b.store.held, {}, "no seal written here");
  assert.deepEqual(b.replaced, ["/prospect/#seed=42&i=0"], "the key leaves with the hash kept");
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, false, "the press onward is the browser's");
  assert.equal(b.document.querySelectorAll(".primer-slip").length, 1);
});
```
- The fixture's town and card press are the witness: without the guard the ring lands on the card's press (M10), and `explorer-view-prospect`'s Next would move in place, since `movesInPlace(explorer-view-prospect, explorer-take-road)` is true (M11).
- Red at commit 1: `the note comes`.
- M10: in `place`, delete `arrived ? [] : `. Reds `no ring and no manicule`.
- M11: `if (!arrived) move(...)` becomes `move(...)`. Reds `the press onward is the browser's`.
- M12: the `arrived` branch's two lines become `finish();`. Reds `no seal written here`.
- M13: delete the `arrived` branch's `dropKey();`. Reds `the key leaves with the hash kept`.
- M14: in `bootHand`, `own ?? roadStep(steps, id)` becomes `own ?? null`. Reds `the note comes`.
- M15: in `roadStep`, delete ` && s.leaves !== null`. Reds PK14 (`a step addressed to another room than the one booted`) and PK31.

**T4. PK50.**
```ts
test("PK50 a road step the hand moves onto in place waits for its road as one opened on a page does: Next from the card step mounts View the prospect, whose press seals it and carries its key (Issue #1258 ruling 1; ruling 5)", async () => {
  const b = ticking("/explorer/?step=explorer-card#seed=42", CARD);
  await b.run();
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, true, "Next moves in place");
  const step = stepOf("explorer-view-prospect");
  assert.equal(b.document.querySelector(".primer-slip-title")?.textContent, headOf(step.lesson, step.n, step.of));
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "not sealed before its road");
  press(b, "#place-card .pc-prospect");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "explorer-view-prospect", "sealed at its road's press");
  assert.equal(hrefOf(b, "#place-card .pc-prospect"), "/prospect/?step=explorer-view-prospect#seed=42&i=0");
});
```
- Red at commit 1: `not sealed before its road`.
- M20: in `move`, `mountStep(env, steps, chrome, target)` becomes `mountStep(env, steps, chrome, target, true)`. Reds `sealed at its road's press`, PK43 and PK46.

**T5. PK51.**
```ts
test("PK51 a road that leaves by script asks the hand for its address: while the step whose road it is stands undone, the room's address for it, made root-absolute, takes the step's key; its press seals the step whatever key is held, the room's script leaving in this tab; another press, a step done and a step set aside give the room's address back unchanged (Issue #1258 ruling 1)", async () => {
  const body = `<button id="chart-drawer-tab">The Drawer</button><button id="table-road"><span class="verb">Take the table to</span><span class="room">The Portfolio</span></button>`;
  const url = "./portfolio/#seed=42&table=x";
  const b = booted("/explorer/?step=explorer-to-portfolio#seed=42&table=x", STEPS, true, { body });
  await b.run();
  const road = b.document.querySelector("#table-road");
  const tab = b.document.querySelector("#chart-drawer-tab");
  assert.ok(road !== null && tab !== null);
  assert.equal(roadOut(road, url), "/explorer/portfolio/?step=explorer-to-portfolio#seed=42&table=x", "the key rides");
  assert.equal(roadOut(tab, url), url, "another press");
  press(b, "#table-road .room", { shiftKey: true });
  assert.equal(
    b.store.held[PRIMER_STORE_KEY],
    "explorer-to-portfolio",
    "sealed at the press, a modifier key and all, since the room's own script leaves in this tab",
  );
  assert.equal(roadOut(road, url), url, "a step done");
  const aside = booted("/explorer/?step=explorer-to-portfolio#seed=42&table=x", STEPS, true, { body });
  await aside.run();
  press(aside, ".primer-slip-aside");
  const again = aside.document.querySelector("#table-road");
  assert.ok(again !== null);
  assert.equal(roadOut(again, url), url, "a step set aside");
});
```
- Red at commit 1: `the key rides`.
- M16: in `roadOut`, delete ` || !press.matches(held.step.leaves)`. Reds `another press`.
- M17: in `holdRoad`'s release, delete `if (held === mine) held = null;`. Reds `a step done`.
- M18: in `mountStep`'s road branch, delete `holdRoad(step, address),`. Reds `the key rides`.
- M22: in `watchRoad`, delete `road.matches("a[href]") && `. Reds `sealed at the press, a modifier key and all, ...`.

**T6. PK52, new file `test/site/chart-drawer-road.test.ts`.**
```ts
import test from "node:test";
import assert from "node:assert/strict";
import { holdRoad } from "../../src/site/shared/primer/hand-road.ts";
import { stepAddress } from "../../src/site/shared/primer/hand-steps.ts";
import { emitTable, tableHash } from "../../src/site/shared/table-address.ts";
import { drawer } from "../../test-support/chart-drawer-harness.ts";
import { installShim } from "../../test-support/element-shim.ts";
import { stepOf } from "../../test-support/hand-steps.ts";
import { surveyAt } from "../../test-support/table-address-fixtures.ts";

installShim();

test("PK52 the Chart Table's road leaves for the Portfolio through the pointing hand: while the hand holds the step whose road it is, the address it leaves for carries that step's key, and otherwise it is the room's own (Issue #1258 ruling 1)", () => {
  const { table, els } = drawer();
  const sheets = [surveyAt(1)];
  table.restore(sheets);
  const HASH = "#seed=42";
  const location = { href: "", hash: HASH };
  (globalThis as { window?: unknown }).window = { location };
  (els.road as unknown as { matches: (css: string) => boolean }).matches = (css) => css === "#table-road";
  const portfolio = `/explorer/portfolio/${tableHash(HASH, emitTable(sheets))}`;
  els.road.fire("click");
  assert.equal(location.href, `./portfolio/${tableHash(HASH, emitTable(sheets))}`, "no step held: the room's own road");
  const release = holdRoad(stepOf("explorer-to-portfolio"), () => `/explorer/?step=explorer-to-portfolio${HASH}`);
  els.road.fire("click");
  release();
  assert.equal(location.href, stepAddress("explorer-to-portfolio", portfolio), "the held step rides along");
});
```
- The element shim has no `matches`, so the test gives the road one; the shim's `fire` calls the road's listener.
- Red at commit 1: `the held step rides along`.
- M19: in `chart-drawer-bind.ts`, `roadOut(drawerEls.road, X)` becomes `X`. Reds `the held step rides along`.

**T7. The pins (Files 12, 13 and 15)** red at commit 1 on their `"road"` lines (PK6, PK20, PK21, PK23 to PK27) and on `the moves onto a road step` (PK43). PK14 stays green at both commits.

**T8. PW1, `e2e/suites/primer-reading-room.ts`** (commit 3). The file's opening comment line ends "and its pace step read again there with motion on; and the Journal's road carrying its step into the Ribbon by the press that leaves, never by the press that asks (Issue #1258 ruling 1)." Its imports gain `ROAD_ASK` (`src/site/shared/living-chart/voyage-log-panel.ts`), `handStepFor`, `handSteps` and `stepAddress` (`hand-steps.ts`), `onward` (`hand-words.ts`), `LADDERS`, `PRIMER_STORE_KEY`, `click` (`shape.ts`), `perform` and `press` (`e2e/support/primer-acts.ts`), `primerKit` beside `walkLadder`, `withReducedMotion`, `makeSettle`, `makeStep`, and `type Payload`. It adds:
```ts
const DESK = { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false } as const;
const ROAD = ".journal-dock .cr-road";

type Seen = {
  readonly path: string;
  readonly search: string;
  readonly sealed: boolean;
  readonly told: boolean;
  readonly label: string | null;
  readonly keyed: readonly string[];
  readonly done: string | null;
  readonly next: string | null;
};
const SEEN = (id: string): Payload<Seen> => `(() => {
  const t = (e) => (e ? e.textContent.replace(/\\s+/g, " ").trim() : null);
  const n = document.querySelector(".primer-slip");
  return {
    path: location.pathname,
    search: location.search,
    sealed: (localStorage.getItem(${JSON.stringify(PRIMER_STORE_KEY)}) || "").split(",").includes(${JSON.stringify(id)}),
    told: !!document.querySelector(${JSON.stringify(`${ROAD}[href]`)}),
    label: t(document.querySelector(${JSON.stringify(`${ROAD} .cr-road-label`)})),
    keyed: [...document.querySelectorAll("a[href]")].filter((a) => !a.closest(".primer-slip")).map((a) => a.getAttribute("href")).filter((h) => new URL(h, location.href).searchParams.has("step")),
    done: n ? t(n.querySelector(".primer-slip-said > span")) : null,
    next: n ? t(n.querySelector(".primer-slip-next")) : null,
  };
})()`;

async function roadChecks(ctx: SuiteContext): Promise<void> {
  const step = makeStep(ctx);
  const k = primerKit(ctx, "/reading-room/");
  const across = makeSettle({ ...ctx, tolerant: true });
  await ctx.send("Emulation.setDeviceMetricsOverride", DESK);
  await withReducedMotion(ctx, async () => {
    await step(
      "PW1 the Journal's road carries its step by the press that leaves: the press that asks Leave the voyage? seals nothing and carries nothing, and the press after it opens the Ribbon with the step's note done, the store holding it and the key gone from the address",
      async () => {
        const road = handStepFor(handSteps(LADDERS), "reading-room-road", "/reading-room/");
        if (road === null) throw new Error("PW1: no reading-room-road opens the Reading Room");
        await k.bare("PW1");
        const threw = await k.arrive(stepAddress(road.id, road.at), "PW1");
        if (threw !== null) throw new Error(`PW1: the room threw while it opened: ${threw.slice(0, 300)}`);
        await k.settle(SEEN(road.id), (d) => d.told, "PW1: the road is told", k.waitTries);
        await perform(k, click(ROAD), "PW1 the press that asks");
        const asked = await k.settle(SEEN(road.id), (d) => d.label === ROAD_ASK, "PW1: the road asks", k.waitTries);
        k.check(
          "PW1 (a) the press the Journal holds back to ask seals nothing, the key stays and no road outside the note carries it",
          !asked.sealed && asked.search.includes(`step=${road.id}`) && asked.keyed.length === 0,
          JSON.stringify(asked),
        );
        await press(k, { kind: "click", css: ROAD });
        const there = await across(SEEN(road.id), (d) => d.path === "/ribbon/" && d.done !== null, "PW1: the Ribbon shows the step done", k.waitTries);
        k.check(
          "PW1 (b) the press that leaves opens the Ribbon with the note saying what the step did and turning onward, the store holding the step and the key gone from the address",
          there.done === road.see && there.next === onward(road.next?.word ?? null) && there.sealed && !there.search.includes("step="),
          JSON.stringify(there),
        );
      },
    );
  });
}
```
and `run` calls `await roadChecks(ctx);` after `walkLadder(...)`. The lookup throws inside the step, or `vellum/e2e-throw-inside-step` refuses the suite (measured); `press` takes the literal `{ kind: "click", css: ROAD }`, since `click()` returns the wider `Act`.

- **Ledger line.** The journey: the Primer, which Alex rules critical, a lesson's road out of the Reading Room into the Ribbon. Why no unit test holds each claim: (a) whether the hand reads a press after the room holds it back is the order of a real browser's event phases, and linkedom runs a target's own listeners before every document listener whatever its phase (`out/1258-road-dry-run/1258-road-capture.ts`), so M6 reds no unit test (`1258-road-mutate.log`); (b) the browser following the keyed link, the Ribbon keeping `?step=` until the hand boots there, and the hand's mount in a real room. What the room past the first alone runs: the Ribbon runs the mount of a step that arrived by its road, which no other browser check reads. The Explorer's link roads and the Chart Table's button are not read in the browser: PK48 to PK52 hold their logic, and the acceptance census (Evidence) reads all 16 once on the built site.
- **What the step holds:** two claims, (a) and (b), each held nowhere else, on two rooms; so the step is thin. **Its seconds** are read from the pull request's own CI run as `handbook/specs/settle-doctrine.md` "Who finds a slow step" says, from the log's timestamps; locally the whole suite took 11.6 s with the walk (`e2e-primer-reading-room-spike.log`).
- **Readings, the fixture** (`node out/1258-road-dry-run/1258-road-probe.ts pw1 fixture`, log `out/1258-road-dry-run/1258-road-probe-pw1-fixture.log`, build of `8a84da2f` with the spike): (a) `{"path":"/reading-room/","search":"?step=reading-room-road","sealed":false,"told":true,"label":"Leave the voyage?","keyed":[],...}`, passing (a); (b) `{"path":"/ribbon/","search":"","sealed":true,...,"done":"It asks Leave the voyage? first; then the Wayfarer's Ribbon unrolls that road.","next":"Next, Read ›"}`, passing (b), the note 472 ms after the press. The planned check itself passed on that build (`e2e-primer-reading-room-spike.log`).
- **Readings, under M7, the key not written** (staged by a document listener added after the hand's that puts the road's own address back before the browser follows it; `node out/1258-road-dry-run/1258-road-probe.ts pw1 mutation`, log `1258-road-probe-pw1-mutation.log`): (b)'s wait times out on `{"path":"/ribbon/","search":"","sealed":true,...,"done":null,"next":null}`, so PW1 reds.
- **Readings, under M6, the watch at the capture** (`doc.addEventListener("click", listener, true)` and its remove): no probe stages it without editing source, so the bar's reading is UNVERIFIABLE. The planner took it on a build of the spike with M6 edited in (`build-m6.log`, `1258-road-probe-pw1-m6.log`), which is not a staged reading: (a) `{"search":"","sealed":true,...,"keyed":["/ribbon/?step=reading-room-road#seed=42&style=antique&a=0&b=23"],...}`, failing (a).

**T9. PH9, made longer** (File 14). Its claims are unchanged, on one room; the press is set-up for the same done note.
- **Ledger line.** The journey: the Primer. No room or window is added. The step stays thin; its seconds are read from the pull request's CI run.
- **Readings, the fixture** (`node out/1258-road-dry-run/1258-road-probe.ts ph9 fixture`, log `1258-road-probe-ph9-fixture.log`, 1024 by 768): `{"done":true,"fonts":"loaded","past":0.0125,"act":470.625,"lines":1.2346,"room":470.6,"rows":2}`. (a) 0.0125 ≤ 0.5, (b) 470.625 ≥ 470.1, (c) 2 rows: the numbers PH9's dated lines already carry. The planned PH9 passed on that build (`e2e-primer-explorer-spike.log`).
- **Readings, under M21, the press not taken** (in `watchRoad`, delete `pressed(road);`; staged by a capture-phase document listener that holds the press back before the hand's listener sees it; `node ... ph9 mutation`, log `1258-road-probe-ph9-mutation.log`): the wait times out on `{"done":false,...}`, so PH9 reds.

**Who proves what:** `vellum-guard-prover` owes PK47 to PK52, the rewritten pins, PW1 and PH9's new press, with M1 to M5 and M7 to M22 by line. M6 is run against PW1 alone: it reds no unit test (a named blind spot of PK48, linkedom having no capture phase), and its red is PW1 (a)'s. M13's text is the `arrived` branch's `dropKey();`, not `finish`'s.

## Order of commits

1. **The plan, the data, the stubs and the tests.**
   - Archive this plan, unchanged from the scratchpad's `1258-road-r1-plan.md`, as `handbook/plans/1200/1258/1258-road-plan.md`. It is finished before the branch carries any plan, so it is committed under the name of the plan it supersedes (workflow step 8); the first plan stays where the dispatcher archived it, Issue #1258 comment 7259139265.
   - Files 1, 2, 8 to 13 and 15, and the stubs of Files 3, 4 and 5.
   - `npm test -- test/site/primer-hand-road.test.ts test/site/chart-drawer-road.test.ts test/site/primer-hand-steps.test.ts test/site/primer-hand-note.test.ts test/site/primer-hand-in-place.test.ts test/site/chart-drawer-ceremony.test.ts` reds exactly PK6, PK20, PK21, PK23, PK24, PK25, PK26, PK27, PK43, PK47, PK48, PK49, PK50, PK51 and PK52, each on the assertion named.
   - Push.
2. **The implementation:** the bodies of Files 3 to 5, Files 6 and 7, and the doctrine (File 18). All unit tests green.
3. **The browser:** Files 14, 16 and 17.

## Rosters and doctrine

No roster is joined: the unit suite's glob finds the two test files; `test-support/` takes two shared helpers; PW1 joins a suite already listed; `hand-road.ts` matches the bundle test's `OWN` pattern. `/primer/steps.json` grows by `leaves`, which PK15 reads whole.

**`handbook/specs/ui-design.md`, The Primer's pointing hand (269).** Old: "**Provisional until used (Issue #1258 comment 7248831022, ruling 6):** the ring on the turned-up corner. Where a step names more than one control". New: "**Provisional until used (Issue #1258 comment 7248831022, ruling 6):** the ring on the turned-up corner. A step whose road leaves for another room is sealed at a press of that road, never on arrival, and the press carries the step to the room the road opens, where its note stands done, saying what it did, with the road back to its step on the Primer, "‹ Back a step" and the press onward, those two each opening their step at that step's own address, and with no ring and no manicule, since what the step names stands in the room it left; a press the room holds back, as the Journal's road holds its first to ask "Leave the voyage?", carries nothing, and nor does a press on a road that is a link made with a modifier key or another button, which the browser opens apart (`leaves` in `src/site/shared/primer/shape.ts`; `watchRoad` in `src/site/shared/primer/hand-watch.ts`; `roadStep` in `src/site/shared/primer/hand-steps.ts`; `PW1` in `e2e/suites/primer-reading-room.ts`). **Provisional until used (Issue #1258 comment 7248831022, ruling 1; comment 7259162831):** a road carrying its step into the room it opens, the Gallery's plates among the roads, the step sealed at the road's press. Where a step names more than one control". The planner's tree holds this edit, with the first plan's citation, and the two below (`1258-road-spike-docs.py`).

**`handbook/specs/explorer-doctrine.md` (313).** Old: "no room reads it but the pointing hand, no room's own address write or road carries it, the hand's own presses onward and back a step". New: "no room reads it but the pointing hand, no room's own address write or road carries it save where the hand writes it at the press of a road step's road, onto that road's own address made root-absolute and given back a frame later, or into the address the Chart Table's road, which leaves by script, asks the hand for (`keyRoad` and `roadOut` in `src/site/shared/primer/hand-road.ts`), so the room the road opens shows the step done and drops the key, the hand's own presses onward and back a step".

**`handbook/specs/rulebook.md` (100).** Old: "a slip and a ring a room lays over its own furniture for the one step a reader arrived to do." New: "a slip and a ring a room lays over its own furniture for the one step a reader arrived to do, and the slip alone, done, in the room a step's road opens (Issue #1258 ruling 1)."

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`.
- `npm test`, then `npm run astro:generate`.
- `npm run build`, then, one at a time: `VELLUM_E2E_SUITES=primer-reading-room npm run test:e2e` (PW1 and the walk); `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` (PH1 to PH9 and the walk); `VELLUM_E2E_SUITES=chart-drawer npm run test:e2e` (the Chart Table's road with no step held).
- **The acceptance, on the branch's build:** copy `out/1258-road-dry-run/1258-road-probe.ts` from the main checkout's `out/1258-road-dry-run/` into the tree's own `out/1258-road-dry-run/`, then `node out/1258-road-dry-run/1258-road-probe.ts census`. It must print 16 `REACHED` lines and no `FAILED` line, and in every `REACHED` line `note.done` equal to the step's `see`, `shown.rings` and `shown.hands` 0, `where.sealed` true and `where.search` empty; and in every `BEFORE` line `where.sealed` false and `roads` `[]`. The PR body quotes it; a pull request comment carries the lines (workflow step 10).
- **The seconds** of PW1's and PH9's steps, from the pull request's CI run, as Tests says.
- **`vellum-plate-reader`** is owed at step 11: the three rooms a road opens (the Prospect from View the prospect, the Print Room from Take to The Print Room, the Explorer from the Writing Room's Explore it) at 1280 and 1024, against the ruled stills `out/1258-road/*-b-in-the-room-it-reaches-proposed-*.png` ("Build as shown", comment 7259162831) and the step 6 read in `out/1258-road-plate/`.

## Calls made (Alex let them stand, comment 7259162831)

- **C1. Every road step carries, the 16 of the Design table**, not only the ten the sitting listed. Rule: ruling 1's own words, "The road a step names carries the step"; `prospect-enter`, `ribbon-pill`, `ribbon-end`, `explorer-portfolio-take` and `seed-of-the-day-to-explorer` name their road in braces. `gallery-open`, which names none, carries too, as menu 2 ruled.
- **C2. A step names its road in its data** (`leaves`), as the Design says. Rule: `read: "road"` is a dress, not a destination (measured); the house's form for what a step does is the ladder's data, which the unit suite can read.
- **C3. The key rides on the road's own address for one frame**, written at the press and given back after, so the page the browser's Back restores finds the road keyless. Rule: PH1 (d), no road carries the key at rest; `handbook/specs/explorer-doctrine.md` 313, as edited.
- **C4. The press is read at the bubble, and a press the room holds back carries nothing:** the Journal's road is sealed at the press that leaves, never at its question. Rule: ruling 1, "sealed at the press of the road"; the first press asks and does not take the road.
- **C5. A press on a road that is a link, made with a modifier key or another button, is the browser's**: no seal and no key, the room opening apart, bare, and this page keeping the step undone. The Chart Table's button is not exempt: its script leaves in this tab whatever key is held, so the step is sealed and carried. Rule: G's call C4 for the in-place Next; ruling 1, sealed at the press that takes the road.
- **C6. The Chart Table's road asks the hand** (`roadOut`), the one room change this pull request makes. Rule: `handbook/specs/explorer-doctrine.md` 313, "no room reads it but the pointing hand": the room hands its address to the hand, which writes the key.
- **C7. The room a road opens** shows the note done with no ring and no manicule, writes no seal, drops the key, and wires no Next in place. Rule: ruling 1's words for what it shows; the press is the seal (ruling 1); N3 drops a done step's key; G's plan was wrong that `movesInPlace` is false there (Recon).
- **C8. A road step's key shows its note done in any room but its own**; the room is not checked against where the road goes. Rule: the key reaches another room only through the hand's own press; a destination field is a datum no unit test can hold against the page.
- **C9. A reload in the room a road opens shows no note**, the key having left its address, as for any done step. Rule: Issue #1155 N3; ruling 1 amends where the key goes, not when it leaves.
- **C10. At the press the room left marks the step done and drops its key** (`finish`), so a Back that keeps the page shows the step done (measured, `1258-road-probe-back.log`).
- **C11. One browser check, PW1, on the Journal's road; PH9 presses its road.** No browser check of the link roads beyond PW1, none of the Chart Table's button. Rule: `handbook/specs/check-placement.md`, a claim goes to a unit test wherever one can hold it; `handbook/specs/settle-doctrine.md`, one claim reached by several paths where one would do is needless.
- **C12. PW1 carries no health line of its own:** PW0 gates the walk alone, and a throw in the hand's mount reds PW1 (b). Rule: lean; the Ribbon's own suite gates its boot.
- **C13. Test ids PK47 to PK52 and PW1**, in two new files: `test/site/primer-hand-note.test.ts` stands at 395 lines and `test/site/chart-drawer-ceremony.test.ts` at 392. PK46 is G's, merged.
- **C14. G's `press` and the ceremony's `drawer` move to `test-support/`**, shared. Rule: one helper, one home; the lint refused the copy.
- **C15. The rulebook's exception names the slip in the room a road opens.** Rule: workflow step 8, doctrine moves with the code.
- **C16. PK14 reads `prospect-note`**, an arrival step that is not a road.

## Open decisions

none

## Stop conditions

- **A named file moved since planned-at:** `git diff --stat 77383fe3 origin/main -- <each file under src/, test/, test-support/ or e2e/ in Files>`; a hunk that touches `bootHand`, `mountStep`, `move`, `finish`, `teardown` or the seal-arming lines, `HandStep`, `handSteps`, `sealWhen`, `stepAddress`, `watchUse`, the road handler in `chart-drawer-bind.ts`, `booted` or `press` in the tests, PK43's tail or PH9 is a hand-back.
- **Commit 1 does not red exactly the 15 named**, each on its assertion, or any other unit test reds.
- **A mutation M1 to M5 or M7 to M22 does not red as named,** or M6 does not red PW1 (a).
- **PW1's first local run** reads (a) or (b) on the wrong side of its assertion, which is where M6's UNVERIFIABLE reading would show.
- **PH9's fixture at 1024 reads otherwise than** past 0.0125, act 470.625, room 470.6 and 2 rows on the Mac: its dated witness lines would be wrong.
- **PW1's or PH9's step is too slow** by "Who finds a slow step" (a thin step: one reading over 20 s, or a median of three from 10 s): reworking it is a design call.
- **The acceptance census** reads a road not carried, a note absent or not done, a ring or manicule shown, or a key left at rest.
- **A road press a ladder names is not a link,** other than `#table-road`; or the census finds a road whose plain press the room holds back, other than the Journal's first.
- **The bundle test reds** on `hand-road.ts`, or the copy hunt or the lint refuses a moved helper or `hand-road.ts`.
