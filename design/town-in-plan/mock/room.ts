// Issue #1492 round: the shot list for the built site of this tree, served from its dist/: today's Prospect room as the control, and the same room with the plan laid in by a script, which swaps the drawn plate for the round's plan, adds a third press and writes the folio's words for it (every word it writes is a stand-in of mine, labelled in notes.md); then the Chart Table's drawer and the Portfolio holding a gathered bird's-eye, today and with the plan laid in at the size each shows it. Run from the tree after build.ts: node out/1492/mock/room.ts, then node scripts/design/shoot.ts /Users/ahl/CodeProjects/Vellum/out/1492/sheets/shots-room.json --site <tree>/dist
import { readFileSync, writeFileSync } from "node:fs";
import { OUT_ROOT } from "./root.ts";

const STILLS = `${OUT_ROOT}stills/`;
const svgOf = (file: string): string => readFileSync(STILLS + file, "utf8");

// Mine, every one a stand-in for the sitting to rule: the press's words, the plate's name in the folio, and the line saying how it is drawn.
export const PRESS = "in plan";
export const NOUN = "Plan";
export const DRAWN = "drawn in plan, as a surveyor lays the town on paper";

export const UNTIL = `const until = async (ok, what, ms) => { const t0 = Date.now(); while (!ok()) { if (Date.now() - t0 > ms) throw new Error("never ready: " + what); await new Promise((r) => setTimeout(r, 100)); } };`;
// The drawer's and the Portfolio's words for a gathered sheet, swapped in the page's text for the plan's: stand-ins of mine.
export const RENAME = `const rename = () => { const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n = walk.nextNode(); n; n = walk.nextNode()) n.nodeValue = n.nodeValue.split("The Bird's-eye of").join(${JSON.stringify(`The ${NOUN} of`)}).split("a bird's-eye,").join("a plan,"); };`;
export const BLOB = `const blobOf = (svg) => URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));`;
export const DRAWN_READY = `await until(() => { const p = document.getElementById("pp-plate"); return document.getElementById("pp-status").textContent === "" && !p.hidden && p.complete && p.naturalWidth > 0; }, "the plate", 45000);`;

function planRoom(svg: string, name: string, seed: number): string {
  return `(async () => {
${UNTIL}
${BLOB}
${DRAWN_READY}
const img = document.getElementById("pp-plate");
await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("the plan would not load")); img.src = blobOf(${JSON.stringify(svg)}); });
img.alt = ${JSON.stringify(`The plan of ${name}, chart ${seed}`)};
const group = document.getElementById("pp-view");
const press = document.createElement("button");
press.type = "button";
press.dataset.view = "plan";
press.textContent = ${JSON.stringify(PRESS)};
group.append(press);
for (const b of group.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === press));
const title = document.getElementById("folio-title");
const head = title.textContent.slice(0, title.textContent.indexOf(" of "));
title.textContent = ${JSON.stringify(`The ${NOUN}`)} + title.textContent.slice(head.length);
const sub = document.getElementById("folio-sub");
const cut = sub.textContent.lastIndexOf(" · ");
if (sub.textContent.slice(cut + 3).startsWith("drawn ")) sub.textContent = sub.textContent.slice(0, cut) + " · " + ${JSON.stringify(DRAWN)};
return true;
})()`;
}

const ROOM_PROBE = `JSON.stringify({ scrollWidth: document.documentElement.scrollWidth, folio: document.getElementById("folio-title").textContent, sub: document.getElementById("folio-sub").textContent, presses: [...document.querySelectorAll("#pp-view button")].map((b) => { const r = b.getBoundingClientRect(); return { words: b.textContent, pressed: b.getAttribute("aria-pressed"), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }), group: (() => { const r = document.getElementById("pp-view").getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(), slip: (() => { const r = document.getElementById("note").getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(), plate: (() => { const r = document.getElementById("pp-plate").getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(), key: [...document.querySelectorAll("#pp-key li")].map((li) => li.textContent) })`;

type Shot = { url: string; width: number; height: number; mobile: boolean; out: string; waitMs?: number; script?: string; scriptWaitMs?: number; probe?: string; clip?: { x: number; y: number; width: number; height: number; scale: number } };
const shots: Shot[] = [];
const room = (hash: string, out: string, script?: string, width = 1280, height = 800): void => {
  shots.push({ url: `/prospect/#${hash}`, width, height, mobile: false, out: `${STILLS}${out}`, waitMs: 3000, ...(script ? { script, scriptWaitMs: 900 } : { script: `(async () => { ${UNTIL} ${DRAWN_READY} return true; })()`, scriptWaitMs: 600 }), probe: ROOM_PROBE });
};

for (const dress of ["antique", "ink"] as const) {
  const style = dress === "ink" ? "&style=ink" : "";
  room(`seed=42&i=0${style}`, `room-control-rise-capital-laukuwelua-${dress}.png`);
  room(`seed=42&i=0&view=above${style}`, `room-control-above-capital-laukuwelua-${dress}.png`);
  for (const d of ["a", "b"] as const) room(`seed=42&i=0&view=above${style}`, `room-plan-${d}-capital-laukuwelua-${dress}.png`, planRoom(svgOf(`plan-${d}-capital-laukuwelua-${dress}.svg`), "Laukuwelua", 42));
}
// Twice size, from the rects the first run's probe read at 1280 by 800 (shots-room-result.json): the slip's head with its presses, and the plate's middle.
const SLIP_HEAD = { x: 896, y: 147, width: 352, height: 190, scale: 2 };
const PLATE_MIDDLE = { x: 243, y: 355, width: 340, height: 250, scale: 2 };
for (const [name, clip] of [["presses", SLIP_HEAD], ["plate", PLATE_MIDDLE]] as const) {
  shots.push({ ...shots.find((x) => x.out.endsWith("room-control-above-capital-laukuwelua-antique.png"))!, out: `${STILLS}room-crop-${name}-control-above-capital-laukuwelua-antique.png`, clip });
  for (const d of ["a", "b"] as const) shots.push({ ...shots.find((x) => x.out.endsWith(`room-plan-${d}-capital-laukuwelua-antique.png`))!, out: `${STILLS}room-crop-${name}-plan-${d}-capital-laukuwelua-antique.png`, clip });
}
room("seed=26&i=22&view=above", "room-control-above-village-voorea-antique.png");
room("seed=26&i=22&view=above", "room-plan-a-village-voorea-antique.png", planRoom(svgOf("plan-a-village-voorea-antique.svg"), "Voorea", 26));
room("seed=42&i=0&view=above", "room-1024-plan-a-capital-laukuwelua-antique.png", planRoom(svgOf("plan-a-capital-laukuwelua-antique.svg"), "Laukuwelua", 42), 1024, 768);

// The Chart Table and the Portfolio: lay today's bird's-eye on the table from the room, then open the drawer and the Portfolio, today and with the plan laid into the bird's-eye's own cutting and sheet.
shots.push({
  url: "/prospect/#seed=42&i=0&view=above",
  width: 1280,
  height: 800,
  mobile: false,
  out: `${STILLS}table-lay.png`,
  waitMs: 3000,
  script: `(async () => { ${UNTIL} ${DRAWN_READY} const lay = document.getElementById("pp-lay"); await until(() => lay.getBoundingClientRect().width > 0, "the lay press", 15000); lay.click(); await until(() => document.getElementById("pp-lay-count").textContent !== "", "the count", 15000); return true; })()`,
  scriptWaitMs: 600,
  probe: `JSON.stringify({ count: document.getElementById("pp-lay-count").textContent, keys: Object.keys(localStorage) })`,
});
// The drawer's shots moved to drawer.ts in the second pass, three sheets laid; this list keeps the one sheet the Portfolio's shots read.
const plan = svgOf("plan-a-capital-laukuwelua-antique.svg");
const PORTFOLIO_READY = `${UNTIL} await until(() => { const i = document.querySelector(".contents .thumb img"); return i !== null && i.complete && i.naturalWidth > 0 && document.querySelector("#pf-sheet svg") !== null; }, "the Portfolio's sheet", 45000);`;
const PORTFOLIO_PROBE = `JSON.stringify({ scrollWidth: document.documentElement.scrollWidth, sheet: (() => { const r = document.getElementById("pf-sheet").getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(), thumbs: [...document.querySelectorAll(".contents .thumb")].map((t) => { const r = t.getBoundingClientRect(); return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 }; }) })`;
shots.push({ url: "/explorer/portfolio/", width: 1280, height: 800, mobile: false, out: `${STILLS}portfolio-control.png`, waitMs: 4000, script: `(async () => { ${PORTFOLIO_READY} return true; })()`, scriptWaitMs: 900, probe: PORTFOLIO_PROBE });
shots.push({ url: "/explorer/portfolio/", width: 1280, height: 800, mobile: false, out: `${STILLS}portfolio-plan-a.png`, waitMs: 4000, script: `(async () => { ${PORTFOLIO_READY} ${BLOB} document.getElementById("pf-sheet").innerHTML = ${JSON.stringify(plan)}; const i = document.querySelector(".contents .thumb img"); await new Promise((res) => { i.onload = res; i.src = blobOf(${JSON.stringify(plan)}); }); ${RENAME} rename(); return true; })()`, scriptWaitMs: 1200, probe: PORTFOLIO_PROBE });

// Twice size, from the rects the first run read: the Portfolio's contents row (its thumb 73.6 by 54.9 in the slip from 896).
const CONTENTS_ROW = { x: 896, y: 330, width: 352, height: 140, scale: 2 };
for (const [from, to, clip] of [
  ["portfolio-control.png", "portfolio-crop-row-control.png", CONTENTS_ROW],
  ["portfolio-plan-a.png", "portfolio-crop-row-plan-a.png", CONTENTS_ROW],
] as const)
  shots.push({ ...shots.find((x) => x.out.endsWith(from))!, out: `${STILLS}${to}`, clip });

if (import.meta.main) {
  writeFileSync(`${OUT_ROOT}sheets/shots-room.json`, JSON.stringify(shots, null, 1));
  console.log(`${shots.length} room shots listed`);
}
