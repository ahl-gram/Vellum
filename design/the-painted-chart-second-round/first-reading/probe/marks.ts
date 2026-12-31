// Each settlement mark as the sheets draw it, alone, at the pixels of 806, 1500 and 1612: painted box in device dots (alpha over 0.5), and how far one kind is from the next.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", DIR = `${ROOT}/out/1616-plates`;
const PX = "/private/tmp/claude-501/s/966721801775/scratchpad/1616-plates-px";
const CELL = 120; // sheet units
// each sample: set, kind, chart, how to find the node, extra scale about the node's own point
type S = { set: string; kind: string; chart: string; idx: string };
const world = readFileSync(`${ROOT}/out/1616/charts/42-bright.svg`, "utf8");
const idxOf = (svg: string, kind: string) => new RegExp(`data-idx="(\\d+)" data-name="[^"]*\\(${kind}\\)"`).exec(svg)?.[1] ?? null;
const deepAnt = readFileSync(`${ROOT}/out/1616/charts/42-deepest-antique.svg`, "utf8");
const deepP = readFileSync(`${ROOT}/out/1616/charts/42-deepest-bright.svg`, "utf8");
const samples: S[] = [];
for (const k of ["capital", "seat", "town", "village", "ruin"]) for (const [set, chart] of [["painted-world", "42-bright"], ["antique-world", "42-antique"]] as const) samples.push({ set, kind: k, chart, idx: idxOf(world, k)! });
for (const k of ["town", "hamlet", "mill", "farmstead"]) {
  samples.push({ set: "painted-deepest", kind: k, chart: "42-deepest-bright", idx: idxOf(deepP, k)! });
  const tier = new RegExp(`data-idx="(\\d+)" data-tier="${k}"`).exec(deepAnt);
  if (tier) samples.push({ set: "antique-deepest", kind: k, chart: "42-deepest-antique", idx: tier[1]! });
}
for (const k of ["town", "village"]) samples.push({ set: "dots-world", kind: k, chart: "42-bright-dots", idx: idxOf(world, k)! });
const KEYK: Record<string, number> = { capital: 0.86, seat: 0.86, town: 1.15, village: 1.15, hamlet: 1.15, ruin: 1.15, farmstead: 2.6, mill: 2.6 };
for (const k of Object.keys(KEYK)) samples.push({ set: "key", kind: k, chart: "42-bright-key", idx: "" });

const PAGE = `<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,"><style>html,body{margin:0}svg{display:block}</style><body><script type="module">
const samples=${JSON.stringify(samples)};const [W,bg]=location.hash.slice(1).split(",");const k=+W/1500,CELL=${CELL},COLS=6,KEYK=${JSON.stringify(KEYK)};
const NS="http://www.w3.org/2000/svg";const out=document.createElementNS(NS,"svg");const rows=Math.ceil(samples.length/COLS);out.setAttribute("viewBox","0 0 "+COLS*CELL+" "+rows*CELL);out.setAttribute("width",COLS*CELL*k);out.setAttribute("height",rows*CELL*k);document.body.style.background=bg;
const docs={};const meta=[];let n=0;
for(const s of samples){const d=docs[s.chart]??=new DOMParser().parseFromString(await (await fetch("/out/1616/charts/"+s.chart+".svg")).text(),"image/svg+xml");
 const cx=(n%COLS)*CELL+CELL/2,cy=Math.floor(n/COLS)*CELL+CELL*0.7;let g=document.createElementNS(NS,"g"),px=0,py=0,sc=1;
 const defs=d.querySelector("defs");if(defs&&!out.querySelector('[data-c="'+s.chart+'"]')&&s.chart==="42-bright"){const c=document.importNode(defs,true);c.setAttribute("data-c",s.chart);out.appendChild(c)}
 if(s.set==="key"){const sheet=["hamlet","farmstead","mill"].includes(s.kind)?"42-deepest-bright-key":"42-bright-key";const kd=docs[sheet]??=new DOMParser().parseFromString(await (await fetch("/out/1616/charts/"+sheet+".svg")).text(),"image/svg+xml");const u=kd.querySelector('#layer-legend use[href="#tm-p-'+s.kind+'"]');const m=/translate\\(([\\d.-]+) ([\\d.-]+)\\) scale\\(([\\d.]+)\\)/.exec(u.getAttribute("transform"));const w=document.createElementNS(NS,"g");w.setAttribute("transform","translate("+(cx-+m[1])+" "+(cy-+m[2])+")");w.appendChild(document.importNode(u,true));const f=u.nextElementSibling;if(f&&f.classList.contains("seat-flag"))w.appendChild(document.importNode(f,true));out.appendChild(w);meta.push({...s,cx,cy,scale:+m[3],flag:!!(f&&f.classList.contains("seat-flag"))});n++;continue}
 const node=d.querySelector('.settlement[data-idx="'+s.idx+'"]').cloneNode(true);node.querySelectorAll(s.chart.includes("antique")?"text,.seat-halo":"text,.seat-halo").forEach(e=>e.remove());
 const use=node.querySelector("use"),circ=node.querySelector("circle");
 if(use){const m=/translate\\(([\\d.-]+) ([\\d.-]+)\\) scale\\(([\\d.]+)\\)/.exec(use.getAttribute("transform"));px=+m[1];py=+m[2];sc=+m[3]}
 else if(circ&&!node.querySelector("path")){px=+circ.getAttribute("cx");py=+circ.getAttribute("cy")}
 else{const probe=document.createElementNS(NS,"svg");probe.setAttribute("style","position:absolute;left:-9999px");const c=document.importNode(node,true);probe.appendChild(c);document.body.appendChild(probe);const b=c.getBBox();px=b.x+b.width/2;py=b.y+b.height;probe.remove()}
 g.setAttribute("transform","translate("+(cx-px)+" "+(cy-py)+")");g.appendChild(document.importNode(node,true));out.appendChild(g);meta.push({...s,cx,cy,scale:sc});n++}
document.body.appendChild(out);window.meta=JSON.stringify(meta);
</script></body>`;
writeFileSync(`${DIR}/probe/marks.html`, PAGE);
const COLS = 6, rows = Math.ceil(samples.length / COLS);
const widths = [806, 1500, 1612];
const shots = widths.flatMap((w) => ["#000000", "#ffffff"].map((bg, i) => ({ url: `/out/1616-plates/probe/marks.html#${w},${bg}`, width: Math.ceil((COLS * CELL * w) / 1500), height: Math.ceil((rows * CELL * w) / 1500), mobile: false, waitMs: 1500, probe: "window.meta", out: `${PX}/marks.${w}.${i}.png` })));
const res = await shootAll(shots, { site: ROOT });
for (const r of res) if (r.http4xx.length || r.consoleErrors.length) console.log(r.http4xx, r.consoleErrors);
const meta = JSON.parse(res[0]!.probe!) as Array<S & { cx: number; cy: number; scale: number }>;
const raw = (p: string) => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const out: any[] = [];
for (const w of widths) {
  const k = w / 1500, a = raw(`${PX}/marks.${w}.0.png`), b = raw(`${PX}/marks.${w}.1.png`), W = Math.ceil((COLS * CELL * w) / 1500), H = Math.ceil((rows * CELL * w) / 1500);
  meta.forEach((m, n) => {
    const x0 = Math.round((n % COLS) * CELL * k), y0 = Math.round(Math.floor(n / COLS) * CELL * k), size = Math.floor(CELL * k);
    let l = 1e9, r = -1, t = 1e9, bt = -1, solid = 0, any = 0; const px = new Map<string, number[]>();
    const ax = Math.round(m.cx * k), ay = Math.round(m.cy * k);
    for (let y = y0; y < Math.min(H, y0 + size); y++) for (let x = x0; x < Math.min(W, x0 + size); x++) {
      const i = (y * W + x) * 3, al = 1 - (b[i + 1]! - a[i + 1]!) / 255;
      if (al > 0.15) any++;
      if (al > 0.5) { solid++; l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); bt = Math.max(bt, y); px.set(`${x - ax},${y - ay}`, [a[i]!, a[i + 1]!, a[i + 2]!]); }
    }
    out.push({ ...m, W: w, w: r - l + 1, h: bt - t + 1, solid, px: Object.fromEntries(px) });
  });
}
const lab = (c: number[]) => { const [R, G, B] = c.map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }) as [number, number, number]; const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); const X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
/** Share of the pixels either mark covers where the two differ (one absent, or colours over 10 apart), laid foot on foot. */
const differ = (p: Record<string, number[]>, q: Record<string, number[]>) => { const keys = new Set([...Object.keys(p), ...Object.keys(q)]); let d = 0; for (const k of keys) { if (!p[k] || !q[k]) d++; else { const a = lab(p[k]!), b = lab(q[k]!); if (Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!) > 10) d++; } } return d / keys.size; };
const PAIRS = [["capital", "seat"], ["seat", "town"], ["town", "village"], ["village", "hamlet"], ["hamlet", "farmstead"], ["hamlet", "mill"], ["farmstead", "mill"], ["village", "ruin"], ["town", "ruin"]];
const lines: string[] = ["set | kind | sheet scale | " + widths.map((w) => `${w}: w x h dots (solid px)`).join(" | ")];
for (const set of [...new Set(meta.map((m) => m.set))]) for (const kind of meta.filter((m) => m.set === set).map((m) => m.kind)) lines.push(`${set} | ${kind} | ${meta.find((m) => m.set === set && m.kind === kind)!.scale} | ` + widths.map((w) => { const o = out.find((o) => o.set === set && o.kind === kind && o.W === w); return `${o.w} x ${o.h} (${o.solid})`; }).join(" | "));
lines.push("", "pairs: width ratio / solid-area ratio / share of covered pixels that differ");
// same sheet scale compared: painted marks at world scale, and the fine four at the deepest
for (const set of ["painted-world", "painted-deepest", "antique-world", "antique-deepest", "key", "dots-world"]) for (const [p, r] of PAIRS) {
  const has = (k: string) => meta.some((m) => m.set === set && m.kind === k);
  if (!has(p!) || !has(r!)) continue;
  lines.push(`${set} | ${p} vs ${r} | ` + widths.map((w) => { const a = out.find((o) => o.set === set && o.kind === p && o.W === w), b = out.find((o) => o.set === set && o.kind === r && o.W === w); return `${w}: ${(a.w / b.w).toFixed(2)} / ${(a.solid / b.solid).toFixed(2)} / ${(differ(a.px, b.px) * 100).toFixed(0)}%`; }).join(" | "));
}
writeFileSync(`${DIR}/data/marks.txt`, lines.join("\n") + "\n");
writeFileSync(`${DIR}/data/marks.json`, JSON.stringify(out.map(({ px, ...o }) => o)));
// strips: each set at true dots, enlarged without smoothing
for (const w of widths) { const k = w / 1500; execFileSync("magick", [`${PX}/marks.${w}.1.png`, "-scale", w === 1500 ? "300%" : w === 806 ? "600%" : "300%", `${DIR}/stills/marks-${w}-enlarged.png`]); execFileSync("cp", [`${PX}/marks.${w}.1.png`, `${DIR}/stills/marks-${w}-true.png`]); }
writeFileSync(`${DIR}/data/marks-order.txt`, meta.map((m, n) => `row ${Math.floor(n / 6) + 1} col ${(n % 6) + 1}: ${m.set} ${m.kind}`).join("\n"));
console.log(lines.join("\n"));
