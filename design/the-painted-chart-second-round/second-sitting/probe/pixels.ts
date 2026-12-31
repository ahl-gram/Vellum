// Issue #1616: reads back a PNG the shooter wrote, eight bits a channel, three channels or four.
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
export type Pixels = { readonly w: number; readonly h: number; readonly at: (x: number, y: number) => [r: number, g: number, b: number] };
export function pixels(file: string): Pixels {
  const f = readFileSync(file), w = f.readUInt32BE(16), h = f.readUInt32BE(20), n = f[25] === 6 ? 4 : 3, parts: Buffer[] = []; let o = 8;
  while (o < f.length) { const len = f.readUInt32BE(o), type = f.toString("latin1", o + 4, o + 8); if (type === "IDAT") parts.push(f.subarray(o + 8, o + 8 + len)); o += 12 + len; }
  const raw = inflateSync(Buffer.concat(parts)), row = w * n, out = new Uint8Array(row * h);
  for (let y = 0; y < h; y++) { const t = raw[y * (row + 1)]!; for (let i = 0; i < row; i++) { const v = raw[y * (row + 1) + 1 + i]!, a = i >= n ? out[y * row + i - n]! : 0, b = y ? out[(y - 1) * row + i]! : 0, c = i >= n && y ? out[(y - 1) * row + i - n]! : 0, p = a + b - c, q = Math.abs(p - a) <= Math.abs(p - b) && Math.abs(p - a) <= Math.abs(p - c) ? a : Math.abs(p - b) <= Math.abs(p - c) ? b : c; out[y * row + i] = (v + [0, a, b, (a + b) >> 1, q][t]!) & 255; } }
  return { w, h, at: (x, y) => { const i = y * row + x * n; return [out[i]!, out[i + 1]!, out[i + 2]!]; } };
}
