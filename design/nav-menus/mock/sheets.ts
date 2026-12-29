// Issue #1351 round: the contact sheets, one a room with today first, and the one-question sheets sized for a phone (1170px wide, a phone's own pixels). They are served from the main checkout's root so they reach the stills and the house faces; every figure in a caption is read from the measurement taken with the still.
// node out/1351/mock/sheets.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { shoot, type Shot } from "./camera.ts";
import { direction, nameOf, type DirectionId } from "./directions.ts";
import { holds } from "./nav-html.ts";
import { MAIN, MEASURE, OUT, SHEETS, STILLS } from "./paths.ts";
import { ROOM_IDS, ROOMS, type RoomId } from "./rooms.ts";

type Box = { l: number; t: number; r: number; b: number; w: number; h: number };
type Read = { out: string; w: number; navRight: number; namesGap: number | null; gap: number | null; headBox: Box; chart: Box | null; pastFrame: { name: string; past: number; onto: number }[]; underCorner: { name: string; over: string; x: number; y: number }[]; panel: { box: Box } | null };
const table = (f: string): Read[] => JSON.parse(readFileSync(join(MEASURE, `${f}.json`), "utf8")) as Read[];
const find = (f: string, end: string): Read => {
  const r = table(f).find((x) => x.out.endsWith(end));
  if (r === undefined) throw new Error(`${f}: no still ends ${end}`);
  return r;
};
const src = (still: string): string => `/${relative(MAIN, join(STILLS, still))}`;
const px = (v: number): string => String(Math.round(v));

const WHOLE = ["today", "five", "four", "opens"] as const;
const COL = 690;
const kit = (title: string, width: number, css: string, body: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${width}"><link rel="stylesheet" href="/design/kit/fonts.css"><title>${title}</title><style>
body{margin:0;box-sizing:border-box;width:${width}px;background:#efe6cf;color:#2b2118;font-family:"EB Garamond",Georgia,serif}
h1,h2,h3{font-family:"IM Fell English SC",Georgia,serif;font-weight:400;letter-spacing:.04em;margin:0}
img{display:block}${css}</style></head><body>${body}</body></html>`;

const routeOf = (r: RoomId): string => ROOMS[r].replace(/[?#].*$/, "");
const ownPress = (id: DirectionId, r: RoomId): string => (direction(id).tops.find((t) => holds(t, routeOf(r)))?.label ?? "Rooms").toLowerCase();
const words = (r: Read): string => {
  const bits = [`the names end at ${px(r.navRight)}`];
  if (r.gap !== null) bits.push(`${px(r.gap)}px clear between this corner and the one opposite`);
  const past = r.pastFrame.at(-1);
  if (past) bits.push(`<b>${past.name}</b> runs ${px(past.past)}px past the panel's edge, ${past.onto > 0 ? `${px(past.onto)}px onto its frame` : `${px(-past.onto)}px above it`}`);
  for (const u of r.underCorner) bits.push(`<b>${u.name}</b> lies under ${u.over}, ${px(u.x)} by ${px(u.y)}px`);
  if (r.chart && r.chart.w > 0) bits.push(`the chart is ${px(r.chart.w)} wide`);
  return bits.join("; ");
};

const CONTACT_CSS = `body{padding:26px 30px 36px}h1{font-size:40px}h2{font-size:28px}h3{font-size:23px;margin:26px 0 10px;border-bottom:1px solid #6b5a40;padding-bottom:3px}.row{display:grid;grid-template-columns:repeat(4,${COL}px);gap:24px}p{font-size:19px;line-height:1.35;margin:8px 0 0}.crop{width:${COL}px;height:165px;background-repeat:no-repeat}.crop.off{background-size:${COL}px auto;height:150px}.none{font-style:italic;font-size:24px}.lead{font-size:21px;max-width:1900px}`;
function contact(r: RoomId): string {
  const cell = (inner: string): string => `<div class="cell">${inner}</div>`;
  const head = WHOLE.map((id) => cell(`<h2>${id === "today" ? "The site now" : direction(id).title}</h2>`)).join("");
  const crop = WHOLE.map((id) => cell(`<div class="crop" style="background-image:url(${src(`shut/${r}-1024-${id}.png`)})"></div>`)).join("");
  const shut = WHOLE.map((id) => cell(`<img src="${src(`shut/${r}-1024-${id}.png`)}" width="${COL}" alt=""><p>${words(find(`shut-${id}`, `/${r}-1024-${id}.png`))}</p>`)).join("");
  const open = WHOLE.map((id) => {
    if (id === "today") return cell(`<p class="none">Nothing on today's line opens.</p>`);
    const p = ownPress(id, r);
    const m = find(`open-${id}`, `/${r}-1024-${id}-${p}.png`);
    return cell(`<img src="${src(`open/${r}-1024-${id}-${p}.png`)}" width="${COL}" alt=""><p>${p[0]!.toUpperCase()}${p.slice(1)} open: ${px(m.panel!.box.w)} by ${px(m.panel!.box.h)}px, its foot at ${px(m.panel!.box.b)}</p>`);
  }).join("");
  const off = WHOLE.map((id) => cell(`<div class="crop off" style="background-image:url(${src(`scripts-off/${r}-1024-${id}.png`)})"></div><p>${words(find(`shut-off-${id}`, `/${r}-1024-${id}.png`))}</p>`)).join("");
  const wide = WHOLE.map((id) => cell(`<img src="${src(`shut/${r}-1280-${id}.png`)}" width="${COL}" alt=""><p>${words(find(`shut-${id}`, `/${r}-1280-${id}.png`))}</p>`)).join("");
  const band = (t: string, cells: string): string => `<h3>${t}</h3><div class="row">${cells}</div>`;
  const name = r === "home" ? "Home" : r === "specimen" ? "The Specimen Book" : nameOf(routeOf(r));
  return kit(name, CONTACT_W, CONTACT_CSS, `<h1>${name}</h1><p class="lead">Issue #1351. The same built page four ways. Figures are page pixels, measured in the page the still was taken of. Every row marked "a room to come" stands in for a room that has no name yet.</p><div class="row" style="margin-top:18px">${head}</div>${band("The names at life size, on a page 1024 wide", crop)}${band("The whole page, 1024 by 768", shut)}${band("With the menu open that holds this room, or Rooms where none does", open)}${band("With scripts off, 1024 wide", off)}${band("The whole page, 1280 by 800", wide)}`);
}
function states(): string {
  const cell = (inner: string): string => `<div class="cell">${inner}</div>`;
  const none = cell(`<p class="none">Nothing on today's line opens.</p>`);
  const whole = (f: string): string => cell(`<img src="${src(f)}" width="${COL}" alt="">`);
  const life = (f: string, tall: number): string => cell(`<div class="crop" style="height:${tall}px;background-image:url(${src(f)})"></div>`);
  const band = (t: string, first: string, each: (id: string) => string): string => `<h3>${t}</h3><div class="row">${[first, ...WHOLE.slice(1).map(each)].join("")}</div>`;
  const chartOf = (id: string): string => (id === "five" ? "atelier" : "chart");
  return kit("Every other state", CONTACT_W, CONTACT_CSS, `<h1>Every other state</h1><p class="lead">Issue #1351. Today first. Life size where a crop, otherwise the whole page 1024 by 768.</p><div class="row" style="margin-top:18px">${WHOLE.map((id) => cell(`<h2>${id === "today" ? "The site now" : direction(id).title}</h2>`)).join("")}</div>${[
    band("The keyboard on a shut name", none, (id) => life(`focus/print-1024-${id}-press.png`, 165)),
    band("The keyboard on a row", none, (id) => life(`focus/print-1024-${id}-row.png`, 430)),
    band("The keyboard on an open name; today, on the small map's open press", life("focus/print-1024-today-open-press.png", 165), (id) => life(`focus/print-1024-${id}-open-press.png`, 165)),
    band("The small map open", whole("open/explorer-1024-today-chart.png"), (id) => whole(`open/explorer-1024-${id}-${chartOf(id)}.png`)),
    band("The small map open in the Ribbon", none, (id) => whole(`open/ribbon-1024-${id}-${chartOf(id)}.png`)),
    band("Help open", none, (id) => whole(`open/explorer-1024-${id}-help.png`)),
    band("The chart zoomed in", whole("zoomed/explorer-1024-today.png"), (id) => whole(`zoomed/explorer-1024-${id}.png`)),
    band("The chart zoomed in, Rooms open", none, (id) => whole(`zoomed/explorer-1024-${id}-rooms.png`)),
    band("The Primer at rest", whole("primer/primer-1024-today.png"), (id) => whole(`primer/primer-1024-${id}.png`)),
    band("The Primer with Help open", none, (id) => whole(`primer/primer-1024-${id}-help.png`)),
    band("Arriving from the Primer with its note, Rooms open", none, (id) => whole(`arrival/print-1024-${id}-rooms.png`)),
  ].join("")}`);
}
const CONTACT_W = 4 * COL + 3 * 24 + 60;

const PHONE_W = 1170;
const PHONE_CSS = `body{padding:34px 36px 40px}h1{font-size:62px;line-height:1.1;margin-bottom:10px}section{margin-top:34px;border-top:4px double #6b5a40;padding-top:20px}h2{font-size:52px;line-height:1.12;display:flex;gap:22px;align-items:baseline}h2 b{font-weight:400;background:#2b2118;color:#fff7e4;padding:0 20px;border-radius:8px}p{font-size:42px;line-height:1.25;margin:10px 0 16px}img{border:2px solid #6b5a40;margin-top:14px;box-sizing:border-box}p.small{font-size:34px;margin:12px 0 0}.pair{display:grid;grid-template-columns:1fr 1fr;gap:18px}figure{margin:0}figcaption{font-size:40px;font-family:"IM Fell English SC",Georgia,serif}.pair img{width:100%;margin-top:4px}`;
const pic = (name: string): string => `<img src="${src(`crops/${name}.png`)}" width="${PHONE_W - 72}" alt="">`;
const arm = (letter: string, title: string, say: string, ...pics: string[]): string => `<section><h2><b>${letter}</b><span>${title}</span></h2><p>${say}</p>${pics.join("")}</section>`;
const phone = (title: string, ...arms: string[]): string => kit(title, PHONE_W, PHONE_CSS, `<h1>${title}</h1>${arms.join("")}`);

const pair = (a: string, b: string): string => `<div class="pair"><figure><figcaption>A</figcaption><img src="${src(`crops/${a}.png`)}" alt=""></figure><figure><figcaption>B</figcaption><img src="${src(`crops/${b}.png`)}" alt=""></figure></div>`;
const PAGES: Readonly<Record<string, string>> = {
  "1-where-the-small-map-lives": phone(
    "1. Where does the small map of the rooms live?",
    arm("A", "Under Atelier, on the top line", "Shortens the line below it. That helps most in the crowded rooms, like the Ribbon.", pic("q1-A-shut")),
    arm("B", "Where it is now, no Atelier name", "Its press stays where you settled it.", pic("q1-B-shut")),
    `<section><p>Opened, it is the same map:</p>${pair("q1-A-open", "q1-B-open")}<p>When you zoom a chart in, only this much stays. In A the map takes two moves from here:</p>${pair("q1-A-zoomed", "q1-B-zoomed")}</section>`,
  ),
  "2-where-the-other-three-go": phone(
    "2. Where do the Prospect, the Ribbon and the Portfolio go?",
    arm("A", "In Rooms, set apart", "Every room is in the list. The Explorer stays one press.", pic("q2-A")),
    arm("B", "Under the Explorer", "The Explorer then takes two presses.", pic("q2-B")),
    arm("C", "Not on the line, as today", "You find them on the small map, or from the Explorer.", pic("q2-C")),
    `<p class="small">"a room to come" stands in for the room with no name yet.</p>`,
  ),
  "3-how-a-menu-opens": phone(
    "3. With a mouse, how does a menu open?",
    arm("A", "When you press it", "The name brightens under the mouse. Nothing covers the page until you ask.", pic("q3-A")),
    arm("B", "When the mouse rests on it", "One press fewer. A slow mouse on its way to the line below opens it too.", pic("q3-B")),
    `<p class="small">On a tablet or by keyboard, both are a press. The pointer is drawn in.</p>`,
  ),
  "extra-each-rooms-own-line": phone("An extra, if you want it: each room's own line beside its name", arm("Yes", "With its line", "The words are the ones already at the top of each room.", pic("mottoes")), arm("No", "Names alone", "Covers less of the chart.", pic("q2-A"))),
  "mine-the-room-you-are-in": phone("My call: how the room you are in shows in a shut menu", arm("Mine", "The menu's name is lit", "The line below and the title at the right already say which room.", pic("mark-name"), pic("mark-open")), arm("Not taken", "The room's own name", "The line changes length from room to room, and Rooms is gone from it.", pic("mark-room"))),
  "mine-with-scripts-off": phone("With scripts off, in the Print Room", arm("Now", "Glossary lies under the number box", "On a page 1024 wide.", pic("off-today")), arm("New", "Every name clear, menus still open", "They open on a press. They shut on a second press, or when another opens.", pic("off-five"), pic("off-five-open"))),
};

mkdirSync(SHEETS, { recursive: true });
const page = (name: string, html: string): string => {
  const f = join(MEASURE, "sheet-pages", `${name}.html`);
  mkdirSync(join(MEASURE, "sheet-pages"), { recursive: true });
  writeFileSync(f, html);
  return `/${relative(MAIN, f)}`;
};
const wide = "document.documentElement.scrollWidth";
const full = (name: string, html: string, width: number, dir: string): Shot => ({ url: page(name, html), width, height: 900, mobile: false, full: true, waitMs: 900, probe: wide, out: join(OUT, dir, `${name}.png`) });
const shots = [...Object.entries(PAGES).map(([n, h]) => full(n, h, PHONE_W, "sheets")), full("every-other-state", states(), CONTACT_W, "sheets"), ...ROOM_IDS.map((r) => full(`room-${r}`, contact(r), CONTACT_W, "sheets/rooms"))];
const done = (await shoot([{ name: "sheets", site: MAIN, shots }])).get("sheets")!;
done.forEach((r, i) => {
  if (Number(r.probe) > shots[i]!.width) throw new Error(`${r.out} lays out ${r.probe} wide in a ${shots[i]!.width} window: shoot it wider`);
});
console.log(`${done.length} sheets, none wider than its window`);
