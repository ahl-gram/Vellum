// Issue #1616, second sitting, D and G: what a reader sees while the paint is made, and how it arrives. node out/1616-second/mock/frames.ts writes frames/<id>.png, each at a phone's own dots (366 across, three dots each), and data/frames.txt, which says what each shows and when.
// Every moment comes from a run of that whole sequence on this Mac (data/times-sequence.txt), and today's from a browser's page (data/times-page.txt). The length of each motion is the house's own (src/styles/shared/motion.css); where a frame's motion is one of mine it says so.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { mixRgb, type Rgb } from "../../../src/render/paint/arithmetic.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { DRESSES } from "./dress.ts";
import { LOOKS } from "./looks.ts";
import { OUT, SITE } from "./out-root.ts";
import { asJpeg, paintWith } from "./picture.ts";
import { extraOf, pictureFor, planSheet, sheetSvg, type SheetPlan } from "./sheet.ts";
import { TODAY, WHEN } from "./when.ts";
import { closeUp, ENVIRONS, worldOf } from "./worlds.ts";

/** A CSS cubic-bezier, solved by halving. */
const bezier = (x1: number, y1: number, x2: number, y2: number) => (x: number): number => { if (x <= 0) return 0; if (x >= 1) return 1; const at = (a: number, b: number, t: number): number => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3; let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(x1, x2, m) < x) lo = m; else hi = m; } return at(y1, y2, lo); };
const paper = bezier(0.22, 0.61, 0.36, 1), share = (t: number, from: number, long: number): number => paper((t - from) / long);
const INK = 1200, DRY = 1200, SETTLE = 340;

const look = LOOKS.deep, css = (c: Rgb): string => `rgb(${c.map(Math.round).join(" ")})`;
/** The sheet before its paint: one flat colour for the sea and one for the land, both mine. */
const SEA = css([52, 96, 106]), BOARD = css(mixRgb(look.paint.sand, look.paint.dusk, 0.28)), MAT = css(look.paint.mat);
type State = { readonly paint: number; readonly rough?: number; readonly inked?: number; readonly land?: number; readonly spread?: number; readonly whole?: number; readonly drop?: number };
const plans = { world: planSheet(worldOf(42), look, { dress: DRESSES.brush, key: "vellum" }), close: planSheet(closeUp(ENVIRONS["34-close"]).world, look, { dress: DRESSES.brush, key: "vellum", zoom: ENVIRONS["34-close"].zoom, panels: "move" }) };
/** A third as fine, its mountains lent from the fine painting: the shipped painter alone would stand most of them elsewhere (data/rough.txt), and they would jump when the fine one came. */
function roughly(plan: SheetPlan): string { const reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names }); return asJpeg(paintWith(reading, look, { scale: 0.5, zoom: plan.zoom }, { ...extraOf(plan), seats: seatStamps(reading, layPlanes(reading, { scale: 1.5, zoom: plan.zoom })) })); }
const fine = { world: pictureFor(plans.world), close: pictureFor(plans.close) }, rough = { world: roughly(plans.world), close: roughly(plans.close) };
function sheetAt(which: "world" | "close", s: State): string {
  const plan = plans[which], { widthPx: w, heightPx: h, margin: m } = plan.proj, svg = sheetSvg(plan, "PAINT"), coast = /<path id="(coast-[^"]+)"/.exec(svg)?.[1] ?? /href="#([^"]+)" fill="none" stroke/.exec(svg)![1]!;
  const image = (href: string, more: string): string => `<image href="${href}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" ${more}/>`;
  const flat = `<rect width="${w}" height="${h}" fill="${MAT}"/><rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="${SEA}"/><g clip-path="url(#map-clip)"><use href="#${coast}" fill="${BOARD}" fill-opacity="${(s.land ?? 1).toFixed(3)}" fill-rule="evenodd"/></g>`;
  /** The paint let in through the coast's own line, drawn ever wider and softer. */
  const mask = s.spread === undefined ? "" : `<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${(8 + 26 * s.spread).toFixed(1)}"/></filter><mask id="from-coast" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><use href="#${coast}" fill="none" stroke="#fff" stroke-width="${(640 * s.spread ** 1.4).toFixed(1)}" stroke-linejoin="round" filter="url(#soft)"/>${s.spread >= 1 ? `<rect width="${w}" height="${h}" fill="#fff"/>` : ""}</mask>`;
  const under = `${flat}${s.rough ? image(rough[which], `opacity="${s.rough.toFixed(3)}"`) : ""}${s.paint > 0 ? image(fine[which], `opacity="${s.paint.toFixed(3)}"${s.spread === undefined ? "" : ` mask="url(#from-coast)"`}`) : ""}`;
  const out = svg.replace(/<image id="layer-paint"[^>]*\/>/, `${mask}${under}`).replace(new RegExp(`(<use href="#${coast}" fill="none" )(stroke=)`), `$1id="the-coast" $2`);
  if (!out.includes("the-coast") || out.includes("PAINT\"")) throw new Error("the sheet was not taken apart");
  return `<div style="position:absolute;inset:0;opacity:${(s.whole ?? 1).toFixed(3)};transform:translateY(${(s.drop ?? 0).toFixed(1)}px)">${out}</div>${s.inked === undefined || s.inked >= 1 ? "" : `<script>{const p=document.getElementById(${JSON.stringify(coast)}),c=document.getElementById("the-coast"),l=p.getTotalLength();c.style.strokeDasharray=l;c.style.strokeDashoffset=l*(1-${s.inked.toFixed(5)})}</script>`}`;
}
type Frame = { readonly id: string; readonly ms: number; readonly says: string; readonly body: string; readonly script?: string; readonly css?: string };
const W = WHEN.world, C = WHEN.close, frames: Frame[] = [];
const add = (id: string, ms: number, says: string, body: string, more: Partial<Frame> = {}): void => { frames.push({ id, ms, says, body, ...more }); };
const file = (id: string): string => readFileSync(`${OUT}/charts/${id}.svg`, "utf8");

/** The whole map as today's Explorer holds it while a close-up is drawn: enlarged to the close-up's window, its marks, names and arms kept at their own size. By hand, since no painted sheet has been in the Explorer: a stand-in. */
function enlarged(): string {
  const { cx, cy } = ENVIRONS["34-close"], svg = file("34-deep"), w = 1500, m = 68, inner = w - 2 * m, h = 1157.931, innerH = h - 2 * m, k = 4, vw = w / k, vh = h / k, x = m + cx * inner - vw / 2, y = m + cy * innerH - vh / 2;
  return `${svg.replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${vw} ${vh}"`)}<script>{const k=${k},svg=document.querySelector("svg"),seats=[...svg.querySelectorAll("#layer-settlements .settlement")].map(g=>{const b=g.getBBox();return{g,x:b.x+b.width/2,y:b.y+b.height/2}}),about=(e,x,y)=>e.setAttribute("transform","translate("+x+" "+y+") scale("+1/k+") translate("+-x+" "+-y+") "+(e.getAttribute("transform")||""));for(const t of svg.querySelectorAll("#layer-settlements > text")){const b=t.getBBox(),mx=b.x+b.width/2,my=b.y+b.height/2,s=seats.reduce((a,c)=>Math.abs(c.x-mx)+3*Math.abs(c.y-my)<Math.abs(a.x-mx)+3*Math.abs(a.y-my)?c:a);about(t,s.x,s.y)}for(const s of seats)about(s.g,s.x,s.y);for(const t of svg.querySelectorAll("#layer-feature-labels > text")){const b=t.getBBox();about(t,b.x+b.width/2,b.y+b.height/2)}for(const g of svg.querySelectorAll(".vellum-arms")){const b=g.getBBox();about(g,b.x+b.width/2,b.y+b.height/2)}document.getElementById("furniture").style.display="none"}</script>`;
}

add("wait-old", 0, "The last map is still on the desk (chart 61).", sheetAtFile("61-deep"));
add("wait-lines", W.lines, "Coast, roads, marks and names, on plain ground.", sheetAt("world", { paint: 0 }));
add("wait-rough", W.rough, "The same, over a painting a third as fine.", sheetAt("world", { paint: 0, rough: 1 }));
add("wait-after", W.afterRough, "The finished sheet, after a rough one.", sheetAt("world", { paint: 1 }));
add("wait-painted", W.painted, "The finished sheet.", sheetAt("world", { paint: 1 }));
add("close-old", 0, "The whole map, enlarged.", enlarged());
add("close-lines", C.lines, "The close-up's coast, roads, marks and names, on plain ground.", sheetAt("close", { paint: 0 }));
add("close-rough", C.rough, "The same, over a painting a third as fine.", sheetAt("close", { paint: 0, rough: 1 }));
add("close-painted", C.painted, "The finished close-up.", sheetAt("close", { paint: 1 }));

/** Today's arrival, from the house's own stylesheets: their rules for a sheet that is arriving, put on today's sheet and stopped at a moment. */
const MOTION = readFileSync(new URL("../../../src/styles/shared/motion.css", import.meta.url), "utf8"), EXPLORER = readFileSync(new URL("../../../src/styles/explorer/index.css", import.meta.url), "utf8");
const ruled = [...EXPLORER.matchAll(/^#map svg\.arriving[^{]*\{[^}]*\}/gm)].map((q) => q[0]).join("\n");
if (!ruled.includes("inkDraw") || !ruled.includes("paperSettle")) throw new Error("today's arrival is not where it was");
const stopped = (t: number): string => `(()=>{const svg=document.querySelector("#map svg"),coast=svg.querySelector("#layer-land path"),l=coast.getTotalLength();coast.style.setProperty("--draw-len",String(l));coast.style.strokeDasharray=String(l);svg.classList.add("arriving");svg.getBoundingClientRect();const a=document.getAnimations();if(a.length<4)throw new Error("only "+a.length+" motions");for(const q of a){q.pause();q.currentTime=${t}}})()`;
for (const t of [150, 400, 800, 1600]) add(`today-${t}`, TODAY + t, "Today's antique.", `<div id="map">${file("42-antique")}</div>`, { css: `${MOTION}\n${ruled}`, script: stopped(t) });

for (const t of [150, 400, 800, 1600]) add(`ink-${t}`, W.lines + t, "The coast is being inked.", sheetAt("world", { paint: 0, inked: share(t, 0, INK), land: share(t, 400, DRY), whole: share(t, 0, SETTLE * 0.7), drop: 16 * (1 - share(t, 0, SETTLE)) }));
for (const t of [150, 400, DRY]) add(`wash-${t}`, W.painted + t, "The paint is coming up under the lines.", sheetAt("world", { paint: share(t, 0, DRY) }));
for (const t of [60, 120, 240, SETTLE]) add(`fade-${t}`, W.painted + t, "The whole sheet comes up at once.", sheetAt("world", { paint: 1, whole: share(t, 0, SETTLE * 0.7), drop: 16 * (1 - share(t, 0, SETTLE)) }));
for (const t of [150, 400, 750, DRY]) add(`spread-${t}`, W.painted + t, "The paint runs out from the coast.", sheetAt("world", { paint: 1, spread: t >= DRY ? 1 : 0.02 + 0.98 * share(t, 0, DRY) ** 1.6 }));
function sheetAtFile(id: string): string { return file(id); }

mkdirSync(`${OUT}/frames`, { recursive: true });
const PXW = 1098, PXH = Math.round((PXW * 1157.931) / 1500);
for (const f of frames) writeFileSync(`${OUT}/frames/${f.id}.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>${f.id}</title><link rel="icon" href="data:,"><style>${f.css ?? ""}\nhtml,body{margin:0;background:#241a10;overflow:hidden}body,#map{position:relative;width:${PXW}px;height:${PXH}px}svg{display:block;width:${PXW}px;height:${PXH}px}</style><body>${f.body}</body></html>`);
const res = await shootAll(frames.map((f) => ({ url: `/out/1616-second/frames/${f.id}.html`, width: PXW, height: PXH, mobile: false, waitMs: 1200, ...(f.script ? { script: f.script, scriptWaitMs: 300 } : {}), probe: "document.documentElement.scrollWidth", out: `${OUT}/frames/${f.id}.png` })), { site: SITE });
res.forEach((r) => { if (r.http4xx.length || r.consoleErrors.length || Number(r.probe) !== PXW) throw new Error(`${r.out}: ${JSON.stringify(r)}`); });
writeFileSync(`${OUT}/data/frames.txt`, `Milliseconds from the reader's asking, as they came on this Mac (data/times-sequence.txt; today's, data/times-page.txt); a phone will be slower, by how much is UNVERIFIABLE here.\n${frames.map((f) => `${f.id}: ${f.ms} ms. ${f.says}`).join("\n")}\n`);
console.log(`${frames.length} frames`);
