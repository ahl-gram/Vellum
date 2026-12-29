// Issue #1351 round, after the sitting: the ruled direction's own sheets. `sheets/ruled.png` is the summary for a phone, `sheets/ruled-which-chart.png` the one question the ruling opened, and `sheets/ruled/` one sheet a room, today beside it, for a desk. The sheets Alex sat with come from `sheets.ts` and are not touched here.
// node out/1351/mock/ruled-sheets.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { shoot, type Batch, type Clip, type Shot } from "./camera.ts";
import { direction, nameOf } from "./directions.ts";
import { MAIN, MEASURE, OUT, SITES, STILLS } from "./paths.ts";
import { PROBE } from "./probe.ts";
import { ROOM_IDS, ROOMS, type RoomId } from "./rooms.ts";
import { openMenu, pressZoom } from "./states.ts";

const NAMES = 81;
const crop = (width: number, height: number, y = 0): Clip => ({ x: 0, y, width, height, scale: 2.5 });
const CUTS: readonly (readonly [string, string, Clip, string?])[] = [
  ["ruled-shut", ROOMS.explorer, crop(470, 160)],
  ["ruled-explorer", ROOMS.explorer, crop(470, 178, NAMES), openMenu("Explorer")],
  ["ruled-rooms", ROOMS.explorer, crop(470, 178, NAMES), openMenu("Rooms")],
  ["ruled-atelier", ROOMS.explorer, crop(600, 440, NAMES), openMenu("Atelier")],
  ["ruled-help", ROOMS.explorer, crop(530, 146, NAMES), openMenu("Help")],
  ["ruled-ribbon", ROOMS.ribbon, crop(470, 178, NAMES), openMenu("Explorer")],
  ["ruled-zoomed", ROOMS.explorer, crop(470, 58), pressZoom(4)],
  ["ruled-carried", "/prospect/#seed=42", crop(600, 410, 183)],
  ["ruled-bare", "/prospect/", crop(600, 396, 183)],
];
const cut = ([name, url, clip, script]: (typeof CUTS)[number]): Shot => ({ url, width: 1024, height: 768, mobile: false, out: join(STILLS, "crops", `${name}.png`), waitMs: 2600, ...(script === undefined ? {} : { script, scriptWaitMs: 700 }), clip, probe: PROBE });
await shoot([{ name: "ruled-crops", site: join(SITES, "ruled"), shots: CUTS.map(cut) }]);

type Box = { l: number; t: number; r: number; b: number; w: number; h: number };
type Read = { out: string; navRight: number; gap: number | null; chart: Box | null; underCorner: { name: string }[]; panel: { box: Box } | null };
const table = (f: string): Read[] => JSON.parse(readFileSync(join(MEASURE, `${f}.json`), "utf8")) as Read[];
const find = (f: string, end: string): Read => {
  const r = table(f).find((x) => x.out.endsWith(end));
  if (r === undefined) throw new Error(`${f}: no still ends ${end}`);
  return r;
};
const px = (v: number): string => String(Math.round(v));
const src = (still: string): string => `/${relative(MAIN, join(STILLS, still))}`;
const kit = (title: string, width: number, css: string, body: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${width}"><link rel="stylesheet" href="/design/kit/fonts.css"><title>${title}</title><style>
body{margin:0;box-sizing:border-box;width:${width}px;background:#efe6cf;color:#2b2118;font-family:"EB Garamond",Georgia,serif}
h1,h2,h3{font-family:"IM Fell English SC",Georgia,serif;font-weight:400;letter-spacing:.04em;margin:0}
img{display:block}${css}</style></head><body>${body}</body></html>`;

const PHONE_W = 1170;
const PHONE_CSS = `body{padding:34px 36px 40px}h1{font-size:62px;line-height:1.1;margin-bottom:10px}section{margin-top:34px;border-top:4px double #6b5a40;padding-top:20px}h2{font-size:52px;line-height:1.12;display:flex;gap:22px;align-items:baseline}h2 b{font-weight:400;background:#2b2118;color:#fff7e4;padding:0 20px;border-radius:8px}p{font-size:42px;line-height:1.25;margin:10px 0 16px}img{border:2px solid #6b5a40;margin-top:14px;box-sizing:border-box}table{font-size:40px;border-collapse:collapse;width:100%;margin-top:14px}td,th{text-align:left;font-weight:400;padding:8px 10px 8px 0;border-bottom:1px solid #6b5a40}th{font-style:italic}td+td,th+th{text-align:right;white-space:nowrap}`;
const pic = (name: string): string => `<img src="${src(`crops/${name}.png`)}" width="${PHONE_W - 72}" alt="">`;
const part = (title: string, say: string, ...pics: string[]): string => `<section><h2><span>${title}</span></h2>${say === "" ? "" : `<p>${say}</p>`}${pics.join("")}</section>`;
const arm = (letter: string, title: string, say: string, ...pics: string[]): string => `<section><h2><b>${letter}</b><span>${title}</span></h2><p>${say}</p>${pics.join("")}</section>`;

const at = (dir: string, r: RoomId): Read => find(`shut-${dir}`, `/${r}-1024-${dir}.png`);
const row = (what: string, read: (d: string) => number | null): string => `<tr><td>${what}</td><td>${px(read("today")!)}</td><td>${px(read("ruled")!)}</td></tr>`;
const SUMMARY = kit(
  "The names, as you ruled them",
  PHONE_W,
  PHONE_CSS,
  `<h1>The names, as you ruled them</h1><p>Five names, and four of them open when you press them.</p>${pic("ruled-shut")}${[
    part("Explorer", "The Explorer comes first. The three rooms you reach from it come after.", pic("ruled-explorer")),
    part("Rooms", "Four rooms. My own call, not one you ruled: the coming room joins last, when it is built.", pic("ruled-rooms")),
    part("Atelier", "The small map of the rooms.", pic("ruled-atelier")),
    part("Help", "", pic("ruled-help")),
    part("The room you are in", "My own call, not one you ruled: its menu's name is lit, and inside, its row says \"you are here\". This is the Ribbon.", pic("ruled-ribbon")),
    part("With a chart zoomed in", "Only this much stays. The names and the small map come back when you rest a mouse here, or zoom out.", pic("ruled-zoomed")),
    `<section><h2><span>What it frees</span></h2><table><tr><th>on a page 1024 wide</th><th>now</th><th>ruled</th></tr>${row("where the names end", (d) => at(d, "print").navRight)}${row("clear space, the Print Room", (d) => at(d, "print").gap)}${row("clear space, the Ribbon", (d) => at(d, "ribbon").gap)}${row("the Print Room's chart, wide", (d) => at(d, "print").chart!.w)}${row("the Ribbon's chart, wide", (d) => at(d, "ribbon").chart!.w)}</table></section>`,
  ].join("")}`,
);
const QUESTION = kit(
  "Which chart does a room under Explorer open on?",
  PHONE_W,
  PHONE_CSS,
  `<h1>Which chart does a room under Explorer open on?</h1><p>Say you have chart 42 on the desk, and you press Explorer, then The Prospect.</p>${arm("A", "The day's chart, as today", "Every name at the top does this now. You lose chart 42.", pic("ruled-bare"))}${arm("B", "The chart on your desk", "The Prospect shows a town from the chart you had.", pic("ruled-carried"))}`,
);

const COL = 690;
const SHEET_W = 4 * COL + 3 * 24 + 60;
const SHEET_CSS = `body{padding:26px 30px 36px}h1{font-size:40px}h3{font-size:23px;margin:26px 0 10px;border-bottom:1px solid #6b5a40;padding-bottom:3px}.row{display:grid;grid-template-columns:repeat(4,${COL}px);gap:24px}p{font-size:19px;line-height:1.35;margin:8px 0 0}.crop{width:${COL}px;height:165px;background-repeat:no-repeat}.lead{font-size:21px;max-width:1900px}`;
const words = (r: Read): string => [`the names end at ${px(r.navRight)}`, ...(r.gap === null ? [] : [`${px(r.gap)}px clear`]), ...(r.chart && r.chart.w > 0 ? [`the chart ${px(r.chart.w)} wide`] : []), ...(r.underCorner.length ? [`${r.underCorner.length} name${r.underCorner.length > 1 ? "s" : ""} under a control`] : [])].join("; ");
const MENUS = direction("ruled").tops.flatMap((t) => (t.kind === "page" ? [] : [t.label]));
function roomSheet(r: RoomId): string {
  const route = ROOMS[r].replace(/[?#].*$/, "");
  const name = r === "home" ? "Home" : r === "specimen" ? "The Specimen Book" : nameOf(route);
  const cell = (file: string, say: string): string => `<div><img src="${src(file)}" width="${COL}" alt=""><p>${say}</p></div>`;
  const strip = (file: string, say: string): string => `<div><div class="crop" style="background-image:url(${src(file)})"></div><p>${say}</p></div>`;
  const shut = (d: string, w: number): string => cell(`shut/${r}-${w}-${d}.png`, `${d === "today" ? "Today" : "Ruled"}, ${w} wide: ${words(find(`shut-${d}`, `/${r}-${w}-${d}.png`))}`);
  const open = (w: number): string => MENUS.map((m) => cell(`open/${r}-${w}-ruled-${m.toLowerCase()}.png`, `${m} open, ${w} wide: its foot at ${px(find("open-ruled", `/${r}-${w}-ruled-${m.toLowerCase()}.png`).panel!.box.b)}`)).join("");
  const life = (d: string, dir: string): string => strip(`${dir}/${r}-1024-${d}.png`, `${d === "today" ? "Today" : "Ruled"}${dir === "shut" ? "" : `, scripts off: ${words(find(`shut-off-${d}`, `/${r}-1024-${d}.png`))}`}`);
  return kit(name, SHEET_W, SHEET_CSS, `<h1>${name}</h1><p class="lead">Issue #1351, as ruled on 2026-12-28, beside today. Figures are page pixels, measured in the page the still was taken of.</p><h3>The names at life size</h3><div class="row">${life("today", "shut")}${life("ruled", "shut")}${life("today", "scripts-off")}${life("ruled", "scripts-off")}</div><h3>The whole page, every menu shut</h3><div class="row">${shut("today", 1024)}${shut("ruled", 1024)}${shut("today", 1280)}${shut("ruled", 1280)}</div><h3>Each menu open, 1024 by 768</h3><div class="row">${open(1024)}</div><h3>Each menu open, 1280 by 800</h3><div class="row">${open(1280)}</div>`);
}
const STATES: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ["The keyboard", [["focus/explorer-1024-ruled-press.png", "On a shut name"], ["focus/explorer-1024-ruled-row.png", "On the first row that goes somewhere"], ["focus/explorer-1024-ruled-open-press.png", "On an open name"], ["focus/print-1024-ruled-atelier-open-press.png", "On Atelier, open"]]],
  ["A chart zoomed in", [["zoomed/explorer-1024-today.png", "Today"], ["zoomed/explorer-1024-ruled.png", "Ruled: the names and the small map are away"], ["zoomed/explorer-1024-ruled-explorer.png", "Explorer open"], ["zoomed/explorer-1024-ruled-atelier.png", "Atelier open"]]],
  ["The Primer at rest, and the Explorer's drawer up", [["primer/primer-1024-today.png", "The Primer today"], ["primer/primer-1024-ruled.png", "The Primer ruled"], ["primer/primer-1024-ruled-help.png", "The Primer with Help open"], ["extra/explorer-1024-ruled-drawer-atelier.png", "Atelier open over the drawer"]]],
  ["Arriving from the Primer with its note", [["arrival/explorer-1024-today.png", "Today, in the Explorer"], ["arrival/explorer-1024-ruled.png", "Ruled"], ["arrival/explorer-1024-ruled-explorer.png", "Explorer open"], ["arrival/explorer-1024-ruled-atelier.png", "Atelier open"]]],
  ["Arriving in the Print Room; and Rooms with a stand-in for the room to come", [["arrival/print-1024-today.png", "Today"], ["arrival/print-1024-ruled.png", "Ruled: the hand meets the style box, as it does today at 1280"], ["arrival/print-1280-today.png", "Today at 1280"], ["extra/explorer-1024-fiveopens-rooms.png", "Not ruled in: the row ships with its room"]]],
  ["Scripts off, with a menu open", [["scripts-off/explorer-1024-ruled-explorer.png", "The Explorer"], ["scripts-off/print-1024-ruled-rooms.png", "The Print Room"], ["scripts-off/ribbon-1024-ruled-atelier.png", "The Ribbon"], ["scripts-off/ribbon-1024-ruled-help.png", "The Ribbon"]]],
];
const statesSheet = kit("Every other state, as ruled", SHEET_W, SHEET_CSS, `<h1>Every other state, as ruled</h1><p class="lead">Issue #1351, 1024 by 768 unless it says otherwise.</p>${STATES.map(([t, cells]) => `<h3>${t}</h3><div class="row">${cells.map(([f, say]) => `<div><img src="${src(f)}" width="${COL}" alt=""><p>${say}</p></div>`).join("")}</div>`).join("")}`);

const page = (name: string, html: string): string => {
  const f = join(MEASURE, "sheet-pages", `${name}.html`);
  mkdirSync(join(MEASURE, "sheet-pages"), { recursive: true });
  writeFileSync(f, html);
  return `/${relative(MAIN, f)}`;
};
const full = (name: string, html: string, width: number, dir: string): Shot => ({ url: page(name, html), width, height: 900, mobile: false, full: true, waitMs: 900, probe: "document.documentElement.scrollWidth", out: join(OUT, dir, `${name}.png`) });
const shots = [full("ruled", SUMMARY, PHONE_W, "sheets"), full("ruled-which-chart", QUESTION, PHONE_W, "sheets"), full("every-other-state-ruled", statesSheet, SHEET_W, "sheets/ruled"), ...ROOM_IDS.map((r) => full(`room-${r}-ruled`, roomSheet(r), SHEET_W, "sheets/ruled"))];
const batch: Batch[] = [{ name: "ruled-sheets", site: MAIN, shots }];
const done = (await shoot(batch)).get("ruled-sheets")!;
done.forEach((r, i) => {
  if (Number(r.probe) > shots[i]!.width) throw new Error(`${r.out} lays out ${r.probe} wide in a ${shots[i]!.width} window: shoot it wider`);
});
console.log(`${done.length} sheets, none wider than its window`);
