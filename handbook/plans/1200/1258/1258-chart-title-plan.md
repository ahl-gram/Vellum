# Issue #1258, pull request J1 (`chart-title`): the chart of lessons gets a title

**This file is `1258-chart-title-plan.md` with Alex's ruling on its menu folded in.** That plan is archived in Issue #1258 comment 7249268578. The ruling picks the title's size, arm A, and drops arm B and the menu; nothing else changes.

**The work.** This is pull request J1 of `1258-r2-plan.md` (archived in Issue #1258 comment 7249067342). It covers the first half of Alex's ruling 10:
- Alex's ruling: "The chart of lessons gets a title" (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551).
- Alex's words: "it's not obvious that the chart of lessons is what it is (there's no title)", and the page "is already too busy".
- His ruling on this plan's stills: "Like a lesson's name". The title "A Chart of the Lessons" stands above the chart in the lesson heads' small capitals, at about today's size: the plan's arm A, stills `out/1258-chart-title/` (https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249297584).
- The words are unchanged: "A Chart of the Lessons", `CHART_TITLE`, as Issue #1155 comment 7136681098 (Q7, "Keep them as drawn") left them and this ruling keeps them.
- The title moves out of the drawing and over it, so it is drawn once (r2 call R8).

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3`, read again with `git ls-remote` after the ruling and unmoved. Issue #1258 was read at 29 comments shown, 0 withheld.
- Every reading below was taken on a build of `0c65096a4c86d83b5d3cb1aa55a48db560314349` with the step 6 spike on top.
- `git diff --stat 0c65096a 522cc59b` over every file this plan names or reads changes only `test/site/built-pages.test.ts`. That change is an unrelated test, added by Issue #1503 after line 259; BP-P8 goes in at line 150.

**Rulings:**
- J1's menu: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249297584 (arm A, "Like a lesson's name").
- Ruling 10: https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551.
- Pull request I's M1, in the same comment 7249297584, sets the form of line 272's provisional sentence that this plan leaves standing (C10).

## Specs

The implementer reads these first:
- **`handbook/specs/ui-design.md`:**
  - The case: Fell has no bold cut, so pin the weight.
  - The chart of lessons: the paragraph at line 272.
  - The Primer's sheet one step at a time: line 289, where the step sits "above the chart of lessons".
- **`handbook/specs/cascade-traps.md`:** the opening paragraph. The sheet-wide bare `h2` rule in `src/styles/shared/document-room.css` is present and has to lose, so read the resolved value.
- **`handbook/specs/check-placement.md`:**
  - The unit suite: a claim about a built page is read in `test/site/built-pages.test.ts`.
  - The browser lanes and a plate read: dress is the plate reader's, never a browser check.
- **`handbook/specs/conventions.md`:**
  - The fidelity rule: build what the still Alex ruled on showed.
  - "Do not state a provisional ruling in the same voice".
  - How code is cited.
- **`handbook/specs/development-workflow.md`:** steps 8 (the archive), 11 (the plate reader and the prover) and 12.

## The design

The heading is `<h2 class="col-title">{CHART_TITLE}</h2>`. It is the first child of the chart's own `nav.col-head`, over `.col-frame`. The drawing loses its in-frame `text.col-title`, and `chartOfLessonsSvg` loses its `title` parameter.

Its dress is that of the sheet's lesson heads (`.primer h3` in `src/styles/primer/index.css`):
- IM Fell English SC;
- 1.06rem, letter-spacing 0.09em, weight 400;
- line-height 1.2, with 0.75rem under it, in `--ink-dark`.

It overrides every declaration of the sheet-wide bare `h2` rule that would show: the column span, the border, the padding, the margin and the 1.25rem size.

Because the heading sits inside the nav:
- `bindPrimer` moves it with the chart (`chartNode` in `src/site/primer/bind.ts` is the nav).
- The nav's top does not move, so IX12's `A3_CHART_TOP` holds.
- The frame drops by the heading's height plus its margin: 32.4 px.

Measured on the spike: `node scripts/design/shoot.ts out/1258-dry-run/chart-title-shots.json --site <tree>/dist`. Its log is `out/1258-dry-run/chart-title-shots.log`, read by `node out/1258-dry-run/chart-title-read-log.ts <log>`, in the planner's tree, at `0c65096a` plus the spike.

| | nav top | title text's Range box | frame top | page height |
|---|---|---|---|---|
| 1280 by 800, today | 593.8 | none over the frame; the in-frame title's box is 1026.6 to 1048.6 | 593.8 | 1643 |
| 1280 by 800, this design | 593.8 | 592.8 to 613.8 | 626.2 | 1675 |
| 1024 by 768, today | 669.5 | none over the frame; the in-frame box is 1008.2 to 1025.2 | 669.5 | 1618 |
| 1024 by 768, this design | 669.5 | 668.5 to 689.5 | 701.9 | 1650 |

- The title column is the box of a Range over the heading's text, not its ink. The step 6 plate reader's ink, from canvas metrics, is 595.8 to 608.1 at 1280 (`out/1258-chart-title/measurements.md`).
- At both sizes the title lies inside the first screen. Today's in-frame title lies below it at both sizes.
- On screen today's in-frame title renders at 17.65 px at 1280 and 13.78 px at 1024, since it scales with the drawing (the plate reader's reading). This design's 16.96 px is about the same size at 1280. What changes is the seat: over the frame, on the first screen, out of the place names.
- The frame shows 173.8 px on the first screen at 1280 (206.2 today) and 66.1 px at 1024 (98.5 today).
- Computed on the heading: `IM Fell English SC`, 16.96 px, weight 400, border 0, margin `0px 12px`. So the bare `h2` rule loses.
- At both sizes: no console error, no 4xx, and `scrollWidth` equals `clientWidth`.

**Rejected, with the reason:**
- **A title before the nav, outside it.** It moves the nav's top, which IX12 pins at the ruled a3 seat (Issue #1392 comment 7193973389). `bindPrimer` would also have to carry two pieces past the closing in place of one.
- **The title kept in the drawing, larger and at the top.** It stays one more name among the place names, set in the same face, which is why Alex did not see it. It would also need the label placement checked against every place name.
- **The title in the existing 2rem gap, adding no height.** It would sit hard against the walk's row and read as part of it. It also moves the nav's top that IX12 holds.
- **A `p` in place of an `h2`.** The chart's visible title is its heading; a screen reader moving by heading should reach it.
- **The room heads' size (1.5rem).** Alex ruled the lesson head's size over it (comment 7249297584).

## Files

1. **`src/layouts/ChartOfLessons.astro`** (14 lines, then 15):
   - Line 8 becomes `const svg = chartOfLessonsSvg(chartOfLessons(Astro.props.rooms));`.
   - Insert `  <h2 class="col-title">{CHART_TITLE}</h2>` between the `<nav ...>` line and the `<div class="col-frame" ...>` line.
   - The imports, the `aria-label={CHART_LABEL}` and the caption stay as they are.
2. **`src/layouts/chart-of-lessons-svg.ts`** (73 lines, then 72):
   - The signature becomes `export function chartOfLessonsSvg(chart: LessonChart): string`.
   - Delete line 70, `el("text", { class: "col-title", ... }, [title]),`.
   - `HIDDEN` stays; the sea, land, roads, hand and rose still use it.
3. **`src/styles/shared/chart-of-lessons.css`** (154 lines, then 161): replace the rule at lines 144 to 149 (`.col-paper .col-title { ... }`) with this, word for word:
   ```css
   .col-head .col-title {
     column-span: none;
     margin: 0 0 0.75rem;
     padding: 0;
     border: 0;
     font-family: var(--font-display);
     font-weight: 400;
     font-size: 1.06rem;
     letter-spacing: 0.09em;
     line-height: 1.2;
     color: var(--ink-dark);
   }
   ```
   The `@media print` block stays as it is, so the title prints.
4. **`test-support/built-reads/primer.ts`** (226 lines, then 247):
   - Add `chartTitleFaults` after `chartFaults`, exactly as follows. It is the function the dry run below measured.
     ```ts
     export function chartTitleFaults(doc: Document, title: string): string[] {
       const head = doc.querySelector(".primer > nav.col-head");
       const first = head?.firstElementChild ?? null;
       const drawing = head?.querySelector(".col-chart") ?? null;
       const drawn = drawing === null ? 0 : [...drawing.querySelectorAll("text")].filter((t) => text(t) === title).length;
       return faults([
         head !== null || "the Primer has no chart of lessons",
         first?.matches("h2.col-title") === true ||
           `the chart of lessons opens on ${first === null ? "nothing" : first.tagName + "." + [...first.classList].join(".")}, not its title`,
         text(first) === title || `the chart's first line reads ${JSON.stringify(text(first))}, not ${JSON.stringify(title)}`,
         (first !== null && !first.hasAttribute("hidden") && !first.hasAttribute("aria-hidden")) ||
           "the chart's title is hidden",
         drawing !== null || "the chart of lessons holds no drawing",
         drawn === 0 || `the drawing still carries the title ${drawn} time(s)`,
       ]);
     }
     ```
   - `text` and `faults` are already imported there, from `../built-dom.ts`.
5. **`test/site/built-pages.test.ts`** (299 lines on main, then 303):
   - `chartTitleFaults` joins the import from `../../test-support/built-reads/primer.ts`, after `chartFaults`.
   - The words import (line 9) becomes `import { CHART_TITLE, datelineOf } from "../../src/site/primer/words.ts";`.
   - BP-P8 goes straight after BP-P7 (see Tests).
6. **`test/site/primer-bind.test.ts`:** line 115 becomes `const CHART = chartOfLessonsSvg(chartOfLessons(CHART_ROOMS));`.
7. **`test/site/primer-chart-ink.test.ts`:**
   - Delete line 10 (`import { CHART_TITLE } ...`).
   - Line 27's call becomes `chartOfLessonsSvg(chartOfLessons(rooms))`.
8. **`handbook/specs/ui-design.md`:** add one sentence to line 272 (Rosters and doctrine).
9. **`handbook/plans/1200/1258/1258-chart-title-r1-plan.md`:** this plan, archived unchanged under its scratchpad file name (`.claude/agents/vellum-implementer.md`, The build). The pre-ruling `1258-chart-title-plan.md` stays in the issue's archive (comment 7249268578) and is not committed.

No file is created under `src/`, and no file passes 400 lines.

## Tests, in the order they are written

**BP-P8**, in `test/site/built-pages.test.ts`, straight after BP-P7:

```ts
test("BP-P8 the chart of lessons opens on its title, a heading over its drawing in the ruled words, and the drawing carries no title of its own (Alex, 2026-11-28, Issue #1258 comment 7249018551, ruling 10; the words, Issue #1155 comment 7136681098, Q7)", () => {
  assert.deepEqual(chartTitleFaults(documentOf(page("/primer/")), CHART_TITLE), []);
});
```

- **The red.** It is written in commit 1, against today's markup, so it is red on its assertion. No source stub is needed: the read lives in `test-support/` and imports nothing new from `src/`.
- **The expected faults.** In the dry run, today's markup gives these three:
  - "the chart of lessons opens on DIV.col-frame, not its title";
  - "the chart's first line reads ..." (the drawing's names run together);
  - "the drawing still carries the title 1 time(s)".
- **The dry run.** The read was run under `linkedom`, over the spike's built `dist/primer/index.html` and staged copies of it:
  - Command: `node out/1258-dry-run/chart-title-bp-read.ts dist/primer/index.html` in the planner's tree, at `0c65096a` plus the spike.
  - Log: `out/1258-dry-run/chart-title-bp-read.log`.
  - The change staged gives `[]`. Today's markup and each mutation below give a fault.
- **The prover's work.** `vellum-guard-prover` owes these mutations at step 11, each one expected red on BP-P8:
  - **M1:** delete the `<h2 class="col-title">` line from `ChartOfLessons.astro`. Dry run: "opens on DIV.col-frame" and "first line reads".
  - **M2:** put `el("text", { class: "col-title", x: frame.x + 16, y: frame.y + frame.h - 10, ...HIDDEN }, ["A Chart of the Lessons"]),` back before the last `]),` of `chartOfLessonsSvg`. Dry run, on the spike as built with the old text present: "the drawing still carries the title 1 time(s)".
  - **M3:** move the `h2` line below the `.col-frame` div. Dry run: "opens on DIV.col-frame".
  - **M4:** `{CHART_LABEL}` in the `h2` in place of `{CHART_TITLE}`. Dry run: "first line reads \"The chart of lessons\"".
  - **M5:** add `aria-hidden="true"` to the `h2`. Dry run: "the chart's title is hidden".
- **Already held elsewhere.** A heading given an `id` would join the index. BP-P3 holds that today (the index's rows are the sheet's `h2[id]` ids), so no mutation is owed for it here.

**Existing tests that change but guard nothing new.** `test/site/primer-bind.test.ts` and `test/site/primer-chart-ink.test.ts` lose the title argument; their assertions do not change. Neither reads a title.

**No browser check is added or made longer.**
- The title's dress, size and seat are the plate reader's (`handbook/specs/check-placement.md`, The browser lanes and a plate read).
- IX12 (`e2e/suites/document-rooms/primer.ts`) stays as written. It reads `.primer nav.col-head`'s top, which this change leaves at 593.8 at 1280 by 800 (the table above).
- IX11 presses room names on the drawing after `scrollIntoView`, so the frame dropping 32.4 px does not reach it.
- The e2e support under `e2e/support/primer-*.ts` and the `primer-*` suites read no part of the chart: `git grep -n -E "col-|nav\.col"` over them prints nothing.

## Order of commits

1. **The plan and the red test.** `handbook/plans/1200/1258/1258-chart-title-r1-plan.md` with `chartTitleFaults`, BP-P8 and its imports.
   - `npm test -- test/site/built-pages.test.ts` reds BP-P8 alone, on its assertion, with the three faults above.
   - Push at this commit.
2. **The title.** The `.astro`, the SVG writer, the stylesheet, and the two test call sites in one commit, since `npm run check` reds the old two-argument calls.
   - BP-P8 is green, and so are BP-P7 and BP-P3.
3. **The doctrine.** The one sentence in `handbook/specs/ui-design.md` line 272.

## Rosters and doctrine

- **Rosters.** The change joins none. There is no new page, stylesheet, bundle, script, token or colour.
- **Doctrine.** In `handbook/specs/ui-design.md` line 272 (The chart of lessons), insert this sentence straight after "and on paper the light and the hand print as nothing.", word for word:

  > Its title, `CHART_TITLE` in `src/site/primer/words.ts`, stands over the frame as a heading in the lesson heads' small capitals (`.col-title` in `src/styles/shared/chart-of-lessons.css`), and the drawing carries none of its own (Alex, 2026-11-28, Issue #1258 comment 7249018551, ruling 10, and comment 7249297584).

  The provisional sentence at that line's end is left as it stands, because its "the title" already covers the seat and the size this pull request adds (C10). Alex ruled pull request I's form, its M1, in comment 7249297584. I's plan (archived in comment 7249268817, its E6 (a)) rewrites the line's ending to `**Provisional until used (Issue #1258 comment 7249018551, ruling 10):** the title and the key line.` J1 merges after I (r2's table), so the merge that brings I in keeps both edits.
- **Unchanged.** No gate, agent line or other spec line is contradicted. `design/the-primer-chart-of-lessons/` is not edited, since the fidelity arrow points one way.

## Where J1 and J2 touch

- **No code file is shared.**
  - J1 edits `ChartOfLessons.astro`, `chart-of-lessons-svg.ts`, `chart-of-lessons.css`, two built-read and built-page test files, and two unit test call sites.
  - J2 edits `src/site/primer/words.ts` (`LEDE`, `WALK_OPENING`, `CHART_KEY`) and `src/site/shared/primer/explorer.ts`.
  - J1 reads `CHART_TITLE` and edits no line of `words.ts`. That is why it leaves `CHART_LABEL`, on the line between `CHART_TITLE` and `CHART_KEY`, alone.
- **Prose.** Both may edit `handbook/specs/ui-design.md` line 272: J1 for the title sentence, J2 for the key line if its plan writes one. Whichever merges second runs `git merge origin/main` and keeps both. The line is one paragraph, so git conflicts on it even where the edits do not overlap.
- **The page.**
  - The caption under the frame is `CHART_KEY`. J2 trims it, so J1's stills show today's key line.
  - J2's trim of `LEDE` and `WALK_OPENING` moves the step, and so the nav's top. IX12's 593.8 is then J2's to re-take. J1 moves neither.
  - The two changes stack and do not interact: J1's title is 32.4 px over the frame whatever the frame's top is.

## Evidence

- Run at commits 1 and 2: `npm test -- test/site/built-pages.test.ts test/site/primer-bind.test.ts test/site/primer-chart-ink.test.ts`. It is red then green as the Order of commits section says.
- Then `npm run check`, `npm run lint` and `npm run format:check`.
- Then `npm test` in full, followed by `npm run astro:generate`.
- Then `npm run build` and `VELLUM_E2E_SUITES=document-rooms npm run test:e2e`. That suite holds IX11 and IX12, the only browser checks that read the chart. No other suite is owed.
- **`vellum-plate-reader` is owed at step 11:**
  - It measures the built title at 1280 by 800 and 1024 by 768 on a first visit, against this plan's table: nav top, title ink, frame top, and the heading's computed size, weight, border and margin.
  - It sets the result beside the ruled stills of arm A, `out/1258-chart-title/stills/a-1280-crop.png`, `a-1280-first.png`, `a-1024-crop.png` and `a-1024-first.png`. They are in the step 6 delivery, which the dispatcher copies to the main checkout.
  - The still judge is not owed: no world sheet is drawn differently.
- **`vellum-guard-prover`** on BP-P8, with M1 to M5.

## Calls made

- **C1. The title sits inside `nav.col-head`, as its first child.** Rule: IX12 pins the nav's top at the ruled a3 seat (Issue #1392 comment 7193973389). `bindPrimer` moves the nav as one piece past the closing.
- **C2. It is an `h2` with no `id`.** Rule: a section's visible title is its heading.
  - The index and `bindPrimer` read only `h2[id]` (`src/layouts/IndexSlip.astro`, `src/site/primer/bind.ts`), so it joins no index row.
  - BP-P3 holds that.
  - `test/site/astro-scaffold.test.ts` keeps the `h1` first.
- **C3. Its dress is the lesson heads', as ruled: Fell small capitals at 1.06rem, 0.09em.** It overrides the sheet-wide bare `h2` rule.
  - The size and face are Alex's ruling, "Like a lesson's name" (comment 7249297584).
  - The call is the details:
    - The weight is pinned at 400. Rule: `handbook/specs/ui-design.md` (The case) pins it explicitly.
    - The line height is 1.2 and the gap to the frame 0.75rem. Rule: the ruled stills, `out/1258-chart-title/stills/a-*`, were drawn with these.
- **C4. The nav keeps `aria-label={CHART_LABEL}`.** Rule: ruling 10 asks for a visible title, not a new landmark name. Leaving `words.ts` alone keeps J1 off J2's file.
- **C5. The title prints, as the in-frame one did.** Rule: `ui-design.md` line 272, where on paper only "the light and the hand print as nothing".
- **C6. `chartOfLessonsSvg` drops its `title` parameter.** Rule: R8, the title drawn once. A parameter nothing reads is dead code.
- **C7. The guard is a built-page read, BP-P8, and no browser check.** Rule: `handbook/specs/check-placement.md`. A claim about markup goes to `test/site/built-pages.test.ts`; dress goes to the plate reader.
- **C8. The words stay "A Chart of the Lessons".** This is now Alex's ruling (comment 7249297584), on r2's R8 and Issue #1155 comment 7136681098, Q7.
- **C9. BP-P8's number.** If main holds a BP-P8 when the branch is brought current, the test takes the lowest BP-P number the file does not hold. Rule: BP-P numbers are serial in that file.
- **C10. J1 does not rewrite line 272's provisional clause.**
  - This overrides r2's I text, "which the owning pull request rewrites when it lands", for J1's half.
  - Rule: the sentence I leaves, ruled as its M1 (comment 7249297584), already marks the title's seat and size provisional: `**Provisional until used (Issue #1258 comment 7249018551, ruling 10):** the title and the key line.`
  - J1 adds only the sentence that says what the title is.

## Open decisions

none

## Stop conditions

Hand back, rather than adapt, when any of these happens:
- `git grep -n chartOfLessonsSvg -- src test test-support e2e scripts` names a caller other than the three in Files.
- BP-P8 at commit 1 is red on anything but its assertion, or green.
- After commit 2, the built heading's gap does not hold: the frame's top minus the nav's top must be 32.4 px, within 1 px, at both sizes, read by the step 11 plate reader.
- After commit 2, the computed size is not 16.96 px, or the border is not 0.
- IX12 reds on the implementer's run. The nav's top was not to move, so the plan's measurement is wrong.
- At the last `git merge origin/main`, line 272 carries no "Provisional until used" sentence naming "the title". That means I wrote it otherwise than its ruled E6 (a), and where the title's provisional mark now lives is a question for the planner.
- The plate reader at step 11 finds the title's ink outside the first screen at 1024 by 768 on a first visit with J1 alone. It was inside, at 668.5 to 689.5 of 768, in the spike.
