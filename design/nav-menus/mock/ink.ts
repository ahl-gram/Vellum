// Issue #1351 round: the contrast of every new ink against the ground actually painted under it. Each state is shot twice through the shared camera, as it is and with the head's own ink made clear, and the ink's colour is held against the worst pixel of ground inside each line's own box.
// node out/1351/mock/ink.ts [direction] > measure/ink.txt   (where the direction's Explorer opens, its menu is read too)
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { decodeRows, type Rgb } from "../../../e2e/support/pixel.ts";
import { shoot, type Batch } from "./camera.ts";
import { direction, type DirectionId } from "./directions.ts";
import { MEASURE, SITES } from "./paths.ts";
import { ROOMS } from "./rooms.ts";
import { focusRow, openMenu, pressZoom, then } from "./states.ts";

const CLEAR = `void (() => { const s = document.createElement("style"); s.textContent = "header.chrome, header.chrome * { color: transparent !important; text-decoration-color: transparent !important; text-shadow: none !important; } header.chrome .menu-press::after { border-color: transparent !important; } header.chrome text, header.chrome path, header.chrome circle { fill: transparent !important; stroke: transparent !important; }"; document.head.append(s); })()`;
const INKS = `JSON.stringify((() => { const seen = (e) => { const c = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && c.visibility !== "hidden" && c.display !== "none"; }; const head = document.querySelector("header.chrome"); const panel = head.querySelector("details[open] .menu-sheet"); return [...head.querySelectorAll("nav.rooms > a, nav.rooms > span[aria-current], .menu-press, .menu-name, .menu-here, .menu-you, .menu-standin, .menu-by, .menu-sheet a, .menu-motto")].filter(seen).filter((e) => !(e.matches(".menu-press") && e.querySelector(".menu-name"))).map((e) => { const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return { n: (e.className || "name").toString().split(" ")[0] + ": " + (e.firstChild || e).textContent.trim().slice(0, 26), c: getComputedStyle(e).color, l: r.left, t: r.top, r: r.right, b: r.bottom }; }); })())`;
type Ink = { n: string; c: string; l: number; t: number; r: number; b: number };
const lum = ([r, g, b]: Rgb): number => {
  const f = (v: number): number => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const id = (process.argv[2] ?? "five") as DirectionId;
const EXPLORER_MENU = direction(id).tops.some((t) => t.kind === "menu" && t.label === "Explorer");
const STATES: readonly (readonly [string, string, string])[] = [
  ["shut, the Print Room", ROOMS.print, "0"],
  ["Rooms open over the Print Room's chart", ROOMS.print, openMenu("Rooms")],
  ["Help open over a page of text", ROOMS.faq, openMenu("Help")],
  ["Rooms open over home's chart", ROOMS.home, openMenu("Rooms")],
  ["Rooms open over the zoomed chart", ROOMS.explorer, then(pressZoom(4), openMenu("Rooms"))],
  ["a row lit under the keyboard", ROOMS.print, focusRow("Rooms", 1)],
  ...(EXPLORER_MENU
    ? ([
        ["shut, the Explorer, zoomed out", ROOMS.explorer, "0"],
        ["Explorer open over its own chart", ROOMS.explorer, openMenu("Explorer")],
        ["Explorer open over its own chart, zoomed", ROOMS.explorer, then(pressZoom(4), openMenu("Explorer"))],
        ["Explorer open in the Ribbon", ROOMS.ribbon, openMenu("Explorer")],
      ] as const)
    : []),
];
const base = (url: string, i: number, script: string, clear: boolean) => ({ url, width: 1024, height: 768, mobile: false as const, out: join(MEASURE, "ink", `${i}${clear ? "-ground" : ""}.png`), waitMs: 2600, script: clear ? then(script, CLEAR) : script, scriptWaitMs: 700, probe: INKS });
const batch: Batch[] = [{ name: id === "five" ? "ink" : `ink-${id}`, site: join(SITES, id), shots: STATES.flatMap(([, url, s], i) => [base(url, i, s, false), base(url, i, s, true)]) }];
const rows = (await shoot(batch)).get(batch[0]!.name)!;
let floor = Infinity;
STATES.forEach(([what], i) => {
  const inks = JSON.parse(rows[2 * i]!.probe!) as Ink[];
  const ground = decodeRows(readFileSync(rows[2 * i + 1]!.out));
  console.log(`\n${what}`);
  for (const k of inks) {
    const colour = k.c.match(/[\d.]+/g)!.slice(0, 3).map(Number) as Rgb;
    const ink = lum(colour);
    let worst = Infinity;
    for (let y = Math.floor(k.t); y < Math.ceil(k.b); y++) for (let x = Math.floor(k.l); x < Math.ceil(k.r); x++) worst = Math.min(worst, ratio(ink, lum(ground[y]![x]!)));
    floor = Math.min(floor, worst);
    console.log(`  ${worst.toFixed(2).padStart(6)}  ${k.n}  ${k.c}`);
  }
});
console.log(`\nthe lowest of all: ${floor.toFixed(2)} (the house floor is 4.5)`);
