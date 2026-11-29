# Issue #1258 pull request G (`next-in-place`), revision 1: Next moves the hand on in place where the next step needs what the reader made, and the bound atlas stays bound

**Revision 1 of `1258-next-plan.md`** (archived in Issue #1258 comment 7256655638). It folds in Alex's rulings on that plan's menu (comment 7258073941):
- **Menu 1, "Only where needed":** Next moves in place on the 8 presses the plan named, and every other Next reloads as today. This amends ruling 5, which named every same-address Next.
- **Menu 2, "First thumbnail":** once the atlas is bound, the Print Room's thumbnail step rings its first thumbnail, on a fresh page as after Next.
- **Menu 3, "No, fresh page":** "‹ Back a step" always opens a fresh page, as PR #1516 built it, so the in-place path is Next's alone. The first plan's Back wiring, its PK42 and PK44 halves and its mutation M13 are gone. In their place, PK43 asserts that Back a step is left to the browser, and the new M13 adds the Back wiring back to show that check fails.
- **Calls C1 to C12 stand.**

The other options' fold notes are gone, and nothing the build carries reads them. Every reading, still and other call of the first plan stands.

**Planned at:** origin/main `59dbbb5909f08bdda45120331b074e45f6a14185`, fetched again and unmoved since the first plan. Issue #1258 read at 49 comments shown, 0 withheld, the newest 7258073941 (the rulings); the one before it, 7256655638, is the first plan's archive.

**Rulings:**
- This plan's menu: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7258073941:
  - menu 1, "Only where needed";
  - menu 2, "First thumbnail";
  - menu 3, "No, fresh page".
- Ruling 5, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022: "Next within one room keeps what the reader made: where the next step opens on the same address, Next moves the hand on without reloading (the bound atlas stays bound). Amends Issue #1253 P2 a." Menu 1 above amends it.
- Ruling 12, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551: what rulings 1 to 11 change is provisional until used.

**Builds after:** nothing. A to F, I, J1, J2 and K are on main. H (`road`) follows G.

## Recon

`vellum-spec-recon` at `59dbbb59` (claims file `out/1258-next-recon/claims.jsonl`): 18 claims, 18 CURRENT, 0 STALE, 0 UNVERIFIABLE. Folded:
- **Cosmetic:** the pointing-hand paragraph is `handbook/specs/ui-design.md` line 269, not 270 as the sitting's plans say. This plan names 269.
- **Rejected, in writing:** recon said G "must also change the `booted` guard in `bootHandOnce`". It need not: a move in place never boots again, it mounts the next step from the steps the boot already fetched (`mountStep`, below). PK43 pins `fetched()` at 1.
- **Recon's open questions:**
  - 1, the ring over a bound atlas: ruled, menu 2.
  - 2, Back in place: ruled, menu 3.
  - 3, history: call C3.
  - 4, Next from a step not done: call C6.
- Recon found no line in `handbook/`, `.claude/`, `src/`, `test/` or `e2e/` that states Issue #1253 P2 a ("Bind first"); only archived plans name it, and they stay as written.

## What the planner measured, and why ruling 5 was re-taken

Ruling 5's menu said 46 of the 68 same-room Next presses open on the same address and would move in place. The count stands (`out/1258-next-dry-run/1258-next-census.ts`, log `1258-next-census.log`). What the menu did not have is what each of those 46 steps meets when it opens on the page the step before left, not on its own fresh address.

**The spike** (uncommitted, in the planner's tree over `59dbbb59`): `mountStep` as designed below, with the rule, Back and the ring chosen by a global the probes set before the page's scripts run.

**The walk** (`out/1258-next-dry-run/1258-next-walk.ts <label> <arm-json>`, 1280 by 800, reduced motion) takes every run of steps on one address and walks it by real presses on the note's Next. For each step it reads:
- whether the press kept the page;
- what its rings enclose;
- whether its named controls read as quoted;
- whether the hand seals it once its acts are done.

At each run's end it presses Back a step once.

**Every same-address Next in place** (log `1258-next-walk-all.log`): every press kept the page and every note was one. But three steps then cannot be completed, and one names the wrong town:
- **`explorer-archipelago` never seals.** After the play step before it the world is the reader's own number (the walk typed 1155), so the title reads "The Vauldgrei Archipelago", never "The Rahai Archipelago".
- **`explorer-anew` never seals.** The style step earlier in the run chose ink, and the Glass drafts no finer survey in ink, so the corner never comes.
- **`ribbon-turn-about` never seals.** After "Choose another town" the road turns to "Paukilua to Laukuwelua", never "Homaitani to Laukuwelua".
- **`ribbon-end` names the wrong town.** It seals on arrival, but its sentence says "See Homaitani in The Prospect" while its press reads "See Laukuwelua in The Prospect".

**Under the rule this plan builds** (log `1258-next-walk-first.log`): 8 Next presses moved in place, and all 38 others loaded as today. Every step sealed except two the probe cannot finish, which a page load meets the same way:
- **`explorer-lay-prospect`:** the press on the note shuts the town's card, as a fresh page opens with it shut. The ring falls to the town, which the probe does not press.
- **`seed-of-the-day-share`:** Share shows only after a find.

**Every room rewrites its address on arrival.** For example, `/print-room/#seed=42` becomes `#seed=42&style=antique&legend=1&arms=0&beasts=0` (`ARRIVED` lines, `1258-next-probe-main-2.log`). So "the same address" can only be read from the steps' data, never from the live bar (call C2).

**The Print Room's atlas across Next** (`out/1258-next-dry-run/1258-next-stills.ts <label> [arm-json]`, logs `1258-next-stills-*.log`, stills in `out/1258-next/`, 1280 by 800 and 1024 by 768):
- **Main** (`control`): Next reloads (`kept` false), the Contents hold 0 thumbnails, and the turn step rings "Bind the atlas" again.
- **The spike:** `kept` true, 13 thumbnails, the bound status kept and one note.
- **The chart re-fits under the moved note:** the sheet's top stands at 227.6 px, under the note's bottom at 213.6 px, as on main's fresh turn step.
- **The ruled ring:** the first thumbnail, in `b-turn-spike-thumbs-1280.png` and `-1024.png`. The keep step reached by one more Next is in `c-keep-spike-thumbs-*.png`.

**The step 6 plate read** (`vellum-plate-reader`, `out/1258-next-plate/`, log `plate-thumbs.log`):
- On every arm and at both widths, nothing is clipped or covered, nothing scrolls sideways, and there are no console errors or 4xx.
- The thumbnail ring encloses the first thumbnail alone, 131.4 by 106.2.
- `elementFromPoint` hits the thumbnail at its centre and at its four corners, and the manicule overlaps nothing.
- Its one remark is the keep step's manicule over `#zoom-in`, 25.4 px² (C11).

## Specs

- `handbook/specs/ui-design.md`: The Primer's pointing hand (269).
- `handbook/specs/explorer-doctrine.md`:
  - the sentence on the Primer's `step` key (313);
  - "The address is a photograph" (295);
  - Overlay lifecycle, "One mount, one overlay" (436).
- `handbook/specs/conventions.md`: The fidelity rule; "Do not state a provisional ruling in the same voice as a ratified one".
- `handbook/specs/check-placement.md`: The unit suite; The browser lanes, the bullets opening "A browser check is written" and "A claim goes to a unit test".
- `handbook/specs/settle-doctrine.md`: When a check leaves the run, "A check's coverage is needless" (why no browser check is added, C7).

## The design

**The rule** (menu 1, ruled). The note's Next moves the hand in place when the next step meets both conditions:
- it stands on this step's own address (`to.at === from.at`; the same address is the same room);
- it opens with acts its address cannot carry (`to.first.length > 0`), the precondition a reload throws away, as the bound atlas is.

**The 8 presses that move in place**, in ladder order: `explorer-view-prospect`, `explorer-take-road`, `explorer-lay-prospect`, `explorer-to-portfolio`, `writing-room-explore-it`, `print-room-turn`, `print-room-keep` and `print-room-road`.

**Everything else loads the page as today.**
- Every other Next loads the next step's own address.
- "‹ Back a step" always loads its own address, the fresh page PR #1516 built (menu 3).

The pure test is `movesInPlace(from, to)` in `hand-steps.ts`.

**The move** (`mountStep` in `src/site/shared/primer-hand.ts`):
- `bootHand` reads the key, fetches the steps and finds the step, as today, then hands the mount to `mountStep(env, steps, chrome, step)`. That holds everything `bootHand` holds today from `sealWhen` onward and returns the note it mounted.
- Inside it, `teardown` stops the watchers and the frame loop (`stop`) and removes every ring, the manicule and the note. The × calls `teardown` then `dropKey`, as today.
- Where the note's Next moves in place, a click listener on that link runs these, in order:
  1. Leaves a press with a modifier key or another button to the browser.
  2. Calls `preventDefault`.
  3. Notes whether the link held the focus.
  4. Calls `teardown`.
  5. Writes `stepAddress(target.id, withoutStep(pathname, search, hash))` through `env.replace`. That is the room's own path and photograph, with the step key swapped.
  6. Mounts the target from the same `steps`.
  7. If the link held the focus, focuses the new note's Next.
- The link keeps its `href`, so a new tab, or a press with scripts off, opens the step at its own address as today.

**The ring over work already done** (menu 2, ruled; `ringTargets` in `src/site/shared/primer/hand-geometry.ts`):
- An opening press counts as done while its own control stands and a wait after it stands.
- The opening-act fallback passes over a done press.
- Once every opening press is done (at least one exists), the ring holds the first of the step's own acts (`do`) whose control stands.
- Only `print-room-turn` reaches that last branch:
  - over a bound atlas it rings the first thumbnail;
  - before the atlas binds it still rings Bind;
  - while the atlas binds again (Bind greyed, the old thumbnails standing) it rings nothing, as PK36 pins today.
- This holds on any page, so after binding on a fresh thumbnail step the ring also moves from "Bind it again" to the thumbnail, as ruled.
- Measured: over every step, under every stand pattern, 456 cases in all, the new rule differs from main's in two. The patterns were all standing, none, each control of the step alone greyed, and each alone standing. Both differences are `print-room-turn` bound (`out/1258-next-dry-run/1258-next-rings-census.ts`, log `1258-next-rings-census.log`).

**Alternatives rejected:**
- **Compare the live address instead of the data:** every room rewrites its hash on arrival (measured above), so no press would ever move.
- **`history.pushState` with a `popstate` remount:** no room listens for `popstate`, and every room writes its address with `replaceState(null, ...)`. A pushed entry would bring back an address whose step nothing remounts (C3).
- **A per-step "opens fresh" mark on the four faulty steps:** a hand-kept list that no unit test can check against the page, since only the browser shows what a step meets after the one before.
- **Every same-address Next (46), or every one but a step sealed by its outcome (38):** Alex ruled "Only where needed".
- **Back a step in place:** Alex ruled "No, fresh page".
- **The note alone, or the ring kept on "Bind it again":** Alex ruled "First thumbnail".

## Files

1. **`src/site/shared/primer/hand-steps.ts`:** directly after `withoutStep`, add
   ```ts
   export const movesInPlace = (from: HandStep, to: HandStep): boolean => to.at === from.at && to.first.length > 0;
   ```
   Commit 1's stub is `to.at === from.at`.
2. **`src/site/shared/primer/hand-geometry.ts`:** `ringTargets` becomes the code below at commit 2. Commit 1 leaves it as on main.
   ```ts
   export function ringTargets(step: HandStep, stands: (css: string) => boolean): readonly string[] {
     const named = step.words.map((w) => w.css).filter(stands);
     if (named.length > 0) return named;
     const done = (i: number): boolean => {
       const a = step.first[i];
       return (
         a !== undefined &&
         a.kind !== "wait" &&
         stands(a.css) &&
         step.first.slice(i + 1).some((b) => b.kind === "wait" && stands(b.css))
       );
     };
     const first = step.first.find((a, i) => (i === 0 || a.kind !== "wait") && !done(i) && stands(a.css));
     if (first !== undefined) return [first.css];
     const presses = step.first.flatMap((a, i) => (a.kind === "wait" ? [] : [i]));
     if (presses.length === 0 || !presses.every(done)) return [];
     const own = step.do.find((a) => stands(a.css));
     return own === undefined ? [] : [own.css];
   }
   ```
3. **`src/site/shared/primer-hand.ts`** (commit 2):
   - The `./primer/hand-steps.ts` import gains `movesInPlace` and `stepAddress`.
   - `bootHand` becomes:
     ```ts
     export async function bootHand(env: HandEnv): Promise<void> {
       const id = stepIdOf(env.location.search);
       if (id === null) return;
       const steps = await env.fetchSteps();
       const step = handStepFor(steps, id, env.location.pathname);
       if (step === null) return;
       const chrome = env.doc.querySelector("header.chrome");
       if (chrome === null) return;
       mountStep(env, steps, chrome, step);
     }
     ```
   - A new module-internal `function mountStep(env: HandEnv, steps: readonly HandStep[], chrome: Element, step: HandStep): HTMLElement` holds today's body from `const { doc } = env;` (moved here) and `const when = sealWhen(step, env.device);` down to the three seal-arming lines. It is unchanged except for these four edits:
     - Directly before the `.primer-slip-aside` listener, add:
       ```ts
       const teardown = (): void => {
         stop();
         for (const r of rings) r.remove();
         hand.remove();
         note.remove();
       };
       ```
     - The aside listener's body becomes `teardown();` then `dropKey();`.
     - Directly before the last `frameId = env.frame(place);`, add:
       ```ts
       const move = (css: string, to: { readonly id: string } | null): void => {
         const link = note.querySelector<HTMLAnchorElement>(css);
         const target = to === null ? undefined : steps.find((s) => s.id === to.id);
         if (link === null || target === undefined || !movesInPlace(step, target)) return;
         link.addEventListener("click", (e) => {
           if (e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
           e.preventDefault();
           const held = doc.activeElement === link;
           teardown();
           const { pathname, search, hash } = env.location;
           env.replace(stepAddress(target.id, withoutStep(pathname, search, hash)));
           const next = mountStep(env, steps, chrome, target);
           if (held) next.querySelector<HTMLElement>(css)?.focus();
         });
       };
       move("a.primer-slip-next", step.next);
       ```
     - After the three seal-arming lines, add `return note;`.
   - `bootHandOnce` is unchanged. The file reads about 210 lines by the lint's count.
4. **`test-support/focus-record.ts`** (new, commit 1):
   ```ts
   export type Focused = { readonly el: Element; readonly opts: unknown };
   export function recordFocus(document: Document, element: { readonly prototype: Element }): Focused[] {
     const focused: Focused[] = [];
     const proto = element.prototype as unknown as { focus: (opts?: unknown) => void };
     proto.focus = function (this: Element, opts?: unknown) {
       focused.push({ el: this, opts });
     };
     Object.defineProperty(document, "activeElement", { configurable: true, get: () => focused[focused.length - 1]?.el ?? null });
     return focused;
   }
   ```
   It moves the recorder that `test/site/primer-bind.test.ts` holds inline, so the two fixtures share one copy and the copy hunt finds none. The `proto` alias is the form `no-param-reassign` accepts; the inline `element.prototype...focus =` form fails the lint.
5. **`test/site/primer-bind.test.ts`** (commit 1):
   - It imports `recordFocus` from `../../test-support/focus-record.ts`.
   - In `load`, delete `const focused: Array<{ el: Element; opts: unknown }> = [];`.
   - Delete the `Element.prototype ... .focus = function` override and the `Object.defineProperty(document, "activeElement", ...)` block, which follow `scrollIntoView`. In their place write `const focused = recordFocus(document, Element);`.
   - No test changes.
6. **`test-support/hand-boot.ts`** (commit 1):
   - `parseHTML` also hands back `Element`, and `const focused = recordFocus(document, Element);` follows it.
   - The address split becomes a local `const addressOf = (url: string): { pathname: string; search: string; hash: string } => ...`, today's split as its body. `location` is `addressOf(address)`, a mutable object.
   - `replace` becomes `(url) => { replaced.push(url); Object.assign(location, addressOf(url)); }`, so the fake follows `history.replaceState` as `window.location` does.
   - `more` gains `readonly cancelFrame?: HandEnv["cancelFrame"]`, and `cancelFrame` is `more.cancelFrame ?? (() => {})`.
   - The return gains `location` and `focused`.
7. **`test/site/primer-hand-in-place.test.ts`** (new, commit 1): PK42 to PK45 (Tests). It holds about 150 lines. `test/site/primer-hand-note.test.ts` is 19 lines under the cap.
8. **`handbook/specs/ui-design.md`** and **`handbook/specs/explorer-doctrine.md`** (commit 2): see Rosters and doctrine.

**Checked in the planner's tree** (uncommitted, over `59dbbb59`):
- The tree holds Files 1 to 7 exactly as written here. Their diff is `out/1258-next-dry-run/1258-next-r1-planned.diff`.
- On it, `npx tsc --noEmit`, ESLint and Prettier all pass over the seven files.
- The seven hand unit files pass, 59 of 59 (log `units-r1.log`).
- On the commit 1 stub (main's `primer-hand.ts` and `ringTargets`, and the stub `movesInPlace`), exactly PK42 to PK45 red, each on the assertion named, and the other 55 pass (log `units-stub-r1.log`).
- M1 to M17, each applied alone, red as named (`out/1258-next-dry-run/1258-next-mutate.ts`, log `1258-next-mutate-r1.log`).
- Prettier's own layout of any line here stands: `npm run format` writes it.
- No file passes 400 lines.

## Tests, in the order they are written

All four go in commit 1, with Files 1 (the stub), 4, 5 and 6. They red on the assertions named, and every other unit test passes.

**The new file's imports:**
- `test` from `node:test` and `assert` from `node:assert/strict`;
- `ringTargets` from `hand-geometry.ts`, `movesInPlace` and `stepAddress` from `hand-steps.ts`, and `headOf` from `hand-words.ts`;
- `LADDERS` and `PRIMER_STORE_KEY`;
- `booted`, `placeAt` and `rect` from `test-support/hand-boot.ts`;
- `STEPS` and `stepOf` from `test-support/hand-steps.ts`.

DOM nodes are compared with `assert.ok(a === b, ...)`, never `assert.equal`: an assertion diff of two linkedom nodes runs away with memory.

The file opens with these helpers:

```ts
const AT = "/print-room/#seed=42";
const THUMB = "#pr-contents .thumb";
const PHOTO = "#seed=42&style=ink&legend=1&arms=0&beasts=0";
const ATLAS = `<button id="pr-bind">Bind it again</button><ol id="pr-contents"><li><button class="thumb">I</button></li></ol><button id="pr-print">Print</button><button id="pr-download">Download</button>`;
function atlasBooted(id: string) {
  const frames = new Map<number, () => void>();
  let n = 0;
  const b = booted(stepAddress(id, AT), STEPS, true, {
    body: ATLAS,
    frame: (fn) => {
      n += 1;
      frames.set(n, fn);
      return n;
    },
    cancelFrame: (k) => void frames.delete(k),
  });
  placeAt(b.document, "#pr-bind", rect(900, 360, 120, 35));
  placeAt(b.document, THUMB, rect(960, 460, 120, 95));
  placeAt(b.document, "#pr-print", rect(900, 650, 60, 35));
  placeAt(b.document, "#pr-download", rect(1000, 650, 80, 35));
  const tick = (): void => {
    const due = [...frames.values()];
    frames.clear();
    for (const fn of due) fn();
  };
  return { ...b, frames, tick };
}
type Booted = ReturnType<typeof booted>;
const press = (b: Pick<Booted, "document" | "Event">, css: string, init: Record<string, unknown> = {}) => {
  const e = new b.Event("click", { bubbles: true, cancelable: true });
  for (const [k, v] of Object.entries(init)) Object.defineProperty(e, k, { value: v });
  b.document.querySelector(css)?.dispatchEvent(e);
  return e;
};
const title = (b: Pick<Booted, "document">): string | null | undefined =>
  b.document.querySelector(".primer-slip-title")?.textContent;
const headOfStep = (id: string): string => {
  const s = stepOf(id);
  return headOf(s.lesson, s.n, s.of);
};
```

**T1. PK42.**
```ts
test("PK42 the note's Next moves the hand in place only onto a step on the same address that opens with acts its address cannot carry: the Explorer's three card steps and its road to the Portfolio, the Writing Room's Explore it and the Print Room's thumbnail, keep and road steps (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", () => {
  const pairs = LADDERS.flatMap((l) => {
    const flat = l.lessons.flatMap((lesson) => lesson.steps).map((s) => stepOf(s.id));
    return flat.slice(1).map((b, i) => [flat[i]!, b] as const);
  });
  assert.equal(pairs.length, STEPS.length - LADDERS.length);
  assert.deepEqual(
    pairs.filter(([a, b]) => movesInPlace(a, b)).map(([, b]) => b.id),
    ["explorer-view-prospect", "explorer-take-road", "explorer-lay-prospect", "explorer-to-portfolio", "writing-room-explore-it", "print-room-turn", "print-room-keep", "print-room-road"],
    "onward",
  );
});
```
- It reads the pairs from the raw ladders. The list was taken from `out/1258-next-dry-run/1258-next-rule.ts` (log `1258-next-rule.log`, rule `first`).
- **Red at commit 1:** `onward`, since the stub gives 46.
- **Mutations**, on the `movesInPlace` line:
  - M1: delete `&& to.first.length > 0`. Reds `onward`, and PK43's `onto the impression step`.
  - M2: delete `to.at === from.at &&`. Reds `onward`.

**T2. PK43.**
```ts
test("PK43 a Next that moves in place keeps the page: the press is kept from the browser; the step's note, rings, manicule, watchers and frame loop go; the address takes the next step's key over the photograph the room wrote; and the next step mounts from the steps already fetched with rings and watchers of its own. A press with a modifier key or another button, a Next onto a step that opens with no act of its own, and Back a step are left to the browser (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", async () => {
  const b = atlasBooted("print-room-turn");
  await b.run();
  b.tick();
  b.location.hash = PHOTO;
  for (const init of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }])
    assert.equal(press(b, "a.primer-slip-next", init).defaultPrevented, false, `${JSON.stringify(init)} is the browser's`);
  assert.equal(press(b, "a.primer-slip-next").defaultPrevented, true, "the press is kept from the browser");
  assert.equal(b.document.querySelectorAll(".primer-slip").length, 1, "one note");
  assert.equal(title(b), headOfStep("print-room-keep"), "the note holds the next step");
  assert.equal(b.replaced.at(-1), `/print-room/?step=print-room-keep${PHOTO}`, "the next step's key over the room's own photograph");
  assert.equal(b.fetched(), 1, "from the steps already fetched");
  assert.equal(b.frames.size, 1, "one frame loop: the earlier step's is cancelled");
  b.tick();
  assert.deepEqual(
    [...b.document.querySelectorAll(".primer-ring")].map((r) => r.getAttribute("style")),
    ["left:894px;top:644px;width:72px;height:47px", "left:994px;top:644px;width:92px;height:47px"],
    "the next step's two rings, the earlier step's gone",
  );
  assert.equal(b.document.querySelectorAll(".primer-hand").length, 1, "one manicule");
  press(b, THUMB);
  assert.equal(b.store.held[PRIMER_STORE_KEY], undefined, "the earlier step's watcher is gone");
  press(b, "#pr-download");
  assert.equal(b.store.held[PRIMER_STORE_KEY], "print-room-keep", "the next step's watcher is armed");
  assert.equal(press(b, "a.primer-slip-prev").defaultPrevented, false, "Back a step is the browser's: it opens the step before on a fresh page");
  const load = atlasBooted("print-room-keep");
  await load.run();
  assert.equal(press(load, "a.primer-slip-next").defaultPrevented, false, "onto the impression step, which opens with no act of its own: the browser's");
  assert.deepEqual(load.replaced, []);
});
```
- **Red at commit 1:** `the press is kept from the browser`.
- **Mutations**, each by line in `src/site/shared/primer-hand.ts`:
  - M3: delete `e.preventDefault();`. Reds `the press is kept from the browser`.
  - M4: delete the line `if (e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;`. Reds `{"metaKey":true} is the browser's`.
  - M5: in `teardown`, delete `note.remove();`. Reds `one note`, and PK44's `Next moves in place`.
  - M6: `env.replace(stepAddress(target.id, withoutStep(pathname, search, hash)));` becomes `env.replace(stepAddress(target.id, target.at));`. Reds the address.
  - M7: in `teardown`, delete `stop();`. Reds `one frame loop`.
  - M8: in `teardown`, delete `for (const r of rings) r.remove();`. Reds `the next step's two rings`.
  - M9: in `teardown`, delete `hand.remove();`. Reds `one manicule`.
  - M10: in `move`, delete `|| !movesInPlace(step, target)`. Reds `onto the impression step`.
  - M13: after `move("a.primer-slip-next", step.next);`, add `move("a.primer-slip-prev", step.back);`. Reds `Back a step is the browser's`, the guard of menu 3.

**T3. PK44.**
```ts
test("PK44 a Next that moves the hand in place hands the keyboard's focus, where it held it, to the next step's Next; a press that held none hands none (Issue #1258 ruling 5)", async () => {
  const b = atlasBooted("print-room-turn");
  await b.run();
  b.document.querySelector<HTMLElement>("a.primer-slip-next")?.focus();
  press(b, "a.primer-slip-next");
  assert.equal(title(b), headOfStep("print-room-keep"), "Next moves in place");
  assert.ok(b.focused.at(-1)?.el === b.document.querySelector("a.primer-slip-next"), "Next hands the focus to the next step's Next");
  const fresh = atlasBooted("print-room-turn");
  await fresh.run();
  const before = fresh.focused.length;
  press(fresh, "a.primer-slip-next");
  assert.equal(fresh.focused.length, before, "a press that held no focus hands none");
});
```
- `fresh` is booted only after `b` is done, since each boot installs its own recorder.
- **Red at commit 1:** `Next moves in place`.
- **Mutations:**
  - M11: delete `if (held)` so the focus line always runs. Reds `a press that held no focus hands none`.
  - M12: delete the line `if (held) next.querySelector<HTMLElement>(css)?.focus();`. Reds `Next hands the focus to the next step's Next`.

**T4. PK45.**
```ts
test("PK45 once every press a step opens with is done, its control and a wait after it standing, the ring holds the first of the step's own acts that stands: the Print Room's thumbnail step rings the first thumbnail over a bound atlas, Bind before it binds, and nothing while it binds again; a step that opens with no press rings none of its own acts (Issue #1258 ruling 5; its pull request's menu, comment 7258073941)", () => {
  const turn = stepOf("print-room-turn");
  assert.deepEqual(ringTargets(turn, () => true), [THUMB], "bound: Bind it again and the thumbnails stand");
  assert.deepEqual(ringTargets(turn, (c) => c !== THUMB), ["#pr-bind"], "unbound: no thumbnail yet");
  assert.deepEqual(ringTargets(turn, (c) => c !== "#pr-bind"), [], "binding again: Bind greyed, the earlier thumbnails standing");
  assert.deepEqual(ringTargets(stepOf("explorer-look-about"), () => true), [], "the Explorer's look-about step, which opens with no press, keeps its note alone");
});
```
- **Red at commit 1:** `bound: Bind it again and the thumbnails stand`, since main gives `["#pr-bind"]`.
- **Mutations**, each by line in `ringTargets`:
  - M14: `return own === undefined ? [] : [own.css];` becomes `return [];`. Reds `bound`.
  - M15: in `done`, delete `stands(a.css) &&`. Reds `binding again`.
  - M16: in `done`, `step.first.slice(i + 1).some((b) => b.kind === "wait" && stands(b.css))` becomes `true`. Reds `unbound`.
  - M17: delete `presses.length === 0 || `. Reds `the Explorer's look-about step`.

**These stay green:**
- PK11, PK22 and PK36 (`ringTargets` and the greyed Bind);
- PK14, PK17, PK18, PK31, PK35, and PK38 to PK41;
- PB10 and the whole of `test/site/primer-bind.test.ts`, over the shared recorder.

**Who proves what:** `vellum-guard-prover` owes PK42 to PK45 and runs M1 to M17 by line over `test/site/primer-hand-in-place.test.ts`. M13 adds a line rather than deleting one. No browser check is added (C7), so the Tests line owes no readings.

## Order of commits

1. **The plan, the support, the stubs and the tests.**
   - Archive this plan as `handbook/plans/1200/1258/1258-next-plan.md`, its text unchanged from the scratchpad's `1258-next-r1-plan.md`. It is finished before the branch carries any plan, so it is committed under the name of the plan it supersedes (workflow step 8). The first plan stays where the dispatcher archived it, Issue #1258 comment 7256655638.
   - Files 1 (the stub), 4, 5, 6 and 7.
   - `npm test -- test/site/primer-hand-in-place.test.ts test/site/primer-bind.test.ts test/site/primer-hand-note.test.ts test/site/primer-rings.test.ts test/site/primer-hand-steps.test.ts` reds PK42, PK43, PK44 and PK45 on the assertions named, and nothing else.
   - Push.
2. **The implementation:** Files 1 (the body), 2, 3 and 8. The four go green.

## Rosters and doctrine

No roster is joined. The unit suite's own glob finds the new test file and `test-support/focus-record.ts`. `primer-hand.ts` and the tests read the new export `movesInPlace`.

**`handbook/specs/ui-design.md`, The Primer's pointing hand (269):**
- **The two presses' sentence.** Old: "and the press onward, those two each opening their step at that step's own address (`buildNote` in `src/site/shared/primer/hand-note.ts`);". New: "and the press onward, those two each opening their step at that step's own address (`buildNote` in `src/site/shared/primer/hand-note.ts`), save that where the step onward stands on this step's own address and opens with acts its address cannot carry, as the Print Room's thumbnail and keep steps open on a bound atlas, the press onward moves the hand onto it in the page, with no load, so what the reader made stays, and the address keeps the room's own photograph with that step's key in place of this one's (`movesInPlace` in `src/site/shared/primer/hand-steps.ts`; `mountStep` in `src/site/shared/primer-hand.ts`);".
- **The corner sentence.** Old: "the corner is ringed once it shows (`ringTargets` in `src/site/shared/primer/hand-geometry.ts`).". New: "the corner is ringed once it shows; and an opening press counts as done while its control and a wait after it both stand, so once every opening press is done the ring holds the first of the step's own acts whose control stands, as the first thumbnail of the Contents on the Print Room's thumbnail step once the atlas is bound (`ringTargets` in `src/site/shared/primer/hand-geometry.ts`).".
- **The provisional clause's citation.** Old: "**Provisional until used (Issue #1258 comment 7249018551, ruling 11; comment 7248831022, rulings 2 and 3):**". New: "**Provisional until used (Issue #1258 comment 7249018551, ruling 11; comment 7248831022, rulings 2, 3 and 5; comment 7258073941):**".
- **The provisional clause's last item.** Old: "and the note's row with its press back a step, waiting and done (rulings 2 and 3).". New: "the note's row with its press back a step, waiting and done (rulings 2 and 3), and the press onward that moves the hand in place, with the ring on work already done (ruling 5, as comment 7258073941 ruled it)."

**`handbook/specs/explorer-doctrine.md` (313):**
- Old: "the hand's own presses onward and back a step write the next or the previous step's key in its place".
- New: "the hand's own presses onward and back a step write the next or the previous step's key in its place, and a press onward that moves the hand in place writes it into the address the room has written, its photograph kept (`mountStep` in `src/site/shared/primer-hand.ts`)".

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check`.
- `npm test`, then `npm run astro:generate`.
- `npm run build`, then, one at a time:
  - `VELLUM_E2E_SUITES=primer-print-room npm run test:e2e` (the Print Room's ladder walked step by step);
  - `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` (PH1 to PH9 over `bootHand`);
  - `VELLUM_E2E_SUITES=primer-writing-room npm run test:e2e`.
- **The acceptance**, on the branch's build. First copy the planner's two probes from the main checkout's `out/1258-next-dry-run/` into the tree's own `out/1258-next-dry-run/`. Then run:
  - `node out/1258-next-dry-run/1258-next-stills.ts built`. At both widths it must read:
    - `kept` true;
    - `thumbs` 13;
    - one ring holding `thumb` on the turn step;
    - one ring holding `print+download` on the keep step.
  - `node out/1258-next-dry-run/1258-next-walk.ts built '{}'`. It must read:
    - "in place" for exactly the eight steps PK42 names, and "page load" for the other 38;
    - every `BACK` line "page load";
    - `sealed` "yes" for every step but three: `explorer-lay-prospect` and `seed-of-the-day-share`, which a page load meets the same way, and `reading-room-pace`, which reads "never".

  The PR body quotes both readings, and a pull request comment carries the tables (workflow step 10).
- **`vellum-plate-reader`** is owed at step 11. It reads the Print Room's turn and keep steps reached by Next at 1280 and 1024, against:
  - the ruled stills, `out/1258-next/b-turn-spike-thumbs-*.png` and `c-keep-spike-thumbs-*.png`;
  - its step 6 read, in `out/1258-next-plate/`.

## Calls made (Alex let them stand, comment 7258073941)

- **C1. A move in place is a teardown and a fresh mount in the same page.**
  - The press is kept from the browser.
  - The step's note, rings, manicule, watchers and frame loop go, as the × sets a step aside.
  - The next step mounts from the steps already fetched.
  - Rule: ruling 5, "moves the hand on without reloading"; `handbook/specs/explorer-doctrine.md`, "One mount, one overlay", whose teardown removes every match.
- **C2. The address the move writes is the room's own path and photograph with the next step's key, not the next step's `at`.** "The same address" is read from the steps' data.
  - Rule: `handbook/specs/explorer-doctrine.md` 295, "The address is a photograph". Every room rewrites its hash on arrival, so the bar must keep what the room drew, and a live comparison would never match.
- **C3. The move writes by `replaceState`, adding no history entry.**
  - Consequence: after a move in place, the browser's own Back leaves the room for the page before it in one press.
  - Rule: the hand writes only through `env.replace` (`handbook/specs/explorer-doctrine.md` 313, "in its place"). No room listens for `popstate`, and every room writes `replaceState(null, ...)`.
- **C4. A press with a modifier key or another button is the browser's.** It opens the step at its own address, as today.
  - Rule: the link keeps its `href`, and a new tab has no page to keep.
- **C5. Focus.** A Next that held the keyboard's focus hands it to the new note's Next. Each of the eight steps Next moves onto has a Next of its own (`1258-next-rule.log` and the ladders), so no fallback is written.
  - Rule: `handbook/specs/ui-design.md` 287, "a press on Skip or Back keeps the keyboard on the walk"; F's call C10.
- **C6. Seals are unchanged.** Next from a step not yet done leaves it unsealed, as a page-load Next does.
  - Rule: ruling 5 changes how Next moves, not when a step is sealed; ruling 1 (H) changes sealing for roads alone.
- **C7. No browser check.**
  - A unit test holds the logic of each claim: the press kept from the browser, the swap, the address, the watchers, the frame loop, the focus and the ring.
  - PH1 to PH9 read `bootHand`'s wiring in a real room, and they stay.
  - The look belongs to the stills and to step 11's plate read.
  - Rule: `handbook/specs/check-placement.md`, "A claim goes to a unit test wherever one can hold it alone"; `handbook/specs/settle-doctrine.md`, a check is needless where a unit test holds a claim's logic and another check that stays reads its path.
- **C8. `bootHandOnce` keeps its once-guard** (recon's finding rejected, above).
- **C9. Test ids PK42 to PK45, in a new file `test/site/primer-hand-in-place.test.ts`.**
  - Rule: `test/site/primer-hand-note.test.ts` reads 381 lines by the lint's count against the 400 cap.
- **C10. The focus recorder moves to `test-support/focus-record.ts`, shared by the bind tests and the hand's boot fixture.**
  - Rule: one helper, one home. On K, the copy hunt refused a second copy of a four-line helper (Issue #1258 comment 7250895624).
- **C11. The manicule's 25.4 px² over `#zoom-in` on the keep step is left as it is.**
  - G does not touch the named-controls branch of `ringTargets`, `ringsOf` or `handSpot`. Wherever Print and Download stand, the keep step's ring and manicule are drawn as main draws them.
  - Main was not measured bound on the keep step, so the overlap on main is argued from the code, not read.
  - Rule: `vellum-footguns` Gate 5 item 7, a sibling not caused here; ruling 12 ratified the hand's seat. The dispatcher may file it.
- **C12. `mountStep` stays module-internal.** H extends it in the same file.
  - Rule: an export nothing outside the file reads is dead.

## What H (`road`, ruling 1) needs from G

- **`mountStep(env, steps, chrome, step)` is the one place a step mounts.** It lives in `src/site/shared/primer-hand.ts` and returns the note. H adds one case: a road step's key arriving in the room its road reaches.
  - `bootHand` finds a step only on its own route (`handStepFor`), so H finds the road step there by id.
  - H shows it done at once, as an arrival step's `finish` does today, with E's sentence and F's presses.
- **Only Next moves in place** (menu 3).
  - "‹ Back a step" is a plain link to the step before's own address, a page load, wherever the note stands. So in the room a road reaches, it opens the step before the road in the room the road left, as F built it.
  - H wires no Back into `mountStep`'s `move`. PK43's `Back a step is the browser's` holds that.
- **The road step's Next in the room it reaches never moves in place.** Its `at` is the room it left, so `movesInPlace` is false. That note's presses need nothing new from H.
- **`teardown` is the one way a mount leaves.** It cancels the frame loop, stops the watchers, and removes every ring, the manicule and the note. H's press on a road must not leave a second mount behind.
- **The key on a road's `href` at the press:** H writes it in G's form, `stepAddress(id, <the road's own href>)`, never at rest, so PH1 (d) holds.
- **Four of G's eight in-place steps are roads H rewrites:**
  - `explorer-view-prospect`;
  - `explorer-take-road`;
  - `explorer-to-portfolio`, the button `#table-road`, one of H's two named exceptions;
  - `writing-room-explore-it`, the road in Alex's note "Same 'lost' problem when clicking A world from a sentence".

  Each mounts in place by `mountStep` after a Next, and today seals on arrival. `mountStep` must arm H's seal at the road's press on that path too, not only on a page load, and H's planner keeps PK43's path working.

## Open decisions

none

## Stop conditions

- **A named file moved since planned-at** in what this plan edits. Check with `git diff --stat 59dbbb5909f08bdda45120331b074e45f6a14185 origin/main -- <file>`, then read the hunks. A hunk that touches any of these is a hand-back:
  - `bootHand` and `bootHandOnce`;
  - `HandStep`, `withoutStep`, `stepAddress` and `ringTargets`;
  - `booted` in `test-support/hand-boot.ts`;
  - `load` in `test/site/primer-bind.test.ts`;
  - the pointing-hand paragraph;
  - `explorer-doctrine.md` 313.

  H is the likely one.
- **Commit 1 does not red exactly as named,** or any other unit test reds at commit 1. PB10 and the bind tests over the shared recorder are the likely ones.
- **PK43's ring styles differ from those written:** K's `ringsOf`, `RING_PAD` or `RING_LINE` has moved.
- **A red the plan does not name at commit 2:** any unit test, a PH check, or a step of the three ladder suites.
- **The acceptance probes read otherwise than the Evidence line says:**
  - the stills probe reads `kept` false, 0 thumbnails, or a turn-step ring that does not hold `thumb`, at either width;
  - the walk reads "in place" on a step outside the eight, a `BACK` line "in place", or a seal missing outside the three named.
- **The copy hunt or the lint refuses** `focus-record.ts`, the new test's helpers or `mountStep`.
