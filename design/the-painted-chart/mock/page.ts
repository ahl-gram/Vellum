// The contact sheets' one frame: the house faces from design/kit, a caption under every plate, the controls marked "Today".
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { OUT_ROOT } from "./out-root.ts";

export const esc = (s: string): string => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
export type Fig = { readonly src: string; readonly head: string; readonly note: string; readonly control?: boolean };
export const fig = (f: Fig, w: number): string => `<figure class="${f.control ? "control" : ""}" style="width:${w}px"><img src="${f.src.startsWith("../") ? f.src : `../charts/${f.src}.svg`}" width="${w}" alt=""><figcaption><b>${esc(f.head)}</b> ${esc(f.note)}</figcaption></figure>`;
const CSS = `
@import url("../../../design/kit/fonts.css");
body{margin:0;background:#3a2c1e;color:#f1e6cc;font:italic 21px/1.4 'IM Fell English',serif}
main{padding:40px;box-sizing:border-box}
h1{font:400 46px/1.1 'IM Fell English SC',serif;letter-spacing:.04em;margin:0 0 6px;color:#fdf3d8}
p.lede{margin:0 0 26px;max-width:1500px;font:italic 24px/1.4 'IM Fell English',serif;color:#e8d9b6}
.grid{display:flex;flex-wrap:wrap;gap:30px 40px}
figure{margin:0}figure img{display:block;box-shadow:0 10px 34px #0009}
figcaption{padding:12px 2px 0;font:21px/1.4 'EB Garamond',serif;color:#ecdfc0}
figcaption b{font:400 25px/1.2 'IM Fell English SC',serif;letter-spacing:.03em;color:#fdf3d8;display:block}
.control figcaption b::before{content:"Today: ";color:#d9b86c}
table{border-collapse:collapse;font:20px/1.35 'EB Garamond',serif;color:#f1e6cc;margin-top:10px}
th{font:400 20px/1.2 'IM Fell English SC',serif;text-align:left;color:#d9b86c;padding:8px 18px 8px 0;border-bottom:1px solid #8b7350;vertical-align:bottom}
td{padding:9px 18px 9px 0;border-bottom:1px solid #5d4a33;vertical-align:top;max-width:330px}
td:first-child{font:400 21px/1.2 'IM Fell English SC',serif;color:#fdf3d8;white-space:nowrap}`;
export const page = (name: string, width: number, title: string, lede: string, body: string, extra = ""): void =>
  writeFileSync(join(OUT_ROOT, "sheets", `${name}.html`), `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(title)}</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../../../design/kit/fonts.css"><style>${CSS.replace(/@import[^\n]+\n/, "")}${extra}</style><main style="width:${width}px"><h1>${esc(title)}</h1><p class="lede">${lede}</p>${body}</main></html>`);

