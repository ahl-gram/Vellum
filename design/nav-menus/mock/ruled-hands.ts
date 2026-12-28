// Issue #1351 round, after the sitting: what the ruled pair alone makes new, worked with the browser's own mouse, keyboard and finger. The Explorer's menu over its own living chart, the small map under a name on the line, and where the three rooms under Explorer land when they are pressed over a chart in hand, each beside today's site where today has the same press.
// node out/1351/mock/ruled-hands.ts <ruled|today>   writes measure/ruled-hands-<direction>.txt
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { takeChartTouch } from "../../../e2e/support/chart-touch.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { DIST, MEASURE, SITES } from "./paths.ts";
import { ROOMS } from "./rooms.ts";

const id = process.argv[2] === "today" ? "today" : "ruled";
const MAP = id === "today" ? "the chart of the atelier" : "Atelier";
const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [];
const ctx = await start({ browser: findBrowser()!, SITE: join(SITES, id), OUT: join(MEASURE, "hands"), PORT, DPORT, PAGE: `http://127.0.0.1:${PORT}/faq/`, results: [], consoleErrors, http4xx: [], skippedGroups: [], skippedChecks: [] });
process.once("uncaughtExceptionMonitor", cleanup);
const { evaluate, send, sleep } = ctx;
const lines: string[] = [];
const say = (l: string): void => {
  lines.push(l);
  console.log(l);
};
const check = (name: string, ok: boolean, detail = ""): void => say(`${ok ? "yes" : "NO "}  ${name}${detail ? `  [${detail}]` : ""}`);
type Spot = { x: number; y: number };
const go = async (path: string, wait = 2600): Promise<void> => {
  await send("Page.navigate", { url: "about:blank" });
  await sleep(120, "pace: the old page leaves");
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${path}` });
  await sleep(wait, "pace: the page draws");
};
const PRESS = (label: string): string => `[...document.querySelectorAll("header.chrome summary")].find((s) => ((s.querySelector(".menu-name") || s).textContent.trim()) === ${JSON.stringify(label)})`;
const spot = (expr: string): Promise<Spot> => evaluate(`(() => { const e = ${expr}; const r = e.getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; })()`) as Promise<Spot>;
const openNow = (): Promise<string> => evaluate(`[...document.querySelectorAll("header.chrome details[open] > summary")].map((s) => (s.querySelector(".menu-name") || s).textContent.trim()).join("+")`) as Promise<string>;
const camera = (): Promise<string> => evaluate(`document.querySelector("#map").style.transform || "home"`) as Promise<string>;
const card = (): Promise<string> => evaluate(`(() => { const c = document.querySelector("#place-card"); return c && c.getBoundingClientRect().height > 0 && getComputedStyle(c).visibility !== "hidden" && +getComputedStyle(c).opacity > 0.05 ? c.textContent.replace(/\\s+/g, " ").trim().slice(0, 24) : ""; })()`) as Promise<string>;
const focused = (): Promise<string> => evaluate(`(() => { const a = document.activeElement; if (!a || a === document.body) return "nothing"; return (a.querySelector(".menu-name") || a.querySelector("text") || a.firstChild || a).textContent.trim().slice(0, 40); })()`) as Promise<string>;
const move = async (p: Spot, buttons = 0): Promise<void> => void (await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y, buttons, ...(buttons ? { button: "left" } : {}) }));
const down = (p: Spot): Promise<unknown> => send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1, buttons: 1 });
const up = (p: Spot): Promise<unknown> => send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
const click = async (p: Spot): Promise<void> => {
  await move(p);
  await down(p);
  await up(p);
  await sleep(200, "pace: the press lands");
};
const key = async (k: string, code: string, vk: number, text?: string): Promise<void> => {
  await send("Input.dispatchKeyEvent", { type: text === undefined ? "rawKeyDown" : "keyDown", key: k, code, windowsVirtualKeyCode: vk, ...(text === undefined ? {} : { text }) });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
  await sleep(120, "pace: the key lands");
};
const touch = (type: string, points: (Spot & { id?: number })[]): Promise<unknown> => send("Input.dispatchTouchEvent", { type, touchPoints: points });
const tap = async (p: Spot, wait = 500): Promise<void> => {
  await touch("touchStart", [p]);
  await touch("touchEnd", []);
  await sleep(wait, "pace: the tap lands");
};
const rowOf = (name: string): string => `[...document.querySelectorAll("header.chrome details[open] a")].find((a) => a.textContent.replace(/\\s+/g, " ").trim().startsWith(${JSON.stringify(name)}))`;

await send("Emulation.setDeviceMetricsOverride", { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });
const LABEL = id === "today" ? MAP : "Explorer";

say(`## ${LABEL} opened over the Explorer's own chart, chart 42`);
await go(ROOMS.explorer);
if (id === "ruled") {
  await evaluate(`(${PRESS("Explorer")}.focus(), true)`);
  await key("Enter", "Enter", 13, "\r");
  check("Enter opens Explorer", (await openNow()) === "Explorer");
  await key("Tab", "Tab", 9);
  check("Tab passes the row you are in and goes to The Prospect", (await focused()) === "The Prospect", await focused());
  await key("Escape", "Escape", 27);
  check("Escape shuts it and gives the focus back", (await openNow()) === "" && (await focused()) === "Explorer", await focused());
  await evaluate(`(${PRESS("Atelier")}.focus(), true)`);
  await key("Enter", "Enter", 13, "\r");
  await key("Tab", "Tab", 9);
  check("Enter opens Atelier and Tab goes into the map", (await openNow()) === "Atelier" && (await evaluate(`document.activeElement.closest(".atelier") !== null`)) === true, await focused());
  await key("Escape", "Escape", 27);
  check("Escape shuts the map and gives the focus back to Atelier", (await openNow()) === "" && (await focused()) === "Atelier", await focused());
}
await click(await spot(PRESS(LABEL)));
check(`a press opens ${LABEL}`, (await openNow()) === LABEL);
const still = await camera();
for (const [k, c, v, t] of [["+", "Equal", 187, "+"], ["ArrowRight", "ArrowRight", 39, undefined], ["0", "Digit0", 48, "0"]] as const) await key(k, c, v, t);
await sleep(500, "pace: a glide would be over");
check("the chart's own keys do not reach it while the name has the focus", (await camera()) === still && (await openNow()) === LABEL, `${still} then ${await camera()}`);
const over = await spot(`document.querySelector("header.chrome details[open] :is(.menu-sheet, .atelier)")`);
await move(over);
await ctx.wheel(over.x, over.y, -240);
await sleep(700, "pace: a zoom would be over");
check("a wheel turned over the open menu does not zoom the chart under it", (await camera()) === still && (await openNow()) === LABEL, await camera());
await click({ x: 300, y: 590 });
check("a press elsewhere shuts it", (await openNow()) === "");

const town = `[...document.querySelectorAll(".place-hit")].find((p) => { const r = p.getBoundingClientRect(); const e = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return r.top > 300 && r.left > 60 && r.left < 420 && (e === p || p.contains(e)); })`;
await click(await spot(town));
await sleep(500, "pace: the card opens");
const shown = await card();
await click(await spot(PRESS(LABEL)));
await sleep(400, "pace: the card would leave");
check(`with a place card open, pressing ${LABEL} opens it`, shown !== "" && (await openNow()) === LABEL, `card "${shown}" before, ${(await card()) === "" ? "gone" : "still there"} after`);
await key("Escape", "Escape", 27);
await sleep(400, "pace: the card would leave");
say(`      then Escape leaves the menu ${(await openNow()) === "" ? "shut" : "open"} and the card ${(await card()) === "" ? "shut" : "open"}`);

say(`## ${LABEL} opened over the zoomed chart`);
await go("/explorer/#seed=42&cx=0.5000&cy=0.5000&k=1.9600");
await move({ x: 60, y: 14 });
await sleep(900, "pace: a resting mouse brings the head home");
await click(await spot(PRESS(LABEL)));
const zoomed = await camera();
// A spot of bare chart clear of the menu, the small map at either seat, the glass and the captions.
const FREE: Spot = { x: 466, y: 600 };
check("the drag starts on the chart itself", (await evaluate(`document.elementFromPoint(${FREE.x}, ${FREE.y}).closest("#map-viewport") !== null`)) === true);
await move(FREE);
await down(FREE);
for (let i = 1; i <= 10; i++) {
  await move({ x: FREE.x - i, y: FREE.y + i * 5 }, 1);
  await sleep(16, "pace: a hand drags");
}
await up({ x: FREE.x - 10, y: FREE.y + 50 });
await sleep(700, "pace: the drag settles");
say(`      a mouse dragging the chart moves it (${zoomed !== (await camera()) ? "moved" : "did not move"}) and leaves ${(await openNow()) || "nothing"} open`);
// A finger moves the chart only once the reader has given it the touch by its own press (Issue #778), so that press comes first.
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 2 });
await go("/explorer/#seed=42&cx=0.5000&cy=0.5000&k=1.9600");
await move({ x: 60, y: 14 });
await sleep(900, "pace: the head comes home");
await takeChartTouch(ctx, true);
await tap(await spot(PRESS(LABEL)));
const before = await camera();
await touch("touchStart", [{ ...FREE, id: 0 }]);
for (let i = 1; i <= 10; i++) {
  await touch("touchMove", [{ x: FREE.x - i, y: FREE.y + i * 5, id: 0 }]);
  await sleep(16, "pace: a finger drags");
}
await touch("touchEnd", []);
await sleep(700, "pace: the drag settles");
say(`      a finger dragging the chart moves it (${before !== (await camera()) ? "moved" : "did not move"}) and leaves ${(await openNow()) || "nothing"} open`);
const pinched = await camera();
await touch("touchStart", [{ ...FREE, id: 0 }, { x: FREE.x - 6, y: FREE.y + 60, id: 1 }]);
for (let i = 1; i <= 10; i++) {
  await touch("touchMove", [{ x: FREE.x, y: FREE.y - i, id: 0 }, { x: FREE.x - 6, y: FREE.y + 60 + i * 4, id: 1 }]);
  await sleep(16, "pace: two fingers part");
}
await touch("touchEnd", []);
await sleep(900, "pace: the pinch settles");
say(`      two fingers parting zoom it (${pinched !== (await camera()) ? "zoomed" : "did not zoom"}) and leave ${(await openNow()) || "nothing"} open, the head at ${await evaluate(`Math.round(document.querySelector("header.chrome").getBoundingClientRect().top)`)}`);
await key("Escape", "Escape", 27);
await takeChartTouch(ctx, false);

say("## Where the rooms land when pressed over chart 42, by a tap");
const what = `(() => { const no = [...document.querySelectorAll("svg text")].map((t) => t.textContent).find((t) => /CHART\\s*№/.test(t || "")); return location.pathname + location.hash + "  folio: " + ((document.querySelector("#folio-title") || {}).textContent || "none").trim().slice(0, 70) + "  sheet: " + (no || "none"); })()`;
let read = consoleErrors.length;
const noted = (): string => { const n = consoleErrors.slice(read).filter((e) => e.includes("Transition was aborted")).length; read = consoleErrors.length; return `  notes of a stopped transition: ${n}`; };
let typed = 0;
const arrive = async (path: string): Promise<void> => { read = consoleErrors.length; await go(path); typed += consoleErrors.length - read; read = consoleErrors.length; };
const FROM: readonly (readonly [string, string, readonly (readonly [string, string])[]])[] = [
  ["the Explorer", ROOMS.explorer, [["The Prospect", "Explorer"], [id === "today" ? "The Ribbon" : "The Wayfarer's Ribbon", "Explorer"], ["The Portfolio", "Explorer"], ["The Print Room", "Rooms"], ["The Reading Room", "Rooms"]]],
  ["the Prospect", ROOMS.prospect, [["The Explorer", "Explorer"]]],
  ["the Ribbon", ROOMS.ribbon, [["The Explorer", "Explorer"], ["The Prospect", "Explorer"]]],
];
for (const [from, path, to] of FROM)
  for (const [name, menu] of to) {
    await arrive(path);
    await tap(await spot(PRESS(id === "today" ? MAP : menu)));
    await tap(await spot(rowOf(name)), 3200);
    say(`      from ${from}, ${id === "today" ? "the small map" : menu} then ${name}: ${await evaluate(what)}${noted()}`);
  }
if (id === "today") {
  for (const [path, from, name] of [[ROOMS.explorer, "the Explorer", "Print Room"], [ROOMS.explorer, "the Explorer", "Reading Room"], [ROOMS.prospect, "the Prospect", "Explorer"]] as const) {
    await arrive(path);
    await tap(await spot(`[...document.querySelectorAll("header.chrome nav.rooms > a")].find((a) => a.textContent.trim() === ${JSON.stringify(name)})`), 3200);
    say(`      from ${from}, the name ${name} on the line: ${await evaluate(what)}${noted()}`);
  }
  for (const [path, from] of [[ROOMS.prospect, "the Prospect"], [ROOMS.ribbon, "the Ribbon"]] as const) {
    await arrive(path);
    await tap(await spot(`[...document.querySelectorAll("header.chrome nav.trail a")].find((a) => a.textContent.trim() === "The Explorer")`), 3200);
    say(`      from ${from}, The Explorer in the trail: ${await evaluate(what)}${noted()}`);
  }
  for (const path of ["/prospect/#seed=42", "/ribbon/#seed=42", "/print-room/#seed=42", "/reading-room/#seed=42"]) {
    await arrive(path);
    say(`      typed with the chart's number, ${path}: ${await evaluate(what)}${noted()}`);
  }
}
if (id === "ruled") {
  await arrive(ROOMS.explorer);
  await tap(await spot(PRESS("Atelier")));
  await tap(await spot(rowOf("The Prospect")), 3200);
  say(`      from the Explorer, Atelier then The Prospect: ${await evaluate(what)}${noted()}`);
}
say(`      notes of a stopped transition as an address was typed, every one above: ${typed}`);
await send("Emulation.setTouchEmulationEnabled", { enabled: false });

if (id === "ruled") {
  say("## The Explorer's drawer open, 1024 by 768");
  await go(ROOMS.explorer);
  await click(await spot(`document.querySelector("#chart-drawer-tab")`));
  await sleep(500, "pace: the drawer rises");
  for (const name of ["Explorer", "Atelier"]) {
    await click(await spot(PRESS(name)));
    const read = (await evaluate(`(() => { const p = document.querySelector("header.chrome details[open] :is(.menu-sheet, .atelier)"); const d = document.querySelector("#chart-drawer").getBoundingClientRect(); const r = p.getBoundingClientRect(); const rows = [...p.querySelectorAll("a")]; const dead = rows.filter((e) => { const q = (e.querySelector("text") || e).getBoundingClientRect(); const x = document.elementFromPoint((q.left + q.right) / 2, (q.top + q.bottom) / 2); return !(x && (e === x || e.contains(x))); }).length; return { foot: Math.round(r.bottom), drawer: Math.round(d.top), dead, rows: rows.length }; })()`)) as { foot: number; drawer: number; dead: number; rows: number };
    check(`${name} open over the open drawer has every row in reach`, read.dead === 0, `its foot ${read.foot}, the drawer's head ${read.drawer}, ${read.rows} rows`);
    await click({ x: 470, y: 90 });
  }
}
{
  say("## The Primer's ring and hand, against the Explorer's menu and the small map");
  const steps = [...new Set([...readFileSync(join(DIST, "primer", "index.html"), "utf8").matchAll(/\/explorer\/\?step=[a-z-]+[^"\s<]*/g)].map((m) => m[0].replaceAll("&amp;", "&")))];
  const MEET = (name: string): string => `(() => { const s = ${PRESS(name)}; s.parentElement.open = true; const p = s.parentElement.querySelector(".menu-sheet, .atelier").getBoundingClientRect(); s.parentElement.open = false; return [...document.querySelectorAll(".primer-ring, .primer-hand")].filter((e) => !e.hidden && e.getBoundingClientRect().width > 0).some((e) => { const r = e.getBoundingClientRect(); return Math.min(r.right, p.right) > Math.max(r.left, p.left) && Math.min(r.bottom, p.bottom) > Math.max(r.top, p.top); }); })()`;
  const LOOK = id === "today" ? [MAP] : ["Explorer", "Atelier"];
  const met = new Map<string, string[]>(LOOK.map((n) => [n, []]));
  let ringed = 0;
  for (const s of steps) {
    await go(s, 2300);
    if (await evaluate(`[...document.querySelectorAll(".primer-ring")].some((e) => !e.hidden && e.getBoundingClientRect().width > 0)`)) ringed++;
    for (const name of LOOK) if (await evaluate(MEET(name))) met.get(name)!.push(/step=([a-z-]+)/.exec(s)![1]!);
  }
  say(`      ${steps.length} arrivals in the Explorer, ${ringed} with a ring`);
  for (const [name, at] of met) say(`      it would meet ${name}, open, in ${at.length}: ${at.join(", ") || "none"}`);
}
say(`console errors: ${consoleErrors.join(" ") || "none"}`);
writeFileSync(join(MEASURE, `ruled-hands-${id}.txt`), `${lines.join("\n")}\n`);
cleanup();
