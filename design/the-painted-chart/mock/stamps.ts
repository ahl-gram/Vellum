// Issue #1611 spike. The painted things that stand on the ground, drawn pixel by pixel so a wood of ten thousand crowns adds nothing to the sheet.
import { clamp01, fbm, mix, ridged, smooth, type Noise, type Rgb } from "./exact.ts";
import type { Crown, Look } from "./looks.ts";

export type Canvas = { readonly w: number; readonly h: number; readonly scale: number; readonly r: Float32Array; readonly g: Float32Array; readonly b: Float32Array };

function lay(c: Canvas, i: number, r: number, g: number, b: number, a: number): void {
  c.r[i] = c.r[i]! + (r - c.r[i]!) * a;
  c.g[i] = c.g[i]! + (g - c.g[i]!) * a;
  c.b[i] = c.b[i]! + (b - c.b[i]!) * a;
}

/** A soft dark pool thrown to the lower right, the light standing at the upper left. */
function castShadow(c: Canvas, x: number, y: number, rx: number, ry: number, ink: Rgb, k: number): void {
  const s = c.scale;
  const x0 = Math.max(0, Math.floor((x - rx) * s)), x1 = Math.min(c.w - 1, Math.ceil((x + rx) * s));
  const y0 = Math.max(0, Math.floor((y - ry) * s)), y1 = Math.min(c.h - 1, Math.ceil((y + ry) * s));
  for (let py = y0; py <= y1; py++) {
    const v = (py / s - y) / ry;
    for (let px = x0; px <= x1; px++) {
      const u = (px / s - x) / rx;
      const d = u * u + v * v;
      if (d < 1) lay(c, px + py * c.w, ink[0], ink[1], ink[2], k * (1 - d) * (1 - d));
    }
  }
}

export type Peak = { readonly kind: "peak"; readonly x: number; readonly y: number; readonly hw: number; readonly hh: number; readonly seed: number; readonly snow: number; readonly lean: number };
export type Hill = { readonly kind: "hill"; readonly x: number; readonly y: number; readonly hw: number; readonly hh: number; readonly seed: number; readonly tint: Rgb };
export type Tree = { readonly kind: "tree"; readonly x: number; readonly y: number; readonly r: number; readonly form: "round" | "pine" | "palm"; readonly tone: number; readonly seed: number };
export type Stamp = Peak | Hill | Tree;

/** One mountain: a lit face, a shadow face, a wandering crest between them, gullies raying from the summit, and snow that keeps to the heights and the gullies. */
export function drawPeak(c: Canvas, look: Look, n: Noise, p: Peak): void {
  const s = c.scale;
  const { x, y, hw, hh, seed, snow, lean } = p;
  castShadow(c, x + hw * 0.55, y - hh * 0.02, hw * 1.15, hh * 0.3, look.dusk, 0.5);
  const { rock, snow: ice } = look;
  const x0 = Math.max(0, Math.floor((x - hw * 1.25) * s)), x1 = Math.min(c.w - 1, Math.ceil((x + hw * 1.25) * s));
  const y0 = Math.max(0, Math.floor((y - hh - 2) * s)), y1 = Math.min(c.h - 1, Math.ceil((y + hh * 0.12) * s));
  const fine = Math.min(3, 1 + hw / 22);
  const folds = hw < 16 ? 0 : Math.min(5, 1.6 + hw / 26);
  for (let py = y0; py <= y1; py++) {
    const v = (y - py / s) / hh;
    const t = Math.max(0, 1 - v);
    const slope = 0.6 * t + 0.4 * t * t;
    const jag = 0.16 * t * (1.05 - t * 0.5);
    const uL = lean - slope * (1 + lean) + n(v * 5.3 * fine + seed, seed * 0.37) * jag;
    const uR = lean + slope * (1 - lean) + n(v * 4.7 * fine + seed * 1.7, seed * 0.91) * jag;
    const zig = n(v * 4.1 * Math.min(fine, 1.7) + seed * 2.3, 7.7) * 0.34 + n(v * 9.7 * fine + seed, 3.1) * 0.12 * (1 - 0.75 * t);
    const uS = lean + t * (0.2 + zig);
    const foot = smooth(-0.1, 0.24, v + 0.16 * n(px0(x, hw, v) + seed, v * 3));
    for (let px = x0; px <= x1; px++) {
      const u = (px / s - x) / hw;
      const dl = (u - uL) * hw * s;
      const dr = (uR - u) * hw * s;
      const top = v > 1 ? 0 : 1;
      const edge = Math.min(dl, dr) * 0.86;
      const cov = clamp01(edge + 0.5) * top;
      if (cov <= 0) continue;
      const west = u < uS;
      const f = west ? (uS - u) / Math.max(0.02, uS - uL) : (u - uS) / Math.max(0.02, uR - uS);
      const streak = ridged(n, f * 2.6 * fine + seed * 3.1 + (west ? 0 : 40), v * 1.9 + seed, 2);
      const grit = fbm(n, px / s / 2.6 + seed, py / s / 2.6, 2);
      const spur = smooth(0.62, 0.92, streak);
      let fold = 0;
      let tone = west ? 0.86 - 0.42 * spur - 0.16 * f + 0.1 * (1 - t) : 0.2 + 0.34 * spur * (1 - f * 0.5) + 0.07 * (1 - t);
      tone += grit * 0.13;
      if (folds > 0) {
        const a = (u - lean) / Math.max(0.04, slope);
        const q = a * folds * 1.15 + 0.62 * n(v * 2.1 + seed * 1.3, a * 1.7 + 4.4) + 0.16 * n(v * 8.3 + seed, a * 6) + 0.37;
        const cell = q - Math.floor(q);
        const depth = smooth(0.04, 0.42, 1 - v) * smooth(0.02, 0.2, f) * smooth(-0.55, 0.15, n(a * 2.3 + seed, v * 1.7 + 6));
        const lit = smooth(0.5, 0.42, cell) - 0.5;
        tone += depth * (west ? 0.36 * lit - 0.06 : 0.3 * lit + 0.02);
        fold = depth * smooth(0.075, 0.0, Math.abs(cell - 0.46)) * (0.25 + 0.65 * smooth(-0.2, 0.4, grit));
      }
      const ridge = Math.abs(u - uS) * hw;
      if (west) tone += 0.16 * smooth(2.4, 0.2, ridge);
      tone = clamp01(tone);
      let r: number, g: number, b: number;
      if (tone > 0.5) {
        const k = (tone - 0.5) * 2;
        r = mix(rock.mid[0], rock.lit[0], k); g = mix(rock.mid[1], rock.lit[1], k); b = mix(rock.mid[2], rock.lit[2], k);
      } else {
        const k = tone * 2;
        r = mix(rock.shade[0], rock.mid[0], k); g = mix(rock.shade[1], rock.mid[1], k); b = mix(rock.shade[2], rock.mid[2], k);
      }
      if (snow < 1) {
        const reach = v - snow - 0.22 * n(u * 3.6 * fine + seed, v * 2.2 + 9) - 0.1 * n(u * 9.5 * fine + seed, v * 3 + 4) + 0.1 * (spur - 0.4);
        const cover = smooth(-0.03, 0.05, reach);
        if (cover > 0) {
          const k = folds > 0 ? clamp01((tone - 0.5) * 1.5 + (west ? 0.62 : 0.42)) : west ? 1 - 0.42 * spur : 0.1 + 0.3 * spur;
          r = mix(r, mix(ice.shade[0], ice.lit[0], k), cover);
          g = mix(g, mix(ice.shade[1], ice.lit[1], k), cover);
          b = mix(b, mix(ice.shade[2], ice.lit[2], k), cover);
        }
      }
      const line = smooth(1.5 * s, 0.2, edge) * (west ? 0.5 : 0.8) * (0.3 + 0.7 * clamp01(v * 1.4));
      const crest = west ? 0 : smooth(1.1, 0.1, ridge) * 0.45 * clamp01(v * 1.5);
      const ink = Math.max(line, crest, fold * 0.55);
      r = mix(r, rock.ink[0], ink); g = mix(g, rock.ink[1], ink); b = mix(b, rock.ink[2], ink);
      lay(c, px + py * c.w, r, g, b, cov * foot);
    }
  }
}

const px0 = (x: number, hw: number, v: number): number => x / hw + v;

export function drawHill(c: Canvas, look: Look, n: Noise, p: Hill): void {
  const s = c.scale;
  const { x, y, hw, hh, seed, tint } = p;
  castShadow(c, x + hw * 0.4, y - hh * 0.05, hw * 1.05, hh * 0.5, look.dusk, 0.3);
  const x0 = Math.max(0, Math.floor((x - hw) * s)), x1 = Math.min(c.w - 1, Math.ceil((x + hw) * s));
  const y0 = Math.max(0, Math.floor((y - hh * 1.1) * s)), y1 = Math.min(c.h - 1, Math.ceil(y * s));
  for (let px = x0; px <= x1; px++) {
    const u = (px / s - x) / hw;
    const crest = (1 - u * u) * (0.92 + 0.16 * n(u * 2.2 + seed, seed));
    for (let py = y0; py <= y1; py++) {
      const v = (y - py / s) / hh;
      const inside = (crest - v) * hh * s;
      const cov = clamp01(inside + 0.5);
      if (cov <= 0) continue;
      const down = clamp01(1 - v / Math.max(0.05, crest));
      const tone = clamp01(0.78 - 0.55 * (u * 0.62 + 0.38) - 0.36 * down + 0.16 * fbm(n, px / s / 4 + seed, py / s / 3, 2));
      const lit = clamp01(tone * 1.5);
      let r = mix(mix(tint[0], look.dusk[0], 0.5), mix(tint[0], look.sun[0], 0.42), lit);
      let g = mix(mix(tint[1], look.dusk[1], 0.5), mix(tint[1], look.sun[1], 0.42), lit);
      let b = mix(mix(tint[2], look.dusk[2], 0.5), mix(tint[2], look.sun[2], 0.42), lit);
      const line = smooth(1.3 * s, 0.2, inside) * 0.4;
      r = mix(r, look.rock.ink[0], line); g = mix(g, look.rock.ink[1], line); b = mix(b, look.rock.ink[2], line);
      lay(c, px + py * c.w, r, g, b, cov * smooth(0, 0.5, v + 0.12) * 0.92);
    }
  }
}

function crownTone(crown: Crown, k: number, tone: number): Rgb {
  const t = clamp01(k + tone);
  return t > 0.5
    ? [mix(crown.mid[0], crown.lit[0], t * 2 - 1), mix(crown.mid[1], crown.lit[1], t * 2 - 1), mix(crown.mid[2], crown.lit[2], t * 2 - 1)]
    : [mix(crown.dark[0], crown.mid[0], t * 2), mix(crown.dark[1], crown.mid[1], t * 2), mix(crown.dark[2], crown.mid[2], t * 2)];
}

export function drawTree(c: Canvas, look: Look, n: Noise, p: Tree): void {
  const s = c.scale;
  const { x, y, r: rad, form, tone, seed } = p;
  castShadow(c, x + rad * 0.55, y + rad * 0.1, rad * 1.35, rad * 0.75, look.wood.under, 0.62);
  const crown = look.wood[form];
  const up = form === "pine" ? 2.5 : 1.75;
  const x0 = Math.max(0, Math.floor((x - rad * 1.2) * s)), x1 = Math.min(c.w - 1, Math.ceil((x + rad * 1.2) * s));
  const y0 = Math.max(0, Math.floor((y - rad * up - 1) * s)), y1 = Math.min(c.h - 1, Math.ceil((y + rad * 0.2) * s));
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      const u = (px / s - x) / rad;
      let cov: number;
      let k: number;
      if (form === "pine") {
        const v = (y - py / s) / (rad * up);
        if (v < 0 || v > 1) continue;
        const tier = v * 3.2;
        const saw = tier - Math.floor(tier);
        const half = (1 - v) * 0.92 + 0.16 * (1 - saw) * (1 - v);
        const d = (half - Math.abs(u)) * rad * s;
        cov = clamp01(d + 0.5);
        k = 0.56 - u * 0.62 + 0.18 * v - 0.2 * saw;
      } else {
        const v = (py / s - (y - rad * 0.82)) / (rad * 0.9);
        const wob = 1 + 0.2 * n(u * 1.6 + seed, v * 1.6 + seed);
        const d2 = Math.sqrt(u * u + v * v);
        cov = clamp01((wob - d2) * rad * s * 0.9 + 0.5);
        k = 0.52 - 0.36 * u - 0.46 * v + 0.2 * n(u * 2.4 + seed, v * 2.4);
      }
      if (cov <= 0) continue;
      const [r, g, b] = crownTone(crown, k, tone);
      lay(c, px + py * c.w, r, g, b, cov);
    }
  }
}

export function drawStamp(c: Canvas, look: Look, n: Noise, p: Stamp): void {
  if (p.kind === "peak") drawPeak(c, look, n, p);
  else if (p.kind === "hill") drawHill(c, look, n, p);
  else drawTree(c, look, n, p);
}
