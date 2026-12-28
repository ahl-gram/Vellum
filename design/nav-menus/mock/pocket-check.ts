// Issue #1351 round: the single-file working page opened as a file, the way a double click opens it, and worked with real presses.
// node out/1351/mock/pocket-check.ts > measure/pocket-check.txt
import { join } from "node:path";
import { findBrowser } from "../../../src/cli/raster.ts";
import { cleanup, start } from "../../../e2e/harness.ts";
import { freePorts } from "../../../scripts/shared/free-port.ts";
import { MEASURE, OUT, SITES } from "./paths.ts";

const [PORT, DPORT] = await freePorts();
const consoleErrors: string[] = [];
const { evaluate, send, sleep, shoot } = await start({ browser: findBrowser()!, SITE: join(SITES, "today"), OUT: join(MEASURE, "pocket-check"), PORT, DPORT, PAGE: `http://127.0.0.1:${PORT}/faq/`, results: [], consoleErrors, http4xx: [], skippedGroups: [], skippedChecks: [] });
await send("Emulation.setDeviceMetricsOverride", { width: 1300, height: 860, deviceScaleFactor: 1, mobile: false });
type Spot = { x: number; y: number };
const IN = `document.getElementById("site").contentDocument`;
const at = (expr: string, inside = true): Promise<Spot> => evaluate(`(() => { const f = document.getElementById("site").getBoundingClientRect(); const r = (${expr}).getBoundingClientRect(); return { x: ${inside ? "f.left + " : ""}(r.left + r.right) / 2, y: ${inside ? "f.top + " : ""}(r.top + r.bottom) / 2 }; })()`) as Promise<Spot>;
const click = async (p: Spot): Promise<void> => {
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...p });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", ...p, button: "left", clickCount: 1, buttons: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...p, button: "left", clickCount: 1 });
  await sleep(350, "pace: the press lands");
};
const say = async (what: string, expr: string): Promise<void> => console.log(`${what}: ${JSON.stringify(await evaluate(expr))}`);
const NAMES = `[...${IN}.querySelectorAll("nav.rooms > a, nav.rooms > span[aria-current], nav.rooms .menu-name, nav.rooms .on-line > summary")].map((e) => e.textContent).join(" . ")`;
const summary = (n: string): string => `[...${IN}.querySelectorAll("summary")].find((s) => (s.querySelector(".menu-name") || s).textContent.trim() === ${JSON.stringify(n)})`;
const OPEN = `[...${IN}.querySelectorAll("details[open] > summary")].map((s) => (s.querySelector(".menu-name") || s).textContent.trim()).join("+")`;
for (const d of ["", "?d=four", "?d=opens", "?d=today"]) {
  await send("Page.navigate", { url: `file://${join(OUT, "working-page.html")}${d}` });
  await sleep(1500, "pace: the file opens");
  await say(`${d || "(plain)"} names`, NAMES);
  if (d === "") {
    await click(await at(summary("Rooms")));
    await say("  pressed Rooms, open", OPEN);
    await shoot("explorer-rooms.png");
    await click(await at(`[...${IN}.querySelectorAll(".menu[open] a")].find((a) => a.firstChild.textContent === "The Wayfarer's Ribbon")`));
    await say("  pressed the Ribbon, the trail reads", `${IN}.querySelector("nav.trail").textContent`);
    await click(await at(summary("Atelier")));
    await say("  pressed Atelier, open", OPEN);
    await shoot("ribbon-atelier.png");
    await click(await at(`document.querySelector('input[name=open][value=rest] + span')`, false));
    const r = await at(summary("Help"));
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...r });
    await sleep(300, "pace: the rest is over");
    await say("  resting mouse chosen, mouse on Help, open", OPEN);
    await click(await at(`document.querySelector('input[name=three][value=C] + span')`, false));
    await click(await at(summary("Rooms")));
    await say("  the three off the line, Rooms lists", `[...${IN}.querySelectorAll(".menu[open] li")].map((l) => l.textContent).join(" . ")`);
    await click(await at(`document.querySelector('input[name=rows] + span')`, false));
    await say("  each room's own line chosen", `getComputedStyle(${IN}.querySelector(".menu-motto")).display`);
  }
}
console.log(`errors: ${consoleErrors.join(" ") || "none"}`);
cleanup();
