import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { LINE_ROUTES } from "../../src/layouts/nav.ts";
import { parsePrintRoomAddress } from "../../src/site/print-room/address.ts";
import { parseProspectAddress } from "../../src/site/prospect/address.ts";
import { writeFolio as foldProspect, type RoomFurniture as ProspectEls } from "../../src/site/prospect/seats.ts";
import { parseReadingRoomAddress } from "../../src/site/reading-room/address.ts";
import { parseRibbonAddress } from "../../src/site/ribbon/address.ts";
import { writeFolio as foldRibbon, type RoomFurniture as RibbonEls } from "../../src/site/ribbon/seats.ts";
import { addressCamera } from "../../src/site/shared/camera.ts";
import { CHART_KEY, PLATE_KEY, bindChartCarry, chartIn, keysFor } from "../../src/site/shared/shell/chart-carry.ts";
import { readWritten } from "../../src/site/shared/written-address.ts";
import { refusing, store } from "../../test-support/fake-storage.ts";

const CHART = "seed=42&style=ink&legend=1&cx=0.5000&cy=0.5000&k=1.4000";
const SENTENCE = "found=a%20cold%20island&v=1&style=ink";

test("CC1 an address names its chart by its seed or its sentence, every key of the chart's own kept as written and in order, and what belongs to the page left behind (Issue #1351)", () => {
  assert.equal(chartIn(`#${CHART}`), CHART);
  assert.equal(chartIn(`#${SENTENCE}`), SENTENCE);
  assert.equal(chartIn("#seed=42&survey&year=120&land=300&type=archipelago"), "seed=42&land=300&type=archipelago");
  assert.equal(chartIn("#seed=42&i=3&view=plan&a=0&b=22&hx=1&hy=2&sea=4&river=5&table=x"), "seed=42");
  assert.equal(chartIn("#seed=42&arms=0&beasts=0"), "seed=42&arms=0&beasts=0", "arms and beasts are not a and b");
  const isles = "seed=42&islands=4&isleSize=varied";
  assert.equal(chartIn(`#${isles}`), isles, "a count of islands and their size are not a town");
  for (const bare of ["", "#", "#coast", "#style=ink", "#table=x", "#seeded=1"])
    assert.equal(chartIn(bare), null, bare);
});

const ON_A_CHART = ["/explorer/", "/explorer/portfolio/", "/print-room/", "/prospect/", "/reading-room/", "/ribbon/"];

test("CC2 a road to each of the six pages that open on a chart takes it, one to the Writing Room takes a sentence alone, and every other takes nothing (Issue #1351)", () => {
  const taking = (chart: string | null): string[] =>
    ["/", "/atlas/", ...LINE_ROUTES].filter((route) => keysFor(route, chart, null) !== null).sort();
  assert.deepEqual(taking(CHART), ON_A_CHART);
  assert.deepEqual(taking(SENTENCE), [...ON_A_CHART, "/writing-room/"]);
  assert.deepEqual(taking(null), []);
  assert.equal(keysFor("/ribbon/", CHART, null), CHART);
  assert.equal(keysFor("/writing-room/", SENTENCE, null), SENTENCE);
});

const TOWN = "i=5&year=120&view=plan";
const HAMLET = "hx=12&hy=30&sea=1&river=1";

test("CC3 a road to the Prospect goes back to the town, the year and the view it was left on, whatever the chart has since been dressed in, and no other road takes them (Issue #1351 ruling 9)", () => {
  const plate = `#seed=42&land=300&style=antique&survey&a=1&b=2&table=x&${TOWN}`;
  const since = "seed=42&style=ink&theme=climate&legend=1&arms=1&beasts=1&land=300&cx=0.5&cy=0.5&k=2";
  assert.equal(keysFor("/prospect/", since, plate), `${since}&${TOWN}`);
  const respelt = "seed=42&band=polar&legend=1&outline=ring";
  assert.equal(keysFor("/prospect/", respelt, "#seed=42&outline=ring&band=polar&i=3"), `${respelt}&i=3`);
  assert.equal(keysFor("/prospect/", "seed=42", `#seed=42&${HAMLET}`), `seed=42&${HAMLET}`);
  assert.equal(keysFor("/prospect/", SENTENCE, `#${SENTENCE}&i=2`), `${SENTENCE}&i=2`);
  for (const route of ON_A_CHART.filter((r) => r !== "/prospect/"))
    assert.equal(keysFor(route, since, plate), since, route);
});

test("CC4 a road to the Prospect opens on the capital once the world is another: another seed, kind, climate, sea level, coast, outline or sentence (Issue #1351 ruling 9)", () => {
  const plate = `#seed=42&${TOWN}`;
  for (const other of [
    "seed=7",
    ...["type=archipelago", "band=polar", "land=300", "coast=40", "outline=ring"].map((k) => `seed=42&${k}`),
  ])
    assert.equal(keysFor("/prospect/", other, plate), other, other);
  assert.equal(keysFor("/prospect/", SENTENCE, "#found=a%20warm%20island&v=1&i=2"), SENTENCE);
});

function build(address: string, getStorage: () => Storage) {
  const { document, window, Element } = parseHTML(
    `<html><body><header class="chrome"><nav class="rooms"><a id="row" href="/prospect/"><b>The Prospect</b></a><nav class="atelier"><svg><a id="place" href="/ribbon/"><text>The Ribbon</text></a></svg></nav></nav><div class="where"><nav class="trail"><a id="crumb" href="/explorer/">The Explorer</a></nav><p class="also"><a id="alias" href="/reading-room/">The Reading Room</a></p></div><p id="folio"></p><p class="primer-press"><a id="primer" href="/primer/#prospect">learn</a></p></header><main><a id="road" href="/ribbon/#seed=7">a room's own road</a><aside><a id="card" class="lf-card-enter" href="explorer/">Enter the room</a><a id="atlas" class="lf-card-enter" href="atlas/">Enter the room</a></aside></main></body></html>`,
  );
  (globalThis as { Element?: unknown }).Element = Element;
  const state = { address };
  const leave: (() => void)[] = [];
  bindChartCarry({
    doc: document,
    address: () => `https://vellum.test${state.address}`,
    onLeave: (run) => void leave.push(run),
    getStorage,
  });
  const press = (selector: string, type = "pointerdown"): string => {
    const at = document.querySelector(selector)!;
    at.dispatchEvent(new window.Event(type, { bubbles: true }));
    return at.closest("a")!.getAttribute("href")!;
  };
  return { state, press, leave: () => leave.forEach((run) => run()), document };
}

test("CC5 the menus, the chart of the atelier, the trail, the alias line and home's cards each take the open chart at a press by mouse, finger, key or the browser's own menu, and the Primer's press and a page's own roads keep their addresses (Issue #1351)", () => {
  for (const type of ["pointerdown", "click", "contextmenu"]) {
    const t = build(`/#${CHART}&survey`, store().get);
    assert.equal(t.press("#row b", type), `/prospect/#${CHART}`, type);
    assert.equal(t.press("#place text", type), `/ribbon/#${CHART}`, type);
    assert.equal(t.press("#crumb", type), `/explorer/#${CHART}`, type);
    assert.equal(t.press("#alias", type), `/reading-room/#${CHART}`, type);
    assert.equal(t.press("#card", type), `explorer/#${CHART}`, type);
    assert.equal(t.press("#atlas", type), "atlas/", type);
    assert.equal(t.press("#primer", type), "/primer/#prospect", type);
    assert.equal(t.press("#road", type), "/ribbon/#seed=7", type);
  }
});

test("CC6 the chart is read at the press, so one drawn since the page opened is the one that rides, and a road laid once is laid afresh (Issue #1351)", () => {
  const t = build("/explorer/#seed=42", store().get);
  assert.equal(t.press("#row"), "/prospect/#seed=42");
  t.state.address = "/explorer/#seed=7";
  assert.equal(t.press("#row"), "/prospect/#seed=7");
  const tab = store();
  build("/explorer/#seed=1", tab.get).leave();
  const over = build("/explorer/#seed=2", tab.get).press("#row");
  assert.equal(over, "/prospect/#seed=2", "the address outranks what the tab filed");
  const bare = build("/explorer/#seed=42", refusing);
  bare.press("#row");
  bare.state.address = "/faq/";
  assert.equal(bare.press("#row"), "/prospect/", "a road laid once is bare again once there is no chart");
});

test("CC7 leaving a page files its chart for the tab, and a page that names none leaves the last one standing and lays it on its roads (Issue #1351)", () => {
  const tab = store();
  build(`/explorer/#${CHART}&survey`, tab.get).leave();
  assert.equal(tab.items.get(CHART_KEY), CHART);
  const today = build("/seed-of-the-day/#coast", tab.get);
  assert.equal(today.press("#row"), `/prospect/#${CHART}`);
  today.leave();
  assert.equal(tab.items.get(CHART_KEY), CHART);
});

test("CC8 leaving the Prospect files the town it stood on, the last one alone, and leaving any other page files none (Issue #1351 ruling 9)", () => {
  const tab = store();
  const visit = (address: string): void => build(address, tab.get).leave();
  const back = (): string => build("/glossary/", tab.get).press("#row");
  visit("/ribbon/#seed=42&i=9");
  assert.equal(back(), "/prospect/#seed=42");
  visit(`/prospect/#seed=42&${TOWN}`);
  visit("/explorer/#seed=42&style=ink");
  assert.equal(back(), `/prospect/#seed=42&style=ink&${TOWN}`);
  visit("/explorer/#seed=7");
  assert.equal(back(), "/prospect/#seed=7");
  visit("/prospect/#seed=42");
  assert.equal(back(), "/prospect/#seed=42", "the capital, once that is where the Prospect was left");
});

test("CC9 with storage refused a road still takes the chart its own page names, and a page that names none leaves it bare (Issue #1351)", () => {
  const open = build("/prospect/#seed=42", refusing);
  open.leave();
  assert.equal(open.press("#row"), "/prospect/#seed=42");
  assert.equal(build("/faq/", refusing).press("#row"), "/prospect/");
});

test("CC10 the shell's script reads the page's own address at a press, and files the chart as the page is left, in the tab's store and not the device's (Issue #1351 ruling 8)", async () => {
  const { document, window, Element } = parseHTML(
    `<html><body><header class="chrome"><nav class="rooms"><a id="row" href="/prospect/">The Prospect</a></nav></header></body></html>`,
  );
  const tab = store();
  const device = store();
  const leave: (() => void)[] = [];
  const stands = {
    document,
    Element,
    location: { href: "https://vellum.test/explorer/#seed=42", origin: "https://vellum.test" },
    addEventListener: (type: string, run: () => void) => void (type === "pagehide" && leave.push(run)),
    sessionStorage: tab.get(),
    localStorage: device.get(),
  };
  const before = Object.keys(stands).map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)] as const);
  try {
    for (const [name, value] of Object.entries(stands)) {
      Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
      assert.equal((globalThis as unknown as Record<string, unknown>)[name], value, `${name} kept its own`);
    }
    await import("../../src/site/shared/shell/app.ts");
    const row = document.querySelector("#row")!;
    row.dispatchEvent(new window.Event("pointerdown", { bubbles: true }));
    assert.equal(row.getAttribute("href"), "/prospect/#seed=42");
    assert.deepEqual([...tab.items], []);
    for (const run of leave) run();
    assert.deepEqual([...tab.items], [[CHART_KEY, "seed=42"]]);
    assert.deepEqual([...device.items], []);
  } finally {
    for (const [name, was] of before)
      if (was) Object.defineProperty(globalThis, name, was);
      else Reflect.deleteProperty(globalThis, name);
  }
});

const DREW = 7;
const FOLIOS: Readonly<Record<string, (doc: Document) => void>> = {
  "/prospect/": (doc) =>
    foldProspect(
      { folioTitle: doc.querySelector("#folio"), folioSub: {}, pressed: {} } as unknown as ProspectEls,
      { name: "Drergkeep", view: "plan", title: "The Isle", formerName: null, hamlet: null } as never,
      DREW,
      "antique",
      1,
    ),
  "/ribbon/": (doc) =>
    foldRibbon(
      { folioTitle: doc.querySelector("#folio"), folioSub: {}, unrolled: {} } as unknown as RibbonEls,
      { fromName: "Drodgate", toName: "Drergkeep", title: "The Isle", year: 574, leagues: 80 } as never,
      DREW,
      "antique",
      1,
    ),
};

test("CC11 a Prospect or a Ribbon whose address names no chart carries the one its folio prints, at a press and on leaving, and the Prospect its town, year and view with it (Issue #1351 rulings 5 and 9)", () => {
  const back: Record<string, string> = {};
  for (const [room, fold] of Object.entries(FOLIOS)) {
    const tab = store({ [CHART_KEY]: "seed=42", [PLATE_KEY]: "#seed=42&i=9" });
    const t = build(`${room}#${TOWN}&style=ink&a=0&b=3`, tab.get);
    assert.equal(t.press("#crumb"), "/explorer/#seed=42", `${room} before its folio is written`);
    fold(t.document);
    assert.equal(t.press("#crumb"), `/explorer/#seed=${DREW}&style=ink`, `${room} at a press`);
    t.leave();
    assert.equal(tab.items.get(CHART_KEY), `seed=${DREW}&style=ink`, `${room} on leaving`);
    back[room] = build("/glossary/", tab.get).press("#row");
  }
  assert.deepEqual(back, {
    "/prospect/": `/prospect/#seed=${DREW}&style=ink&${TOWN}`,
    "/ribbon/": `/prospect/#seed=${DREW}&style=ink`,
  });
});

test("CC12 a chart the address names outranks the one the folio prints, so a written world rides as its sentence (Issue #1351)", () => {
  const tab = store();
  const t = build(`/prospect/#${SENTENCE}&i=2`, tab.get);
  FOLIOS["/prospect/"]!(t.document);
  assert.equal(t.press("#crumb"), `/explorer/#${SENTENCE}`);
  t.leave();
  assert.equal(tab.items.get(CHART_KEY), SENTENCE);
});

test("CC13 of the keys the pages read from an address, the chart's own ride with it, the plate's go back to the Prospect alone, and the rest stay behind (Issue #1351)", (t) => {
  const get = t.mock.method(URLSearchParams.prototype, "get");
  const has = t.mock.method(URLSearchParams.prototype, "has");
  for (const hash of ["", "#hx=1&hy=1&found=a&v=1"]) {
    parseProspectAddress(hash);
    parseRibbonAddress(hash);
    parsePrintRoomAddress(hash);
    parseReadingRoomAddress(hash);
    readWritten(hash);
    addressCamera(new URLSearchParams(hash.slice(1)), 9);
  }
  const read = [...new Set([...get.mock.calls, ...has.mock.calls].map((call) => call.arguments[0]))].sort();
  const rides = read.filter((key) => chartIn(`#seed=1&${key}=1`)!.split("&").includes(`${key}=1`));
  const goesBack = read.filter((key) => keysFor("/prospect/", "seed=1", `#seed=1&${key}=1`) === `seed=1&${key}=1`);
  assert.equal(
    rides.join(" "),
    "arms band beasts coast cx cy found islands isleSize k land legend looseness outline raggedness seed style theme type v",
  );
  assert.equal(goesBack.join(" "), "hx hy i river sea view year");
});
