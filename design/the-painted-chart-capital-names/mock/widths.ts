// Issue #1611: how wide the words truly stand in the face each is set in, measured by the browser that will draw them (an engine box is an estimate, 0.72 of the size to a letter). Gives each word its letters' own box: from the first letter's left to the last one's right, and from the top of a capital to the line it stands on.
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { HERE, OUT, SITE } from "./out-root.ts";
import type { Word } from "./words.ts";
export type Inked = Word & { readonly box: { readonly x: number; readonly y: number; readonly w: number; readonly h: number } };
const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><title>widths</title><link rel="icon" href="data:,"><body><script type="module">
const list=await (await fetch(location.hash.slice(1))).json();const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");document.body.append(svg);const cx=document.createElement("canvas").getContext("2d");
window.sizes=JSON.stringify(list.map(w=>{const t=document.createElementNS("http://www.w3.org/2000/svg","text");for(const [k,v] of Object.entries({x:0,y:0,"font-family":w.face,"font-size":w.fs*10,"font-weight":w.weight,"letter-spacing":w.ls*10,"font-style":w.slant?"italic":"normal"}))t.setAttribute(k,v);t.textContent=w.text;svg.append(t);const full=t.getComputedTextLength()/10;t.remove();cx.font=(w.slant?"italic ":"")+w.weight+" "+w.fs*10+"px "+w.face;const m=cx.measureText(w.text);return[full,m.actualBoundingBoxAscent/10,m.actualBoundingBoxDescent/10]}));
</script></body></html>`;
export async function inkOf(words: ReadonlyArray<Word>): Promise<Inked[]> {
  mkdirSync(`${OUT}/probe`, { recursive: true });
  writeFileSync(`${OUT}/probe/widths.html`, PAGE); writeFileSync(`${OUT}/probe/widths-in.json`, JSON.stringify(words));
  const [r] = await shootAll([{ url: `/out/${HERE}/probe/widths.html#/out/${HERE}/probe/widths-in.json`, width: 300, height: 200, mobile: false, waitMs: 3000, probe: "window.sizes", out: `${OUT}/probe/widths.png` }], { site: SITE });
  if (r!.http4xx.length || r!.consoleErrors.length || !r!.probe) throw new Error(JSON.stringify(r));
  const sizes = JSON.parse(r!.probe as string) as Array<[number, number, number]>;
  return words.map((w, i) => { const [full, up] = sizes[i]!, wide = full - w.ls, left = w.anchor === "start" ? w.x : w.anchor === "end" ? w.x - full : w.x - full / 2; return { ...w, box: { x: left, y: w.y - up, w: wide, h: up } }; });
}
