import { smoothstep } from "../../core/math.ts";
import type { Rng } from "../../core/rng.ts";
import { GLYPH_HILL_REL, GLYPH_MTN_REL } from "../layers/glyphs.ts";
import { clamp01, roundTo } from "./arithmetic.ts";
import type { Planes } from "./planes.ts";
import type { PaintReading } from "./reading.ts";
import type { Hill, Peak } from "./seat.ts";
import { pixelAt } from "./view.ts";

type Candidate = { readonly x: number; readonly y: number; readonly e: number; readonly k: number };

const polarOf = ({ warmth, shore, relief }: Planes): number => {
  let lowT = 0,
    lowN = 0;
  for (let i = 0; i < warmth.length; i += 97)
    if (shore[i]! < 0 && relief[i]! < 0.2) {
      lowT += warmth[i]!;
      lowN++;
    }
  return smoothstep(0.36, 0.16, roundTo(lowN ? lowT / lowN : 0.5, 1e4));
};

const candidates = ({ sheet }: PaintReading, planes: Planes, rng: Rng): ReadonlyArray<Candidate> => {
  const { gridW, gridH, margin, cell, widthPx, heightPx } = sheet;
  const prng = rng.fork("peaks");
  const stride = Math.max(1, Math.floor(planes.raster.zoom));
  const found: Candidate[] = [];
  for (let gy = 1; gy < gridH - 1; gy += stride) {
    for (let gx = 1; gx < gridW - 1; gx += stride) {
      const x = margin + (gx + prng.range(-0.5, 0.5) * stride) * cell,
        y = margin + (gy + prng.range(-0.5, 0.5) * stride) * cell;
      const roll = prng.next();
      if (!(x > margin + 2 && y > margin + 2 && x < widthPx - margin - 2 && y < heightPx - margin - 2)) continue;
      const e = planes.relief[pixelAt(planes.raster, x, y)]!;
      if (e < GLYPH_HILL_REL) continue;
      found.push({ x, y, e, k: roundTo(e + roll * 0.12, 1e4) });
    }
  }
  return found.toSorted((a, b) => b.k - a.k || a.y - b.y || a.x - b.x);
};

const seatPeaks = (
  reading: PaintReading,
  planes: Planes,
  rng: Rng,
  cands: ReadonlyArray<Candidate>,
): ReadonlyArray<Peak> => {
  const { sheet, towns } = reading;
  const { shore, rivers, warmth, raster } = planes;
  const { zoom } = raster;
  const at = (x: number, y: number): number => pixelAt(raster, x, y);
  const polar = polarOf(planes);
  const mass = zoom > 1 ? 1.45 : 1;
  const srng = rng.fork("peak-size");
  const peaks: Peak[] = [];
  for (const c of cands) {
    if (c.e < GLYPH_MTN_REL) continue;
    const lift = clamp01((c.e - GLYPH_MTN_REL) / (1 - GLYPH_MTN_REL));
    const big = srng.next();
    const hh = (15 + 38 * lift + 20 * big * big * big) * mass * zoom * (sheet.widthPx / 1500);
    const hw = hh * (zoom > 1 ? 0.76 + 0.34 * srng.next() : 0.6 + 0.24 * srng.next());
    const snowRoll = srng.range(-0.08, 0.08),
      leanRoll = srng.range(-0.2, 0.16),
      seedRoll = srng.next() * 200;
    if (peaks.some((q) => Math.abs(q.x - c.x) < (q.hw + hw) * 0.56 && Math.abs(q.y - c.y) < (q.hh + hh) * 0.2))
      continue;
    if (
      towns.some(
        ([tx, ty]) => tx > c.x - hw * 0.8 && tx < c.x + hw * 0.8 && ty > c.y - hh * 0.75 && ty < c.y + 4 * zoom,
      )
    )
      continue;
    if (shore[at(c.x - hw * 0.7, c.y)]! > -1 || shore[at(c.x + hw * 0.7, c.y)]! > -1) continue;
    if (rivers[at(c.x, c.y - hh * 0.25)]! < 1.5 * zoom && lift < 0.5) continue;
    const t = warmth[at(c.x, c.y)]!;
    const snow = Math.max(
      0.12,
      0.5 -
        0.62 * clamp01(lift * 1.15) +
        (t - 0.05) * 1.5 +
        snowRoll * 1.4 -
        0.3 * polar +
        (zoom > 1 ? 0.1 + 0.24 * (1 - polar) : 0),
    );
    peaks.push({ kind: "peak", x: c.x, y: c.y, hw, hh, seed: seedRoll, snow, lean: leanRoll });
  }
  return peaks;
};

const seatHills = (
  { towns }: PaintReading,
  { shore, rivers, raster }: Planes,
  rng: Rng,
  cands: ReadonlyArray<Candidate>,
  peaks: ReadonlyArray<Peak>,
): ReadonlyArray<Hill> => {
  const { zoom } = raster;
  const at = (x: number, y: number): number => pixelAt(raster, x, y);
  const hrng = rng.fork("hills");
  const hills: Hill[] = [];
  for (const c of cands) {
    if (c.e >= GLYPH_MTN_REL) continue;
    const hw = hrng.range(6, 11) * zoom,
      hh = hw * hrng.range(0.5, 0.68),
      seed = hrng.next() * 200;
    if (hills.some((q) => Math.abs(q.x - c.x) < 13 * zoom && Math.abs(q.y - c.y) < 6 * zoom)) continue;
    if (peaks.some((q) => Math.abs(q.x - c.x) < q.hw * 0.9 && c.y > q.y - q.hh * 0.6 && c.y < q.y + 3 * zoom)) continue;
    if (towns.some(([tx, ty]) => Math.abs(tx - c.x) < hw && Math.abs(ty - c.y) < 7 * zoom)) continue;
    if (shore[at(c.x, c.y)]! > -hw * 0.6 || rivers[at(c.x, c.y - hh * 0.4)]! < 2 * zoom) continue;
    hills.push({ kind: "hill", x: c.x, y: c.y, hw, hh, seed });
  }
  return hills;
};

export const seatHeights = (reading: PaintReading, planes: Planes, rng: Rng): ReadonlyArray<Peak | Hill> => {
  const cands = candidates(reading, planes, rng);
  const peaks = seatPeaks(reading, planes, rng, cands);
  return [...peaks, ...seatHills(reading, planes, rng, cands, peaks)];
};
