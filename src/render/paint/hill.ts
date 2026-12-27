import { smoothstep } from "../../core/math.ts";
import { clamp01, mixRgb, type Rgb } from "./arithmetic.ts";
import { castShadow, type Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import { fbm, type Noise } from "./noise.ts";
import type { Hill } from "./seat.ts";

export const drawHill = (canvas: Canvas, look: PaintLook, n: Noise, hill: Hill, ground: Rgb): void => {
  const { w, h, scale: s } = canvas.raster;
  const { x, y, hw, hh, seed } = hill;
  castShadow(canvas, { x: x + hw * 0.4, y: y - hh * 0.05, rx: hw * 1.05, ry: hh * 0.5 }, look.dusk, 0.3);
  const x0 = Math.max(0, Math.floor((x - hw) * s)),
    x1 = Math.min(w - 1, Math.ceil((x + hw) * s));
  const y0 = Math.max(0, Math.floor((y - hh * 1.1) * s)),
    y1 = Math.min(h - 1, Math.ceil(y * s));
  const shade = mixRgb(ground, look.dusk, 0.5);
  const sunny = mixRgb(ground, look.sun, 0.42);
  for (let px = x0; px <= x1; px++) {
    const u = (px / s - x) / hw;
    const crest = (1 - u * u) * (0.92 + 0.16 * n(u * 2.2 + seed, seed));
    for (let py = y0; py <= y1; py++) {
      const v = (y - py / s) / hh;
      const inside = (crest - v) * hh * s;
      const cov = clamp01(inside + 0.5);
      if (cov <= 0) continue;
      const down = clamp01(1 - v / Math.max(0.05, crest));
      const tone = clamp01(
        0.78 - 0.55 * (u * 0.62 + 0.38) - 0.36 * down + 0.16 * fbm(n, px / s / 4 + seed, py / s / 3, 2),
      );
      const colour = mixRgb(shade, sunny, clamp01(tone * 1.5));
      const line = smoothstep(1.3 * s, 0.2, inside) * 0.4;
      canvas.lay(px + py * w, mixRgb(colour, look.rock.ink, line), cov * smoothstep(0, 0.5, v + 0.12) * 0.92);
    }
  }
};
