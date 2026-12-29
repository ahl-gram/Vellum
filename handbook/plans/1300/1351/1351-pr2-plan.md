# Issue #1351, pull request 2 of 2: the chart you had follows you from room to room

**Planned at:** `origin/main` `7482e52a59caa1ab293f206497607608d2a8a48c`, with pull request 1 (`1351-plan.md`) laid over it. (It was built and measured on `95fd7216`. The one merge since, PR #1628, adds files under `design/nav-menus/` and touches nothing here, and every patch below was applied to the new sha.) Issue #1351: 8 comments shown, 0 withheld. **It is built only after pull request 1 is merged**, on a branch cut from `origin/main` then.

**Rulings:** Alex, 2026-12-28. Ruling 5, https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8166641456, and rulings 8, 9 and 10, https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8169242653, each in the words of the option he picked:

- **5.** "The chart you had, everywhere". "Also for the Explorer, Ribbon, Print Room and Reading Room, and from the small map. Changes a written rule and adds a small script." With scripts off a room still opens on the day's chart.
- **8.** Chart 42, then Today, then the Explorer from the nav: "Chart 42". "Your chart is kept until you close the tab."
- **9.** A town in the Prospect, then the Explorer, then the Prospect again: "On that town". "Picks up where you left off." Today it opens on the capital.
- **10.** Home's cards for the Explorer and the Reading Room: "Yes, the chart you had". "The same as the menus." Today they open the day's chart.

**Recon:** pull request 1's, `vellum-spec-recon` at `95fd7216`, 15 rows: 9 CURRENT, 1 STALE, 5 UNVERIFIABLE. No row is about this part.

**Open decisions:** none

## What this pull request is

A room picked from the nav, the trail, the small map, the "also reached from" line or home's cards opens on the chart the reader had, in the same dress. Today it opens on the day's chart and theirs is lost. The Prospect goes back to the town it was left on, while the chart is still the same world.

It adds one small module to the shell's script and changes no markup. It was built and measured in the planner's tree on top of pull request 1: the whole unit suite green, 4,521 tests, the type check, the lint, the format check, four browser suites, and the presses under "The proof by hand", rulings 8 to 10 among them.

**This pull request closes the issue.** Its closing line is `Closes #1351`, on a line of its own. `gh pr view <N> --json closingIssuesReferences` must list exactly that one.

## For the builder

**Your text.** No em-dash in an issue, a pull request, a comment on either, a commit message or the repo's markdown.

**Attribution.** Every commit ends with the three lines `CLAUDE.md` (Process) gives, the last being `Agent-Session: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g`, and with no `Co-Authored-By` or `Claude-Session` line. The pull request body ends with that section's three-line slip and the same session.

**Branch.** `feat/1351-chart-carry`. **Pull request title.** `#1351 The chart you had follows you from room to room (pull request 2 of 2)`.

**Before you start.** Pull request 1 is merged: `ls src/site/shared/shell/head-folds.ts` finds it on `origin/main`. If it is not there, stop.

**The patches.** Each commit below prints its whole change. The same patches stand in `/private/tmp/claude-501/s/842604707386/scratchpad/1351-patches/pr2/`. Apply one with `git apply --whitespace=error <patch>`, run what the step names, then commit with `git add -A`. This plan is enough by itself if that folder is gone.

## Specs

- `handbook/specs/site-architecture.md`: "The nav's top line", the link form, "A page's processed script imports nothing another processed script on the page imports", the cliff at the inline limit.
- `handbook/specs/explorer-doctrine.md`: "The address is a photograph" and "The Chart Table has TWO homes". An address with no table leaves the device's own table speaking, so a carried chart never empties it.
- `handbook/specs/ui-design.md`: "The top line is five names".
- `handbook/specs/check-placement.md`, The unit suite. `vellum-footguns` Gate 1 before the tests and Gate 5 before the pull request.

## The design

### Which chart

1. **The address of the page you are on names it.** A room opened on a chart names it there: `seed=` for a numbered chart, `found=` for one written as a sentence. (A Prospect or a Ribbon opened with a bare address draws the day's chart and names none, so it counts as a page of the next kind.) The address is read at the press, so a chart drawn since the page opened is the one that goes.
2. **A page whose address names none hands on the last one the tab had** (ruling 8). Leaving any page files its chart in the tab's session storage under `vellum.chart.v1`. Today, the Glossary, the Q & A, the Primer, the Gallery, the Writing Room's own example and home name none, so they leave the last one standing. It goes when the tab closes.
3. **With neither, the room opens on the day's chart**, as today.

### The way back to the day's chart

Today, then the first of its two links at the foot of the page, "Open today's seed in The Explorer". The other is "Watch today's world in The Reading Room". Each names the day's own number and is untouched here. From that press on, the day's chart is the chart the reader has, and the nav keeps it. A new tab opens on the day's chart too. It was pressed through on the built site: chart 42, Today, that link, the day's chart, then the Reading Room, the Glossary, the Explorer and the Prospect, each on the day's chart. The link stood in view without a scroll. So nothing is added for it.

### What rides

Every key of the address but the ones that belong to the page left. So the chart, its shape, its dress, its toggles and its zoom ride. The survey and its year, a town, a view, a journey and the Chart Table's sheets stay behind. The Print Room and the Reading Room drop the zoom themselves, as they do on their own links today.

### The Prospect goes back to its town

Ruling 9. Leaving the Prospect also files its whole address, under `vellum.plate.v1`. A link to the Prospect, and no other, takes the town from it: `i` for a town, or `hx`, `hy`, `sea` and `river` for a hamlet. The year and the view of the plate come with it, since the ruling reads "Picks up where you left off".

**Only on the same world.** The two addresses are read without their dress and their zoom (`style`, `theme`, `legend`, `arms`, `beasts`, `cx`, `cy`, `k`). If what is left is the same, the town is on the chart and the Prospect opens there, in whatever dress the chart wears now. If the reader has since changed the seed, the kind, the climate, the sea level, the coast, the outline or the sentence, that town is not on the chart, and the Prospect opens on the capital, as today. One town is kept, the last one: leaving the Prospect on another chart, or on the capital, takes its place.

### Who takes it

| Page | Takes |
|---|---|
| The Explorer, the Ribbon, the Portfolio, the Print Room, the Reading Room | the chart |
| The Prospect | the chart, and the town, year and view it was left on while the world is the same |
| The Writing Room | a written sentence alone. A numbered chart means nothing there, so it opens on its own example. |
| Today | nothing. It is the day's chart by name. |
| The Gallery, the Primer, the Q & A, the Glossary, home, the atlas | nothing. They open on no chart. |

### How it is laid

The links are served bare, home's cards among them, and the shell's script writes the address on one at the moment it is pressed: at `pointerdown`, at `click` (which a key's Enter makes) and at `contextmenu`, so a new tab, the middle button and "copy link" get it too. It builds from the bare route each time. With scripts off, the bare link opens the day's chart. The prefetch is untouched: it fetches the bare routes, and what follows the `#` never reaches the server, so a carried link still opens at once.

```ts
// src/site/shared/shell/chart-carry.ts
export const CHART_KEY = "vellum.chart.v1";
export const PLATE_KEY = "vellum.plate.v1";
export const ROADS: string;
export function chartIn(hash: string): string | null;
export function keysFor(path: string, chart: string | null, plate: string | null): string | null;
export interface CarryPage {
  readonly doc: Document;
  readonly address: () => string;
  readonly onLeave: (run: () => void) => void;
  readonly getStorage: () => Storage;
}
export function bindChartCarry(page: CarryPage): void;
```

It reaches the links by the boxes they stand in (`ROADS`): `header.chrome :is(nav.rooms, nav.trail, .also) a[href]`, and `.lf-card-enter`, the way in on each of home's cards. Home writes those links short (`explorer/`), so each is read against the page's own address to learn which room it is, and keeps its short form. Home's other three cards, the Atlas, the Gallery and the Primer, open on no chart and stay bare. No script on home opens a room by itself: a pip and a name in its row fly the chart and raise a card, and the card's link is the way in. The Primer's press and the pointing hand's note hang in the same head and carry addresses of their own, so they are left alone.

**Home's words need no change.** Nothing on home says which chart a card opens. Its only "today" is the name in the nav. With scripts off, home's plain list of rooms and the cards' links are the bare ones they are now, and open the day's chart.

### Rejected, so you do not reach for them

- **Writing the links when the page opens.** They would go stale as soon as a new chart is drawn.
- **A list of what rides.** A new key would be lost without a word. The list of what stays behind is short and is about pages, not charts.
- **Keeping the last chart on the device, not the tab.** Two tabs with two charts would mix, and a chart from last week would come back.
- **Carrying the chart on every link inside a page.** The rulings name the nav's links and home's cards. The others name what they open, Today's two among them, and they are the way back to the day's chart.
- **Laying the town on every link.** Only the Prospect stands on one.
- **A list of the keys that make a world.** A key missed there would open a town on a world that has none. The list is of the dress instead: a key missed there opens the capital.
- **Importing the Explorer's or the Prospect's address code.** The shell's script is written into every page, and a module shared with a room's script would turn it into a file of its own. It imports `src/site/shared/storage.ts` alone, as it already does.
- **A browser check.** Every rule here is one a unit test holds alone, and the head every page wears is ground `handbook/specs/settle-doctrine.md` calls easy to check by hand.

## Files

| Commit | File | What changes |
|---|---|---|
| 1 | `handbook/plans/1300/1351/1351-pr2-plan.md` | created: this plan |
| 1 | `test/site/chart-carry.test.ts` | created: CC1 to CC9 |
| 1, 2 | `src/site/shared/shell/chart-carry.ts` | created: a stub, then the module |
| 3 | `src/site/shared/shell/app.ts` | binds it to `location.href`, `pagehide` and `sessionStorage` |
| 1, 3 | `test/site/astro-scaffold.test.ts` | commit 1: one test, that home's cards stand among the links that carry the chart; commit 3: one assertion, that every page's shell script lays it |
| 4 | `handbook/specs/site-architecture.md` | "world-agnostic" is struck; a new bullet, "The head cluster's links, and home's cards, carry the chart a reader has open, and are served bare"; `TAKES_A_CHART` joins the rosters |
| 4 | `handbook/specs/ui-design.md` | the provisional list gains what follows the reader: the chart, and the Prospect's town |

No file is deleted or ends over 400 lines, save `test/site/astro-scaffold.test.ts`, which is over it today.

## The commits, in order

Run `npm run check` before each commit. Every red below was seen in the planner's tree.

### 1. The plan, and the failing tests

Subject: `#1351 The plan, and tests that the chart you had follows you (red)`

Copy this plan, unchanged, to `handbook/plans/1300/1351/1351-pr2-plan.md`. Apply `1.patch`: the tests, and a stub that names no chart and lays none. Run `npm test -- test/site/chart-carry.test.ts test/site/astro-scaffold.test.ts`. Ten tests are red and 30 pass: CC1, CC3, CC6, CC7, CC8 and CC9 on `Expected values to be strictly equal`, CC2 and "home's cards stand among the links ..." on `strictly deep-equal`, CC4 on `seed=7`, CC5 on `pointerdown`. Commit and push.

```diff
diff --git a/src/site/shared/shell/chart-carry.ts b/src/site/shared/shell/chart-carry.ts
new file mode 100644
index 00000000..b9b9b76f
--- /dev/null
+++ b/src/site/shared/shell/chart-carry.ts
@@ -0,0 +1,16 @@
+export const CHART_KEY = "vellum.chart.v1";
+export const PLATE_KEY = "vellum.plate.v1";
+export const ROADS = "header.chrome a[href]";
+
+export const chartIn = (_hash: string): string | null => null;
+
+export const keysFor = (_path: string, _chart: string | null, _plate: string | null): string | null => null;
+
+export interface CarryPage {
+  readonly doc: Document;
+  readonly address: () => string;
+  readonly onLeave: (run: () => void) => void;
+  readonly getStorage: () => Storage;
+}
+
+export function bindChartCarry(_page: CarryPage): void {}
diff --git a/test/site/astro-scaffold.test.ts b/test/site/astro-scaffold.test.ts
index 5e5c9b92..cbf3fbdb 100644
--- a/test/site/astro-scaffold.test.ts
+++ b/test/site/astro-scaffold.test.ts
@@ -11,6 +11,7 @@ import { cleanGenerated, GENERATED } from "../../scripts/build/clean-generated.t
 import { PORTFOLIO_ROUTE } from "../../scripts/build/generate-discovery.ts";
 import { pictureFile, picturedSteps } from "../../src/site/primer/pictures.ts";
 import { LADDERS } from "../../src/site/shared/primer/ladders.ts";
+import { ROADS as CARRY_ROADS } from "../../src/site/shared/shell/chart-carry.ts";
 import { documentOf } from "../../test-support/built-dom.ts";
 import { decode } from "../../test-support/built-reads/documents.ts";
 
@@ -767,6 +768,14 @@ test("the body skeleton pins the shell order: band, cluster, main, footer on the
   }
 });
 
+test("home's cards stand among the links that carry the chart a reader has open (Issue #1351 ruling 10)", () => {
+  const laid = [...documentOf(page("index.html")).querySelectorAll(CARRY_ROADS)].map((a) => a.getAttribute("href")!);
+  assert.deepEqual(
+    laid.filter((href) => !href.startsWith("/")),
+    ["explorer/", "reading-room/", "atlas/", "gallery/", "primer/"],
+  );
+});
+
 test("the shell's own script rides every page, inlined by Astro rather than emitted as a file (#483 ruling, option 1)", () => {
   // The chunk is under the inline limit astro.config.ts sets, so Astro inlines it; "the deploy artifact serves no raw app source" below reds if it ever crosses.
   for (const p of PAGES) {
diff --git a/test/site/chart-carry.test.ts b/test/site/chart-carry.test.ts
new file mode 100644
index 00000000..a5c3ef2d
--- /dev/null
+++ b/test/site/chart-carry.test.ts
@@ -0,0 +1,129 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { parseHTML } from "linkedom";
+import { LINE_ROUTES } from "../../src/layouts/nav.ts";
+import { CHART_KEY, bindChartCarry, chartIn, keysFor } from "../../src/site/shared/shell/chart-carry.ts";
+import { refusing, store } from "../../test-support/fake-storage.ts";
+
+const CHART = "seed=42&style=ink&legend=1&cx=0.5000&cy=0.5000&k=1.4000";
+const SENTENCE = "found=a%20cold%20island&v=1&style=ink";
+
+test("CC1 an address names its chart by its seed or its sentence, every key of the chart's own kept as written and in order, and what belongs to the page left behind (Issue #1351)", () => {
+  assert.equal(chartIn(`#${CHART}`), CHART);
+  assert.equal(chartIn(`#${SENTENCE}`), SENTENCE);
+  assert.equal(chartIn("#seed=42&survey&year=120&land=300&type=archipelago"), "seed=42&land=300&type=archipelago");
+  assert.equal(chartIn("#seed=42&i=3&view=plan&a=0&b=22&hx=1&hy=2&sea=4&river=5&table=x"), "seed=42");
+  assert.equal(chartIn("#seed=42&arms=0&beasts=0"), "seed=42&arms=0&beasts=0", "arms and beasts are not a and b");
+  for (const bare of ["", "#", "#coast", "#style=ink", "#table=x", "#seeded=1"])
+    assert.equal(chartIn(bare), null, bare);
+});
+
+const ON_A_CHART = ["/explorer/", "/explorer/portfolio/", "/print-room/", "/prospect/", "/reading-room/", "/ribbon/"];
+
+test("CC2 a road to each of the six pages that open on a chart takes it, one to the Writing Room takes a sentence alone, and every other takes nothing (Issue #1351)", () => {
+  const taking = (chart: string | null): string[] =>
+    ["/", "/atlas/", ...LINE_ROUTES].filter((route) => keysFor(route, chart, null) !== null).sort();
+  assert.deepEqual(taking(CHART), ON_A_CHART);
+  assert.deepEqual(taking(SENTENCE), [...ON_A_CHART, "/writing-room/"]);
+  assert.deepEqual(taking(null), []);
+  assert.equal(keysFor("/ribbon/", CHART, null), CHART);
+});
+
+const TOWN = "i=5&year=120&view=plan";
+const HAMLET = "hx=12&hy=30&sea=1&river=1";
+
+test("CC3 a road to the Prospect goes back to the town, the year and the view it was left on, whatever the chart has since been dressed in, and no other road takes them (Issue #1351 ruling 9)", () => {
+  const plate = `#seed=42&land=300&style=antique&survey&a=1&b=2&table=x&${TOWN}`;
+  const since = "seed=42&style=ink&theme=climate&legend=1&arms=1&beasts=1&land=300&cx=0.5&cy=0.5&k=2";
+  assert.equal(keysFor("/prospect/", since, plate), `${since}&${TOWN}`);
+  const respelt = "seed=42&band=polar&legend=1&outline=ring";
+  assert.equal(keysFor("/prospect/", respelt, "#seed=42&outline=ring&band=polar&i=3"), `${respelt}&i=3`);
+  assert.equal(keysFor("/prospect/", "seed=42", `#seed=42&${HAMLET}`), `seed=42&${HAMLET}`);
+  assert.equal(keysFor("/prospect/", SENTENCE, `#${SENTENCE}&i=2`), `${SENTENCE}&i=2`);
+  for (const route of ON_A_CHART.filter((r) => r !== "/prospect/"))
+    assert.equal(keysFor(route, since, plate), since, route);
+});
+
+test("CC4 a road to the Prospect opens on the capital once the world is another: another seed, kind, climate, sea level, coast, outline or sentence (Issue #1351 ruling 9)", () => {
+  const plate = `#seed=42&${TOWN}`;
+  for (const other of [
+    "seed=7",
+    ...["type=archipelago", "band=polar", "land=300", "coast=40", "outline=ring"].map((k) => `seed=42&${k}`),
+  ])
+    assert.equal(keysFor("/prospect/", other, plate), other, other);
+  assert.equal(keysFor("/prospect/", SENTENCE, "#found=a%20warm%20island&v=1&i=2"), SENTENCE);
+});
+
+function build(address: string, getStorage: () => Storage) {
+  const { document, window, Element } = parseHTML(
+    `<html><body><header class="chrome"><nav class="rooms"><a id="row" href="/prospect/"><b>The Prospect</b></a><nav class="atelier"><svg><a id="place" href="/ribbon/"><text>The Ribbon</text></a></svg></nav></nav><div class="where"><nav class="trail"><a id="crumb" href="/explorer/">The Explorer</a></nav><p class="also"><a id="alias" href="/reading-room/">The Reading Room</a></p></div><p class="primer-press"><a id="primer" href="/primer/#prospect">learn</a></p></header><main><a id="road" href="/ribbon/#seed=7">a room's own road</a><aside><a id="card" class="lf-card-enter" href="explorer/">Enter the room</a><a id="atlas" class="lf-card-enter" href="atlas/">Enter the room</a></aside></main></body></html>`,
+  );
+  (globalThis as { Element?: unknown }).Element = Element;
+  const state = { address };
+  const leave: (() => void)[] = [];
+  bindChartCarry({
+    doc: document,
+    address: () => `https://vellum.test${state.address}`,
+    onLeave: (run) => void leave.push(run),
+    getStorage,
+  });
+  const press = (selector: string, type = "pointerdown"): string => {
+    const at = document.querySelector(selector)!;
+    at.dispatchEvent(new window.Event(type, { bubbles: true }));
+    return at.closest("a")!.getAttribute("href")!;
+  };
+  return { state, press, leave: () => leave.forEach((run) => run()) };
+}
+
+test("CC5 the menus, the chart of the atelier, the trail, the alias line and home's cards each take the open chart at a press by mouse, finger, key or the browser's own menu, and the Primer's press and a page's own roads keep their addresses (Issue #1351)", () => {
+  for (const type of ["pointerdown", "click", "contextmenu"]) {
+    const t = build(`/#${CHART}&survey`, store().get);
+    assert.equal(t.press("#row b", type), `/prospect/#${CHART}`, type);
+    assert.equal(t.press("#place text", type), `/ribbon/#${CHART}`, type);
+    assert.equal(t.press("#crumb", type), `/explorer/#${CHART}`, type);
+    assert.equal(t.press("#alias", type), `/reading-room/#${CHART}`, type);
+    assert.equal(t.press("#card", type), `explorer/#${CHART}`, type);
+    assert.equal(t.press("#atlas", type), "atlas/", type);
+    assert.equal(t.press("#primer", type), "/primer/#prospect", type);
+    assert.equal(t.press("#road", type), "/ribbon/#seed=7", type);
+  }
+});
+
+test("CC6 the chart is read at the press, so one drawn since the page opened is the one that rides, and a road laid once is laid afresh (Issue #1351)", () => {
+  const t = build("/explorer/#seed=42", store().get);
+  assert.equal(t.press("#row"), "/prospect/#seed=42");
+  t.state.address = "/explorer/#seed=7";
+  assert.equal(t.press("#row"), "/prospect/#seed=7");
+});
+
+test("CC7 leaving a page files its chart for the tab, and a page whose address names none leaves the last one standing and lays it on its roads (Issue #1351)", () => {
+  const tab = store();
+  build(`/explorer/#${CHART}&survey`, tab.get).leave();
+  assert.equal(tab.items.get(CHART_KEY), CHART);
+  const today = build("/seed-of-the-day/#coast", tab.get);
+  assert.equal(today.press("#row"), `/prospect/#${CHART}`);
+  today.leave();
+  assert.equal(tab.items.get(CHART_KEY), CHART);
+});
+
+test("CC8 leaving the Prospect files the town it stood on, the last one alone, and leaving any other page files none (Issue #1351 ruling 9)", () => {
+  const tab = store();
+  const visit = (address: string): void => build(address, tab.get).leave();
+  const back = (): string => build("/glossary/", tab.get).press("#row");
+  visit("/ribbon/#seed=42&i=9");
+  assert.equal(back(), "/prospect/#seed=42");
+  visit(`/prospect/#seed=42&${TOWN}`);
+  visit("/explorer/#seed=42&style=ink");
+  assert.equal(back(), `/prospect/#seed=42&style=ink&${TOWN}`);
+  visit("/explorer/#seed=7");
+  assert.equal(back(), "/prospect/#seed=7");
+  visit("/prospect/#seed=42");
+  assert.equal(back(), "/prospect/#seed=42", "the capital, once that is where the Prospect was left");
+});
+
+test("CC9 with storage refused a road still takes the chart its own page names, and a page that names none leaves it bare (Issue #1351)", () => {
+  const open = build("/prospect/#seed=42", refusing);
+  open.leave();
+  assert.equal(open.press("#row"), "/prospect/#seed=42");
+  assert.equal(build("/faq/", refusing).press("#row"), "/prospect/");
+});
```

### 2. The module

Subject: `#1351 The open chart rides the head cluster's links and home's cards`

Apply `2.patch`. The same command: 40 pass, none fails.

```diff
diff --git a/src/site/shared/shell/chart-carry.ts b/src/site/shared/shell/chart-carry.ts
index b9b9b76f..6800e2c5 100644
--- a/src/site/shared/shell/chart-carry.ts
+++ b/src/site/shared/shell/chart-carry.ts
@@ -1,10 +1,59 @@
+// The chart a reader has open rides the head cluster's roads and home's own cards (Issue #1351 rulings 5, 8, 9 and 10): the address names it where it can, and a page with no chart in its address leaves the tab's last one standing. The served links stay bare, so with scripts off they open the day's chart.
+import { readStored, writeStored } from "../storage.ts";
+
 export const CHART_KEY = "vellum.chart.v1";
+/** The Prospect's own address as it was last left. */
 export const PLATE_KEY = "vellum.plate.v1";
-export const ROADS = "header.chrome a[href]";
+/** By the boxes they stand in: the pointing hand's note and the Primer's press hang in the same head and carry their own addresses. */
+export const ROADS = "header.chrome :is(nav.rooms, nav.trail, .also) a[href], .lf-card-enter";
+const PROSPECT = "/prospect/";
+/** The pages that open on a chart named in the address. */
+const TAKES_A_CHART: readonly string[] = [
+  PROSPECT,
+  "/explorer/",
+  "/ribbon/",
+  "/explorer/portfolio/",
+  "/print-room/",
+  "/reading-room/",
+];
+/** The page that opens on a written sentence and on no other chart. */
+const TAKES_A_SENTENCE = "/writing-room/";
+
+const NAMES_A_CHART = /^(seed|found)=/;
+const A_SENTENCE = /^found=/;
+/** The town the Prospect stands on, the year and the view: they ride back to the Prospect alone, and only on the world they were left on. */
+const ON_THE_PLATE = /^(i|hx|hy|sea|river|year|view)(=|$)/;
+/** What else belongs to the page left and never to the chart: the survey, a journey and the Chart Table's sheets. */
+const STAYS_BEHIND = /^(survey|a|b|table)(=|$)/;
+/** How a chart is drawn and where it is looked at, which leaves every town in its place. A key of the world missed here only opens the capital. */
+const DRESS = /^(style|theme|legend|arms|beasts|cx|cy|k)(=|$)/;
+
+const pairsOf = (hash: string): readonly string[] =>
+  hash
+    .replace(/^#/, "")
+    .split("&")
+    .filter((pair) => pair !== "");
+
+export function chartIn(hash: string): string | null {
+  const pairs = pairsOf(hash);
+  if (!pairs.some((pair) => NAMES_A_CHART.test(pair))) return null;
+  return pairs.filter((pair) => !STAYS_BEHIND.test(pair) && !ON_THE_PLATE.test(pair)).join("&");
+}
 
-export const chartIn = (_hash: string): string | null => null;
+const worldIn = (hash: string): string =>
+  pairsOf(chartIn(hash) ?? "")
+    .filter((pair) => !DRESS.test(pair))
+    .sort()
+    .join("&");
 
-export const keysFor = (_path: string, _chart: string | null, _plate: string | null): string | null => null;
+/** What a road to `path` carries, or null where that page opens on no chart. */
+export function keysFor(path: string, chart: string | null, plate: string | null): string | null {
+  if (chart === null) return null;
+  if (path === TAKES_A_SENTENCE) return pairsOf(chart).some((pair) => A_SENTENCE.test(pair)) ? chart : null;
+  if (!TAKES_A_CHART.includes(path)) return null;
+  if (path !== PROSPECT || plate === null || worldIn(plate) !== worldIn(chart)) return chart;
+  return [chart, ...pairsOf(plate).filter((pair) => ON_THE_PLATE.test(pair))].join("&");
+}
 
 export interface CarryPage {
   readonly doc: Document;
@@ -13,4 +62,24 @@ export interface CarryPage {
   readonly getStorage: () => Storage;
 }
 
-export function bindChartCarry(_page: CarryPage): void {}
+const PRESSES = ["pointerdown", "click", "contextmenu"] as const;
+
+export function bindChartCarry(page: CarryPage): void {
+  const lay = (e: Event): void => {
+    const road = e.target instanceof Element ? e.target.closest(ROADS) : null;
+    if (road === null) return;
+    const here = new URL(page.address());
+    const route = road.getAttribute("href")!.split("#")[0]!;
+    const chart = chartIn(here.hash) ?? readStored(page.getStorage, CHART_KEY);
+    const keys = keysFor(new URL(route, here).pathname, chart, readStored(page.getStorage, PLATE_KEY));
+    road.setAttribute("href", keys === null ? route : `${route}#${keys}`);
+  };
+  for (const type of PRESSES) page.doc.addEventListener(type, lay);
+  page.onLeave(() => {
+    const here = new URL(page.address());
+    const chart = chartIn(here.hash);
+    if (chart === null) return;
+    writeStored(page.getStorage, CHART_KEY, chart);
+    if (here.pathname === PROSPECT) writeStored(page.getStorage, PLATE_KEY, here.hash);
+  });
+}
```

### 3. Every page binds it

Subject: `#1351 Every page's shell script carries the chart`

First apply the change to `test/site/astro-scaffold.test.ts` alone (`git apply --whitespace=error --include=test/site/astro-scaffold.test.ts <patch>`) and run `npm test -- test/site/astro-scaffold.test.ts`: red on `index.html's shell script lays the open chart on the head cluster's links (Issue #1351)`. Then apply the rest (`--exclude=`) and run it again: green, "the deploy artifact serves no raw app source ..." among them, so the shell's script is still written into the page.

```diff
diff --git a/src/site/shared/shell/app.ts b/src/site/shared/shell/app.ts
index 2bd2fa3e..f7f0aaf7 100644
--- a/src/site/shared/shell/app.ts
+++ b/src/site/shared/shell/app.ts
@@ -1,10 +1,17 @@
-/** The shell's own bundle: the one script every shelled page carries. It lays out the top row (Issue #762), shows the desk notice (Issue #761) on a phone that shrank the page, and shuts an open menu or the chart of the atelier on Escape, a click elsewhere, focus leaving it or leaving the page (Issue #671, Issue #1351). */
+/** The shell's own bundle: the one script every shelled page carries. It lays out the top row (Issue #762), shows the desk notice (Issue #761) on a phone that shrank the page, and shuts an open menu or the chart of the atelier on Escape, a click elsewhere, focus leaving it or leaving the page (Issue #671, Issue #1351), and lays the chart a reader has open on the head cluster's roads (Issue #1351 ruling 5). */
+import { bindChartCarry } from "./chart-carry.ts";
 import { bindNotice } from "./desk-notice.ts";
 import { bindHeadFolds } from "./head-folds.ts";
 import { bindTopRow } from "./top-row.ts";
 
 bindTopRow();
 bindHeadFolds(document);
+bindChartCarry({
+  doc: document,
+  address: () => location.href,
+  onLeave: (run) => addEventListener("pagehide", run),
+  getStorage: () => sessionStorage,
+});
 
 const notice = document.querySelector<HTMLElement>(".desk-notice");
 if (notice !== null && window.visualViewport !== null) {
diff --git a/test/site/astro-scaffold.test.ts b/test/site/astro-scaffold.test.ts
index cbf3fbdb..7434ed82 100644
--- a/test/site/astro-scaffold.test.ts
+++ b/test/site/astro-scaffold.test.ts
@@ -790,6 +790,11 @@ test("the shell's own script rides every page, inlined by Astro rather than emit
       /details\[name="head"\]/,
       `${p.route}'s shell script binds the folds on the top line (Issue #1351)`,
     );
+    assert.match(
+      shell[0],
+      /vellum\.chart\.v1/,
+      `${p.route}'s shell script lays the open chart on the head cluster's links (Issue #1351)`,
+    );
     assert.ok(
       html.indexOf(shell[0]) > html.indexOf(p.chartRoom ? "</main>" : "</footer>"),
       `${p.route} runs it last, after everything it binds`,
```

### 4. The words

Subject: `#1351 The specs say which links carry the chart`

Run `npm test -- test/repo/prose-paths.test.ts`. Then dispatch the prover.

```diff
diff --git a/handbook/specs/site-architecture.md b/handbook/specs/site-architecture.md
index 56241983..e6680cd0 100644
--- a/handbook/specs/site-architecture.md
+++ b/handbook/specs/site-architecture.md
@@ -49,7 +49,7 @@ symbol and path so the reader goes and looks.
   beside the atlas, which `test/site/route-tree.test.ts` holds. A page may also be deliberately off
   all of them, carrying the layout's `noindex` prop, which is what `/specimen/` is. A page that is
   off a list is a decision with a mechanism behind it, so do not "fix" one by adding it.
-- **The nav's top line lists shell-wearing pages, world-agnostic, and where a page stands on it is not its
+- **The nav's top line lists shell-wearing pages, and where a page stands on it is not its
   seat in the tree.** A menu gathers pages by what a reader looks for, so the Prospect has a row under
   Explorer beside the Explorer's own and the Print Room one under Rooms, while the trail and the chart of the
   atelier read the tree. The line reaches every seated route once (`test/site/route-tree.test.ts`). A name that
@@ -59,6 +59,20 @@ symbol and path so the reader goes and looks.
   of encounter**, one to a mode: making, watching, reading and browsing a world, and learning the
   rooms in the Primer (Alex, 2026-11-05, Issue #1155 comment 6664735683, M1). A page deliberately
   without a card is not an oversight, and How It Works is a pip and no mode.
+- **The head cluster's links, and home's cards, carry the chart a reader has open, and are served bare**
+  (Alex, 2026-12-28, Issue #1351 comment 8166641456 ruling 5, and comment 8169242653 rulings 8 to 10). At a
+  press on a menu's row, a place on the chart of the atelier, the trail, the alias line or a card's way in on
+  home, the shell's script lays the chart the page's address names on the link (`bindChartCarry` in
+  `src/site/shared/shell/chart-carry.ts`, its links by `ROADS`), so the room opens on it, in a tab of its own
+  as well. A page whose address names no chart, as Today's, the Glossary's and home's name none, hands on the
+  last one the tab had, held in the tab's session storage until the tab closes. What rides is the chart, its
+  dress and its zoom, every key of the address but what belongs to the page left: the survey and its year, a
+  town, a view, a journey and the Chart Table's sheets. **The Prospect alone takes its own back**: a link to it
+  opens on the town, the year and the view it was last left on while the chart is still the same world, however
+  it has since been dressed, and on the capital once the world is another. A page that opens on a chart joins
+  `TAKES_A_CHART` there; the Writing Room takes a written sentence alone, since it opens on no other chart. The
+  way back to the day's chart is Today, whose own links name it, and with scripts off every carried link opens
+  it. Any other link in a page is the page's own, and names what it opens.
 - **A reading page is cheap and a working page is not.** A reading page is the `.astro` file plus,
   if it is a room, its entry in `TOP_ROOMS` or its seat in `ROUTE_CHILDREN`, its place in `TOP_LINE`, its name in
   `ROUTE_NAMES`, its place on the chart of the atelier (`PLACES` in `src/layouts/atelier-chart.ts`, which `test/site/atelier-chart.test.ts` reds without), its line in the onboarding book's tour of the rooms (`handbook/book/index.md`, which `test/repo/book.test.ts` reds without), and its own sheet. A working page that mounts a bundle owes
@@ -87,7 +101,7 @@ symbol and path so the reader goes and looks.
   `scripts/lint/sheet-owners.ts`, the sheets linked on every page, which `vellum/css-kit-not-redressed`
   does not read as a page's own.
 - **The rosters a page or a sheet joins**, by symbol: `TOP_LINE`, `TOP_ROOMS`, `ROUTE_NAMES` and
-  `ROUTE_CHILDREN` in `src/layouts/nav.ts`; `PLACES` in `src/layouts/atelier-chart.ts`; `TOKENS` in `test/site/shell-css.test.ts`;
+  `ROUTE_CHILDREN` in `src/layouts/nav.ts`; `TAKES_A_CHART` in `src/site/shared/shell/chart-carry.ts` for a page that opens on a chart; `PLACES` in `src/layouts/atelier-chart.ts`; `TOKENS` in `test/site/shell-css.test.ts`;
   `PAGES` in `test/site/astro-scaffold.test.ts`, with `ROADS`, `STAGES`, `LEGENDS` and `NOTICES` beside it for a page carrying a road out, the kit's stage, a legend row or a stage's notices, and RH32's browser copies of `ROADS` and `STAGES` in `e2e/suites/runninghead/room.ts` (`KIT_ROADS`, `CHART_ROOMS`, `FOG_ROOMS`, `STAGED`); `BUNDLE_ENTRIES` in `scripts/build/build-app-bundles.ts`;
   `ROUTE_ENTRIES` and
   `DISCOVERY_ROUTES` in `scripts/build/generate-discovery.ts`. A new suite additionally joins `E2E_SUITE_ORDER`
diff --git a/handbook/specs/ui-design.md b/handbook/specs/ui-design.md
index 9e662bef..73adba5f 100644
--- a/handbook/specs/ui-design.md
+++ b/handbook/specs/ui-design.md
@@ -273,8 +273,9 @@ and in the open menu that page's row says "you are here" and is not a link. Ever
 thumb's 24px, and the dots stand 0.35em from the names (Alex, 2026-12-28, Issue #1351 comment 8166641456
 ruling 6). **Provisional until the post-use review:** the grouping and the names, two presses to the Explorer,
 the press in place of a hover, the names alone in the rows, the lit name told from its neighbours by its
-underline almost alone, the lines that fade under an open menu, the sign, and the fall a menu and the chart of
-the atelier share.
+underline almost alone, the lines that fade under an open menu, the sign, the fall a menu and the chart of the
+atelier share, and what follows the reader from room to room: the chart, and the Prospect's town
+(`handbook/specs/site-architecture.md`, the head cluster's links).
 
 **The chart of the atelier is the listing, laid over the trail as a layer.** Its name on the top line,
 Atelier (Alex, 2026-12-28, Issue #1351 comment 8164639883 ruling 1), opens a small
```

## The tests

Tests 1 to 9 are in `test/site/chart-carry.test.ts`, and tests 10 and 11 in `test/site/astro-scaffold.test.ts`. Tests 1 to 10 are red before their code on commit 1's stub, and 11 before commit 3's code.

| # | Test | The mutation in `chart-carry.ts` that reds it once green | The red line |
|---|---|---|---|
| 1 | "CC1 an address names its chart by its seed or its sentence, every key of the chart's own kept as written and in order, and what belongs to the page left behind (Issue #1351)" | `NAMES_A_CHART` read as `/^seed=/`; `survey` out of `STAYS_BEHIND`; its `(=\|$)` dropped; `ON_THE_PLATE` no longer left behind | `+ 'seed=42&survey&land=300&type=archipelago'`; `arms and beasts are not a and b`; `+ 'seed=42&year=120&land=300&type=archipelago'` |
| 2 | "CC2 a road to each of the six pages that open on a chart takes it, one to the Writing Room takes a sentence alone, and every other takes nothing (Issue #1351)" | the Portfolio out of `TAKES_A_CHART`; the Writing Room taking any chart | `+ '/writing-room/'` |
| 3 | "CC3 a road to the Prospect goes back to the town, the year and the view it was left on, whatever the chart has since been dressed in, and no other road takes them (Issue #1351 ruling 9)" | the `DRESS` filter out of `worldIn`; the zoom's keys out of `DRESS`; `.sort()` out of `worldIn`; `path !== PROSPECT` out of `keysFor`; the year, or the hamlet's water, not laid | the address without the town; `/explorer/`; `+ 'seed=42&hx=12&hy=30'` |
| 4 | "CC4 a road to the Prospect opens on the capital once the world is another: another seed, kind, climate, sea level, coast, outline or sentence (Issue #1351 ruling 9)" | the two worlds not compared; `land` put in `DRESS` | `seed=7`; `seed=42&land=300` |
| 5 | "CC5 the menus, the chart of the atelier, the trail, the alias line and home's cards each take the open chart at a press by mouse, finger, key or the browser's own menu, and the Primer's press and a page's own roads keep their addresses (Issue #1351)" | `ROADS` read as `"a[href]"`; `.also`, then `.lf-card-enter`, out of it; home's short routes not read against the page; `pointerdown`, `click` and `contextmenu` out of `PRESSES`, one at a time | the name of the press: `pointerdown`, `click`, `contextmenu`; `+ 'explorer/'` |
| 6 | "CC6 the chart is read at the press, so one drawn since the page opened is the one that rides, and a road laid once is laid afresh (Issue #1351)" | the address read once as it binds; `.split("#")[0]` dropped from the route | `+ '/prospect/#seed=42'`; `+ '/prospect/#seed=42#seed=7'` |
| 7 | "CC7 leaving a page files its chart for the tab, and a page whose address names none leaves the last one standing and lays it on its roads (Issue #1351)" | nothing filed; nothing recalled; a page with none filing an empty one | `+ '/prospect/'`; `+ ''` |
| 8 | "CC8 leaving the Prospect files the town it stood on, the last one alone, and leaving any other page files none (Issue #1351 ruling 9)" | every page filing a town; no page filing one; the Prospect left on its capital filing nothing | `+ '/prospect/#seed=42&i=9'`; `the capital, once that is where the Prospect was left` |
| 9 | "CC9 with storage refused a road still takes the chart its own page names, and a page that names none leaves it bare (Issue #1351)" | either `readStored(...)` read as `page.getStorage().getItem(...)` | the storage's own refusal, thrown out of the press |
| 10 | "home's cards stand among the links that carry the chart a reader has open (Issue #1351 ruling 10)" | `.lf-card-enter` out of `ROADS`; the class renamed in `src/pages/index.astro` | `Expected values to be strictly deep-equal` |
| 11 | "the shell's own script rides every page ...", one assertion | `bindChartCarry({ ... });` out of `src/site/shared/shell/app.ts` | `index.html's shell script lays the open chart on the head cluster's links (Issue #1351)` |

All 33 mutations were run in the planner's tree and each gave a red on the test named (`out/1351-dry-run/mutations-pr2.log`).

**`vellum-guard-prover` owes tests 1 to 11**, one round, after commit 4. Give it this table. A guard you change after its round is yours to prove.

**Two blind spots, named.** A new page that opens on a chart and is left out of `TAKES_A_CHART` reds nothing. It errs toward today's behaviour, the day's chart. A new key of the dress left out of `DRESS` reds nothing either. It errs toward the capital. The rosters bullet names the first list, and the line at `DRESS` says which way the second errs.

**No browser check is added, made longer or removed**, so no ledger line, no reading and no step count is owed.

## The proof by hand

Real presses on the built site with the planner's three scripts, each run alone. `VELLUM_SITE_DIR=dist VELLUM_E2E_PORT=8826 VELLUM_E2E_DPORT=9426 node out/1351-dry-run/carry-check.ts` gave the first table, its log beside it as `carry-dist.log`. `VELLUM_SITE_DIR=dist VELLUM_E2E_PORT=8828 VELLUM_E2E_DPORT=9428 node out/1351-dry-run/carry-rulings.ts` gives the second, in about a minute and a half, or one part at a time by its name (`town`, `today`, `home`), its log `carry-rulings.log`. `VELLUM_SITE_DIR=dist VELLUM_E2E_PORT=8832 VELLUM_E2E_DPORT=9432 node out/1351-dry-run/carry-worlds.ts` gives the last row, its log `carry-worlds.log`. The harness holds the day at 5 October 2026, so the day's chart there is 20261005. No 4xx. The first and last scripts log no console error. The second logs a page change cut short on leaving home by a card, which `e2e/support/console.ts` lists as the browser's own, and which came as often with this script's work turned off (4 leavings of 6, against 3 of 6 with it on).

| From | Pressed | It opened on |
|---|---|---|
| the Explorer, chart 42 in ink, zoomed, the survey on | Explorer, The Prospect | chart 42 in ink, zoomed, no survey, the capital, since no town had been seen |
| the Prospect | Explorer, The Wayfarer's Ribbon | chart 42, its own first journey |
| the Ribbon | Rooms, The Print Room; then Rooms, The Reading Room | chart 42 in ink |
| the Reading Room | Help, The Glossary; then Explorer, The Explorer | the Glossary bare, then chart 42 in ink |
| the Explorer | the small map, The Ribbon; the trail, The Explorer | chart 42 |
| the Prospect | also reached from, The Reading Room | chart 42 |
| the Portfolio | Rooms, The Writing Room; then Explorer, The Explorer | the Writing Room's own example, then chart 42 |
| the Reading Room | Today; then Explorer, The Explorer | the day's chart, then chart 42 |
| the Explorer, a world written as a sentence | Rooms, The Writing Room; then Rooms, The Print Room | the same sentence in both |
| the Explorer | the Prospect with the command key, the middle button, and Enter | chart 42, twice in a tab of its own |

| Ruling | From | Pressed | It opened on |
|---|---|---|---|
| 9 | the Prospect on Loatunui, chart 42, turned to the plan and to year 250 | its own Return to The Explorer; the chart put in ink; Explorer, The Prospect | Loatunui in plan, year 250, chart 42 in ink |
| 9 | the same | Rooms, The Print Room; then Explorer, The Prospect | the Print Room with no town in its address, then Loatunui again |
| 9 | the Explorer, changed to chart 7 | Explorer, The Prospect | chart 7's capital, Numowopua |
| 8 | the Explorer, chart 42 | Today; then Explorer, The Explorer | the day's chart, then chart 42 |
| 8, the way back | Today | its own "Open today's seed in The Explorer"; then Rooms, The Reading Room; Help, The Glossary; Explorer, The Explorer; Explorer, The Prospect | the day's chart in all four rooms |
| 10 | home, with chart 42 in ink and zoomed behind it | Make one, then the card's "Enter the room" | the Explorer on chart 42, in ink, zoomed |
| 10 | the same | Watch one, then the card's "Enter the room" | the Reading Room on chart 42, in ink |
| 10 | home, in a tab with no chart | Make one, then the card's "Enter the room" | the Explorer on the day's chart |
| 9 | the Prospect on a town of five worlds: one with a kind and a sea level, one with a count of islands, one with an outline and a climate, and one sentence spelled two ways | Explorer, The Explorer; then Explorer, The Prospect | the same town each time, though the Explorer writes the keys in an order of its own |

On the first visit to home in a tab, home's opening curtain covers the page and takes the first press, today as well. The first script's last row met it.

## Rosters and doctrine

- `handbook/specs/site-architecture.md`: the words "world-agnostic" are struck from "The nav's top line", which is the written rule ruling 5 changes. The new bullet is the rule's one home.
- `handbook/specs/ui-design.md` names it in the list for the review after use and points there.
- No errata row is about this. Nothing in the Primer's lessons or its hand depends on a nav link, or a card on home, opening the day's chart. The onboarding book and the Q & A say nothing about which chart a link opens.

## Evidence

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`. The planner's count was 4,521 tests.
2. `npm run build`, then `VELLUM_E2E_SUITES=runninghead,cluster,home,landfall npm run test:e2e`: they read the head on home, in the rooms and on the reading pages. The planner's run of those four: 77 of 77 in 100 seconds. `home` opens the cards and reads their served links. No other suite presses a link this lays the chart on: `grep -rnE "lf-card-enter|nav\.rooms|\.trail|p\.also|menu-sheet|nav\.atelier" e2e` finds boxes read, and RH31's hover, which lays nothing. Name the rest as not run here.
3. Both tables under "The proof by hand", pressed again on your own build with the planner's three scripts, one after another. Read `carry-check.ts`, `carry-rulings.ts` and `carry-worlds.ts` in the main checkout's `out/1351-dry-run/`, copy them to `out/1351-dry-run/` in your tree, and run the three commands given there. Paste the output and the scripts in a comment on the pull request.
4. `git diff origin/main -- src/static src/render src/world` prints nothing.

**`vellum-plate-reader` is not owed.** Nothing looks different.

## Comments you post, before the pull request opens

**On Issue #1351**, the calls below, dated, under the line "Calls made that the issue did not rule on, pull request 2 of 2". The rulings are on the issue, so point at their links and do not restate them.

## Calls made

1. **The dress and the zoom ride with the chart.** "The chart you had" is the one on your table as you left it, and the rooms' own links carry them today.
2. **On the way back to the Prospect the year and the view come with the town.** "Picks up where you left off": the plate as it was left, not the town alone.
3. **"That town" holds while the world is the same.** A new dress or zoom keeps it. A new seed, kind, climate, sea level, coast, outline or sentence opens the capital, since the town is not there.
4. **The Ribbon's journey is not kept, nor is the Reading Room's year.** Ruling 9 names the Prospect. The Ribbon opens on its own first journey and the Reading Room at its own rest, as both do today, so the Prospect is the one room that remembers and the Ribbon does not stand alone in forgetting.
5. **The way back to the day's chart is Today**, two presses, as said above. Nothing is added.
6. **The survey stays behind.** It belongs to the page you left.
7. **The Chart Table's sheets stay behind in the address**, and are kept anyway, since the device holds them.
8. **The Writing Room takes a written sentence and nothing else.** It opens on no numbered chart.
9. **Today, the Gallery, the Primer, the Q & A and the Glossary take nothing**, and passing through one of them loses nothing.
10. **It holds for the trail and the "also reached from" line too**, not the menus and the small map alone. "Everywhere", and a trail that dropped the chart would undo it.
11. **Home's box for a chart's number is unchanged.** It opens the number typed there. Left empty it opens the day's chart, as today.
12. **A theme the Writing Room gives its picture is not carried**, since the nav carries what the address says and that room's address says it only once a sentence is written.
13. **It adds no browser check.**

## For the pull request body

- `Closes #1351`, on a line of its own, and the two ruling links.
- The written rule that changed: "world-agnostic", in `handbook/specs/site-architecture.md`.
- Which browser suites ran here, and that the rest did not.
- Under "Look for these when you use it": coming back from Today to the chart you had, the zoom that rides along, the Prospect opening on the town you left, and home's two cards.
- The two blind spots above.

## Stop conditions

Hand back, and do not adapt, if any of these happens.

- Pull request 1 is not on `origin/main`, or it merged with a change that makes a patch here fail to apply. `src/site/shared/shell/app.ts`, `test/site/astro-scaffold.test.ts` and the two specs are the files both touch.
- The plan's **Open decisions** line does not say `none`.
- A test named above as red is green, or a test not named there is red. A mutation gives no red.
- A page's shell script comes out as a file: "the deploy artifact serves no raw app source ..." in `test/site/astro-scaffold.test.ts` is red.
- A row of either table under "The proof by hand" comes out otherwise on your build.
- A test from before this pull request goes red other than by a mutation.
- A file would have to change that is not in the Files table.
