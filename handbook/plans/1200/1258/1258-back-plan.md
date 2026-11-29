# Issue #1258 pull request F (`back`), revision 1: "‹ Back a step" in the hand's note and at a room's end on the Primer page, as ruled

**Revision 1 of `1258-back-plan.md`** (archived in Issue #1258 comment 7251342462). It folds in Alex's rulings on that plan's menu (comment 7255580290):
- **Menu 1, "In the button row":** the note's press stands in the row, between Back to The Primer and Next, in the row's own dress. This is the design the first plan drew.
- **Menu 2, "Yes, Back alone":** a room's end keeps "‹ Back a step" at the left of its road onward, and the Gallery's end, which has no road, shows Back alone.
- **Calls C1 to C14 stand**, C11's 1024-only row check among them.

The other arms, the press in the note's top line and nothing at the Gallery's end, and the fold notes written for them, are gone. Nothing the build carries reads them. Every reading, still and other call of the first plan stands.

**Planned at:** origin/main `5f2745e6f2ebf59a53d2beab499f126384a402cb`, fetched again and unmoved since the first plan. Issue #1258 read at 46 comments shown, 0 withheld, the newest 7255580290 (the rulings); the one before it, 7251342462, is the first plan's archive.

**Rulings:**
- This plan's menu: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7255580290, menu 1 "In the button row", menu 2 "Yes, Back alone".
- https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022, rulings 3 ("Back a step inside a room: the hand's note gains '‹ Back a step', opening the previous step of the same room") and 4 ("Back a step at a room's end on the Primer page, beside its road onward"); ruling 12 (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551): what rulings 1 to 11 change is provisional until used; E's menu (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7250378674), M2 "Drop that half now", F writing its own check when it adds a press to the row. Alex's use note: "There's no way to go back a step" (`out/1258/use-notes.md`).

**Builds after:** nothing: A to E, I, J1, J2 and K are on main. G (`next-in-place`) and H (`road`) follow F.

## Recon

`vellum-spec-recon` at `5f2745e6`: 17 CURRENT, 5 STALE, 1 partial, 0 UNVERIFIABLE. Recon left three things unrun, and this plan ran each:
- the lint counts, by the lint's own rule;
- the row's width with a third press, by the probe;
- main's CI at `5f2745e6`, by `gh run list --branch main`: CI and the deploy both completed with success.

Folded:
- **STALE, design:** the r1 row said the room's end "keeps Back". It has none today: `show(null)` builds no row, and the walk's click handler returns when no step is shown. Ruling 4 is new work, designed below.
- **STALE:** K (PR #1514) merged as `5f2745e6`. `test/site/primer-hand-note.test.ts` now counts 346 lines by the lint, so PK41 fits there.
- **STALE, cosmetic:** the spec paragraphs are lines 269 and 287; this plan names them.
- **STALE, cosmetic:** E's lost coverage is listed in PR #1515's body, not a step 12 comment.
- **Partial:** the pointing-hand paragraph's clause already names ruling 3 as "the done row". F rewords that clause rather than adding a second ruling 3 clause.
- Recon's four open questions are taken here as calls C1 to C3 and C9, each on a rule; none is Alex's beyond the menu.

## Specs

- `handbook/specs/ui-design.md`: The Primer's pointing hand (269); The Primer's sheet shows the open room one step at a time (287).
- `handbook/specs/explorer-doctrine.md`: the sentence on the Primer's `step` key (313).
- `handbook/specs/conventions.md`: The fidelity rule; "Do not state a provisional ruling in the same voice as a ratified one".
- `handbook/specs/check-placement.md`: The unit suite; The browser lanes, the bullet opening "A browser check is written".
- `handbook/specs/settle-doctrine.md`: When a check leaves the run ("What a step holds", "Who finds a slow step", "A check's coverage is needless").
- `handbook/specs/cascade-traps.md`: before the stylesheet edits (the arms of a selector list rank independently).

## The design

**The data.** `HandStep` gains `back: { id; at } | null`, the step before it in its ladder's flattened order: the same list `next` is read from. "The same room" is the Primer's room, which is its ladder (C1).
- 72 of 81 steps get one. The 9 ladders' first steps get none.
- 4 of the 72 open another page, the seams Next already crosses: `prospect-note`, `ribbon-bound-for`, `explorer-portfolio-turn-down` and `explorer-portfolio-next`.
- `/primer/steps.json` grows by these objects. PK15 compares the file with `handSteps(LADDERS)`, so it follows with no edit.

**The room's note.** `buildNote` writes `a.primer-slip-prev`, "‹ Back a step", straight after "Back to The Primer". Its `href` is `stepAddress(back.id, back.at)`. It comes before the mark, if any, and before Next (C4).
- It wears the row's own press dress (`.primer-slip-row a`), so no stylesheet changes for the note (C5).
- `markDone` leaves it in place, so the done row reads Back to The Primer, ‹ Back a step, Next.
- It is a page load to the previous step's own address, as Next is today. That step opens exactly as its Try it or Next opens it (C3):
  - a step sealed on arrival, such as `explorer-to-print`, reads done at once (`bootHand` calls `finish` when `sealWhen` gives `arrival`);
  - any other step shows its instruction and its ring, whatever the store holds.
- **For G's planner:** whether Back also moves in place where the address is the same is G's question under ruling 5, which names Next only.

**The words** "‹ Back a step" move to `hand-words.ts` as `BACK_A_STEP`. The note and the Primer page's walk row then read one string, since the shared hand must not import a page module (C6).

**The Primer page's room end.** When `show(null)` lands on a room's end, it prepends `button.walk-back`, "‹ Back a step", into that room's `.room-body > p.next`.
- The paragraph lays out as a flex line: the press at the left, the road onward at the right, as the walk row puts Back at the left and Skip at the right (C7).
- The last room, the Gallery, has no road. There the script makes a `p.next.walk-tail` holding the press alone (C8).
- A press on it shows the room's last step again, its Done line cleared: `stepBefore(room, null)` is the room's last step.
- The walk's end (every step sealed, the closing standing, every room hidden) shows none (C9).
- `show` removes the press and the tail at the next step.
- With scripts off nothing changes, since the press is script-made.
- On paper, print hides both. Part `print`, log `out/1258-back-dry-run/1258-back-probe-print.log`, under emulated print media: the end's press reads `display: none` at the Explorer's end and at the Gallery's, and the Gallery's tail reads `none` too.

**Focus.** Skip onto a room's end still hands the keyboard to the road (PB10 as today). Onto the Gallery's end, which has no road, it goes to the end's Back a step. Back a step at the end, pressed with the focus, hands it to the last step's own Back (C10).

**The row's check** (Alex, M2). PH9 (a), "every press of the done row stands inside the note", comes back in PH9 at 1024 on `explorer-to-print`. That restores the claim E's PR body listed as lost coverage for F. It reads the `past` E deleted (`git show 40cc13a3^:e2e/suites/primer-explorer/hand.ts`).
- With the press, that step's done row is the Explorer's widest, 501.56 px against a 470.6 px content box, so its presses wrap onto two lines at 1024. That wrap is the case the check needs, and a witness, PH9 (c), asserts it (C13).
- It is read at 1024 only, not at 1280 (C11). At 1280 the row fits, so its wrap is never exercised there, and every mutation that reds the 1280 reading reds the 1024 one too. The readings are under Tests.

**What it costs, measured** (probe `out/1258-back-dry-run/1258-back-probe.ts`, on the build of main `5f2745e6` with the press staged in the page, then on the spike's build).
- **The waiting note** (part `census`, log `out/1258-back-dry-run/1258-back-probe-census.log`). The census is taken at the Explorer's note width, 495 px at 1024 and 620 at 1280, the narrowest any room gives, so it is the worst case. With the press, the row more often no longer fits beside the sentence and takes a line of its own:
  - at 1024, 26 of 81 waiting notes grow, each by 19.8 px;
  - at 1280, 13 grow, each by 19.8 px;
  - none shrinks.
- **The done note**, same log: 9 grow at 1024 and 13 at 1280, by 19.8 to 27 px. The most is `explorer-to-print` at 1024, which grows by 27 px when its row wraps.
- **The chart's sheet while the note is up** (log `1258-back-probe-shots-today.log` against `1258-back-probe-shots-proposed.log`, `#sheet` boxes):

  | state | today | F |
  |---|---|---|
  | The Land's first step waiting, 1280 | 595.56 × 459.75 (273,807 px²) | 569.89 × 439.94 (250,717 px², 8.4% less) |
  | `explorer-to-print` done, 1024 | 437.19 × 337.5 (147,555 px²) | 402.22 × 310.5 (124,889 px², 15.4% less) |
  | The Land's first step waiting, 1024 | 443.06 × 342.03 | 443.06 × 342.03 (unchanged: the row already stood on its own line) |

- **The Gallery** (part `gallery`, log `1258-back-probe-gallery.log`): its first plate stands 37.83 px under the note at both widths, on `gallery-look` and on `gallery-open`, today and with the press. Nothing moves.
- **The Primer page's end** (logs `1258-back-probe-shots-*.log`):
  - At the Explorer's end, the press stands 100.9 × 22.2 px at the room body's left edge, with the road at the right, at both widths.
  - At the Gallery's end, the room grows from 78.27 to 119.63 px, by the row holding the press.

**The step 6 plate read** (`vellum-plate-reader` over the spike; its probe and log are `out/1258-back-plate/probe.ts` and `probe.log`):
- In the five states it read at both widths, every press stands inside the note or the room body, its largest overhang 0.01 px. `elementFromPoint` hits each new press at its centre, and nothing is clipped or overlapping.
- "‹ Back a step" reads 9.89:1 on the note's ground and on the sheet, as Back to The Primer does beside it.
- No page scrolls sideways at 1280 or 1024. At 640 the end keeps its 1024 seats.
- At the Explorer's end, the Back press's centre and the road's are level: 345.17 and 345.19 px at 1280, and 371.81 and 371.81 at 1024.
- No console errors and no 4xx.
- Its one remark: the two presses that begin "Back" stand side by side in one dress. Alex weighed it against the top line and ruled the button row (menu 1).

**Alternatives rejected:**
- **The press in the note's top line, straight after the lesson's count** (menu 1 (b); Alex ruled "In the button row"). Measured for the menu, staged on the spike's build:
  - the note grows 2.81 px on every step carrying the press;
  - at 1024, 30 of 72 top lines break onto two lines, growing the note 17 px.

  Its stills (`out/1258-back/*-head-*`) and its probe parts `head` and `shots-head` are a record only: no file, test or step 11 read of this build carries them.
- **Nothing at the Gallery's end** (menu 2 (b); Alex ruled "Yes, Back alone").
- **"‹ Back a step" first in the note's row, before Back to The Primer.** Two presses that both begin "Back" would stand side by side, and the one leaving the room would lose its place first.
- **The room end's press on a row of its own above the road**, in the walk row's form. Ruling 4 says "beside its road onward".
- **An empty `p.next` authored at build in the last room.** It changes the page with scripts off for a press that only exists with scripts on.
- **Skipping a step that cannot apply on this device.** Neither Next nor the Primer page's Back skips one (C2).
- **PH9 (a) read at 1280 too**, as the brief asked. See C11.
- **A new check id for the row.** The claim that returns is PH9 (a) (C12).

## Files

1. **`src/site/shared/primer/hand-steps.ts`:**
   - In `HandStep`, directly before `readonly next: ...`, add `readonly back: { readonly id: string; readonly at: string } | null;`.
   - In `handSteps`, the line `const after = flat[flat.indexOf(step) + 1];` becomes three lines: `const k = flat.indexOf(step);`, `const before = flat[k - 1];` and `const after = flat[k + 1];`.
   - Directly before the `next:` property, add `back: before === undefined ? null : { id: before.id, at: before.at },`.
2. **`src/site/shared/primer/hand-words.ts`:** after `NEXT_STEP`, add `export const BACK_A_STEP = "‹ Back a step";`.
3. **`src/site/primer/words.ts`:** delete `export const BACK_A_STEP = "‹ Back a step";`.
4. **`src/site/shared/primer/hand-note.ts`:**
   - The import from `./hand-words.ts` gains `BACK_A_STEP`, so it reads `ASIDE, BACK, BACK_A_STEP, FROM, headOf, MARKS, NEXT_STEP, onward`.
   - In `buildNote`, directly after `row.append(back);`:
     ```ts
     if (step.back !== null) {
       const prev = make(doc, "a", "primer-slip-prev", BACK_A_STEP);
       prev.setAttribute("href", stepAddress(step.back.id, step.back.at));
       row.append(prev);
     }
     ```
   - `markDone` is unchanged.
5. **`src/site/primer/walk.ts`:** `stepBefore` becomes
   ```ts
   export const stepBefore = (room: ArrivalRoom, id: string | null): string | null =>
     id === null ? (room.steps.at(-1)?.id ?? null) : neighbour(room, id, -1);
   ```
6. **`src/site/primer/walk-row.ts`:**
   - The imports become `import { BACK_A_STEP, headOf } from "../shared/primer/hand-words.ts";`, then the `hand-note.ts` import as today, then `import { DONE_LINE, SKIP_THIS_STEP } from "./words.ts";`.
   - After `press`, add two exports:
     - `export const buildBack = (doc: Document): HTMLButtonElement => press(doc, "walk-back", BACK_A_STEP);`
     - `export const buildTail = (doc: Document): HTMLElement => make(doc, "p", "next walk-tail");`
   - In `buildRow`, `...(first ? [] : [press(doc, "walk-back", BACK_A_STEP)]),` becomes `...(first ? [] : [buildBack(doc)]),`.
7. **`src/site/primer/bind.ts`:**
   - The `walk-row.ts` import becomes `import { buildBack, buildDone, buildRow, buildTail } from "./walk-row.ts";`.
   - In `show`, the loop and the toggle become:
     ```ts
     for (const el of [...primer.querySelectorAll(".now, .walk, .walk-tail, .next > .walk-back")]) {
       if (el.classList.contains("now")) el.classList.remove("now");
       else el.remove();
     }
     primer.classList.toggle("room-end", step === null);
     if (step === null && !primer.classList.contains("walk-end")) {
       const body = rooms.find((r) => idOf(r) === openId)?.querySelector(".room-body");
       if (body !== null && body !== undefined) {
         const road = [...body.children].find((c) => c.classList.contains("next")) ?? body.appendChild(buildTail(doc));
         road.prepend(buildBack(doc));
       }
     }
     ```
   - `refocus` gains a fourth fallback after the `.next a` one: `?? primer.querySelector<HTMLElement>("section.room:not(.folded) .room-body > .next > .walk-back")`.
   - In the click handler:
     - `el?.closest(".walk button")` becomes `el?.closest(".walk button, .next > .walk-back")`;
     - `if (room === undefined || shown === null) return;` becomes `if (room === undefined) return;`;
     - `show(skip ? stepAfter(room, shown) : stepBefore(room, shown));` becomes `show(shown === null || !skip ? stepBefore(room, shown) : stepAfter(room, shown));`.
8. **`src/styles/primer/index.css`:**
   - The print rule `.primer :is(.wipe, .walk, .walk-done)` becomes `.primer :is(.wipe, .walk, .walk-done, .walk-back, .walk-tail)`.
   - The rule `.primer.walking.room-end .room-body > .next { display: block; }` becomes `{ display: flex; align-items: center; }`.
   - Directly after it, add `.primer.walking.room-end .room-body > .next a { margin-left: auto; }`.
   - The selector `.primer .walk button` becomes the list `.primer .walk button,` / `.primer .next > .walk-back`, its declarations unchanged. It is a list, not one `:is()`, so the walk's own arm keeps its specificity, (0,2,1).
9. **`test/site/primer-hand-note.test.ts`:** PK41 after PK12 (Tests). 346 lines by the lint today, 381 with PK41.
10. **`test/site/primer-bind.test.ts`:** PB21 after PB11, and PB10 extended (Tests). 323 lines by the lint today, 368 after.
11. **`test/site/primer-walk.test.ts`:** PW5 strengthened (Tests).
12. **`e2e/suites/primer-explorer/hand.ts`:** `Fit`, `FIT`, PH9, the comments on `EDGE` and `toPrint`, and the file's opening comment (Tests).
13. **`handbook/specs/ui-design.md`** and **`handbook/specs/explorer-doctrine.md`:** Rosters and doctrine.

The spike in the planner's tree is exactly Files 1 to 8.
- `npm run check`, the lint over those files and `npx prettier --check` passed on it.
- Every Primer unit file (62 tests) passes on it unchanged.
- T1 to T4, written into the spike's tree, pass on the spike, and each reds as named on the commit 1 stub (logs `out/1258-back-dry-run/units-planned-spike.log` and `units-planned-stub.log`). The lint and Prettier pass on the three test files.
- No file passes 400 lines.

## Tests, in the order they are written

All go in commit 1 with the stubs:
- Files 1, 2, 3 and the import half of 6, so the data and the words are in place.
- `stepBefore` widened to `(room: ArrivalRoom, id: string | null)` with the wrong body, `id === null ? null : neighbour(room, id, -1)`.

`buildNote`, `bind.ts` and the stylesheet stay as on main until commit 2. So each unit test reds on its assertion, never on a missing export.

**T1. PK41, new, `test/site/primer-hand-note.test.ts`, directly after PK12.**
```ts
test("PK41 the note's row carries ‹ Back a step straight after Back to The Primer, opening the step before it in its room of the Primer at that step's own address, across a lesson's edge and a page's; a room's first step has none, and the done note keeps it (Issue #1258 ruling 3)", () => {
  const before = new Map(
    LADDERS.flatMap((l) => {
      const flat = l.lessons.flatMap((lesson) => lesson.steps);
      return flat.map((s, i) => [s.id, flat[i - 1] ?? null] as const);
    }),
  );
  assert.equal(before.size, STEPS.length);
  let backs = 0;
  for (const step of STEPS) {
    const { note } = noteOf(step.id);
    const prev = note.querySelector("a.primer-slip-prev");
    const want = before.get(step.id) ?? null;
    if (want === null) {
      assert.equal(prev === null, true, `${step.id}, a room's first step, has no step back`);
    } else {
      backs++;
      assert.ok(prev !== null, `${step.id} steps back`);
      assert.equal(text(prev), "‹ Back a step", `${step.id}'s words`);
      assert.equal(prev.getAttribute("href"), stepAddress(want.id, want.at), `${step.id} opens ${want.id}`);
      assert.equal(
        prev.previousElementSibling?.classList.contains("primer-slip-back"),
        true,
        `${step.id}: straight after Back to The Primer`,
      );
      markDone(note, step, new Set([step.id]));
      assert.equal(
        note.querySelector("a.primer-slip-prev")?.getAttribute("href"),
        stepAddress(want.id, want.at),
        `${step.id}'s done note keeps it`,
      );
    }
  }
  assert.equal(backs, STEPS.length - LADDERS.length);
});
```
- It reads the previous step from the raw ladders, not from `step.back`, so a `handSteps` that copies the wrong step still reds it (`vellum-footguns` Gate 1 item 19).
- The words are the ruled words, written out.
- **Red at commit 1:** `explorer-draw steps back`.
- **Mutations**, each by line:
  - M1: delete `row.append(prev);` in `buildNote`. Reds `explorer-draw steps back`.
  - M2: in `handSteps`, `const before = flat[k - 1];` becomes `const before = lesson.steps[i - 1];`. Reds `explorer-archipelago steps back`, a lesson's first step.
  - M3: in `handSteps`, `{ id: before.id, at: before.at }` becomes `{ id: before.id, at: step.at }`. Reds `explorer-draw opens explorer-dice`.
  - M4: in `buildNote`, the `if (step.back !== null) { ... }` block moves after the `if (step.next !== null) { ... }` block. Reds `explorer-draw: straight after Back to The Primer`.

**T2. PW5, strengthened, `test/site/primer-walk.test.ts`.**
- Its name: "PW5 Skip and Back walk every step of a room in order, sealed or not, and stop at its ends, the step before a room's end being its last (Issue #1392 D1; Issue #1258 ruling 4)".
- After `assert.equal(stepBefore(A, "a1"), null);` add `assert.equal(stepBefore(A, null), "a3", "the step before a room's end is its last");`.
- **Red at commit 1:** `the step before a room's end is its last`.
- **Mutation M5:** `room.steps.at(-1)?.id` becomes `room.steps[0]?.id`. Reds the same line.

**T3. PB21, new, `test/site/primer-bind.test.ts`, directly after PB11.**
```ts
test("PB21 a room's end keeps Back a step beside its road onward, and a press on it shows the room's last step again with its Done line gone; a room with no road shows Back a step alone at its end; the walk's end, where the closing stands, shows none (Issue #1258 ruling 4)", () => {
  const { document, Event } = load("", "#a1", "a1");
  const primer = document.querySelector(".primer")!;
  const at = (selector: string): Element | null => document.querySelector(selector);
  const now = (): string[] => [...document.querySelectorAll("li.now")].map((li) => li.id);
  const press = (el: Element | null): void => void el?.dispatchEvent(new Event("click", { bubbles: true }));
  assert.equal(primer.classList.contains("room-end"), true);
  assert.equal(at(".walk-done") === null, false, "the end carries the Done line");
  const back = at("#a-steps > .next > button.walk-back");
  assert.ok(back !== null, "Back a step stands at the room's end");
  assert.equal(back.textContent, "‹ Back a step");
  assert.equal(back.nextElementSibling?.matches('a[href="#b"]'), true, "beside the room's road onward, before it");
  press(back);
  assert.deepEqual(now(), ["a2"], "the room's last step again");
  assert.equal(primer.classList.contains("room-end"), false);
  assert.equal(at(".walk-done") === null, true, "the Done line goes");
  assert.equal(at(".next > .walk-back") === null, true, "Back a step leaves with the end");
  press(at('.next a[href="#b"]'));
  press(at(".walk-skip"));
  press(at(".walk-skip"));
  const tail = at("#b-steps > p.next.walk-tail");
  assert.ok(tail !== null, "a room with no road: a row of its own at its end");
  assert.equal(tail.children.length, 1, "holding one press");
  assert.equal(tail.firstElementChild?.matches("button.walk-back"), true, "Back a step alone");
  press(at("#b-steps > .next > .walk-back"));
  assert.deepEqual(now(), ["b2"]);
  assert.equal(at(".walk-tail") === null, true, "the end's row leaves with the end");
  const all = load("", "", "a1,b1,b2");
  assert.equal(all.document.querySelector(".primer")?.classList.contains("walk-end"), true);
  assert.equal(all.document.querySelector(".walk-back") === null, true, "the walk's end shows no Back a step");
});
```
- The fixture's room `a` has a road and its last step `a2` is a tablet step, which a desk passes over to land on the end. Room `b` has no road, the Gallery's case.
- **Red at commit 1:** `Back a step stands at the room's end`.
- **Mutations**, each by line in `bind.ts`:
  - M6: `if (step === null && !primer.classList.contains("walk-end")) {` becomes `if (false) {`. Reds `Back a step stands at the room's end`.
  - M7: `el?.closest(".walk button, .next > .walk-back")` becomes `el?.closest(".walk button")`. Reds `the room's last step again`.
  - M8: the loop's selector drops `, .next > .walk-back`. Reds `Back a step leaves with the end`.
  - M9: the loop's selector drops `.walk-tail, `. Reds `the end's row leaves with the end`.
  - M10: `&& !primer.classList.contains("walk-end")` is deleted. Reds `the walk's end shows no Back a step`.
  - M11: `road.prepend(buildBack(doc));` becomes `road.append(buildBack(doc));`. Reds `beside the room's road onward, before it`.

**T4. PB10, extended, same file.**
- Its name: "PB10 Skip and Back keep the keyboard on the walk: the press used takes the focus in the new row, Skip where Back has gone at the room's first step, the room's road at its end, Back a step at the end the last step's Back, and Back a step where a room's end has no road; and a press that held no focus hands none (Issue #1392, review of PR #1496; Issue #1258 ruling 4)".
- Directly after the assertion whose message is `"the room's road takes the focus"`, add:
  ```ts
  click(hold(".next > .walk-back"));
  assert.equal(
    last()?.el.matches(".walk .walk-back"),
    true,
    "Back a step at the end hands the focus to the last step's Back",
  );
  click(document.querySelector('.next a[href="#b"]'));
  click(hold(".walk-skip"));
  click(hold(".walk-skip"));
  assert.equal(
    last()?.el.matches("section.room:not(.folded) .room-body > .next.walk-tail > .walk-back"),
    true,
    "Skip onto a room's end with no road hands the focus to its Back a step",
  );
  ```
- **Red at commit 1:** `Back a step at the end hands the focus to the last step's Back`.
- **Mutation M12:** delete `refocus`'s new fourth fallback. Reds `Skip onto a room's end with no road hands the focus to its Back a step`.

**T5. PH9 (a), restored, `e2e/suites/primer-explorer/hand.ts`.**
- **The read:**
  - `Fit` gains `readonly past: number;` after `fonts`, and `readonly rows: number;` after `room`.
  - `FIT` becomes:
    ```ts
    const FIT: Payload<Fit> = `(() => {
      const n = document.querySelector(".primer-slip");
      const row = n && n.querySelector(".primer-slip-row");
      const act = n && n.querySelector(".primer-slip-said");
      if (!n || !row || !act) return { done: false, fonts: document.fonts.status, past: 0, act: 0, lines: 0, room: 0, rows: 0 };
      const s = getComputedStyle(n);
      const b = n.getBoundingClientRect();
      const left = b.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft);
      const right = b.right - parseFloat(s.borderRightWidth) - parseFloat(s.paddingRight);
      const past = Math.max(...[row, ...row.children].map((e) => { const r = e.getBoundingClientRect(); return Math.max(r.right - right, left - r.left); }));
      const rows = new Set([...row.children].map((e) => Math.round(e.getBoundingClientRect().top))).size;
      const a = act.getBoundingClientRect();
      return { done: true, fonts: document.fonts.status, past, act: a.width, lines: a.height / parseFloat(getComputedStyle(act).lineHeight), room: right - left, rows };
    })()`;
    ```
- **The step:**
  - Its label becomes "PH9 at 1024 the done note keeps its row and its sentence: every press of the row stands inside the note, and the sentence reads on one line or across the note".
  - Directly before the `PH9 (b)` check, add `k.check("PH9 (a) every press of the done row stands inside the note", fit.past <= EDGE, JSON.stringify(fit));`.
  - Directly after the `PH9 (b)` check, add the witness, `k.check("PH9 (c) the fixture reaches its case: the done row's presses take two lines at 1024", fit.rows >= 2, JSON.stringify(fit));`.
  - The settle is unchanged; `past` and `rows` join what it compares.
- **The comments:**
  - The comment above `EDGE` becomes `// 2026-11-29, Issue #1258: at 1024 PH9's done row ends 0.013 px inside the note's 470.6 px content box and its sentence reads 470.625 px across it (the E and F planners' probes); half a pixel at scale 1 is the edge.`
  - The comment above `const toPrint`, at commit 1, becomes `// explorer-to-print's done sentence is squeezed to 49 px over nine lines at 1024 under the note's grid before Issue #1385 (the Issue #1258 E planner's probe), and its done row, with Back a step, is the Explorer's widest, its presses taking two lines at 1024, the cases PH9 needs.`
  - The witness's dated line goes directly above the `PH9 (c)` check at commit 3, once the pull request's first CI run has printed the runner's reading on its PASS line: `// 2026-11-29, Issue #1258: PH9 (c) reads 2 lines on the Mac, the row 501.56 px unwrapped against the 470.6 px box, 30.96 px over (the F planner's probe), and <rows> lines on the CI runner, room <room> px (run <run id>).` The implementer fills the three bracketed values from that PASS line's JSON (`rows` and `room`) and the run's id.
  - The file's opening comment ends "and the done note keeping its row inside it and its sentence on one line or across the note at 1024 (Issue #1385; Issue #1258)." in place of "and the done note's sentence reading on one line or across the note at 1024 (Issue #1385)."
- **Readings**, probe part `fit`:
  - command `node out/1258-back-dry-run/1258-back-probe.ts fit`;
  - log `out/1258-back-dry-run/1258-back-probe-fit.log`;
  - taken on the build of main `5f2745e6` made in the planner's tree, 1024 by 768, reduced motion, one instance;
  - the press staged by inserting `a.primer-slip-prev` after `.primer-slip-back`, each mutation staged as an injected style.

  | state | `past` | PH9 (a) |
  |---|---|---|
  | today, no press | 0.012 | passes (the case is absent: the row fits unwrapped) |
  | fixture, the press staged | 0.013, 0.487 px clear of the edge | passes |
  | Ma, the row's wrap deleted (`.primer-slip-row{flex-wrap:nowrap}`) | 30.95 | fails |
  | Mb, the note's grid before Issue #1385 | 30.95 (PH9 (b) fails too, nine lines) | fails |
  | Mc, the note's own wrap deleted (`.primer-slip{flex-wrap:nowrap}`) | 25.606 | fails |

  The same part on the spike's build, where the press is real (`node out/1258-back-dry-run/1258-back-probe.ts fit proposed`, log `1258-back-probe-fit-spike.log`), reads the same: 0.013, then 30.95, 30.95 and 25.606.
- **The witness's readings**, PH9 (c), part `witness` on the spike's build, 1024 (command `node out/1258-back-dry-run/1258-back-probe.ts witness`, log `out/1258-back-dry-run/1258-back-probe-witness.log`):
  - the fixture, with the press: `rows` 2. Passes.
  - the press taken out of the page, today's row: `rows` 1. Fails.
  - Ma lays the row on one line, so it reds (c) beside (a).
- **Why not 1280 (C11).** At 1280, in the same logs:
  - the fixture reads 0.013;
  - Ma reads 0.013 and passes, since the 501.56 px row fits the 595.6 px box;
  - Mb reads 0.013 and passes;
  - Mc reads 25.606 and fails, as it does at 1024.

  A 1280 reading would red on no mutation that leaves 1024 green.
- **Ledger line:**
  - **The journey:** a reader in the Explorer following the Primer's hand reaches every press of the done note: Back to The Primer, ‹ Back a step, Next. The Primer is a critical journey (`handbook/specs/settle-doctrine.md`).
  - **Why no unit test can hold it:** whether the row's presses wrap inside the note is the browser's layout. `linkedom` and `test-support/element-shim.ts` lay nothing out.
  - **Windows past the first:** none.
- **What the step holds:**
  - Two claims, (a) and (b), each held nowhere else: `git grep -n -e primer-slip-row -e primer-slip-said -- e2e test` finds them only in this suite and in the unit tests of the note's markup. (c) is a witness, not a claim.
  - One room, one window. So PH9 is thin.
  - (a) and (c) add no navigation, no wait and no settle: two more numbers in the payload PH9 already reads.
- **Its seconds:** read from the pull request's own CI run of the lane that runs `primer-explorer`, as "Who finds a slow step" says:
  - under 4 s passes;
  - from 4 to 20 s, two more runs of that lane's job, started by hand, give the median;
  - over 20 s is a stop condition.

**Who proves what.**
- **`vellum-guard-prover`** owes PK41 (new), PB21 (new), PB10 (strengthened) and PW5 (strengthened). It runs M1 to M12 by line over `test/site/primer-hand-note.test.ts`, `test/site/primer-bind.test.ts` and `test/site/primer-walk.test.ts`.
- **PH9 (a)** is proved by the implementer, after commit 2 and committed first, with Ma by line: in `src/styles/shared/primer-hand.css`, the `flex-wrap: wrap;` inside `.primer-slip-row { ... }` (line 114 at `5f2745e6`) becomes `flex-wrap: nowrap;`. Then `npm run build` and `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` must print two FAIL lines, which the pull request body quotes:
  - PH9 (a), with `past` near 30.95;
  - PH9 (c), with `rows` 1.

## Order of commits

1. **The plan, the stubs and the tests.**
   - The plan, archived as `handbook/plans/1200/1258/1258-back-plan.md`, its text unchanged from the scratchpad's `1258-back-r1-plan.md`. This revision is finished before the branch carries any plan, so it is committed under the name of the plan it supersedes (workflow step 8). The first plan stays where the dispatcher archived it, Issue #1258 comment 7251342462.
   - The stubs (Tests).
   - T1 to T5.
   - `npm test -- test/site/primer-hand-note.test.ts test/site/primer-bind.test.ts test/site/primer-walk.test.ts test/site/primer-steps-file.test.ts` reds PK41, PW5, PB21 and PB10 on the assertions named, and nothing else.
   - Push.
2. **The implementation:** Files 4 to 8, and 13. The four go green.
3. **The witness's dated line**, once the pull request's first CI run has printed PH9 (c)'s PASS line (T5).

## Rosters and doctrine

No roster is joined. The two new classes, `primer-slip-prev` and `walk-tail`, are read only by the code and tests above. `git grep -n -w PH9 -- . ':!design' ':!handbook/plans'` finds PH9 in `e2e/suites/primer-explorer/hand.ts` and in the pointing-hand paragraph alone, and no `E2E_SKIPS` entry names it.

**`handbook/specs/ui-design.md`, The Primer's pointing hand** (269):
- "with the step in hand, the road back to its step on the Primer and the press onward;" becomes "with the step in hand, the road back to its step on the Primer, "‹ Back a step" to the step before it in the same room of the Primer, which a room's first step has none of, and the press onward, each opening its step at that step's own address (`buildNote` in `src/site/shared/primer/hand-note.ts`);".
- "so the sentence is never squeezed beside the row (Issue #1385; `PH9` in `e2e/suites/primer-explorer/hand.ts`); its presses wrap onto a further line where the row is still wider than the note, and the onward press keeps its words on one line." becomes "so the sentence is never squeezed beside the row; its presses wrap onto a further line where the row is still wider than the note, and the onward press keeps its words on one line (Issue #1385; `PH9` in `e2e/suites/primer-explorer/hand.ts`)."
- In the last clause, "and the done row (rulings 2 and 3)." becomes "and the note's row with its press back a step, waiting and done (rulings 2 and 3)."

**`handbook/specs/ui-design.md`, The Primer's sheet shows the open room one step at a time** (287):
- "a room's end shows its road;" becomes "a room's end shows its road onward with "‹ Back a step" at the left of its line, which shows the room's last step again, and the last room's end, which no road leaves, shows "‹ Back a step" alone (`show` in `src/site/primer/bind.ts`);".
- In its clause, "the end (ruling 4)." becomes "the end and its Back a step (ruling 4)."

**`handbook/specs/explorer-doctrine.md`** (313): "the hand's own press onward writes the next step's key in its place" becomes "the hand's own presses onward and back a step write the next or the previous step's key in its place".

## Evidence

- `npm run check`, `npm run lint` and `npm run format:check`.
- `npm test`, then `npm run astro:generate`.
- `npm run build`, then, one at a time:
  - `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` (PH1 to PH9, the walk over every Explorer step);
  - `VELLUM_E2E_SUITES=document-rooms npm run test:e2e` (IX10 presses the Prospect's end's road, which now shares its line with Back a step).
- PH9's seconds from the pull request's CI run (Tests, T5).
- `git grep -n BACK_A_STEP -- src/site/primer/words.ts` prints nothing.
- **`vellum-plate-reader`** is owed at step 11, against the ruled stills in `out/1258-back/` (the `*-proposed-*` files, Alex's menu 1 (a) and 2 (a)) and its step 6 read in `out/1258-back-plate/`. It reads five states at 1280 and 1024:
  - `explorer-archipelago` waiting;
  - `explorer-to-print` done;
  - `explorer-in-hand` waiting;
  - the Primer page's Explorer end, by Skip from `#explorer-commission`;
  - the Gallery's end, by Skip from `#gallery-open`.

  It also reads the Gallery's first plate under the note.

## Calls made

- **C1. "The same room" is the Primer's room, its ladder**, in the order `next` already reads. Back crosses a lesson's edge and, at four seams, a page's, as Next does.
  - Rule: the Primer page's rooms are the ladders, and its own Back (`stepBefore`) walks the same order; recon confirmed every room's steps on the page stand in its ladder's order.
- **C2. Back skips nothing.** A step this device cannot take opens with its mark.
  - Rule: Next and the Primer page's Back skip nothing.
- **C3. Back opens the step before it by a page load to its own address, exactly as its Try it or Next opens it.**
  - An arrival step reads done at once; any other step shows its instruction and ring.
  - Rule: ruling 3, "opening the previous step". Moving in place under ruling 5 is G's.
- **C4. The note's row reads Back to The Primer, ‹ Back a step, the mark, Next.** Alex ruled the press into the row (menu 1); this order within it stands as a call.
  - Rule: the two step presses stand together, back then onward, as the Primer page's row reads Back then Skip, and the press that leaves the room keeps its place first. The stills show it.
- **C5. The press wears the row's own press dress, with no new CSS.**
  - Rule: ruling 12 ratified the note's dress as built.
- **C6. One home for the words,** `BACK_A_STEP` in `hand-words.ts`.
  - Rule: the shared hand imports no page module, and one string has one home.
- **C7. At a room's end the press stands at the left of the road's line.**
  - Rule: ruling 4, "beside its road onward", in the walk row's seats: Back at the left, the way on at the right.
- **C8, ruled since: the Gallery's end, which no road leaves, shows the press alone.** Alex ruled "Yes, Back alone" (menu 2).
- **C9. The walk's end, where the closing stands and no room shows, has no Back.**
  - Rule: ruling 4 names a room's end.
- **C10. Focus.**
  - Skip onto a room's end keeps the road focused, or the end's Back where there is no road.
  - Back at the end, pressed with the focus, hands it to the last step's Back.
  - Rule: ui-design 287, "a press on Skip or Back keeps the keyboard on the walk".
- **C11. The row check reads 1024 only, not 1280 as the brief asked.**
  - The readings show 1280 reds on no mutation that leaves 1024 green.
  - Rule: `handbook/specs/check-placement.md`, the ledger owes what each window past the first alone runs; `handbook/specs/settle-doctrine.md` names one layout read across many windows as needless.
- **C12. The row's check returns as PH9 (a)**, the claim E's pull request listed as lost coverage for F.
  - Rule: the fewest lines changed, and the claim keeps its history.
- **C13. A witness, PH9 (c), that the fixture's row takes two lines.** Without it, a later reword of the onward step's words would leave (a) passing on a row that no longer wraps.
  - Rule: `vellum-footguns` Gate 1 item 2, assert the precondition that makes the case non-trivial; and `handbook/specs/check-placement.md` on a witness's dated line, giving each layout's reading.
- **C14. Test ids:** PK41 and PB21. PW5 and PB10 are strengthened, PH9 (a) is restored, and PH9 (c) is the witness.

## Open decisions

none

## Stop conditions

- **A named file moved since planned-at in what this plan edits.** Check with `git diff --stat 5f2745e6f2ebf59a53d2beab499f126384a402cb origin/main -- <file>`, then read the hunks. The symbols are:
  - `HandStep` and `handSteps`;
  - `buildNote`;
  - `BACK_A_STEP` in either words file;
  - `stepBefore`;
  - `buildRow` and `press` in `walk-row.ts`;
  - `show`, `refocus` and the click handler in `bind.ts`;
  - the four rules of `src/styles/primer/index.css` named above;
  - PK12, PB10, PB11 and PW5;
  - `Fit`, `FIT`, `EDGE` and PH9.

  A hunk touching any of these is a hand-back. G and H are the likely ones.
- **Commit 1 does not red as named:** PK41 on `explorer-draw steps back`, PW5 on `the step before a room's end is its last`, PB21 on `Back a step stands at the room's end`, PB10 on `Back a step at the end hands the focus to the last step's Back`, and nothing else.
- **A red the plan does not name at commit 2:** any other unit test, any PH check, or IX10.
- **PH9 (a) on the built change** reads `past` over 0.5 at 1024, or Ma does not red it.
- **PH9 (c) reds on the CI runner**, the row taking one line there. The fixture then misses its case on one layout, and choosing another is a design call.
- **PH9's seconds on CI** read over 20 s, or a median of 10 s or more from three runs. Reworking the step is a design call.
- **The plate reader at step 11 reads a value more than 2 px off from these:**
  - note heights: `explorer-archipelago` waiting, 71.86 at 1280 and 1024; `explorer-to-print` done, 76.39 at 1280 and 103.39 at 1024; `explorer-in-hand` waiting, 71.86 at both;
  - the Gallery's first plate, 37.83 under the note;
  - the end's Back press, 100.94 by 22.17, at the room body's left edge, its centre level with the road's;
  - the Gallery's end room, 119.63 tall.
