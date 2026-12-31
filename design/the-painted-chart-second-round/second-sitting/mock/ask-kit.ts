// Issue #1616, second sitting: what every decision page is made of. Each is laid out 390 dots wide for a phone and stands at three times that on a wide screen, which is how its still is shot. A page taller than a still may be is refused (probe/phone.ts reads its height).
import { readFileSync, writeFileSync } from "node:fs";
import type { Cut } from "./cuts.ts";
import { OUT } from "./out-root.ts";
import { esc, plate, type Clip } from "./page.ts";

export const FULL = 366, HALF = 179, GAP = 8;
const CSS = `
html{-webkit-text-size-adjust:none;text-size-adjust:none}
body{margin:0;background:#3a2c1e;color:#ecdfc0;font:15px/1.35 'EB Garamond',serif}
main{width:390px;margin:0 auto;padding:14px 12px 18px;box-sizing:border-box}
@media(min-width:1170px){main{zoom:3}}
h1{font:400 24px/1.12 'IM Fell English SC',serif;letter-spacing:.02em;margin:0 0 10px;color:#fdf3d8}
h2{font:400 19px/1.15 'IM Fell English SC',serif;letter-spacing:.02em;margin:0;color:#fdf3d8}
p{margin:0 0 8px}
section{margin-top:20px}
.head{display:flex;gap:9px;align-items:center;margin-bottom:7px}
.badge{flex:none;font:400 20px/29px 'IM Fell English SC',serif;color:#2a1c0e;background:#e3bf6c;border-radius:50%;width:30px;height:30px;text-align:center}
.today h2::before{content:"Today: ";color:#d9b86c}
.row{display:flex;gap:${GAP}px;margin-top:${GAP}px}.row:first-child{margin-top:0}
.plate{position:relative;flex:none;box-shadow:0 3px 11px #0009}.plate>img{display:block}
.crop{position:relative;overflow:hidden}.crop img{position:absolute;max-width:none}
.dots img{image-rendering:pixelated}
.drawn svg{display:block}
.tag{position:absolute;right:0;bottom:0;background:#2a1c0eee;color:#fdf3d8;font:400 14px/1.2 'EB Garamond',serif;padding:3px 7px 4px}
.top{bottom:auto;top:0}
.stand{background:#8a2f1dee}
.under{margin-top:6px}
.worn{font:italic 14px/1.3 'EB Garamond',serif;color:#d9c79c;margin:-4px 0 12px}
table{border-collapse:collapse;width:100%;margin-top:4px;font-size:15px}td,th{padding:3px 0 3px 6px;text-align:right;font-weight:400;border-bottom:1px solid #ecdfc033}th:first-child,td:first-child{text-align:left;padding-left:0}th{color:#d9b86c}`;

export const held: string[] = [];
let on = "";
/** What is written on a picture: its name or its time in a corner, and in red, in the corner above, what on it is made up. */
export type Tag = { readonly tag?: string; readonly top?: boolean; readonly madeUp?: string };
const tagged = ({ tag, top, madeUp }: Tag): string => (tag ? `<span class="tag${top ? " top" : ""}">${esc(tag)}</span>` : "") + (madeUp ? `<span class="tag top stand">${esc(madeUp)}</span>` : "");
/** A sheet w across, whole or one part of it. A part shown smaller than full size is refused, since the smallest names cannot be read below it. */
export function shown(id: string, w: number, clip?: Clip, t: Tag = {}): string {
  if (clip) { const k = w / clip[2]; if (k < 1) throw new Error(`${on}: ${id} cropped at ${k.toFixed(2)} to 1`); held.push(`${on} ${id} [${clip.join(",")}] at ${k.toFixed(2)} to 1`); }
  return `<div class="plate">${plate(id, w, clip)}${tagged(t)}</div>`;
}
/** A cut (cuts.ts), each of a screen's dots shown as a square of `by` page dots. */
const CUTS = JSON.parse(readFileSync(`${OUT}/data/cuts.json`, "utf8")) as Record<string, Cut>;
export function dots(id: string, by: number, t: Tag = {}, tall?: number): string {
  const c = CUTS[id]; if (!c) throw new Error(`no cut ${id}`);
  const w = Math.round(c.dots[0] * by), h = Math.round((tall ?? c.dots[1]) * by);
  return `<div class="plate dots"><div class="crop" style="width:${w}px;height:${h}px"><img src="../cuts/${id}.png" style="width:${w}px;height:${Math.round(c.dots[1] * by)}px;left:0;top:0" alt=""></div>${tagged(t)}</div>`;
}
/** A moment (frames.ts), whole; or a part of it at the same scale as a whole one across the page, so that a line can be seen. */
export function frame(id: string, w: number, tag: string, part?: readonly [x: number, y: number, h: number], madeUp?: string): string {
  const tall = Math.round((w * 1157.931) / 1500);
  if (!part) return `<div class="plate"><img src="../frames/${id}.png" width="${w}" height="${tall}" alt="">${tagged({ tag, ...(madeUp ? { madeUp } : {}) })}</div>`;
  return `<div class="plate"><div class="crop" style="width:${w}px;height:${part[2]}px"><img src="../frames/${id}.png" style="width:${FULL}px;left:${-part[0]}px;top:${-part[1]}px" alt=""></div>${tagged({ tag, ...(madeUp ? { madeUp } : {}) })}</div>`;
}
export const row = (...cells: string[]): string => `<div class="row">${cells.join("")}</div>`;
export const said = (s: string): string => (s ? `<p class="under">${esc(s)}</p>` : "");
export const arm = (badge: string, head: string, body: string, note = ""): string => `<section><div class="head">${badge ? `<span class="badge">${badge}</span>` : ""}<h2>${esc(head)}</h2></div>${body}${said(note)}</section>`;
export const today = (head: string, body: string, note = ""): string => `<section class="today"><div class="head"><h2>${esc(head)}</h2></div>${body}${said(note)}</section>`;
export const say = (s: string): string => `<p>${esc(s)}</p>`;
/** Which of my own answers a page is drawn with that Alex has not ruled. */
export const worn = (...picks: ReadonlyArray<readonly [what: string, question: number]>): string => `<p class="worn">Drawn with my answers, not yet ruled: ${esc(picks.map(([w, q]) => `${w} (question\u00a0${q})`).join(", "))}.</p>`;
export const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>): string => `<table><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
export const drawn = (id: string): string => `<div class="drawn">${readFileSync(`${OUT}/charts/${id}.svg`, "utf8")}</div>`;
export function ask(name: string, title: string, body: () => string): void {
  on = name;
  writeFileSync(`${OUT}/sheets/${name}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=390"><title>${esc(title)}</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../../../design/kit/fonts.css"><style>${CSS}</style></head><body class="ask"><main><h1>${esc(title)}</h1>${body()}</main></body></html>\n`);
}
