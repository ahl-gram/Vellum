// Issue #1611, after the plate reader: its own analyse2x.ts at 1,612 px.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const OUT = "/Users/ahl/CodeProjects/Vellum/out/1611-plates";
const geo = JSON.parse(readFileSync(OUT + "/data/geo.json", "utf8"));
const raw = (p: string) => execFileSync("magick", [p, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (b: Buffer, i: number) => 0.2126 * lin(b[i]!) + 0.7152 * lin(b[i + 1]!) + 0.0722 * lin(b[i + 2]!);
const cr = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const q = (a: number[], f: number) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * f))]! : NaN; };
const inPoly = (x: number, y: number, p: number[][]) => { let inside = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i] as [number, number], [xj, yj] = p[j] as [number, number]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } return inside; };
const out: any = {};
for (const [chart, g] of Object.entries<any>(geo).filter(([c]) => ["today-42-antique","42-bright","42-deep","42-limned","42-storybook"].includes(c))) {
  for (const W of [1612]) {
    const k = W / 1500, H = Math.ceil((W * 1157.931) / 1500);
    const f = (v: string) => raw(`/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/out/1611/dense/${chart}.${W}.${v}.png`);
    const plain = f("plain"), bg = f("bg"), mask = f("mask"), o0 = f("ob0"), o1 = f("ob1");
    const cov = (x: number, y: number) => mask[(y * W + x) * 3]! / 255;
    const obA = (x: number, y: number) => 1 - (o1[(y * W + x) * 3 + 1]! - o0[(y * W + x) * 3 + 1]!) / 255;
    const owner = new Int16Array(W * H).fill(-1); const clash: Record<string, number> = {};
    const names = g.names.map((n: any, id: number) => {
      const px = new Set<number>();
      for (const quad of n.quads) { const p = quad.map(([x, y]: number[]) => [x! * k, y! * k]); const xs = p.map((v: number[]) => v[0]!), ys = p.map((v: number[]) => v[1]!);
        for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(H - 1, Math.ceil(Math.max(...ys))); y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(W - 1, Math.ceil(Math.max(...xs))); x++) if (inPoly(x + 0.5, y + 0.5, p)) px.add(y * W + x); }
      const inked: number[] = [];
      for (const i of px) if (mask[i * 3]! > 20) { inked.push(i); if (owner[i]! >= 0 && owner[i] !== id && mask[i*3]! > 90) { const key = `${g.names[owner[i]!].t} + ${n.t}`; clash[key] = (clash[key] ?? 0) + 1; } owner[i] = id; }
      let core = inked.filter((i) => mask[i * 3]! >= 191);
      const thin = core.length < 8;
      if (thin) { const s = [...inked].sort((a, b) => mask[b * 3]! - mask[a * 3]!); core = s.slice(0, Math.max(8, s.length >> 2)); }
      const inkL = q(core.map((i) => lum(plain, i * 3)), 0.5);
      const ringOf = (lo: number, hi: number) => { const set = new Set<number>(); for (const i of inked) { const x = i % W, y = (i / W) | 0; for (let dy = -hi; dy <= hi; dy++) for (let dx = -hi; dx <= hi; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; set.add(Y * W + X); } }
        return [...set].filter((j) => { if (cov(j % W, (j / W) | 0) > 0.08) return false; const x = j % W, y = (j / W) | 0; let near = 99; for (let dy = -hi; dy <= hi; dy++) for (let dx = -hi; dx <= hi; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && cov(X, Y) > 0.3) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy))); } return near >= lo && near <= hi; }); };
      const edge = ringOf(1, 2).map((j) => cr(inkL, lum(plain, j * 3)));
      const edge1 = ringOf(1, 1).map((j) => cr(inkL, lum(plain, j * 3)));
      const far = W === 1612 ? ringOf(5, 7).map((j) => cr(inkL, lum(plain, j * 3))) : [];
      const under = core.map((i) => cr(inkL, lum(bg, i * 3)));
      const hits: Record<string, number> = {};
      let onOb = 0; const body = inked.filter((i) => mask[i * 3]! > 75);
      for (const i of body) { const x = i % W, y = (i / W) | 0; if (obA(x, y) > 0.5) { onOb++; const vx = x / k, vy = y / k; for (const o of g.obst) if (vx >= o.b[0] && vx <= o.b[2] && vy >= o.b[1] && vy <= o.b[3]) { const key = o.k + o.id; hits[key] = (hits[key] ?? 0) + 1; break; } } }
      for (const p of g.panels) { const n2 = body.filter((i) => { const vx = (i % W) / k, vy = ((i / W) | 0) / k; return vx >= p.b[0] && vx <= p.b[2] && vy >= p.b[1] && vy <= p.b[3]; }).length; const inside = n.layer === (p.k === "title panel" ? "layer-cartouche" : "layer-scalebar"); if (n2 && !inside) hits[p.k] = n2; }
      return { t: n.t, layer: n.layer, css: +(n.fs * k).toFixed(2), italic: n.italic, land: +n.land.toFixed(2), thin, edgeMed: edge.length ? +q(edge, 0.5).toFixed(2) : null, edgeP10: edge.length ? +q(edge, 0.1).toFixed(2) : null, underMed: under.length ? +q(under, 0.5).toFixed(2) : null, underP10: under.length ? +q(under, 0.1).toFixed(2) : null, edge1Med: edge1.length ? +q(edge1, 0.5).toFixed(2) : null, farMed: far.length ? +q(far, 0.5).toFixed(2) : null, ink: body.length, onOb, hits };
    });
    out[`${chart}.${W}`] = { names, clash };
  }
  console.log(chart, "done");
}
writeFileSync("/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/out/1611/dense/letters1612.json", JSON.stringify(out, null, 1));
