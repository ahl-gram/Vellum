// Issue #1616, second sitting, A, "painterly". The solids laid into the painting itself, by the shipped painter's own canvas, noise and trees (src/render/paint/): no outline, tones from light to shade out of the sheet's own rock, a soft shadow to the east. A build would call this after the painter's trees and before its finish, which is where paintWith (picture.ts) calls it.
import { clamp01, mixRgb, type Rgb } from "../../../src/render/paint/arithmetic.ts";
import { castShadow, type Canvas } from "../../../src/render/paint/canvas.ts";
import type { PaintLook } from "../../../src/render/paint/look.ts";
import { fbm, type Noise } from "../../../src/render/paint/noise.ts";
import { drawTree } from "../../../src/render/paint/tree.ts";
import { smoothstep } from "../../../src/core/math.ts";
import { MARK_BOX, placeParts, type Kind } from "./places.ts";
import type { Mat, P2, Part } from "./solids.ts";

type Ramp = { readonly dark: Rgb; readonly mid: Rgb; readonly lit: Rgb };
/** Colours picked for the picture, then leaned toward the sheet's own rock so that a town belongs to its hills. */
const OWN: Readonly<Record<Mat, Ramp>> = {
  wall: { dark: [112, 90, 78], mid: [206, 180, 146], lit: [252, 240, 212] },
  tile: { dark: [88, 40, 34], mid: [158, 78, 55], lit: [208, 126, 92] },
  brown: { dark: [72, 50, 40], mid: [134, 96, 68], lit: [186, 146, 104] },
  slate: { dark: [46, 56, 74], mid: [92, 110, 130], lit: [160, 180, 192] },
  thatch: { dark: [84, 62, 36], mid: [164, 128, 72], lit: [230, 200, 130] },
  stone: { dark: [90, 82, 82], mid: [192, 178, 158], lit: [252, 242, 218] },
  timber: { dark: [44, 30, 22], mid: [92, 64, 42], lit: [150, 112, 74] },
  dark: { dark: [38, 28, 26], mid: [44, 33, 30], lit: [54, 42, 36] },
  earth: { dark: [74, 52, 36], mid: [122, 92, 60], lit: [168, 138, 94] },
  leaf: { dark: [42, 62, 28], mid: [84, 108, 44], lit: [136, 156, 70] },
  water: { dark: [38, 78, 88], mid: [74, 124, 132], lit: [140, 184, 186] },
  realm: { dark: [90, 40, 34], mid: [160, 70, 50], lit: [214, 120, 84] },
};
const LEAN = 0.08;
export type Tint = Rgb | null;
const rampFor = (mat: Mat, look: PaintLook, tint: Tint): Ramp => {
  if (mat === "realm" && tint) return { dark: mixRgb(tint, [20, 14, 12], 0.5), mid: mixRgb(tint, [255, 240, 214], 0.16), lit: mixRgb(tint, [255, 240, 214], 0.42) };
  const r = OWN[mat], k = mat === "dark" || mat === "realm" ? 0 : LEAN;
  return { dark: mixRgb(r.dark, look.rock.shade, k), mid: mixRgb(r.mid, look.rock.mid, k), lit: mixRgb(r.lit, look.rock.lit, k) };
};
const toneOf = (r: Ramp, t: number): Rgb => (t > 0.5 ? mixRgb(r.mid, r.lit, t * 2 - 1) : mixRgb(r.dark, r.mid, t * 2));

const within = (x: number, y: number, p: ReadonlyArray<P2>): boolean => { let inside = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i]!, b = p[j]!; if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside; } return inside; };
const away = (x: number, y: number, p: ReadonlyArray<P2>): number => { let best = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j]!, b = p[i]!, dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1, t = clamp01(((x - a.x) * dx + (y - a.y) * dy) / l), ex = a.x + dx * t - x, ey = a.y + dy * t - y; best = Math.min(best, ex * ex + ey * ey); } return Math.sqrt(best); };
const boundsOf = (pts: ReadonlyArray<P2>): { x0: number; y0: number; x1: number; y1: number } => ({ x0: Math.min(...pts.map((q) => q.x)), y0: Math.min(...pts.map((q) => q.y)), x1: Math.max(...pts.map((q) => q.x)), y1: Math.max(...pts.map((q) => q.y)) });

export type Stand = { readonly kind: Kind; readonly x: number; readonly y: number; readonly k: number; readonly tint: Tint; readonly seed: number };
/** Samples across one dot of the painting, each way. */
const SS = 3;

/** One place, painted: worked at three samples a dot over its own small patch, then laid down softened, so no edge is harder than the painter's own. */
export function paintPlace(canvas: Canvas, look: PaintLook, n: Noise, stand: Stand): void {
  const { kind, x, y, k, tint, seed } = stand, { w: W, h: H, scale: s } = canvas.raster;
  const box = MARK_BOX[kind], pad = 3;
  const px0 = Math.max(0, Math.floor((x + (box.x - pad) * k) * s)), py0 = Math.max(0, Math.floor((y + (box.y - pad) * k) * s));
  const px1 = Math.min(W - 1, Math.ceil((x + (box.x + box.w + pad) * k) * s)), py1 = Math.min(H - 1, Math.ceil((y + (box.y + box.h + pad) * k) * s));
  const w = (px1 - px0 + 1) * SS, h = (py1 - py0 + 1) * SS;
  if (w <= 0 || h <= 0) return;
  const r = new Float32Array(w * h), g = new Float32Array(w * h), b = new Float32Array(w * h), a = new Float32Array(w * h);
  const step = 1 / (s * SS * k), ux = (px0 / s - x) / k, uy = (py0 / s - y) / k;
  const X = (i: number): number => ux + (i + 0.5) * step, Y = (j: number): number => uy + (j + 0.5) * step;
  /** What stands together shares one shade. A hamlet's cottages and a farm's barn stand each in their own, or on a small sheet the shade would join them and they would read as one shape. */
  const apart = kind === "hamlet" || kind === "farmstead", clumps = apart ? placeParts(kind, k).filter((p) => !p.crown && p.faces.some((f) => f.mat === "wall")).map((p) => { const q = boundsOf(p.hull); return { x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 }; }) : [box];
  const earth = rampFor("earth", look, null);
  for (const c of clumps) {
    const low = c.y + c.h, mid = c.x + c.w / 2;
    /** The ground a place has trodden bare, and the shade it throws east. */
    if (!apart && kind !== "ruin") for (let py = py0; py <= py1; py++) for (let px = px0; px <= px1; px++) {
      const u = ((px / s - x) / k - mid) / (c.w * 0.56), v = ((py / s - y) / k - (low - c.w * 0.13)) / (c.w * 0.21), d = Math.sqrt(u * u + v * v) + 0.22 * n(px / s / (2.6 * k) + seed, py / s / (2.6 * k));
      if (d < 1) canvas.lay(px + py * W, toneOf(earth, 0.56 + 0.2 * n(px / s / k + seed, py / s / k * 1.7)), 0.5 * smoothstep(1, 0.55, d));
    }
    /** A breath of shade all round, stronger where the place is small, so that it stands off paint, road and coast alike. */
    const wide = apart ? 0.9 : 2.4, tall = apart ? 0.8 : 2.2;
    castShadow(canvas, { x: x + mid * k, y: y + (c.y + c.h * 0.52) * k, rx: (c.w * 0.5 + wide) * k, ry: (c.h * 0.5 + tall) * k }, look.dusk, 0.62 / Math.sqrt(k));
    castShadow(canvas, { x: x + (mid + c.w * 0.13) * k, y: y + (low - c.w * 0.07) * k, rx: c.w * 0.58 * k, ry: c.w * 0.17 * k }, look.dusk, 0.62);
  }

  const cells = (pts: ReadonlyArray<P2>, grow: number, each: (i: number, j: number, cx: number, cy: number) => void): void => {
    const q = boundsOf(pts);
    const i0 = Math.max(0, Math.floor((q.x0 - grow - ux) / step)), i1 = Math.min(w - 1, Math.ceil((q.x1 + grow - ux) / step)), j0 = Math.max(0, Math.floor((q.y0 - grow - uy) / step)), j1 = Math.min(h - 1, Math.ceil((q.y1 + grow - uy) / step));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) each(i, j, X(i), Y(j));
  };
  /** Light and shade are set further apart where a place is small, or they would melt together. */
  const keen = 1 + 0.45 / k;
  const freq = Math.min(2.2, 0.36 * s * k), wob = 0.1 / Math.sqrt(k), soft = 0.75;

  const layPart = (part: Part, id: number): void => {
    if (part.crown) {
      const { x: cx, y: cy, r: cr } = part.crown;
      flush();
      drawTree(canvas, look, n, { kind: "tree", x: x + cx * k, y: y + cy * k, r: cr * k, form: "round", tone: -0.12 + 0.05 * ((id % 3) - 1), seed: seed + id * 7.3 });
      return;
    }
    /** What stands behind falls a little into shade beside a nearer wall: that, and no line, is what parts one house from the next. */
    cells(part.hull, soft, (i, j, cx, cy) => { const o = i + j * w; if (a[o]! <= 0) return; const d = within(cx, cy, part.hull) ? 0 : away(cx, cy, part.hull); if (d < soft) { const q = 0.42 * (1 - d / soft), [dr, dg, db] = look.dusk; r[o] = r[o]! * (1 - q) + dr * q; g[o] = g[o]! * (1 - q) + dg * q; b[o] = b[o]! * (1 - q) + db * q; } });
    for (const f of part.faces) {
      const ramp = rampFor(f.mat, look, tint), q = boundsOf(f.poly), tall = Math.max(0.2, q.y1 - q.y0), isRoof = f.mat === "tile" || f.mat === "brown" || f.mat === "slate" || f.mat === "thatch";
      cells(f.poly, 0.3, (i, j, cx, cy) => {
        const wx = cx + wob * n(cx * 1.4 + seed + id, cy * 1.4), wy = cy + wob * n(cx * 1.4 + 31.7, cy * 1.4 + seed + id);
        if (!within(wx, wy, f.poly)) return;
        const v = (cy - q.y0) / tall, along = cx * f.run.x + cy * f.run.y, across = cx * f.run.y - cy * f.run.x;
        /** Slate, tile and straw are laid in strokes down the roof; stone and plaster are dabbed. */
        const stroke = isRoof ? fbm(n, across * freq + seed * 3 + id * 5.1, along * freq * 0.38 + id, 2) : 1.25 * fbm(n, across * freq * 0.5 + seed * 3 + id * 5.1, along * freq * 0.62 + id, 2);
        const t = f.flat ? f.light : 0.5 + (f.light - 0.5) * keen + part.tone + 0.15 * stroke + (isRoof ? 0.1 - 0.2 * v : 0.08 - 0.12 * (1 - v));
        const c = toneOf(ramp, clamp01(t)), o = i + j * w;
        r[o] = c[0]; g[o] = c[1]; b[o] = c[2]; a[o] = 1;
      });
    }
  };
  /** Laid down with a tent a little over a dot wide, so a wall's edge is as soft as a crag's and no softer. */
  const reach = 2, weight = [0, 0.3, 1, 1, 1, 0.3, 0];
  function flush(): void {
    for (let py = py0; py <= py1; py++) for (let px = px0; px <= px1; px++) {
      let sr = 0, sg = 0, sb = 0, sa = 0, sw = 0;
      const ci = (px - px0) * SS + 1, cj = (py - py0) * SS + 1;
      for (let dj = -reach; dj <= reach; dj++) for (let di = -reach; di <= reach; di++) {
        const i = ci + di, j = cj + dj, q = weight[di + 3]! * weight[dj + 3]!;
        sw += q;
        if (i < 0 || j < 0 || i >= w || j >= h) continue;
        const o = i + j * w, m = a[o]! * q;
        sr += r[o]! * m; sg += g[o]! * m; sb += b[o]! * m; sa += m;
      }
      if (sa > 0) canvas.lay(px + py * W, [sr / sa, sg / sa, sb / sa], sa / sw);
    }
    a.fill(0);
  }
  placeParts(kind, k).forEach(layPart);
  flush();
}
