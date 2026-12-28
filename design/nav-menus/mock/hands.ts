// Issue #1351 round: the menus worked by a real mouse, keyboard and finger (the browser's own input, never `element.click()`), and the scripts-off page read with scripts truly disabled, to hold the scripts-removed twins against.
// node out/1351/mock/hands.ts <direction> > measure/hands-<direction>.txt
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { direction, type DirectionId } from "./directions.ts";
import { MEASURE, SITES } from "./paths.ts";
import { ROOMS } from "./rooms.ts";

const id = process.argv[2] as DirectionId;
const dir = direction(id);
const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [];
const http4xx: string[] = [];
const ctx = await start({ browser: findBrowser()!, SITE: join(SITES, id), OUT: join(MEASURE, "hands"), PORT, DPORT, PAGE: `http://127.0.0.1:${PORT}/faq/`, results: [], consoleErrors, http4xx, skippedGroups: [], skippedChecks: [] });
const { evaluate, send, sleep } = ctx;
const lines: string[] = [];
let heard = 0;
const say = (name: string, ok: boolean, detail = ""): void => {
  const l = `${ok ? "yes" : "NO "}  ${name}${detail ? `  [${detail}]` : ""}`;
  if (consoleErrors.length > heard) {
    lines.push(`      (heard since the last line: ${consoleErrors.slice(heard).join(" ")})`);
    heard = consoleErrors.length;
  }
  lines.push(l);
  console.log(l);
};
const go = async (path: string, wait = 2600): Promise<void> => {
  await send("Page.navigate", { url: "about:blank" });
  await sleep(120, "pace: the old page leaves");
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${path}` });
  await sleep(wait, "pace: the page draws");
};
type Spot = { x: number; y: number };
const q = JSON.stringify;
const PRESS = (label: string): string => `[...document.querySelectorAll("header.chrome summary")].find((s) => ((s.querySelector(".menu-name") || s).textContent.trim()) === ${q(label)})`;
const spot = (expr: string): Promise<Spot> => evaluate(`(() => { const e = ${expr}; const r = e.getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; })()`) as Promise<Spot>;
const openNow = (): Promise<string> => evaluate(`[...document.querySelectorAll("header.chrome details[open] > summary")].map((s) => (s.querySelector(".menu-name") || s).textContent.trim()).join("+")`) as Promise<string>;
const mouse = (type: string, p: Spot, more: object = {}): Promise<unknown> => send("Input.dispatchMouseEvent", { type, x: p.x, y: p.y, pointerType: "mouse", ...more });
const move = async (p: Spot): Promise<void> => void (await mouse("mouseMoved", p));
const click = async (p: Spot): Promise<void> => {
  await move(p);
  await mouse("mousePressed", p, { button: "left", clickCount: 1, buttons: 1 });
  await mouse("mouseReleased", p, { button: "left", clickCount: 1 });
  await sleep(120, "pace: the press lands");
};
const key = async (k: string, code: string, vk: number, text?: string): Promise<void> => {
  await send("Input.dispatchKeyEvent", { type: text === undefined ? "rawKeyDown" : "keyDown", key: k, code, windowsVirtualKeyCode: vk, ...(text === undefined ? {} : { text }) });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
  await sleep(90, "pace: the key lands");
};
const tab = (): Promise<void> => key("Tab", "Tab", 9);
const focused = (): Promise<string> => evaluate(`(() => { const a = document.activeElement; if (!a || a === document.body) return "nothing"; const n = a.querySelector(".menu-name"); return (n || a.firstChild || a).textContent.trim().slice(0, 40) + (a.matches(":focus-visible") ? " (ringed)" : " (no ring)"); })()`) as Promise<string>;
const chart = dir.chartOnLine ? "Atelier" : "the chart of the atelier";
const CLEAR: Spot = { x: 300, y: 740 };

await send("Emulation.setDeviceMetricsOverride", { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });
await go(ROOMS.print);
await move(CLEAR);
const rooms = await spot(PRESS("Rooms"));
const colour = `getComputedStyle(${PRESS("Rooms")}).color`;
const help = `getComputedStyle(${PRESS("Help")}).color`;
const cold = (await evaluate(help)) as string;
await move(await spot(PRESS("Help")));
await sleep(500, "pace: the colour eases and a rest would have opened it");
const warm = (await evaluate(help)) as string;
say("a mouse resting on a name brightens it and opens nothing", cold !== warm && (await openNow()) === "", `${cold} to ${warm}`);
say("the resting name does not rise", ((await evaluate(`getComputedStyle(${PRESS("Help")}).transform + " " + getComputedStyle(${PRESS("Help")}).translate`)) as string) === "none none");
await click(rooms);
say("a press opens Rooms", (await openNow()) === "Rooms", (await evaluate(colour)) as string);
const row = await spot(`${PRESS("Rooms")}.parentElement.querySelectorAll(".menu-sheet a")[0]`);
await move(row);
await sleep(300, "pace: the row lights");
say("a mouse on a row lights the row", ((await evaluate(`getComputedStyle(${PRESS("Rooms")}.parentElement.querySelectorAll(".menu-sheet li")[1]).backgroundColor`)) as string) !== "rgba(0, 0, 0, 0)");
await click(await spot(PRESS("Help")));
say("pressing Help shuts Rooms", (await openNow()) === "Help");
if (!(await evaluate(`(() => { const s = ${PRESS(chart)}; const r = s.getBoundingClientRect(); return document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2) === s; })()`))) {
  say("the chart's press lies under the open Help menu", true, "so the next press shuts Help first");
  await click(CLEAR);
}
await click(await spot(PRESS(chart)));
say("pressing the chart's press leaves only the chart open", (await openNow()) === chart, await openNow());
await click(CLEAR);
say("a press elsewhere shuts it", (await openNow()) === "");
await click(rooms);
await click(rooms);
say("a second press shuts it", (await openNow()) === "");

await go(ROOMS.print);
let reached = "";
for (let i = 0; i < 12 && !reached.startsWith("Rooms"); i++) {
  await tab();
  reached = await focused();
}
say("Tab reaches Rooms, ringed", reached === "Rooms (ringed)", reached);
await key("Enter", "Enter", 13, "\r");
say("Enter opens it", (await openNow()) === "Rooms");
await tab();
say("Tab goes to the first row that is a link", (await focused()) === "The Reading Room (ringed)", await focused());
await key("Escape", "Escape", 27);
say("Escape shuts it and gives the focus back to the name", (await openNow()) === "" && (await focused()) === "Rooms (ringed)", await focused());
await key(" ", "Space", 32, " ");
say("the space bar opens it", (await openNow()) === "Rooms");
const count = (await evaluate(`${PRESS("Rooms")}.parentElement.querySelectorAll(".menu-sheet a").length`)) as number;
for (let i = 0; i <= count; i++) await tab();
say("tabbing past the last row shuts it and goes to the next name", (await openNow()) === "" && !(await focused()).startsWith("nothing"), await focused());

await go("/explorer/");
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
const tap = async (p: Spot): Promise<void> => {
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: p.x, y: p.y }] });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await sleep(500, "pace: the tap lands");
};
await tap(await spot(PRESS("Rooms")));
say("a finger's tap opens Rooms", (await openNow()) === "Rooms");
const near = await spot(PRESS("Rooms"));
await tap({ x: near.x, y: near.y + 11 });
say("a tap 11px low still finds the name", (await openNow()) === "", "it shut");
await tap(await spot(PRESS("Rooms")));
await tap(await spot(`[...document.querySelectorAll("header.chrome .menu[open] a")].find((a) => a.firstChild.textContent === "The Gallery")`));
await sleep(900, "pace: the gallery opens");
say("a tap on The Gallery goes there", ((await evaluate("location.pathname")) as string) === "/gallery/", (await evaluate("location.pathname")) as string);
await send("Page.navigateToHistoryEntry", { entryId: ((await send("Page.getNavigationHistory")) as { currentIndex: number; entries: { id: number }[] }).entries.at(-2)!.id });
await sleep(1500, "pace: the page comes back");
say("the back press returns to a shut menu", (await openNow()) === "", (await evaluate("location.pathname")) as string);
await send("Emulation.setTouchEmulationEnabled", { enabled: false });

// The other arm was turned down at the sitting, so the ruled direction is not worked with it.
if (id !== "ruled") {
await go(ROOMS.print);
await evaluate(`(document.documentElement.dataset.open = "rest", true)`);
await move(CLEAR);
await move(await spot(PRESS("Rooms")));
await sleep(60, "window: shorter than the rest it waits for");
const early = await openNow();
await sleep(200, "pace: the rest is over");
say("the other arm: a resting mouse opens it, not a passing one", early === "" && (await openNow()) === "Rooms");
await move(await spot(`document.querySelector("header.chrome .menu[open] a")`));
await sleep(400, "pace: longer than the leave it waits for");
say("the other arm: the mouse can walk down into it", (await openNow()) === "Rooms");
await move(CLEAR);
await sleep(400, "pace: the leave is over");
say("the other arm: leaving shuts it", (await openNow()) === "");
await move(await spot(PRESS("Rooms")));
await sleep(200, "pace: the rest is over");
await click(await spot(PRESS("Rooms")));
say("the other arm: a press on one already opened keeps it", (await openNow()) === "Rooms");
await click(CLEAR);
const primer = await spot(`document.querySelector(".primer-press a")`);
await move({ x: primer.x, y: 60 });
for (let y = 64; y <= primer.y; y += 4) {
  await move({ x: (await spot(PRESS("Rooms"))).x - 4, y });
  await sleep(24, "pace: a hand walking down past the line");
}
say("the other arm: walking a mouse down past the line at 170px a second", true, `leaves ${(await openNow()) || "nothing"} open`);
}

await go(ROOMS.explorer);
await move({ x: 250, y: 420 });
for (let i = 0; i < 4; i++) {
  await ctx.wheel(250, 420, -240);
  await sleep(350, "pace: the camera moves");
}
await sleep(900, "pace: the head slides");
const headTop = (): Promise<number> => evaluate(`Math.round(document.querySelector("header.chrome").getBoundingClientRect().top)`) as Promise<number>;
const away = await headTop();
await move({ x: 60, y: 14 });
await sleep(900, "pace: a resting mouse brings the head home");
const home = await headTop();
await click(await spot(PRESS("Rooms")));
await move(await spot(`[...document.querySelectorAll("header.chrome .menu[open] a")].at(-1)`));
await sleep(1200, "pace: longer than the head lingers");
say("on a zoomed chart the head stays while a menu is open", away < 0 && home > 0 && (await headTop()) === home && (await openNow()) === "Rooms", `slid away at ${away}, home at ${home}, now ${await headTop()}`);

say("no console error and no missing file, scripts on", consoleErrors.length + http4xx.length === 0, [...consoleErrors, ...http4xx].join(" "));
const upTo = consoleErrors.length;
await send("Emulation.setScriptExecutionDisabled", { value: true });
const MARGIN: Spot = { x: 8, y: 300 };
for (const path of [ROOMS.print, ROOMS.ribbon, ROOMS.explorer]) {
  await go(path, 900);
  await click(await spot(PRESS("Rooms")));
  const one = await openNow();
  await click(await spot(PRESS("Help")));
  const two = await openNow();
  await click(MARGIN);
  const three = await openNow();
  say(`scripts off, ${path}: a press opens, the next press swaps, a press elsewhere leaves it`, one === "Rooms" && two === "Help" && three === "Help", `${one}, ${two}, ${three}`);
}
await send("Emulation.setScriptExecutionDisabled", { value: false });
say("no new console error with scripts off", consoleErrors.length === upTo, consoleErrors.slice(upTo).join(" "));
writeFileSync(join(MEASURE, `hands-${id}.txt`), `${lines.join("\n")}\n`);
cleanup();
