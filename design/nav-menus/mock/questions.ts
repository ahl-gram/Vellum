// Issue #1351 round: the crops a menu question is answered from, each varying one thing: 2.5 times life size, cut from the Explorer at 1024 with chart 42 on the desk.
// node out/1351/mock/questions.ts
import { join } from "node:path";
import { shoot, type Batch, type Clip } from "./camera.ts";
import type { DirectionId } from "./directions.ts";
import { SITES, STILLS } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOMS } from "./rooms.ts";
import { CHART, mark, mottoes, openMenu, pressZoom, then } from "./states.ts";

const crop = (width: number, height: number, x = 0, y = 0): Clip => ({ x, y, width, height, scale: 2.5 });
// The names' line and what is under it, the wordmark left off, so a phone holds every option at once.
const NAMES = 81;
type Cut = readonly [name: string, id: DirectionId, url: string, clip: Clip, script?: string, off?: boolean];
// The pointer is drawn in, since the camera has no mouse; the ink under it is the ink a real mouse gives, read in `hands.ts`.
const POINTER = (lit: boolean): string => `void (() => { const s = [...document.querySelectorAll("header.chrome summary")].find((x) => x.querySelector(".menu-name")?.textContent === "Rooms"); if (${lit}) s.style.color = "var(--parchment-bright)"; const r = s.getBoundingClientRect(); const p = document.createElement("div"); p.style.cssText = "position:fixed;z-index:99;left:" + (r.left + 26) + "px;top:" + (r.top + 7) + "px"; p.innerHTML = '<svg width="17" height="25" viewBox="0 0 17 25"><path d="M1 1 L1 19 L5.4 15 L8.4 22.6 L11.6 21.3 L8.6 13.9 L14.6 13.6 Z" fill="#fff" stroke="#000" stroke-width="1.3"/></svg>'; document.body.append(p); })()`;
const CUTS: readonly Cut[] = [
  ["q1-A-shut", "five", ROOMS.explorer, crop(470, 160)],
  ["q1-A-open", "five", ROOMS.explorer, crop(600, 600), openMenu("Atelier")],
  ["q1-A-zoomed", "five", ROOMS.explorer, crop(330, 58), pressZoom(4)],
  ["q1-B-shut", "four", ROOMS.explorer, crop(470, 160)],
  ["q1-B-open", "four", ROOMS.explorer, crop(600, 600), openMenu(CHART)],
  ["q1-B-zoomed", "four", ROOMS.explorer, crop(330, 58), pressZoom(4)],
  ["q2-A", "five", ROOMS.explorer, crop(470, 345, 0, NAMES), openMenu("Rooms")],
  ["q2-B", "fiveopens", ROOMS.explorer, crop(470, 181, 0, NAMES), openMenu("Explorer")],
  ["q2-C", "fiveoff", ROOMS.explorer, crop(470, 213, 0, NAMES), openMenu("Rooms")],
  ["q3-A", "five", ROOMS.explorer, crop(470, 79, 0, NAMES), POINTER(true)],
  ["q3-B", "five", ROOMS.explorer, crop(470, 345, 0, NAMES), then(openMenu("Rooms"), POINTER(false))],
  ["today", "today", ROOMS.explorer, crop(690, 160)],
  ["mark-name", "five", ROOMS.print, crop(470, 160), mark("name")],
  ["mark-room", "five", ROOMS.print, crop(470, 160), mark("room")],
  ["mark-open", "five", ROOMS.print, crop(470, 345, 0, NAMES), openMenu("Rooms")],
  ["mottoes", "five", ROOMS.explorer, crop(530, 345, 0, NAMES), then(mottoes, openMenu("Rooms"))],
  ["help", "five", ROOMS.faq, crop(530, 240), openMenu("Help")],
  ["off-today", "today", ROOMS.print, crop(470, 55, 360, NAMES), undefined, true],
  ["off-five", "five", ROOMS.print, crop(470, 55, 0, NAMES), undefined, true],
  ["off-five-open", "five", ROOMS.print, crop(470, 345, 0, NAMES), openMenu("Rooms"), true],
];
const sites = [...new Set(CUTS.map(([, id, , , , off]) => `${id}${off ? "-off" : ""}`))];
const batches: Batch[] = sites.map((site) => ({
  name: `questions-${site}`,
  site: join(SITES, site),
  shots: CUTS.filter(([, id, , , , off]) => `${id}${off ? "-off" : ""}` === site).map(([name, , url, clip, script]) => ({ url, width: 1024, height: 768, mobile: false as const, out: join(STILLS, "crops", `${name}.png`), waitMs: 2600, ...(script === undefined ? {} : { script, scriptWaitMs: 700 }), clip, probe: PROBE })),
}));
await shoot(batches);
