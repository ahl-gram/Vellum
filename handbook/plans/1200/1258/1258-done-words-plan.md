# Issue #1258 plan, pull request E (`done-words`), revision 1: a done step says what it did, as ruled

**Revision 1 of `1258-done-words-plan.md`** (archived in Issue #1258 comment 7250347178). It folds in Alex's rulings on that plan's menu (comment 7250378674):
- **M1 "Replace the instruction":** the design is (a). Arm (b) and its fold are gone, and nothing the build writes carries the spike's `arm` key.
- **M2 "Drop that half now":** PH9 (a) is deleted. PH9 keeps (b). Its lost claim is listed, and every line naming it is edited.
- **C1 stands.**
- **The other Issue #1258 pull requests:** it names those that may land before E (D, J1 and K, with C now merged) and what each changes in this plan's files.

Every reading, still and other call of the first plan stands.

**Planned at:** origin/main `47193069d8972385d5ff202abaebb4bc08aa7ccb`. Since the first plan's `e6a64759`, only C (PR #1505) has merged, and it touches none of this plan's files: `git diff --stat e6a64759 origin/main` lists `explorer-sheet.ts`, `test/site/primer-hand-steps.test.ts` and C's plan. Issue #1258 read at 40 comments shown, 0 withheld. The three newest are this plan's archive (7250347178), the rulings (7250378674) and K's plan archive (7250405471). The readings and stills were taken on a spike at `f4cc503995b5011ad9c02a3163b3bb901f358bfa` with PR #1512's diff applied. Against that spike, `git diff origin/main` over J2's four files prints nothing. B's one change to a file this plan names is its `sealWhen` line, which no reading touches.

**Rulings:**
- Ruling 2, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022: "A done step says what it did, in the room's note beside the seal and in the Primer page's Done line, from the step's own 'what you will see' sentence, in place of repeating the instruction. Amends Issue #1392 D5 and D6."
- Ruling 12, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551: what rulings 1 to 11 change is provisional until used.
- This plan's menu, https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7250378674: M1 "Replace the instruction"; M2 "Drop that half now", with pull request F writing its own check when it adds a press to the row; C1 stands.
- J2's words (comment 7249474570) are the `see` sentences this pull request shows; it changes none of them.

**Builds after:** nothing more: A, B, C, I and J2 are on main.

## Issue #1258 pull requests that may land before E

Each was read at its head on 2026-11-29 (`gh pr diff`; K from its plan archive). None changes code or a test E edits. D, J1 and K touch E's files, as textual merges.

| pull request | head | what it changes in E's files |
|---|---|---|
| D, `corner`, PR #1510 | `6ff5fae7` | **`handbook/specs/ui-design.md`**, The Primer's pointing hand. It appends to the paragraph's one line a sentence on the ring's fallback and its own clause, "**Provisional until used (Issue #1258 comment 7248831022, ruling 6):** the ring on the turned-up corner." E edits two other sentences of the same line, so `git merge origin/main` conflicts on that line; keep both pull requests' edits. **`test/site/primer-hand-note.test.ts`**: an import of `DOG_EAR` from `explorer-sheet.ts` among the imports, where E adds `LADDERS` (keep both); one line inside PK11; PK36 after PK11. It touches neither `noteOf`, `text`, PK13 nor PK14. Its `hand-geometry.ts` change is not E's file. |
| C, `bug-anew`, PR #1505 | merged as `47193069`, in planned-at | None: `src/site/shared/primer/explorer-sheet.ts` (`EAR_OPEN`, `explorer-anew`'s `then` and a `relies`) and `test/site/primer-hand-steps.test.ts`. It changes no `see` sentence. |
| J1, `chart-title`, PR #1509 | `7ab494bf` | **`handbook/specs/ui-design.md`**, The chart of lessons, a paragraph E does not edit. **`test/site/primer-bind.test.ts`**: one line in `CHART_ROOMS` (`chartOfLessonsSvg` loses its second argument), not the fixture `step()`, PB9 or PB12. Its chart files are not E's. |
| K, `rings`, at its planner's STOP | plan in comment 7250405471, not yet ruled | **`test/site/primer-hand-note.test.ts`**: moves `booted` and `rect` into a new `test-support/hand-boot.ts`, imports them back, and drops the imports only they used (`bootHand`, `FakeStore`). PK14 keeps calling `booted`; `noteOf`, `text`, PK13 and PK14 are untouched. **`handbook/specs/ui-design.md`**, The Primer's pointing hand: its first sentence ("each control the step names ... left of the first"), and a sentence inserted after D's clause. E edits other sentences of the same line; keep every edit. K writes no e2e file and leaves `HandStep` as it is. |

K's plan may still change at its ruling, and Stop conditions say what to do if a K hunk reaches what E edits.

## Recon

`vellum-spec-recon` at `f4cc5039`: 6 CURRENT, 2 STALE, 1 STALE cosmetic, 0 UNVERIFIABLE. Folded:
- **STALE:** the spec lines are 269 (the pointing hand) and 287 (one step at a time) on main, not 270 and 289. This plan names the paragraphs, never a line number.
- **STALE at recon, since settled:** B and J2 were still open; both have merged.
- **Cosmetic:** the Primer page already renders each step's `see` (`<p class="see">` in `src/pages/primer/index.astro`). So the Done line reads it from the page and needs nothing from `/primer/steps.json`; only the note needs `HandStep.see`.

## Specs

- `handbook/specs/ui-design.md`: The Primer's pointing hand; The Primer's sheet shows the open room one step at a time; The voice.
- `handbook/specs/conventions.md`: The fidelity rule; "Do not state a provisional ruling in the same voice as a ratified one"; How a spec is written.
- `handbook/specs/check-placement.md`: The unit suite; the bullet opening "A browser check is written". PH2 and PH9 (b) are re-pinned, not made longer, so neither owes a ledger line.
- `handbook/specs/settle-doctrine.md`: "Every deletion is Alex's ruling", "Each claim a deleted check held is moved or listed" and "The pull request that deletes a check takes with it every line that names it", for PH9 (a).
- `handbook/specs/cascade-traps.md`: before the stylesheet edits.

## The design

**The data.** `HandStep` gains `readonly see: string`, copied from the ladder's `Step.see` in `handSteps`. `/primer/steps.json` grows by the sentences. `PK15` in `test/site/primer-steps-file.test.ts` compares the file with `handSteps(LADDERS)`, so it follows with no edit.

**The room's note** (Alex, M1). Once a step is done, `markDone` replaces the note's instruction (`p.primer-slip-act`) with `p.primer-slip-said`:
- the red seal with the step's number (`b.primer-seal`);
- then the step's `see` sentence in a `span`.

The done row keeps "Back to The Primer" and turns "Next step" onward as today. It no longer carries the seal or the word "done". The sentence wears the note's own sentence type, and the seal keeps its note size and its display face.

**The Primer page's Done line.** `bindPrimer` passes the done step's `.see` text to `buildDone` in place of its `.act` text. The line reads "Done: " and the sentence, beside the seal. Its seal stops shrinking when the sentence takes two lines.

**PH9 (a) goes** (Alex, M2). PH9 (a), "every press of the done row stands inside the note", cannot fail once the row holds only Back to The Primer and Next. PH9 (b), "the step's sentence reads on one line or across the note's width", stays and now reads the done sentence.

**What it costs, measured** (probe `out/1258-dry-run/1258-done-words-probe.ts`):
- **The note's height** (part `census`, log `1258-done-words-probe-census-ph.log`). Every step's done note was read at the Explorer's note width: 495 px at 1024 and 620 at 1280, against 590 and 620 in the Print Room and 620 in the Gallery at 1024. The census row of `explorer-commission` was read before B's new `see` for that step; every other row's words are main's.
  - At 1280, 55 of 81 done notes grow (36 by 15 px or more, 9 by 30 px or more) and 10 shrink.
  - At 1024, 40 grow (35 by 15 px or more, 6 by 30 px or more) and 19 shrink.
  - The most: +36.3 px (`explorer-climate`, 1280), +55.7 px (`reading-room-play` and `print-room-bind`, 1024).
- **The chart's sheet area while a done note is up** (part `notes`, log `1258-done-words-probe-stills.log`, in px², today then E):

  | step and width | today | E |
  |---|---|---|
  | dice, 1280 | 270,317 | 268,439 |
  | dice, 1024 | 168,435 | 149,033 |
  | archipelago, 1024 | 147,852 | 134,834 |
  | bind, 1024 | 104,711 | 67,688 |

  The Print Room's keep step at 1280 already runs its sheet under the head cluster today. The cluster's foot stands at 237.6 px today and at 238.0 under E.
- **The Gallery** (part `gallery`, log `1258-done-words-probe-primer-gallery.log`): its first plate stands 39.43 px under a done note today and 37.83 under E, at both widths.
- **The Primer page:** the Done line takes one line for every first-lesson step and for The Land's first, at both widths, and two at 1024 for `print-room-bind`. Its seal reads 25.59 px wide there with `flex: none`, and 13.7 px without it (the step 6 plate read, `out/1258-done-words-plate/`).
- **The step 6 plate read:**
  - the done sentence reads 9.46:1 on the note's ground, and the seal's numeral 9.67:1;
  - nothing in the note is clipped or overlaps;
  - the ring and the manicule stay on their control and clear of the note;
  - there is no sideways scroll;
  - the Done line reads 5.64:1 and stands 24 px above the step.

**Alternatives rejected:**
- **The instruction kept, with what it did under the row** (M1 b). Alex ruled "Replace the instruction".
- **The sentence in the done row in place of the word "done".** The row's span never wraps (`white-space: nowrap` on `.primer-slip-done`), so a sentence there runs the row past the note at 1024.
- **The Done line reading `HandStep.see` from `/primer/steps.json`.** The page already carries the sentence.
- **A new dress for the done sentence.** Ruling 12 ratified the note's dress as built (C3).
- **Dropping "Done:" from the Primer page's line** (C2).
- **Rewording any `see` sentence** (C1).
- **Keeping PH9 (a) for pull request F.** Alex ruled "Drop that half now"; F writes its own check of the row.

## Files

1. **`src/site/shared/primer/hand-steps.ts`**:
   - in `HandStep`, after `readonly act: string;`, add `readonly see: string;`;
   - in `handSteps`, after `act: step.act,`, add `see: step.see,`.

   Nothing else.
2. **`src/site/shared/primer/hand-note.ts`**: the import from `./hand-words.ts` drops `DONE`. `markDone` keeps its signature `(note: HTMLElement, step: HandStep, sealed: ReadonlySet<string>): void` and becomes:
   ```ts
   export function markDone(note: HTMLElement, step: HandStep, sealed: ReadonlySet<string>): void {
     const doc = note.ownerDocument;
     const act = note.querySelector(".primer-slip-act");
     const row = note.querySelector(".primer-slip-row");
     if (act === null || row === null) return;
     [...note.querySelectorAll(".primer-slip-dots i")].forEach((dot, i) => {
       dot.setAttribute("class", dotsOf(step.siblings, step.id, sealed, true)[i] ?? "");
     });
     const said = make(doc, "p", "primer-slip-said");
     said.append(make(doc, "b", "primer-seal", String(step.n)), make(doc, "span", "", step.see));
     act.replaceWith(said);
     const next = row.querySelector("a.primer-slip-next");
     if (next !== null && step.next !== null) {
       next.textContent = onward(step.next.word);
       next.className = "primer-slip-next go";
     }
   }
   ```
3. **`src/site/shared/primer/hand-words.ts`**: delete `export const DONE = "done";`. Its one reader goes.
4. **`src/styles/shared/primer-hand.css`**:
   - The rule `.primer-slip-act { ... }` becomes the selector list `.primer-slip-act,` / `.primer-slip-said { ... }`, with the same six declarations.
   - Directly after it, add:
     ```css
     .primer-slip-said {
       display: flex;
       align-items: center;
       gap: 0.45rem;
     }
     .primer-slip-said .primer-seal {
       flex: none;
       font-family: var(--font-display);
       letter-spacing: 0.08em;
     }
     ```
   - Delete the whole `.primer-slip-done { ... }` rule.
   - The dated comment above `:root:has(.primer-slip)` becomes this one line: `/* 2026-11-28: a note with a one-line step adds 62.42 px to the head cluster waiting and, once done and saying what it did, 1.6 px more than the 65.38 px it added before (the Issue #1253 pull request 8 and Issue #1258 pull request E planners' probes); 4.1rem keeps the Gallery's first row 37.83 px under a done note. */`. The value 4.1rem stays.
   - No other comment is added.
5. **`src/styles/shared/primer-marks.css`**: the rule `.primer .walk-done .primer-seal` gains `flex: none;` as its first declaration.
6. **`src/site/primer/bind.ts`**: in `land`, the `buildDone` call's third argument reads `done.querySelector(".see")` in place of `done.querySelector(".act")`.
7. **`src/site/primer/walk-row.ts`**: `buildDone(doc: Document, num: string, see: string): HTMLElement`, passing `see` to `DONE_LINE`.
8. **`src/site/primer/words.ts`**: `DONE_LINE = (see: string): string => \`Done: ${see}\``. Only the parameter is renamed.
9. **`test/site/primer-hand-note.test.ts`**:
   - the imports gain `import { LADDERS } from "../../src/site/shared/primer/ladders.ts";`;
   - PK13 is rewritten;
   - PK37 is added directly after PK13;
   - PK14 changes one assertion (Tests).
10. **`test/site/primer-bind.test.ts`**:
    - the fixture `step()` gains `<p class="see">Saw ${id}</p>` directly after its `<p class="act">Press ${id}</p>`;
    - PB9 and PB12 take the new Done text (Tests).
11. **`test/site/primer-walk.test.ts`**: PW7's name and argument (Tests).
12. **`e2e/suites/primer-explorer/hand.ts`**: `NOTE`, PH2, `Fit`, `FIT`, PH9, the constants' comments and the file's opening comment (Tests).
13. **`handbook/specs/ui-design.md`**: the two paragraphs (Rosters and doctrine).

No file passes 400 lines. Nothing the build writes reads an `arm` key.

## Tests, in the order they are written

All of them go in commit 1, with the data stub: `HandStep` gains `see` and `handSteps` copies it (Files 1). So every unit test fails on its assertion, never on a missing field. `markDone`, `bindPrimer` and the stylesheets stay as on main until commit 2.

**T1. PK37, new, `test/site/primer-hand-note.test.ts`, directly after PK13.**
```ts
test("PK37 every step's done note says what it did, its own what-you-will-see sentence beside its seal, in place of its instruction (Issue #1258 ruling 2)", () => {
  const sees = new Map(LADDERS.flatMap((l) => l.lessons.flatMap((lesson) => lesson.steps.map((s) => [s.id, s.see] as const))));
  assert.equal(sees.size, STEPS.length);
  for (const step of STEPS) {
    const { note } = noteOf(step.id);
    markDone(note, step, new Set([step.id]));
    const said = note.querySelector("p.primer-slip-said");
    assert.ok(said !== null, `${step.id} says what it did`);
    assert.equal(text(said.querySelector("span")), sees.get(step.id), `${step.id}'s sentence`);
    assert.equal(text(said.querySelector("b.primer-seal")), String(step.n), `${step.id}'s seal`);
    assert.equal(note.querySelector(".primer-slip-act") === null, true, `${step.id} no longer shows its instruction`);
  }
});
```
- It compares against the ladders' own `see`, so a `handSteps` that copies the wrong field still reds it (`vellum-footguns` Gate 1 item 19).
- Every node compare is `=== null` first, so no linkedom node reaches `assert.equal`.
- **Red at commit 1:** `explorer-dice says what it did`.
- **Mutations**, each by line:
  - M1: in `markDone` the `span`'s text `step.see` becomes `step.act`. It reds `explorer-dice's sentence`.
  - M2: in `handSteps`, `see: step.see,` becomes `see: step.act,`. It reds the same assertion.
  - M3: in `markDone`, `act.replaceWith(said);` becomes `act.after(said);`. It reds `no longer shows its instruction`.

**T2. PK13, rewritten in place, same file.** Its name: "PK13 done, the note shows the seal with the step's number beside what the step did, its row carries no word done, and its press turns onward to the next step's word; a step that cannot apply carries its mark and says nothing done; the last step has no press onward". Its body:
- Before `markDone`: `note.querySelector(".primer-slip-said") === null` is `true`.
- After `markDone(note, step, new Set(["explorer-dice", "explorer-islands"]))`:
  - `text(note.querySelector(".primer-slip-said b.primer-seal"))` is `"2"`;
  - `text(note.querySelector(".primer-slip-said span"))` is `"The sea fills with isles, and the readout says about how many. A few may touch or sink, so the count is never exact."`;
  - `note.querySelector(".primer-slip-done") === null` is `true` ("the row carries no word done").
- The next press, its class and the dots: as today.
- After the second `markDone`: `note.querySelectorAll(".primer-slip-said").length` is `1` ("what it did is written once").
- The never note: its mark as today, and `never.querySelector(".primer-slip-said") === null` is `true`.
- The last step: as today.
- **Red at commit 1** on `"2"`.
- **Mutations:** M1 reds the sentence. M3 reds "what it did is written once".

**T3. PK14, one assertion, same file.** The assertion reading `.primer-slip-done` reads `.primer-slip-said` instead, with the message "an arrival step's note says what it did at once". Red at commit 1.

**T4. PB9 and PB12, `test/site/primer-bind.test.ts`.**
- The fixture `step()` gains the `see` paragraph (Files 10).
- PB9's expected `.walk-done` text becomes `"1Done: Saw a1"`. Its name becomes "PB9 a hash naming a sealed step lands past it with a Done line holding its seal and what it did, at the room's end where nothing is left, and asks the window for its top (Issue #1392 D5, C6, C14; Issue #1258 ruling 2)".
- PB12's line `assert.equal(done(), "1Done: Press a1");` becomes `"1Done: Saw a1"`.
- **Red at commit 1:** `'1Done: Press a1' !== '1Done: Saw a1'`.
- **Mutation M4:** in `bind.ts`, `".see"` goes back to `".act"`. It reds both.

**T5. PW7, `test/site/primer-walk.test.ts`, a rename, green throughout.**
- Name: "PW7 the Done line carries the step's seal and the sentence it is given (Issue #1392 D5; Issue #1258 ruling 2)".
- The call becomes `buildDone(document, "5", "Some isles swell and others stay small.")`, expecting `"5Done: Some isles swell and others stay small."`.

**T6. PH2 and PH4, `e2e/suites/primer-explorer/hand.ts`, re-pinned.**
- In `NOTE`, `done: at(".primer-slip-done")` becomes `done: at(".primer-slip-said > span")`. The `Note` type is unchanged.
- PH2's label: "PH2 doing the islands step seals it: the store holds it, the note says what it did and turns onward to sizes, and the key leaves the address with every key of the step's address kept".
- PH2 (a)'s label: "PH2 (a) the store holds the step, and the note says what it did and turns onward to sizes". Its condition: `where.sealed && note.done === islands.see && note.next === "Next, sizes ›"`.
- PH4 (b) is unchanged in code: `note.done === null` now reads the done sentence, which a tablet step never gets.
- **Readings.** Probe part `ph`, command `node out/1258-dry-run/1258-done-words-probe.ts census ph`, log `out/1258-dry-run/1258-done-words-probe-census-ph.log`. Taken on the spike built in the planner's tree, 1280 by 800, reduced motion, one instance.
  - Fixture: the done sentence is the islands `see`, and the store holds the step. Passes.
  - Mutation M1, staged by writing the act into the done sentence: "A new row has come: drag islands from few toward many, then let go." Fails.
  - Commit 1's state, today's note: no done sentence. Fails.

**T7. PH9, same file: (a) deleted, (b) re-aimed** (Alex, M2).
- The `Fit` type drops `past` and becomes `{ readonly done: boolean; readonly fonts: string; readonly act: number; readonly lines: number; readonly room: number }`.
- `FIT` becomes:
  ```ts
  const FIT: Payload<Fit> = `(() => {
    const n = document.querySelector(".primer-slip");
    const act = n && n.querySelector(".primer-slip-said");
    if (!n || !act) return { done: false, fonts: document.fonts.status, act: 0, lines: 0, room: 0 };
    const s = getComputedStyle(n);
    const b = n.getBoundingClientRect();
    const left = b.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft);
    const right = b.right - parseFloat(s.borderRightWidth) - parseFloat(s.paddingRight);
    const a = act.getBoundingClientRect();
    return { done: true, fonts: document.fonts.status, act: a.width, lines: a.height / parseFloat(getComputedStyle(act).lineHeight), room: right - left };
  })()`;
  ```
- The step's label: "PH9 at 1024 the done note keeps its sentence: it reads on one line or across the note".
- The line `k.check("PH9 (a) every press of the done row stands inside the note", fit.past <= EDGE, JSON.stringify(fit));` is deleted.
- `PH9 (b)` keeps its id, label and condition `fit.lines < ONE_LINE || fit.act >= fit.room - EDGE`. `EDGE` and `ONE_LINE` keep their values.
- The comment above `EDGE` becomes `// 2026-11-28, Issue #1258: across the note, PH9's done sentence reads 470.625 px in a 470.6 px content box at 1024 (the E planner's probe); half a pixel at scale 1 is the edge.`
- The comment above `ONE_LINE` becomes `// 2026-11-28, Issue #1258: PH9's done sentence reads 1.23 of its line heights on one line, its seal standing proud of the line, and 9.0 squeezed under the note's grid before Issue #1385 (the E planner's probe).`
- The comment above `const toPrint` becomes `// explorer-to-print's done sentence is squeezed to 49 px over nine lines at 1024 under the note's grid before Issue #1385 (the Issue #1258 E planner's probe), the case PH9 needs.`
- The file's opening comment ends "and the done note's sentence reading on one line or across the note at 1024 (Issue #1385)." in place of "and the done note keeping its row inside it at 1024 (Issue #1385)."
- **Readings** (same probe part and log, 1024 by 768, `explorer-to-print`, M1 staged as an injected style, read once stable, one instance):
  - Fixture: 470.625 px wide in a 470.6 px room, 1.23 lines. Passes.
  - M1, the note's grid before Issue #1385: 49.23 px wide over 9.0 lines. Fails.
- **Commit 1's state:** the settle on `d.done` never holds, so the step fails by name on its settle timeout.
- **Lost coverage**, listed as `handbook/specs/settle-doctrine.md` says: "every press of the done row stands inside the note at 1024". No unit test can hold it, since it is layout in a real browser. The implementer lists it in its step 12 comment and in the pull request body, naming pull request F as the one that writes the row's own check.

**Who proves what.**
- **`vellum-guard-prover`:** owes PK37 (new), PK13 (strengthened), PK14's line, and PB9 and PB12 (re-pinned). It runs M1 to M4 by line, over the unit files `test/site/primer-hand-note.test.ts` and `test/site/primer-bind.test.ts`.
- **PH2:** its re-pin is held by the readings above. The implementer runs M1 once against `VELLUM_E2E_SUITES=primer-explorer` after commit 2, committed first, and quotes PH2 (a)'s FAIL line.
- **PH9 (b):** keeps its claim and is re-aimed. The implementer runs M1 once, by line, in `src/styles/shared/primer-hand.css`, as the readings staged it, after commit 2 and committed first. The edits: `.primer-slip`'s `display: flex;` becomes `display: grid; grid-template-columns: 1fr auto;`; `.primer-slip-head` gains `grid-column: 1 / -1;`; `.primer-slip-row`'s `flex-wrap: wrap;` becomes `flex-wrap: nowrap;` and its `margin: 0 0 0 auto;` becomes `margin: 0;`. Then `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` must print PH9 (b)'s FAIL line, which the pull request body quotes.
- **PW7:** a rename, owing no proof.

## Order of commits

1. **The plan, the stub and the tests.**
   - The plan, archived as workflow step 8 names it. This revision is finished before the branch carries any plan, so it is committed as `handbook/plans/1200/1258/1258-done-words-plan.md`, its text unchanged from the scratchpad's `1258-done-words-r1-plan.md`.
   - Files 1, the stub.
   - T1 to T7.
   - `npm test -- test/site/primer-hand-note.test.ts test/site/primer-bind.test.ts test/site/primer-walk.test.ts test/site/primer-steps-file.test.ts` reds PK37, PK13, PK14, PB9 and PB12 on the assertions named, and nothing else.
   - Push.
2. **The implementation:** Files 2 to 8 and 13. The five go green.

## Rosters and doctrine

No roster is joined. `git grep -n -w PH9 -- . ':!design' ':!handbook/plans'` finds PH9 only in `e2e/suites/primer-explorer/hand.ts` and in the pointing hand's paragraph below. No `E2E_SKIPS` entry names it.

**`handbook/specs/ui-design.md`, The Primer's pointing hand:**
- "a step the room sees done is sealed and the note says so with the seal," becomes "a step the room sees done is sealed, and the note says what it did: its own "what you will see" sentence stands beside the seal in place of the instruction (`markDone` in `src/site/shared/primer/hand-note.ts`);".
- "The note's done row stands beside the step's sentence where the two fit on one line, and on a line of its own under it, to the right, where they do not, its presses wrapping onto a further line where the row is still wider than the note, so the sentence is never squeezed beside the row; the onward press keeps its words on one line (Issue #1385; `PH9` in `e2e/suites/primer-explorer/hand.ts`)." becomes "The note's done row stands beside the step's sentence where the two fit on one line, and on a line of its own under it, to the right, where they do not, so the sentence is never squeezed beside the row (Issue #1385; `PH9` in `e2e/suites/primer-explorer/hand.ts`); its presses wrap onto a further line where the row is still wider than the note, and the onward press keeps its words on one line."
- In its provisional clause, "and the done row (rulings 2 and 3)." becomes "the sentence a done step says beside its seal (ruling 2), and the done row (rulings 2 and 3)."
- D's sentence and clause on the same line are kept when the branch is brought current.

**`handbook/specs/ui-design.md`, The Primer's sheet shows the open room one step at a time:**
- "a Done line with the step's seal stands above the next step;" becomes "a Done line with the step's seal and what it did, its own "what you will see" sentence, stands above the next step;".
- Its provisional clause stands as it is.

## Evidence

- `npm run check`, `npm run lint` and `npm run format:check`.
- `npm test`, then `npm run astro:generate`.
- `npm run build`, then, one at a time:
  - `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e` (PH2, PH4, PH9 and the walk over every Explorer step);
  - `VELLUM_E2E_SUITES=document-rooms npm run test:e2e` (the Primer page).
- These print nothing:
  - `git grep -n -e primer-slip-done -- src test e2e test-support`;
  - `git grep -n -w DONE -- src test e2e test-support`;
  - `git grep -n -F "PH9 (a)" -- src test e2e test-support handbook/specs`;
  - `git grep -n -F 'get("arm")' -- src` (the spike's key; `slide.arm()` in `src/site/primer/head-away.ts` is the house's own and stays).
- `vellum-plate-reader` is owed at step 11, against the stills in `out/1258-done-words/` (the `swap` arm and the `see` Done line). It reads:
  - the note done on `explorer-dice`, `explorer-archipelago`, `print-room-bind` at 1024 and `print-room-keep` at 1280;
  - the Gallery's first plate under a done note;
  - the Primer's Done line after `explorer-dice`, and after `print-room-bind` at 1024.

## Calls made

- **C1. The revision 2 stop condition is retired, not fired** (stands; Alex did not overrule it).
  - What it guarded: ruling 10's gentler Primer. Compared sentence to sentence it fires on 62 of 81 steps, whatever the words.
  - What was counted instead: the words a reader sees on the Primer page outside the chart's drawing, at 1280 (part `words`; logs `1258-done-words-probe-words-main.log` and `1258-done-words-probe-stills.log`).

  | the Primer page | before J2 (`f4cc5039`) | main now | main now and E |
  |---|---|---|---|
  | first visit | 284 | 204 | 204 |
  | back after the dice | 301 | 213 | 220 |
  | back after Draw | 307 | 225 | 225 |
  | back after Enter | 289 | 220 | 222 |

  No `see` sentence is reworded.
- **C2. The Primer page's line keeps "Done: ".** Rule: Issue #1392 D5, and ruling 2 replaces only the instruction.
- **C3. No new dress.** Rule: ruling 12 ratified the note's dress and the seal as built.
- **C5. The note's data path only;** `src/site/shared/primer-hand.ts`, which K reworks, is not touched. Rule: the cheapest home for each read.
- **C6. Test ids:** PK37.
- **C7. The Done line's seal stops shrinking, with no check of its own.** Rule: dress is read by the plate reader (`handbook/specs/check-placement.md`, The browser lanes and a plate read).
- **C8. PH9 (b) keeps its id after (a) goes.** PH already skips PH3, so a gap is the suite's form, and renaming the check would make its history harder to follow. Rule: the fewest lines changed.
- **C9. The comments on `EDGE`, `ONE_LINE` and `toPrint` are rewritten with this plan's readings.** Each now describes what PH9 reads. Rule: `handbook/specs/settle-doctrine.md`, "The pull request that deletes a check takes with it every line that names it".

## Open decisions

none

## Stop conditions

- **A named code or test file moved since planned-at in a way that touches what this plan edits.** Check with `git diff --stat 47193069d8972385d5ff202abaebb4bc08aa7ccb origin/main -- <file>`, then read its hunks.
  - A hunk from another pull request (D, J1, K or any other) is expected, and the build goes on, when it leaves byte-identical every symbol and test this plan edits:
    - `hand-steps.ts`: the `HandStep` interface and `handSteps`;
    - `hand-note.ts`: `markDone` and its import line;
    - `hand-words.ts`: `DONE`;
    - `walk-row.ts`: `buildDone`;
    - `words.ts`: `DONE_LINE`;
    - `bind.ts`: the `buildDone` call in `land`;
    - `primer-hand.css`: the rules `.primer-slip-act` and `.primer-slip-done`, and the comment above `:root:has(.primer-slip)`;
    - `primer-marks.css`: `.primer .walk-done .primer-seal`;
    - `primer-hand-note.test.ts`: `noteOf`, `text`, PK13 and PK14;
    - `primer-bind.test.ts`: the fixture `step()`, PB9 and PB12;
    - `primer-walk.test.ts`: PW7;
    - `e2e/suites/primer-explorer/hand.ts`: `NOTE`, `Fit`, `FIT`, `EDGE`, `ONE_LINE`, PH2, PH4 and PH9.
  - D's added import line and J1's `CHART_ROOMS` line are expected.
  - A hunk that touches any of the symbols above is a hand-back.
- **A sentence differs from the stills.** Hand back if, on the build:
  - the dice step's done note or Done line reads other than "A new world is drawn, its number in the seed box.";
  - The Land's first step's reads other than "The isle breaks into a scatter of isles, and the chart is renamed The Rahai Archipelago.".
- **The first commit does not red as named:** PK37 on `explorer-dice says what it did`, PK13 on `"2"`, PK14 on its one assertion, PB9 and PB12 on `"1Done: Saw a1"`, and nothing else.
- **A red the plan does not name:** any other unit test, PH check or document-rooms check is red at commit 2.
- **PH9 (b) fails to red** when the implementer stages M1.
- **The plate reader at step 11 reads a value off from this plan:**
  - the Gallery's first plate more than 2 px off 37.83 px under a done note;
  - the Done line's seal after `print-room-bind` at 1024 narrower than 25 px;
  - the note's height on a named state more than 2 px off the census: dice 1280, 56.58; dice 1024, 76.39; archipelago 1024, 91.27; bind 1024, 110.70; keep 1280, 76.39.
