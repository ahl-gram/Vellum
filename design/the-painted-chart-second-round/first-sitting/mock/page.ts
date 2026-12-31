// Issue #1616: the sheets' one frame, round one's (design/the-painted-chart/mock/page.ts) with a crop and an inlined drawing added. The house faces come from design/kit, and a control is marked "Today".
import { readFileSync, writeFileSync } from "node:fs";
import { OUT } from "./out-root.ts";

export type Clip = readonly [x: number, y: number, w: number, h: number];
export type Fig = { readonly id: string; readonly head: string; readonly note?: string; readonly control?: boolean; readonly clip?: Clip };
export const esc = (s: string): string => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const SHEET_H = 1157.9310344827586;
/** A chart shown w pixels wide, whole or one part of it. */
export const plate = (id: string, w: number, clip?: Clip): string => {
  const src = `../charts/${id}.svg`;
  if (!clip) return `<img src="${src}" width="${w}" alt="">`;
  const [x, y, cw, ch] = clip, k = w / cw;
  return `<div class="crop" style="width:${w}px;height:${Math.round(ch * k)}px"><img src="${src}" style="width:${(1500 * k).toFixed(1)}px;height:${(SHEET_H * k).toFixed(1)}px;left:${(-x * k).toFixed(1)}px;top:${(-y * k).toFixed(1)}px" alt=""></div>`;
};
export const fig = (f: Fig, w: number): string => `<figure class="${f.control ? "control" : ""}" style="width:${w}px">${plate(f.id, w, f.clip)}<figcaption><b>${esc(f.head)}</b> ${esc(f.note ?? "")}</figcaption></figure>`;
export const grid = (figs: ReadonlyArray<Fig>, w: number): string => `<div class="grid">${figs.map((f) => fig(f, w)).join("")}</div>`;
export const h2 = (s: string, note = ""): string => `<h2>${esc(s)}</h2>${note ? `<p class="note">${esc(note)}</p>` : ""}`;
/** A drawing with words of its own is laid in the page itself, so its words wear the house faces. */
export const inline = (id: string): string => `<div class="drawn">${readFileSync(`${OUT}/charts/${id}.svg`, "utf8")}</div>`;

const CSS = `
body{margin:0;background:#3a2c1e;color:#f1e6cc;font:italic 21px/1.4 'IM Fell English',serif}
main{padding:40px;box-sizing:border-box}
h1{font:400 46px/1.1 'IM Fell English SC',serif;letter-spacing:.04em;margin:0 0 6px;color:#fdf3d8}
h2{font:400 32px/1.15 'IM Fell English SC',serif;letter-spacing:.03em;margin:44px 0 14px;color:#fdf3d8}
p.lede,p.note{margin:0 0 26px;max-width:1500px;font:italic 24px/1.4 'IM Fell English',serif;color:#e8d9b6}
p.note{font-size:22px;margin-bottom:18px}
.grid{display:flex;flex-wrap:wrap;gap:30px 40px}
figure{margin:0}figure img{display:block}figure>img,.crop,.drawn svg{box-shadow:0 10px 34px #0009}
.crop{position:relative;overflow:hidden}.crop img{position:absolute;max-width:none}
.drawn svg{display:block}
figcaption{padding:12px 2px 0;font:21px/1.4 'EB Garamond',serif;color:#ecdfc0}
figcaption b{font:400 25px/1.2 'IM Fell English SC',serif;letter-spacing:.03em;color:#fdf3d8;display:block}
.control figcaption b::before{content:"Today: ";color:#d9b86c}
table{border-collapse:collapse;font:21px/1.35 'EB Garamond',serif;color:#f1e6cc;margin:14px 0 6px}
th{font:400 20px/1.2 'IM Fell English SC',serif;text-align:left;color:#d9b86c;padding:8px 26px 8px 0;border-bottom:1px solid #8b7350;vertical-align:bottom}
td{padding:9px 26px 9px 0;border-bottom:1px solid #5d4a33;vertical-align:top}
td:first-child{font:400 21px/1.2 'IM Fell English SC',serif;color:#fdf3d8}`;
export function page(name: string, width: number, title: string, lede: string, body: string): void {
  writeFileSync(`${OUT}/sheets/${name}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${width}"><title>${esc(title)}</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../../../design/kit/fonts.css"><style>${CSS}</style></head><body><main style="width:${width}px"><h1>${esc(title)}</h1>${lede ? `<p class="lede">${esc(lede)}</p>` : ""}${body}</main></body></html>\n`);
}
export const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>): string => `<table><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
