# Issue #1351, pull request 2 of 2, revision 1: a room opened with no chart in its address hands on the chart it drew

**What it changes against `1351-pr2-plan.md`.** That plan counted a Prospect or a Ribbon opened on a bare address among the pages that name no chart. It was wrong: both draw the day's chart, so leaving one lost the chart and, in the Prospect, the town. Now each names the chart it drew on its folio's title, and the shell's script reads it there whenever the address names none. Three tests are added, six comments a test already holds are cut, and the spec's bullet is put right. Everything else in that plan stands as built. It is not edited.

**Planned at:** `origin/main` `57ffbe30f410551f4dc12568966b2b50ed1306f4`, on the branch's head `0d1fded1ee822a266111074449f6588182ebbefe`. Issue #1351: 19 comments shown, 0 withheld.

**Rulings:** none new. The ones that bind are 5 ("The chart you had, everywhere"), https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8166641456, and 8 to 10, 9 being "On that town", https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8169242653.

**Recon:** not run again. `origin/main` has not moved since the last one.

**Open decisions:** none

## For the builder

**Where you build.** On the open pull request's branch, `feat/1351-chart-carry`, PR #1631. The pull request keeps its title.

**The files.** They stand in `/private/tmp/claude-501/s/842604707386/scratchpad/1351-patches/pr2-r1/`: three patches, five scripts (`p2r1-lib.ts`, `p2r1-walks.ts`, `p2r1-sweep.ts`, `p2r1-mutate.ts`, `p2r1-same.sh`), the two logs the last one reads, and three texts (`body.md`, `calls.md`, `issue.md`). The patches and the texts are printed below, so this plan is enough without the folder for them. The scripts and logs also go to the main checkout's `out/1351-dry-run/` when the dispatcher retires the planner's tree.

**Tokens.** Three texts hold tokens in double braces. Fill each from your own command: `{{HEAD}}` is `git rev-parse --short=8 HEAD` after commit 3, `{{VERSION}}` is `claude --version`'s first word, `{{MODEL}}` is your own model id, `{{DATE}}` is the day you post, `{{ISSUE}}` is `Issue #` and the number you filed, `{{CALLS}}` is the link of the calls comment, and `{{PROOF}}` is `[the second proof](` and the link of the proof comment and `)`. `grep -n "{{"` over each finds none before you post it.

**Attribution.** Every commit ends with the three lines `CLAUDE.md` (Process) gives, the last being `Agent-Session: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g`, and with no `Co-Authored-By` or `Claude-Session` line. No em-dash in anything you post, commit or write in markdown.

## Specs

- `handbook/specs/site-architecture.md`: the bullet "The head cluster's links, and home's cards, carry the chart a reader has open", which commit 3 edits, and the cliff at the inline limit.
- `handbook/specs/check-placement.md`, The unit suite. `vellum-footguns` Gate 1 before the tests, Gate 5 before the body.
- `handbook/specs/development-workflow.md` steps 8, 11 and 15.

## The fault, pressed on a build of `0d1fded1`

`p2r1-walks.ts` presses it on the built site: a menu is opened by script, each row and link by a real press at its own middle. The harness holds the day at 5 October 2026, so the day's chart is 20261005.

| Walk | On `0d1fded1` | With this revision |
|---|---|---|
| 1. Fresh tab: the Ribbon from the nav, its own road to a town, the Explorer, the Prospect | nothing filed; opens the capital, Drodgate | `{"chart":"seed=20261005","plate":"#seed=20261005&i=3"}`; opens Drergkeep |
| 1's control, from `/ribbon/#seed=20261005` | opens Drergkeep | the same |
| 2. `/prospect/` turned to the plan, year 250, the Explorer, the Prospect | nothing filed; opens the Prospect of Drodgate, present day | `#seed=20261005&view=plan&year=250` filed; opens the Plan of Drodgate, year 250 |
| 2's control, from `/prospect/#seed=20261005` | opens the Plan, year 250 | the same |
| 3. The Ribbon, the Explorer, chart 42 drawn, the Prospect, Back twice, the Print Room | the Ribbon shows 20261005, the Print Room opens 42 | the Print Room opens 20261005 |
| 4. Chart 42 in the tab, then `/prospect/` typed, then the Reading Room | opens 42 | opens 20261005 |

Logs: `p2r1-walks-head.log` and `p2r1-walks-b.log` in `out/1351-dry-run/`, by `VELLUM_SITE_DIR=<build> node out/1351-dry-run/p2r1-walks.ts`.

## Every page, so there is no third round

`p2r1-sweep.ts` opens each page bare with chart 42 already in the tab, lets it rest, leaves it, and reads what the tab holds and what the nav then lays on the Explorer. On `0d1fded1` (`p2r1-sweep-head.log`):

| Page, opened bare | Draws | Its address at rest | What leaving it files |
|---|---|---|---|
| The Explorer | the day's chart | names it, from the start of the draw | the chart |
| The Print Room | the day's chart | names it, as the chart lands | the chart |
| The Reading Room | the day's chart | names it, 252 to 290 ms after the chart lands (seven visits) | the chart |
| **The Prospect** | the day's chart | `/prospect/`, and `#view=`, `#year=` or `#i=` as it is used | **nothing. The fault.** |
| **The Ribbon** | the day's chart | `/ribbon/#a=0&b=3` | **nothing. The fault.** |
| The Portfolio | the device's sheets, of any number of charts, or the house's plate | bare, or `#table=` | nothing, and rightly: it is on no one chart |
| Today | the day's chart by name | bare | nothing, ruling 8 |
| The Writing Room | its own example | bare, until a sentence is written | nothing, and rightly: the example is the room's |
| The Specimen Book | its own chart 100 | bare | nothing, the same |
| Home, the Gallery, the atlas | pictures of the house's charts | bare | nothing |
| The Primer, the Q & A, the Glossary | no chart | bare | nothing |

Then the five chart rooms on `#style=ink`, `#seed=abc` and a sentence no room can read. On `#style=ink` the two rooms at fault file nothing, as when bare, and the other three name the chart. On the other two the Prospect and the Ribbon file the address as typed, and every room draws the day's chart from it.

With this revision (`p2r1-sweep-b.log`) four rows of the whole sweep change and no other: the Prospect and the Ribbon, each bare and on `#style=ink`. Each now files 20261005, and the nav opens it.

**What is left, named with the way it errs.**
- A link pressed before the room's chart has landed (384 to 490 ms after the page starts, over every visit), and in the Reading Room 252 to 290 ms after: it hands on the last chart the tab had, or the day's in a fresh tab. No town is lost, since the Prospect has not drawn one.
- `#seed=abc` and a refused sentence, which only a hand writes: the next room draws the day's chart, as every room does, and the Prospect opens on the capital.

## The design

In `writeFolio`, beside the line that prints `Chart № 20261005` on the folio's title, each of the two rooms sets `data-chart` on that title to the same number. In `src/site/shared/shell/chart-carry.ts`, `standing(page)` returns the page's address, with `seed=<data-chart>` put first in it when, and only when, the address names no chart. The press and the leave both read `standing(page)` where they read the address. All the rules after that are the ones already built: what rides, what stays, what goes back to the Prospect.

- **It cannot go stale.** `seed` is a constant of the page in both rooms (`const seed` in `src/site/prospect/app.ts` and `src/site/ribbon/app.ts`), and `writeFolio` is the one writer of that title. After Back the page is drawn again and sets it again, or comes back whole with it (walk 3).
- **A written world still rides as its sentence**, since its address names a chart and the mark is not read (CC12).
- **Each room hands its folio the right chart, by checks that stand.** On a build with `seed + 1` handed to `writeFolio` in both rooms, `VELLUM_E2E_SUITES=prospect,ribbon` reds PB3 (`"title":"The Prospect of Laukuwelua · Chart № 43"`), PB20 and RB3 (`"title":"Laukuwelua to Homaitani · Chart № 43"`), log `p2r1-e2e-mutant.log`. That is why the mark stands on the title and not on the plate: nothing reads the number `showPlate` is handed in the Ribbon.

### What each way does, and why this one

| | This one | The two rooms write the seed into a bare address (the reviewer's) |
|---|---|---|
| The walks | all as the controls (`p2r1-walks-b.log`) | all as the controls (`p2r1-walks-a.log`) |
| A bare address, kept or shared | unchanged: the day's chart on whatever day it is opened | **copied after the page has opened, it opens that one day's chart for good** |
| The address the reader sees | unchanged | `/ribbon/#seed=20261005&a=0&b=3` |
| Back and Forward | unchanged | unchanged (`replaceState`, as the Ribbon's journey is written now) |
| The rooms' own roads to each other | unchanged: a bare Ribbon's still reads `/prospect/#i=3` | they name the chart |
| The prefetch | unchanged: it fetches bare routes | unchanged |
| The shell's script in every page | 3,789 to 3,936 bytes, still written in, limit 16,384 | unchanged |
| The suites that read those addresses, `prospect` and `ribbon` | green | green, 49 of 49 (`p2r1-e2e-a.log`) |
| "The address is a photograph" in `handbook/specs/explorer-doctrine.md` | not touched: it rules what the Explorer restores | not touched |

Both hold rulings 5 and 9. The second changes what a kept address opens, which no ruling covers, so it would need Alex. This one changes nothing a reader sees but the two rulings, so it needs no ruling. What the second would also mend is older than this pull request and is filed as an issue (below).

### Rejected

- **The shell works out the day's seed itself**, touching neither room. A page opened before midnight UTC and left after it, seven or eight in the evening in Florida, would file another chart than the one on it, and a page left before its chart had landed would file one nobody saw.
- **The shell reads the number out of the title's words**, or out of the hooks the browser checks use. Words change, and a check's hook is not the product's.
- **The mark in the Reading Room too.** It would take the quarter second off and leave the half second before every room's chart lands, which is the same case.
- **The mark set by `showPlate`.** See the last bullet above.

## Files

| Commit | File | What changes |
|---|---|---|
| 1 | `handbook/plans/1300/1351/1351-pr2-r1-plan.md` | this plan, new |
| 1 | `test/site/chart-carry.test.ts` | CC11, CC12, CC13; a `<p id="folio">` and `document` in `build`; CC7's name says "names none" and not "whose address names none"; 252 lines |
| 2 | `src/site/prospect/seats.ts`, `src/site/ribbon/seats.ts` | one line each, in `writeFolio` |
| 2 | `src/site/shared/shell/chart-carry.ts` | `function standing(page: CarryPage): URL`, not exported; both readers call it; the head comment corrected; six comments cut |
| 3 | `handbook/specs/site-architecture.md` | the one bullet |

Nothing else moves. `src/site/shared/shell/app.ts` and every export stay as they are.

## The commits, in order

Apply each with `git apply --whitespace=error <patch>`, run what it names, commit with `git add -A`. Push at commit 1, as the house does, and again after each of the others. **Commit 1's run on GitHub is red on CC11 by design**, wherever it is not cancelled by the next push: it is not a red to read or to hand back. The run that counts is commit 3's.

### 1. The plan, and the failing test

Subject: `#1351 The plan's revision, and the tests for a room opened with no chart in its address`

`npm test -- test/site/chart-carry.test.ts` gives 12 pass and 1 fail: **CC11**, on `/prospect/ at a press`, `+ '/explorer/#seed=42'`, `- '/explorer/#seed=7&style=ink'`. CC12 and CC13 are green from the start: CC12 holds the new code's one wrong turn, CC13 holds code already there. Each is proven by its mutations after commit 2.

```diff
diff --git a/test/site/chart-carry.test.ts b/test/site/chart-carry.test.ts
index e716781a..f5844d9b 100644
--- a/test/site/chart-carry.test.ts
+++ b/test/site/chart-carry.test.ts
@@ -2,7 +2,15 @@ import { test } from "node:test";
 import assert from "node:assert/strict";
 import { parseHTML } from "linkedom";
 import { LINE_ROUTES } from "../../src/layouts/nav.ts";
-import { CHART_KEY, bindChartCarry, chartIn, keysFor } from "../../src/site/shared/shell/chart-carry.ts";
+import { parsePrintRoomAddress } from "../../src/site/print-room/address.ts";
+import { parseProspectAddress } from "../../src/site/prospect/address.ts";
+import { writeFolio as foldProspect, type RoomFurniture as ProspectEls } from "../../src/site/prospect/seats.ts";
+import { parseReadingRoomAddress } from "../../src/site/reading-room/address.ts";
+import { parseRibbonAddress } from "../../src/site/ribbon/address.ts";
+import { writeFolio as foldRibbon, type RoomFurniture as RibbonEls } from "../../src/site/ribbon/seats.ts";
+import { addressCamera } from "../../src/site/shared/camera.ts";
+import { CHART_KEY, PLATE_KEY, bindChartCarry, chartIn, keysFor } from "../../src/site/shared/shell/chart-carry.ts";
+import { readWritten } from "../../src/site/shared/written-address.ts";
 import { refusing, store } from "../../test-support/fake-storage.ts";
 
 const CHART = "seed=42&style=ink&legend=1&cx=0.5000&cy=0.5000&k=1.4000";
@@ -59,7 +67,7 @@ test("CC4 a road to the Prospect opens on the capital once the world is another:
 
 function build(address: string, getStorage: () => Storage) {
   const { document, window, Element } = parseHTML(
-    `<html><body><header class="chrome"><nav class="rooms"><a id="row" href="/prospect/"><b>The Prospect</b></a><nav class="atelier"><svg><a id="place" href="/ribbon/"><text>The Ribbon</text></a></svg></nav></nav><div class="where"><nav class="trail"><a id="crumb" href="/explorer/">The Explorer</a></nav><p class="also"><a id="alias" href="/reading-room/">The Reading Room</a></p></div><p class="primer-press"><a id="primer" href="/primer/#prospect">learn</a></p></header><main><a id="road" href="/ribbon/#seed=7">a room's own road</a><aside><a id="card" class="lf-card-enter" href="explorer/">Enter the room</a><a id="atlas" class="lf-card-enter" href="atlas/">Enter the room</a></aside></main></body></html>`,
+    `<html><body><header class="chrome"><nav class="rooms"><a id="row" href="/prospect/"><b>The Prospect</b></a><nav class="atelier"><svg><a id="place" href="/ribbon/"><text>The Ribbon</text></a></svg></nav></nav><div class="where"><nav class="trail"><a id="crumb" href="/explorer/">The Explorer</a></nav><p class="also"><a id="alias" href="/reading-room/">The Reading Room</a></p></div><p id="folio"></p><p class="primer-press"><a id="primer" href="/primer/#prospect">learn</a></p></header><main><a id="road" href="/ribbon/#seed=7">a room's own road</a><aside><a id="card" class="lf-card-enter" href="explorer/">Enter the room</a><a id="atlas" class="lf-card-enter" href="atlas/">Enter the room</a></aside></main></body></html>`,
   );
   (globalThis as { Element?: unknown }).Element = Element;
   const state = { address };
@@ -75,7 +83,7 @@ function build(address: string, getStorage: () => Storage) {
     at.dispatchEvent(new window.Event(type, { bubbles: true }));
     return at.closest("a")!.getAttribute("href")!;
   };
-  return { state, press, leave: () => leave.forEach((run) => run()) };
+  return { state, press, leave: () => leave.forEach((run) => run()), document };
 }
 
 test("CC5 the menus, the chart of the atelier, the trail, the alias line and home's cards each take the open chart at a press by mouse, finger, key or the browser's own menu, and the Primer's press and a page's own roads keep their addresses (Issue #1351)", () => {
@@ -107,7 +115,7 @@ test("CC6 the chart is read at the press, so one drawn since the page opened is
   assert.equal(bare.press("#row"), "/prospect/", "a road laid once is bare again once there is no chart");
 });
 
-test("CC7 leaving a page files its chart for the tab, and a page whose address names none leaves the last one standing and lays it on its roads (Issue #1351)", () => {
+test("CC7 leaving a page files its chart for the tab, and a page that names none leaves the last one standing and lays it on its roads (Issue #1351)", () => {
   const tab = store();
   build(`/explorer/#${CHART}&survey`, tab.get).leave();
   assert.equal(tab.items.get(CHART_KEY), CHART);
@@ -174,3 +182,71 @@ test("CC10 the shell's script reads the page's own address at a press, and files
       else Reflect.deleteProperty(globalThis, name);
   }
 });
+
+const DREW = 7;
+const FOLIOS: Readonly<Record<string, (doc: Document) => void>> = {
+  "/prospect/": (doc) =>
+    foldProspect(
+      { folioTitle: doc.querySelector("#folio"), folioSub: {}, pressed: {} } as unknown as ProspectEls,
+      { name: "Drergkeep", view: "plan", title: "The Isle", formerName: null, hamlet: null } as never,
+      DREW,
+      "antique",
+      1,
+    ),
+  "/ribbon/": (doc) =>
+    foldRibbon(
+      { folioTitle: doc.querySelector("#folio"), folioSub: {}, unrolled: {} } as unknown as RibbonEls,
+      { fromName: "Drodgate", toName: "Drergkeep", title: "The Isle", year: 574, leagues: 80 } as never,
+      DREW,
+      "antique",
+      1,
+    ),
+};
+
+test("CC11 a Prospect or a Ribbon whose address names no chart carries the one its folio prints, at a press and on leaving, and the Prospect its town, year and view with it (Issue #1351 rulings 5 and 9)", () => {
+  const back: Record<string, string> = {};
+  for (const [room, fold] of Object.entries(FOLIOS)) {
+    const tab = store({ [CHART_KEY]: "seed=42", [PLATE_KEY]: "#seed=42&i=9" });
+    const t = build(`${room}#${TOWN}&style=ink&a=0&b=3`, tab.get);
+    assert.equal(t.press("#crumb"), "/explorer/#seed=42", `${room} before its folio is written`);
+    fold(t.document);
+    assert.equal(t.press("#crumb"), `/explorer/#seed=${DREW}&style=ink`, `${room} at a press`);
+    t.leave();
+    assert.equal(tab.items.get(CHART_KEY), `seed=${DREW}&style=ink`, `${room} on leaving`);
+    back[room] = build("/glossary/", tab.get).press("#row");
+  }
+  assert.deepEqual(back, {
+    "/prospect/": `/prospect/#seed=${DREW}&style=ink&${TOWN}`,
+    "/ribbon/": `/prospect/#seed=${DREW}&style=ink`,
+  });
+});
+
+test("CC12 a chart the address names outranks the one the folio prints, so a written world rides as its sentence (Issue #1351)", () => {
+  const tab = store();
+  const t = build(`/prospect/#${SENTENCE}&i=2`, tab.get);
+  FOLIOS["/prospect/"]!(t.document);
+  assert.equal(t.press("#crumb"), `/explorer/#${SENTENCE}`);
+  t.leave();
+  assert.equal(tab.items.get(CHART_KEY), SENTENCE);
+});
+
+test("CC13 of the keys the pages read from an address, the chart's own ride with it, the plate's go back to the Prospect alone, and the rest stay behind (Issue #1351)", (t) => {
+  const get = t.mock.method(URLSearchParams.prototype, "get");
+  const has = t.mock.method(URLSearchParams.prototype, "has");
+  for (const hash of ["", "#hx=1&hy=1&found=a&v=1"]) {
+    parseProspectAddress(hash);
+    parseRibbonAddress(hash);
+    parsePrintRoomAddress(hash);
+    parseReadingRoomAddress(hash);
+    readWritten(hash);
+    addressCamera(new URLSearchParams(hash.slice(1)), 9);
+  }
+  const read = [...new Set([...get.mock.calls, ...has.mock.calls].map((call) => call.arguments[0]))].sort();
+  const rides = read.filter((key) => chartIn(`#seed=1&${key}=1`)!.split("&").includes(`${key}=1`));
+  const goesBack = read.filter((key) => keysFor("/prospect/", "seed=1", `#seed=1&${key}=1`) === `seed=1&${key}=1`);
+  assert.equal(
+    rides.join(" "),
+    "arms band beasts coast cx cy found islands isleSize k land legend looseness outline raggedness seed style theme type v",
+  );
+  assert.equal(goesBack.join(" "), "hx hy i river sea view year");
+});
```

### 2. The mark, and the reader of it

Subject: `#1351 A Prospect or a Ribbon opened bare names the chart it drew, and it rides`

The same command gives 13 pass.

```diff
diff --git a/src/site/prospect/seats.ts b/src/site/prospect/seats.ts
index b4e82310..90ca9dd5 100644
--- a/src/site/prospect/seats.ts
+++ b/src/site/prospect/seats.ts
@@ -50,6 +50,7 @@ export function showPlate(roomEls: RoomFurniture, res: Pick<Facts, "name" | "vie
 
 export function writeFolio(roomEls: RoomFurniture, res: Facts, seed: number, dress: PlateDress, ms: number): void {
   roomEls.folioTitle.textContent = `${prospectTitle(res.name, res.view)} · Chart № ${seed}`;
+  roomEls.folioTitle.dataset.chart = String(seed);
   roomEls.folioSub.textContent = subLine(res);
   roomEls.pressed.textContent = `pressed in ${ms}ms · ${dress}`;
 }
diff --git a/src/site/ribbon/seats.ts b/src/site/ribbon/seats.ts
index 2e9f9c18..4d825630 100644
--- a/src/site/ribbon/seats.ts
+++ b/src/site/ribbon/seats.ts
@@ -64,6 +64,7 @@ export function showPlate(
 
 export function writeFolio(roomEls: RoomFurniture, res: Facts, seed: number, dress: PlateDress, ms: number): void {
   roomEls.folioTitle.textContent = `${res.fromName} to ${res.toName} · Chart № ${seed}`;
+  roomEls.folioTitle.dataset.chart = String(seed);
   roomEls.folioSub.textContent = `${res.title} · the road as the wayfarers' chain measured it, An. ${res.year}`;
   roomEls.unrolled.textContent = `unrolled in ${ms}ms · ${Math.round(res.leagues)} leagues · ${dress}`;
 }
diff --git a/src/site/shared/shell/chart-carry.ts b/src/site/shared/shell/chart-carry.ts
index 6800e2c5..1cf48d62 100644
--- a/src/site/shared/shell/chart-carry.ts
+++ b/src/site/shared/shell/chart-carry.ts
@@ -1,13 +1,11 @@
-// The chart a reader has open rides the head cluster's roads and home's own cards (Issue #1351 rulings 5, 8, 9 and 10): the address names it where it can, and a page with no chart in its address leaves the tab's last one standing. The served links stay bare, so with scripts off they open the day's chart.
+// The chart a reader has open rides the head cluster's roads and home's own cards (Issue #1351 rulings 5, 8, 9 and 10): the address names it, or the folio of a Prospect or a Ribbon opened bare, and a page that names none leaves the tab's last one standing. The served links stay bare, so with scripts off they open the day's chart.
 import { readStored, writeStored } from "../storage.ts";
 
 export const CHART_KEY = "vellum.chart.v1";
-/** The Prospect's own address as it was last left. */
 export const PLATE_KEY = "vellum.plate.v1";
 /** By the boxes they stand in: the pointing hand's note and the Primer's press hang in the same head and carry their own addresses. */
 export const ROADS = "header.chrome :is(nav.rooms, nav.trail, .also) a[href], .lf-card-enter";
 const PROSPECT = "/prospect/";
-/** The pages that open on a chart named in the address. */
 const TAKES_A_CHART: readonly string[] = [
   PROSPECT,
   "/explorer/",
@@ -16,14 +14,11 @@ const TAKES_A_CHART: readonly string[] = [
   "/print-room/",
   "/reading-room/",
 ];
-/** The page that opens on a written sentence and on no other chart. */
 const TAKES_A_SENTENCE = "/writing-room/";
 
 const NAMES_A_CHART = /^(seed|found)=/;
 const A_SENTENCE = /^found=/;
-/** The town the Prospect stands on, the year and the view: they ride back to the Prospect alone, and only on the world they were left on. */
 const ON_THE_PLATE = /^(i|hx|hy|sea|river|year|view)(=|$)/;
-/** What else belongs to the page left and never to the chart: the survey, a journey and the Chart Table's sheets. */
 const STAYS_BEHIND = /^(survey|a|b|table)(=|$)/;
 /** How a chart is drawn and where it is looked at, which leaves every town in its place. A key of the world missed here only opens the capital. */
 const DRESS = /^(style|theme|legend|arms|beasts|cx|cy|k)(=|$)/;
@@ -46,7 +41,6 @@ const worldIn = (hash: string): string =>
     .sort()
     .join("&");
 
-/** What a road to `path` carries, or null where that page opens on no chart. */
 export function keysFor(path: string, chart: string | null, plate: string | null): string | null {
   if (chart === null) return null;
   if (path === TAKES_A_SENTENCE) return pairsOf(chart).some((pair) => A_SENTENCE.test(pair)) ? chart : null;
@@ -64,11 +58,19 @@ export interface CarryPage {
 
 const PRESSES = ["pointerdown", "click", "contextmenu"] as const;
 
+function standing(page: CarryPage): URL {
+  const here = new URL(page.address());
+  const drawn = page.doc.querySelector<HTMLElement>("[data-chart]")?.dataset.chart;
+  if (drawn !== undefined && chartIn(here.hash) === null)
+    here.hash = [`seed=${drawn}`, ...pairsOf(here.hash)].join("&");
+  return here;
+}
+
 export function bindChartCarry(page: CarryPage): void {
   const lay = (e: Event): void => {
     const road = e.target instanceof Element ? e.target.closest(ROADS) : null;
     if (road === null) return;
-    const here = new URL(page.address());
+    const here = standing(page);
     const route = road.getAttribute("href")!.split("#")[0]!;
     const chart = chartIn(here.hash) ?? readStored(page.getStorage, CHART_KEY);
     const keys = keysFor(new URL(route, here).pathname, chart, readStored(page.getStorage, PLATE_KEY));
@@ -76,7 +78,7 @@ export function bindChartCarry(page: CarryPage): void {
   };
   for (const type of PRESSES) page.doc.addEventListener(type, lay);
   page.onLeave(() => {
-    const here = new URL(page.address());
+    const here = standing(page);
     const chart = chartIn(here.hash);
     if (chart === null) return;
     writeStored(page.getStorage, CHART_KEY, chart);
```

### 3. The words

Subject: `#1351 The spec says how a room with no chart in its address names the one it drew`

`npm test -- test/repo/prose-paths.test.ts` gives 5 pass.

```diff
diff --git a/handbook/specs/site-architecture.md b/handbook/specs/site-architecture.md
index b1373552..1ac172af 100644
--- a/handbook/specs/site-architecture.md
+++ b/handbook/specs/site-architecture.md
@@ -62,17 +62,22 @@ symbol and path so the reader goes and looks.
 - **The head cluster's links, and home's cards, carry the chart a reader has open, and are served bare**
   (Alex, 2026-12-28, Issue #1351 comment 8166641456 ruling 5, and comment 8169242653 rulings 8 to 10). At a
   press on a menu's row, a place on the chart of the atelier, the trail, the alias line or a card's way in on
-  home, the shell's script lays the chart the page's address names on the link (`bindChartCarry` in
+  home, the shell's script lays the page's chart on the link (`bindChartCarry` in
   `src/site/shared/shell/chart-carry.ts`, its links by `ROADS`), so the room opens on it, in a tab of its own
-  as well. A page whose address names no chart, as Today's, the Glossary's and home's name none, hands on the
-  last one the tab had, held in the tab's session storage until the tab closes. What rides is the chart, its
-  dress and its zoom, every key of the address but what belongs to the page left: the survey and its year, a
-  town, a view, a journey and the Chart Table's sheets. **The Prospect alone takes its own back**: a link to it
-  opens on the town, the year and the view it was last left on while the chart is still the same world, however
-  it has since been dressed, and on the capital once the world is another. A page that opens on a chart joins
-  `TAKES_A_CHART` there; the Writing Room takes a written sentence alone, since it opens on no other chart. The
-  way back to the day's chart is Today, whose own links name it, and with scripts off every carried link opens
-  it. Any other link in a page is the page's own, and names what it opens.
+  as well. The page's chart is the one its address names. A Prospect or a Ribbon whose address names none draws
+  the day's and leaves the address as it was, so its folio's title names the chart it drew (`data-chart`, set
+  by the room's `writeFolio`), and that chart rides with the rest of the address. A page that names none either
+  way, as Today, the Glossary and home do not, hands on the last one the tab had, held in the tab's session
+  storage until the tab closes. What rides is the chart, its dress and its zoom, every key of the address but
+  what belongs to the page left: the survey and its year, a town, a view, a journey and the Chart Table's
+  sheets. A new key that is not the chart's own joins `ON_THE_PLATE` or `STAYS_BEHIND` there. **The Prospect
+  alone takes its own back**: a link to it opens on the town, the year and the view it was last left on while
+  the chart is still the same world, however it has since been dressed, and on the capital once the world is
+  another. A page that opens on a chart joins `TAKES_A_CHART` there, and one that draws a single chart and can
+  rest on an address naming none names the one it drew as those two rooms do. The Writing Room takes a written
+  sentence alone, since it opens on no other chart. The way back to the day's chart is Today, whose own links
+  name it, and with scripts off every carried link opens it. Any other link in a page is the page's own, and
+  keeps the address the page gave it.
 - **A reading page is cheap and a working page is not.** A reading page is the `.astro` file plus,
   if it is a room, its entry in `TOP_ROOMS` or its seat in `ROUTE_CHILDREN`, its place in `TOP_LINE`, its name in
   `ROUTE_NAMES`, its place on the chart of the atelier (`PLACES` in `src/layouts/atelier-chart.ts`, which `test/site/atelier-chart.test.ts` reds without), its line in the onboarding book's tour of the rooms (`handbook/book/index.md`, which `test/repo/book.test.ts` reds without), and its own sheet. A working page that mounts a bundle owes
```

## The tests, and what must red each

After commit 2, with the tree clean, copy `p2r1-mutate.ts` to `out/1351-dry-run/` in your tree and run `node out/1351-dry-run/p2r1-mutate.ts`. It makes each change, runs the file, prints what went red, and puts the bytes back. `git status --short` prints nothing afterwards. Every line must name at least the tests below. No line may say `NO RED`.

| | The change | Reds | Its line |
|---|---|---|---|
| M1 | the `data-chart` line out of the Prospect's `writeFolio` | CC11 | `/prospect/ at a press` |
| M2 | the same out of the Ribbon's | CC11 | `/ribbon/ at a press` |
| M3 | the press reads the address alone | CC11 | `/prospect/ at a press` |
| M4 | the leave reads the address alone | CC11 | `/prospect/ on leaving` |
| M5 | the mark put in whatever the address says | CC12 | `+ '/explorer/#seed=7&found=a%20cold%20island&v=1&style=ink'` |
| M6 | the rest of the address dropped | CC11 | `+ '/explorer/#seed=7'` |
| M7 | the Print Room's parser reads a key named `fold` | CC13 | `+ 'arms band beasts coast cx cy fold found ...` |
| M8 | `river` out of `ON_THE_PLATE` | CC1, CC3, CC13 | `+ 'seed=42&river=5'` |
| M9 | `table` out of `STAYS_BEHIND` | CC1, CC3, CC13 | `+ 'seed=42&table=x'` |

These nine are the new guards' bites, and they are the ones you owe. The script's other nine are the planner's, run in the same pass: M10 to M16 show that a test holds each comment that is cut, and M17 and M18 show what CC10 alone holds.

| Comment cut | Held by | The change that reds it |
|---|---|---|
| on `PLATE_KEY` | CC8 | M10, every page files a town |
| on `TAKES_A_CHART` | CC2 | M11, the Ribbon out of it; M15, the list not asked |
| on `TAKES_A_SENTENCE` | CC2 | M12, the Writing Room takes any chart |
| on `ON_THE_PLATE` | CC3, CC4 | M14, the town laid on every road; M13, on any world |
| on `STAYS_BEHIND` | CC1 | M16, `survey` out; M9 |
| on `keysFor` | CC2 | M15 |

The head of the file, the line on `ROADS` and the line on `DRESS` stay: no test says why those are as they are.

**No browser check is added, so no ledger line and no two readings are owed.** Every new claim is held by a unit test that runs the rooms' own `writeFolio` and the shell's own `bindChartCarry`. The wiring between them is held by PB3, PB20 and RB3, above.

## The reviewer's other findings

- **2, tests that hold finding 1.** CC11 and CC12.
- **3, the unnamed blind spot.** CC13 closes it for every key the rooms' address parsers read: a new one rides, so the list it asserts goes red until the key is placed. Still blind, in four places: a key read only in `readHash` of `src/site/explorer/hash-sync.ts`, which needs the Explorer's page to run; one in a new room's parser that CC13 does not call; one read on a branch neither of its two addresses takes; and one read by another call than `get` and `has`. Each errs the same way: such a key rides to every room, does nothing where no room reads it, and sends the Prospect to its capital.
- **4, the spec's bullet.** Commit 3.
- **5, the address's names written twice.** True: `pairsOf` is `keptKeys` in `src/site/shared/address-grammar.ts` with nothing dropped, `ON_THE_PLATE` holds `HAMLET_KEYS` in `src/site/explorer/address.ts`, and `STAYS_BEHIND` holds `JOURNEY_KEYS` in `src/site/ribbon/address.ts`. **Kept, and CC13 holds them together** (M8 and M9). Folded and built, the shell's script came out as a file of its own, 82,998 bytes, on every page, because `address-grammar.ts` brings the list of outline ids in `src/world/outline-ids.ts` with it, and the inline limit is 16,384. The first plan's reason, that a module shared with a room's script turns the shell's into a file, is not the true one: `src/site/shared/storage.ts` is shared with home's and Today's scripts and the shell's stays written in. The three names could move to a small module of their own, at the cost of editing the address files of the Explorer, the Prospect and the Ribbon. The test is the smaller thing, and finding 3 needs it anyway.
- **6, the comments.** Cut, as above.
- **7, `ROADS`.** Left. It is a NIT, `test/site/astro-scaffold.test.ts` already imports it as `CARRY_ROADS`, and the spec names it.
- **CC10, and the test of the head's links.** Both kept. CC10 alone reds with `pagehide` read as `pageshow` or `sessionStorage` as `localStorage` (M17, M18). The other reds when `.also` is renamed in `src/layouts/BaseLayout.astro`, and is the only test that ties the served head to `ROADS`.

## Rosters and doctrine

- `handbook/specs/site-architecture.md`: the bullet, in commit 3, and its last sentence, which was false of the Ribbon's own `/prospect/#i=3`.
- `data-chart` is a new attribute, used nowhere else: `git grep -n "data-chart\|dataset\.chart" -- src e2e test handbook/specs` finds the two rooms, the shell's module and the spec.
- No errata row. No page, sheet, suite or bundle is added.

## Evidence

1. `npm run check`, `npm run lint`, `npm run format:check`, `npm test`. With the three patches applied as printed here the planner's were all clean, and the count was 4,527, all passing.
2. `npm run build`, then `VELLUM_E2E_SUITES=prospect,ribbon,runninghead npm run test:e2e`. The planner's run: 53 of 53, with 3 skipped on purpose (RB15, RB21, RB22). `prospect` and `ribbon` read the folio this changes, and `runninghead` reads the head whose links it lays. `cluster`, `home` and `landfall` are not owed again: they open neither room, and over every page of the site the sweep below moved four rows, all of them the Prospect's and the Ribbon's.
3. The mutations, above.
4. By hand, on the same build, one after the other. First copy every `p2r1-` file of the folder to `out/1351-dry-run/` in your tree.
   ```
   VELLUM_SITE_DIR=dist node out/1351-dry-run/p2r1-walks.ts > out/1351-dry-run/walks.log 2>&1
   VELLUM_SITE_DIR=dist node out/1351-dry-run/p2r1-sweep.ts > out/1351-dry-run/sweep.log 2>&1
   bash out/1351-dry-run/p2r1-same.sh
   ```
   The last prints `walks: the same` and `sweep: the same`. It compares your logs with the planner's, `p2r1-walks-b.log` and `p2r1-sweep-b.log`, less the times, the browser's start line and its console line. A second build and run by the planner, on the patches as printed, came out the same.
5. `git diff origin/main -- src/static src/render src/world` prints nothing.

**No prover round is owed, and no second cold review.** Each had its one round, and `handbook/specs/development-workflow.md` step 15 has the session that adds a guard afterwards prove it itself and say so in the body. **`vellum-plate-reader` is not owed**: nothing looks different.

## What you post, in this order

1. **The issue for the older defect.** `gh issue create --title "A Ribbon opened with no chart in its address keeps a journey that opens other towns another day" --body-file <your filled issue.md>`. Searched on 2026-12-29: open issues for "ribbon prospect address seed day", "prospect bare address midnight" and "seed of the day shared link another chart" found only Issue #1351, and `handbook/errata/` has no row for "bare address" or "#a=0". Its text:

````markdown
Found while building Issue #1351 (PR #1631), and older than it.

## What happens

Open the Ribbon with no chart in the address. It draws the day's chart and writes the journey into the address by the towns' numbers alone: `/ribbon/#a=0&b=3`. Its link to the Prospect does the same: `/prospect/#i=3`. Neither says which chart the numbers belong to.

Kept, shared or left open past midnight UTC, such an address opens the same numbers on another day's chart. `/ribbon/#a=0&b=3` is the road from Drodgate to Drergkeep on 5 October 2026 and the road from Brabrook to Breiwenhollow on the 6th (`seedForDate` and `generateWorld` on the two dates).

The Prospect keeps a year and a view the same way (`/prospect/#view=plan&year=250`). The Explorer, the Print Room and the Reading Room do not have this: each writes the chart it drew into its address.

## The open decision, for Alex

Should the Prospect and the Ribbon write the day's chart into an address that names none, as the other three rooms do?

- **Yes.** A kept address always opens what it showed. Opening the plain `/ribbon/` and copying the address then copies that day's chart. The plain address typed again still opens the day's.
- **Only once the address says something about the chart** (a journey, a town, a year, a view). The plain `/prospect/` stays plain. The Ribbon writes a journey at once, so it would always name its chart.
- **No.** It stays as it is.

## The fix, if the answer is yes

In `src/site/prospect/app.ts` and `src/site/ribbon/app.ts`, on the line after `const seed = ...`:

```ts
if (written === null && addr.seed === null) history.replaceState(null, "", chartedHash(location.hash, seed));
```

with, in `src/site/shared/address-grammar.ts`:

```ts
export const chartedHash = (hash: string, seed: number): string =>
  "#" + [`seed=${seed}`, ...keptKeys(hash, /^(seed|found|v)(=|$)/)].join("&");
```

Tried on 2026-12-29 on a build of PR #1631 before its revision, with the same two lines written in place: the address rested at `/ribbon/#seed=20261005&a=0&b=3`, the Ribbon's own link at `/prospect/#seed=20261005&i=3`, and `VELLUM_E2E_SUITES=prospect,ribbon` was green, 49 of 49.

- **Test:** one for `chartedHash` in `test/site/address-grammar.test.ts`: a bare hash, one with a town, one with a chart no room can read. It goes red with `keptKeys(...)` dropped from it.
- **The wiring:** PB9 in `e2e/suites/prospect.ts` opens the Prospect bare and already reads its address (`hash` in `STATE`), so it can hold that the address names the chart. Nothing opens the Ribbon bare and reads its address today.
- **What it lets go:** once both addresses name their chart, `data-chart`, `standing` in `src/site/shared/shell/chart-carry.ts` and CC11 and CC12 in `test/site/chart-carry.test.ts` hold nothing, and leave in the same pull request. So do the lines about them in `handbook/specs/site-architecture.md`.
````

2. **The calls**, a new comment on Issue #1351. The earlier one is not edited.

````markdown
Calls made that the issue did not rule on, pull request 2 of 2, after its review, {{DATE}}. They add to calls 1 to 13 in comment [8186691802](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8186691802), and come from the revision, `handbook/plans/1300/1351/1351-pr2-r1-plan.md`.

The review found a case none of those calls named. The Prospect and the Ribbon can be opened with no chart in the address. They then draw the day's chart and leave the address as it was. The chart and the town were lost on leaving such a page, which rulings 5 and 9 say must not happen.

14. **Such a page now hands on the chart it drew**, and the Prospect its town, year and view, so call 2 holds there too. The page names the chart on its own title line, where its number is already printed, and the nav reads it there.
15. **Its address stays as it was.** The Explorer, the Print Room and the Reading Room write the day's chart into a bare address. Doing the same here would fix this too, but a kept or shared address would then open that day's chart for good and no longer the day's. No ruling covers that, so it is not changed.
16. **A room hands on its chart once the chart is on the page.** A link pressed before that, in about the first half second, hands on the last chart the tab had. The Reading Room, opened with no chart in its address, takes about a quarter of a second more.
17. **The Portfolio and the Writing Room's own example hand on nothing new.** The Portfolio can hold sheets of several charts, and the example is the room's and not the reader's. Passing through either loses nothing, as with Today.
18. **An address typed by hand with a chart no room can read rides as typed.** Every room then draws the day's chart, and the Prospect opens on the capital.
19. **The nav's script keeps its own short list of which parts of an address ride.** Taking the rooms' lists instead made the script a file of 83 KB that every page has to fetch. A test holds the two together.
20. **The two tests added beyond the plan are kept**: the one that runs the nav's script as a page does (CC10), and the one that reads every built page's links. Nothing else holds what they hold.

Drafted-By: vellum-implementer ({{MODEL}})
Agent-Harness: claude-code {{VERSION}}
Agent-Session: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g
````

3. **The proof**, a comment on PR #1631: `walks.log` and `sweep.log` from your build, each in a fenced block, and the three scripts they are (`p2r1-lib.ts`, `p2r1-walks.ts`, `p2r1-sweep.ts`).
4. **The body**, by `gh pr edit 1631 --body-file <your filled body.md>`. `body.md` is the body as it stands with these edits and no other:

````diff
@@ -5 +5 @@
-A room picked from the nav's menus, the chart of the atelier, the trail, the "also reached from" line or home's cards opens on the chart the reader had, in the same dress and at the same zoom. Before, it opened on the day's chart and theirs was lost. The Prospect goes back to the town it was left on, while the chart is still the same world. One small module in the shell's script writes the address on a link at the moment it is pressed; no markup changes, and with scripts off a room still opens on the day's chart. The rulings are on the issue: [8166641456](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8166641456) (ruling 5) and [8169242653](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8169242653) (rulings 8 to 10). The written rule that changed: `handbook/specs/site-architecture.md` no longer calls the top line's pages "world-agnostic". The plan is `handbook/plans/1300/1351/1351-pr2-plan.md`.
+A room picked from the nav's menus, the chart of the atelier, the trail, the "also reached from" line or home's cards opens on the chart the reader had, in the same dress and at the same zoom. Before, it opened on the day's chart and theirs was lost. The Prospect goes back to the town, the year and the view it was left on, while the chart is still the same world. A Prospect or a Ribbon opened with no chart in its address still draws the day's chart and keeps that address, and the chart it drew and its town follow the reader too. One small module in the shell's script writes the address on a link at the moment it is pressed; no markup changes, and with scripts off a room still opens on the day's chart. The rulings are on the issue: [8166641456](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8166641456) (ruling 5) and [8169242653](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8169242653) (rulings 8 to 10). The written rule that changed: `handbook/specs/site-architecture.md` no longer calls the top line's pages "world-agnostic". The plan is `handbook/plans/1300/1351/1351-pr2-plan.md`, and its one revision, written after the review, is `handbook/plans/1300/1351/1351-pr2-r1-plan.md`. The plan counted a Prospect or a Ribbon opened with no chart in its address among the pages that have none, so the day's chart and its town were lost there. In the revision each names the chart it drew on its folio's title, and the shell's script reads it there.
@@ -7 +7 @@
-Not asked for by the plan, and here, all of it tests:
+Not asked for by the first plan, and here, all of it tests, which the revision keeps:
@@ -9 +9 @@
-1. **A new test, CC10**, in `test/site/chart-carry.test.ts`. The prover found that nothing held what `src/site/shared/shell/app.ts` binds the module to: with `pagehide` read as `pageshow`, the tab's storage as the device's, or the address as the origin, every test stayed green. CC10 runs the entry itself with stand-ins. It is one commit (`8a6fedf7`) and can be dropped alone.
+1. **A new test, CC10**, in `test/site/chart-carry.test.ts`. The prover found that nothing held what `src/site/shared/shell/app.ts` binds the module to: with `pagehide` read as `pageshow`, the tab's storage as the device's, or the address as the origin, every test stayed green. CC10 runs the entry itself with stand-ins. It is one commit (`8a6fedf7`).
@@ -13 +13 @@
-No file under `src/` differs from the plan's patches.
+No file under `src/` differs from the patches of the plan and its revision.
@@ -17 +17 @@
-The first eleven rows are the plan's tests, mutated by the prover at `5ef62b33`. The rows after them are tests added after its round.
+The first eleven rows are the plan's tests, mutated by the prover at `5ef62b33`. The rows after them are tests added after its round and proven by this session only. The last three are the revision's.
@@ -38,0 +39,3 @@
+| CC11, new: a room opened with no chart in its address hands on the one it drew | the Prospect's `data-chart` line out; the Ribbon's out; the address alone read at a press; the address alone read on leaving; the rest of the address dropped | `/prospect/ at a press`; `/ribbon/ at a press`; `/prospect/ at a press`; `/prospect/ on leaving`; `+ '/explorer/#seed=7'` |
+| CC12, new: a chart the address names comes first | the folio's chart laid whatever the address says | `+ '/explorer/#seed=7&found=a%20cold%20island&v=1&style=ink'` |
+| CC13, new: every key a room's address parser reads is placed | the Print Room reading a key named `fold`; `river` out of `ON_THE_PLATE`; `table` out of `STAYS_BEHIND` | `+ 'arms band beasts coast cx cy fold found islands isleSize k land legend looseness outline raggedness seed style theme type v'`; the other two red CC1 and CC3 as well |
@@ -40 +43 @@
-Two blind spots, both named in the plan. A new page that opens on a chart and is left out of `TAKES_A_CHART` reds nothing: it opens on the day's chart, as before. A new key of the dress left out of `DRESS` reds nothing: the Prospect opens on the capital.
+That each room hands its folio the chart it drew is held by checks from before this pull request. With `seed + 1` handed to `writeFolio` in both rooms, the planner's run of `prospect` and `ribbon` went red on PB3, PB20 and RB3, PB3's line holding `"title":"The Prospect of Laukuwelua · Chart № 43"`.
@@ -41,0 +45,2 @@
+Four blind spots. A new page that opens on a chart and is left out of `TAKES_A_CHART` reds nothing: it opens on the day's chart, as before. A new key of the dress left out of `DRESS` reds nothing: the Prospect opens on the capital. A new key read where CC13 does not look reds nothing (in the Explorer's own `readHash`, in a new room's parser, on a branch neither of its two addresses takes, or by another call than `get` and `has`): it rides to every room, where a key no room reads does nothing, and the Prospect opens on the capital. A new room that can rest with no chart in its address and does not name the one it drew reds nothing: leaving it hands on the last chart the tab had.
+
@@ -44,2 +49,2 @@
-- unit: `npm test` (4524 of 4524, 0 failed, at `0d1fded1`)
-- e2e: `runninghead`, `cluster`, `home`, `landfall` (77 of 77), on the site built at `8a6fedf7`, since when nothing under `src/` has changed; NOT run: the rest, CI runs them. A run of named suites carries no console and network clean bill of its own (N1 and N2 did not run)
+- unit: `npm test` (4527 of 4527, 0 failed, at `{{HEAD}}`)
+- e2e: `prospect`, `ribbon`, `runninghead` (53 of 53, 3 more skipped on purpose), on the site built at `{{HEAD}}`; `runninghead`, `cluster`, `home`, `landfall` (77 of 77) on the site built at `8a6fedf7`, before the revision; NOT run: the rest, CI runs them. A run of named suites carries no console and network clean bill of its own (N1 and N2 did not run)
@@ -48 +53 @@
-- The proof by hand, real presses on the built site with the planner's three scripts: every row of both of the plan's tables came out as written, the five worlds of its last row among them. The output and the scripts are in a comment below. The browser logged `Transition was aborted because of invalid state. ViewTransition opt-in disabled` a few times in these runs, on the build with the carry and on one built with it switched off; the browser checks drop that line as the browser's own
+- The proof by hand, real presses on the built site with the planner's three scripts: every row of both of the plan's tables came out as written, the five worlds of its last row among them. The output and the scripts are in a comment below. The review's three walks, their two controls and a visit to every page, pressed the same way on the build of `{{HEAD}}`: {{PROOF}}. The browser logged `Transition was aborted because of invalid state. ViewTransition opt-in disabled` a few times in these runs, on the build with the carry and on one built with it switched off; the browser checks drop that line as the browser's own
@@ -52 +57 @@
-- vellum-guard-prover: relayed to the dispatching session, not posted; at `5ef62b33` all 33 of the plan's mutations bit, and it found 6 holes and 2 smaller survivors; guards changed or added after its one round, proven by this session only: the assertions added to CC1, CC2 and CC6, CC10, and the test of the head's links
+- vellum-guard-prover: relayed to the dispatching session, not posted; at `5ef62b33` all 33 of the plan's mutations bit, and it found 6 holes and 2 smaller survivors; guards changed or added after its one round, proven by this session only: the assertions added to CC1, CC2 and CC6, CC10, the test of the head's links, CC11, CC12 and CC13
@@ -54 +59,9 @@
-- vellum-pr-skeptic: relayed to the dispatching session on 2026-12-29, not posted, read at `0d1fded1`; its verdict: **Blocking: yes**; not fixed here: all of its findings, since the blocking one is about the plan's design and goes back to the planner before anything is fixed or filed. **Not ready to merge.** The blocking finding: a Prospect or a Ribbon opened on a bare address draws the day's chart without naming it in the address, so leaving it files neither that chart nor the town, and on such a visit the Prospect picked again opens on the capital (ruling 9) and an older chart the tab held can be carried in place of the day's
+- vellum-pr-skeptic: relayed to the dispatching session on 2026-12-29, not posted, read at `0d1fded1`; its verdict: **Blocking: yes**. Its blocking finding was about the plan's design and went back to the planner, whose revision fixes it here; no second review is owed. What became of each finding:
+  1. Blocking, a Prospect or a Ribbon opened with no chart in its address files neither the chart it drew nor the town: fixed, CC11.
+  2. CC7 and CC8 miss that case: fixed, CC11 and CC12.
+  3. A blind spot not named, a new key of one page's own: closed by CC13 for every key a room's address parser reads, and what is left of it is named above.
+  4. The new lines of `handbook/specs/site-architecture.md` were false for such a page: rewritten.
+  5. The address's names written a second time in `src/site/shared/shell/chart-carry.ts`: kept, and CC13 holds the lists together. The names' own files bring a list of every coastline's id with them: measured, the shell's script came out of the build as a file of 83 KB for every page to fetch, where it is 3.9 KB written into the page.
+  6. Six comments a test already holds: cut, each after its test was seen to go red.
+  7. NIT, left: the export `ROADS` shares its name with a list in `test/site/astro-scaffold.test.ts`, which imports it as `CARRY_ROADS`.
+- not fixed here: {{ISSUE}}, found on the way and older than this pull request, a Ribbon opened with no chart in its address keeps a journey that opens other towns on another day; it needs Alex's decision
@@ -58 +71 @@
-- calls made that the issue did not rule on: [the dated comment](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8186691802)
+- calls made that the issue did not rule on: [1 to 13](https://github.com/ahl-gram/Vellum/issues/1351#issuecomment-8186691802) and, after the review, [14 to 20]({{CALLS}})
@@ -65 +78 @@
-- The Prospect opens on the town you left, in the year and the view you left it (ruling 9, call 2).
+- The Prospect opens on the town you left, in the year and the view you left it (ruling 9, call 2), the day's chart opened with no chart in the address among them (call 14).
@@ -70 +83 @@
-**Claude Code 2.1.358**
+**Claude Code {{VERSION}}**
````

Then `gh pr view 1631 --json closingIssuesReferences` lists exactly Issue #1351.

## Calls made

`calls.md` above holds the ones Alex sees, 14 to 20. The rest, each with its rule:

- **The mark, and not the address**: a change a reader would notice that no ruling covers is Alex's, and there is a way that makes none.
- **On the title, and not on the plate**: a guard already stands there in both rooms.
- **No mark in the Reading Room, and nothing for an address no room can read**: named above, with the way each errs.
- **The copy hunt is not run again**: it belongs to the cold review's one round, which reported none, and `standing` is the one function added.

## Stop conditions

Hand back, and do not adapt, if any of these happens.

- `git ls-remote origin refs/heads/feat/1351-chart-carry` does not print `0d1fded1ee822a266111074449f6588182ebbefe` before you start, or a patch does not apply.
- After commit 1 any test but CC11 is red, or CC11 is red on another line. After commit 2 any test in the file is red.
- A line of `p2r1-mutate.ts` says `NO RED`, or leaves out a test its row names.
- `npm test` counts other than 4,527, with `origin/main` still where this plan says it is.
- `npm run build` writes a script under `dist/_astro/`: the shell's has left the page.
- `p2r1-same.sh` prints `DIFFERS` for either log.
- A file would have to change that is not in the Files table.
