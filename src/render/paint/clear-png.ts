import { zlibOf } from "./deflate.ts";

/** Eight bits each of red, green, blue and clearness a dot, the colour not dimmed by the clearness. */
export type ClearPicture = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };

const SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const IHDR = [73, 72, 68, 82];
const IDAT = [73, 68, 65, 84];
const IEND = [73, 69, 78, 68];
const EIGHT_BITS_WITH_CLEARNESS = [8, 6, 0, 0, 0];
const CHANNELS = 4;

const CRC = Int32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});

const crcOf = (bytes: ReadonlyArray<number>): number => {
  let c = -1;
  for (const v of bytes) c = CRC[(c ^ v) & 255]! ^ (c >>> 8);
  return ~c;
};

const four = (v: number): number[] => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];

export const chunk = (name: ReadonlyArray<number>, data: ArrayLike<number>): number[] => {
  const body = [...name, ...Array.from(data)];
  return [...four(data.length), ...body, ...four(crcOf(body))];
};

type Filter = { readonly id: number; readonly from: (i: number, x: number, y: number) => number };

const rowsOf = ({ w, h, rgba }: ClearPicture): Uint8Array => {
  const row = w * CHANNELS;
  const filters: ReadonlyArray<Filter> = [
    { id: 0, from: () => 0 },
    { id: 1, from: (i, x) => (x < CHANNELS ? 0 : rgba[i - CHANNELS]!) },
    { id: 2, from: (i, _x, y) => (y === 0 ? 0 : rgba[i - row]!) },
  ];
  const out = new Uint8Array(h * (row + 1));
  for (let y = 0; y < h; y++) {
    const tried = filters.map(({ id, from }) => {
      const line = Uint8Array.from({ length: row }, (_, x) => rgba[y * row + x]! - from(y * row + x, x, y));
      return { id, line, weight: line.reduce((sum, v) => sum + Math.min(v, 256 - v), 0) };
    });
    const best = tried.reduce((a, b) => (b.weight < a.weight ? b : a));
    out[y * (row + 1)] = best.id;
    out.set(best.line, y * (row + 1) + 1);
  }
  return out;
};

/** A PNG with a clear ground. Its rows take the lightest of three filters: with the format's other two as well, a map's marks came out no lighter (2026-12-31, all eight marks at both views). */
export const encodeClear = (picture: ClearPicture): Uint8Array =>
  Uint8Array.from([
    ...SIGNATURE,
    ...chunk(IHDR, [...four(picture.w), ...four(picture.h), ...EIGHT_BITS_WITH_CLEARNESS]),
    ...chunk(IDAT, zlibOf(rowsOf(picture))),
    ...chunk(IEND, []),
  ]);
