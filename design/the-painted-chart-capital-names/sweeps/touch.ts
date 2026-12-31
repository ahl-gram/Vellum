// Issue #1611: whether a relettered capital's or castle town's name touches what stands round it. node out/1611-capital-names/sweeps/touch.ts 1 120 : painted, antique and topographic, as it stands and under each arm that changes a letter's shape. An arm that keeps the old ground moves no name by its own rule, so what is counted here is the letters themselves: every glyph's own box, up to the top of a tall letter and down to the foot of a hanging one, as the browser measures it, against every other name's glyphs and every other place's mark. Two meet when they overlap by more than half a sheet unit. Writes data/touch.json and data/touch.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { renderSvg, el, type SvgNode } from "../../../src/render/svg.ts";
import { under, type ArmId } from "../mock/arms.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { HERE, OUT, SITE } from "../mock/out-root.ts";
import { planSheet } from "../mock/sheet.ts";
import { layOut } from "../mock/today/map-renderer.ts";
import { worldOf } from "../mock/worlds.ts";
const [from, to] = process.argv.slice(2).map(Number) as [number, number], SURFACES = ["painted", "antique", "topographic"] as const, SHAPED = ["as-ruled", "small", "sans", "size"] as const satisfies ReadonlyArray<ArmId>;
type Doc = { id: string; svg: string; marks: Array<{ i: number; x: number; y: number; w: number; h: number }> | null; own: Array<{ i: number; t: string; x: number; y: number }> };
type Hit = { who: string; what: string; kind: "name" | "mark"; deep: number };
const hasText = (n: SvgNode): boolean => n.tag === "text" || n.children.some((c) => typeof c !== "string" && hasText(c));
/** Only the lettering of a layer, and the lines a curved name runs along. */
const lettersOf = (n: SvgNode, marks: boolean): SvgNode | null => n.tag === "text" ? (n.attrs["aria-hidden"] === "true" ? null : n) : n.tag === "path" && n.attrs["id"] ? n : marks && n.attrs["class"] === "settlement" ? n : hasText(n) ? { ...n, attrs: { ...n.attrs, "clip-path": undefined as never }, children: n.children.flatMap((c): Array<string | SvgNode> => { const k = typeof c === "string" ? c : lettersOf(c, marks); return k === null ? [] : [k]; }) } : null;
const clean = (n: SvgNode): SvgNode => ({ ...n, attrs: Object.fromEntries(Object.entries(n.attrs).filter(([, v]) => v !== undefined)), children: n.children.map((c) => (typeof c === "string" ? c : clean(c))) });
const sheetOf = (w: number, h: number, nodes: ReadonlyArray<SvgNode>, marks: boolean): string => renderSvg(clean(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: 1500, height: (1500 * h) / w, viewBox: `0 0 ${w} ${h}` }, nodes.map((n) => lettersOf(n, marks)).filter((n): n is SvgNode => n !== null))));
function docOf(seed: number, surface: (typeof SURFACES)[number], arm: ArmId): Doc {
  return under(arm, () => {
    const world = worldOf(seed), id = `${seed} ${surface} ${arm}`, seats = new Set(world.realms.seats);
    if (surface === "painted") {
      const p = planSheet(world, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels: "move" });
      return { id, svg: sheetOf(p.proj.widthPx, p.proj.heightPx, [...p.defs.filter((d) => d.tag === "path"), ...p.over], false), marks: p.seats.map((s) => ({ i: s.i, ...s.box })), own: p.placed.filter((n) => seats.has(n.seat.i)).map((n) => ({ i: n.seat.i, t: String(n.node.children[0]), x: Number(n.node.attrs["x"]), y: Number(n.node.attrs["y"]) })) };
    }
    const { ctx, labelled: l } = layOut(world, { style: surface, arms: true, beasts: true });
    return { id, svg: sheetOf(ctx.proj.widthPx, ctx.proj.heightPx, [l.settlements, l.featureLabels.node, ...(l.seaDecor ? [l.seaDecor] : [])], true), marks: null, own: [...seats].map((i) => ({ i, t: "", x: 0, y: 0 })) };
  });
}
const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><title>touch</title><link rel="icon" href="data:,"><style>body{margin:0}svg{display:block;overflow:visible}</style><body><script type="module">
const docs=await (await fetch(location.hash.slice(1))).json(),cx=document.createElement("canvas").getContext("2d"),memo=new Map();
const ink=(ch,cs)=>{const f=cs.fontStyle+" "+cs.fontWeight+" "+parseFloat(cs.fontSize)*10+"px "+cs.fontFamily,k=f+ch;if(!memo.has(k)){cx.font=f;const m=cx.measureText(ch);memo.set(k,[-m.actualBoundingBoxLeft/10,m.actualBoundingBoxRight/10,-m.actualBoundingBoxAscent/10,m.actualBoundingBoxDescent/10])}return memo.get(k)};
const deep=(a,b)=>{let d=Infinity;for(const q of [a,b])for(let i=0;i<2;i++){const e=[q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]],l=Math.hypot(...e)||1,n=[-e[1]/l,e[0]/l],s=p=>p.map(v=>v[0]*n[0]+v[1]*n[1]),u=s(a),v=s(b);d=Math.min(d,Math.min(Math.max(...u),Math.max(...v))-Math.max(Math.min(...u),Math.min(...v)));if(d<=0)return 0}return d};
const all=[];for(const doc of docs){const host=document.createElement("div");host.innerHTML=doc.svg;document.body.append(host);const svg=host.firstElementChild,back=svg.getScreenCTM().inverse(),own=new Map(doc.own.map(o=>[doc.marks?o.t+Number(o.x).toFixed(1)+Number(o.y).toFixed(1):o.i,o.i]));
const names=[...svg.querySelectorAll("text")].map(t=>{const M=back.multiply(t.getScreenCTM()),cs=getComputedStyle(t),glyphs=[],s=t.textContent;for(let i=0;i<t.getNumberOfChars();i++){if(!s[i].trim())continue;let a,r;try{a=t.getStartPositionOfChar(i);r=t.getRotationOfChar(i)*Math.PI/180}catch{continue}const [l,h,u,d]=ink(s[i],cs),c=Math.cos(r),z=Math.sin(r);glyphs.push([[l,u],[h,u],[h,d],[l,d]].map(([x,y])=>{const X=a.x+x*c-y*z,Y=a.y+x*z+y*c;return[M.a*X+M.c*Y+M.e,M.b*X+M.d*Y+M.f]}))}
 const g=t.closest("g.settlement"),key=doc.marks?s+Number(t.getAttribute("x")).toFixed(1)+Number(t.getAttribute("y")).toFixed(1):g?Number(g.dataset.idx):null;return{t:s,i:own.has(key)?own.get(key):null,glyphs}});
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],marks=doc.marks?doc.marks.map(m=>({i:m.i,q:rect(m.x,m.y,m.w,m.h)})):[...svg.querySelectorAll("g.settlement")].flatMap(g=>[...g.children].filter(c=>c.tagName!=="text"&&!c.classList.contains("seat-halo")).map(c=>{const b=c.getBoundingClientRect(),p=(x,y)=>[back.a*x+back.e,back.d*y+back.f],A=p(b.left,b.top),B=p(b.right,b.bottom);return{i:Number(g.dataset.idx),q:rect(A[0],A[1],B[0]-A[0],B[1]-A[1])}}));
const hits=[];let mine=0;for(const n of names){if(n.i===null)continue;mine++;for(const o of names){if(o===n||(o.i!==null&&names.indexOf(o)<names.indexOf(n)))continue;let d=0;for(const a of n.glyphs)for(const b of o.glyphs)d=Math.max(d,deep(a,b));if(d>.5)hits.push({who:n.t,what:o.t,kind:"name",deep:+d.toFixed(1)})}
 const on=new Map();for(const m of marks){if(m.i===n.i)continue;let d=0;for(const a of n.glyphs)d=Math.max(d,deep(a,m.q));if(d>.5)on.set(m.i,Math.max(on.get(m.i)||0,d))}for(const [i,d] of on)hits.push({who:n.t,what:"mark "+i,kind:"mark",deep:+d.toFixed(1)})}
all.push({id:doc.id,mine,names:names.length,marks:marks.length,hits});host.remove()}window.found=JSON.stringify(all);
</script></body></html>`;
mkdirSync(`${OUT}/probe`, { recursive: true }); writeFileSync(`${OUT}/probe/touch.html`, PAGE);
type Found = { id: string; mine: number; names: number; marks: number; hits: Hit[] };
const found: Found[] = [], STEP = 20;
for (let a = from; a <= to; a += STEP) {
  const docs: Doc[] = []; for (let seed = a; seed <= Math.min(to, a + STEP - 1); seed++) for (const s of SURFACES) for (const arm of SHAPED) docs.push(docOf(seed, s, arm));
  writeFileSync(`${OUT}/probe/touch-in.json`, JSON.stringify(docs));
  const [r] = await shootAll([{ url: `/out/${HERE}/probe/touch.html#/out/${HERE}/probe/touch-in.json`, width: 1500, height: 400, mobile: false, waitMs: 9000, probe: "window.found||''", out: `${OUT}/probe/touch.png` }], { site: SITE });
  if (r!.http4xx.length || r!.consoleErrors.length || !r!.probe) throw new Error(JSON.stringify(r));
  found.push(...(JSON.parse(r!.probe as string) as Found[]));
}
writeFileSync(`${OUT}/data/touch.json`, JSON.stringify(found));
const out: string[] = [], keyOf = (h: Hit): string => `${h.who.toUpperCase()} ${h.what.toUpperCase()}`, at = (seed: number, s: string, arm: string): Found => found.find((f) => f.id === `${seed} ${s} ${arm}`)!;
for (const s of SURFACES) for (const arm of SHAPED) {
  let mine = 0; const n = { name: 0, mark: 0 }, fresh: string[] = [], gone: string[] = [], deeper: number[] = [];
  for (let seed = from; seed <= to; seed++) { const f = at(seed, s, arm), was = at(seed, s, "as-ruled"); mine += f.mine; for (const h of f.hits) { n[h.kind]++; const w = was.hits.find((x) => keyOf(x) === keyOf(h)); if (!w) fresh.push(`${seed} ${h.who} on ${h.what} ${h.deep}`); else deeper.push(h.deep - w.deep); } for (const w of was.hits) if (!f.hits.some((h) => keyOf(h) === keyOf(w))) gone.push(`${seed} ${w.who} on ${w.what} ${w.deep}`); }
  out.push(`${s}, ${arm}: ${mine} capitals' and castle towns' names; touching another name ${n.name}, another place's mark ${n.mark}${arm === "as-ruled" ? "" : `; new against as ruled ${fresh.length}${fresh.length ? ` (${fresh.join("; ")})` : ""}; gone ${gone.length}${gone.length ? ` (${gone.join("; ")})` : ""}; the rest ${deeper.filter((d) => d > 0.5).length} deeper, ${deeper.filter((d) => d < -0.5).length} shallower`}`);
}
writeFileSync(`${OUT}/data/touch.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
