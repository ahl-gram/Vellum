import { ZIGZAG, codesOf, type JpegTables } from "./jpeg-tables.ts";
import type { JpegWriter } from "./jpeg-writer.ts";
import type { Painting } from "./paint.ts";

// Half of cos(k * pi / 16) for k = 1 to 7, written out because no exact function gives them.
const C1 = 0.4903926402016152;
const C2 = 0.46193976625564337;
const C3 = 0.4157348061512726;
const C4 = 0.3535533905932738;
const C5 = 0.2777851165098011;
const C6 = 0.19134171618254492;
const C7 = 0.09754516100806412;

const END_OF_BLOCK = 0x00;
const SIXTEEN_ZEROS = 0xf0;

const sizeOf = (v: number): number => 32 - Math.clz32(Math.abs(v));

export type Channel = {
  readonly weights: readonly [number, number, number];
  readonly middle: number;
  readonly tables: JpegTables;
};

export const blockWriter = (
  { rgb, w, h }: Painting,
  { weights: [red, green, blue], middle, tables }: Channel,
  out: JpegWriter,
): ((x0: number, y0: number) => void) => {
  const block = new Float64Array(64);
  const levels = new Int32Array(64);
  const { divisors } = tables;
  const dc = codesOf(tables.dc);
  const ac = codesOf(tables.ac);
  let before = 0;

  const load = (x0: number, y0: number): void => {
    for (let at = 0; at < 64; at++) {
      const i = (Math.min(h - 1, y0 + (at >> 3)) * w + Math.min(w - 1, x0 + (at & 7))) * 3;
      block[at] = red * rgb[i]! + green * rgb[i + 1]! + blue * rgb[i + 2]! - middle;
    }
  };

  const transform = (at: number, step: number): void => {
    const a = block[at]!,
      b = block[at + step]!,
      c = block[at + 2 * step]!,
      d = block[at + 3 * step]!,
      e = block[at + 4 * step]!,
      f = block[at + 5 * step]!,
      g = block[at + 6 * step]!,
      k = block[at + 7 * step]!;
    const outer = a + k + (d + e),
      inner = b + g + (c + f),
      p = a + k - (d + e),
      q = b + g - (c + f);
    const r = a - k,
      s = b - g,
      t = c - f,
      u = d - e;
    block[at] = C4 * (outer + inner);
    block[at + step] = C1 * r + C3 * s + C5 * t + C7 * u;
    block[at + 2 * step] = C2 * p + C6 * q;
    block[at + 3 * step] = C3 * r - C7 * s - C1 * t - C5 * u;
    block[at + 4 * step] = C4 * (outer - inner);
    block[at + 5 * step] = C5 * r - C1 * s + C7 * t + C3 * u;
    block[at + 6 * step] = C6 * p - C2 * q;
    block[at + 7 * step] = C7 * r - C5 * s + C3 * t - C1 * u;
  };

  const signed = (v: number, size: number): void => out.bits(v < 0 ? v + (1 << size) - 1 : v, size);

  const writeFirst = (level: number): void => {
    const change = level - before;
    const size = sizeOf(change);
    out.bits(dc.code[size]!, dc.length[size]!);
    signed(change, size);
    before = level;
  };

  const writeRest = (): void => {
    let zeros = 0;
    for (let i = 1; i < 64; i++) {
      const level = levels[i]!;
      if (level === 0) {
        zeros++;
        continue;
      }
      for (; zeros > 15; zeros -= 16) out.bits(ac.code[SIXTEEN_ZEROS]!, ac.length[SIXTEEN_ZEROS]!);
      const size = sizeOf(level);
      const symbol = (zeros << 4) | size;
      out.bits(ac.code[symbol]!, ac.length[symbol]!);
      signed(level, size);
      zeros = 0;
    }
    if (zeros > 0) out.bits(ac.code[END_OF_BLOCK]!, ac.length[END_OF_BLOCK]!);
  };

  return (x0, y0) => {
    load(x0, y0);
    for (let row = 0; row < 64; row += 8) transform(row, 1);
    for (let column = 0; column < 8; column++) transform(column, 8);
    for (let i = 0; i < 64; i++) levels[i] = Math.round(block[ZIGZAG[i]!]! / divisors[ZIGZAG[i]!]!);
    writeFirst(levels[0]!);
    writeRest();
  };
};
