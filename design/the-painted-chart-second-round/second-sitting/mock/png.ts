// Issue #1616. A small PNG writer for the mock's own pictures: marks on a clear ground for the key, and rasters shown dot for dot. Nothing here would ship.
import { deflateSync } from "node:zlib";
const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b: Buffer): number => { let c = 0xffffffff; for (const v of b) c = TABLE[(c ^ v) & 255]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type: string, data: Buffer): Buffer => { const body = Buffer.concat([Buffer.from(type, "latin1"), data]), out = Buffer.alloc(body.length + 8); out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4); return out; };
export function png(w: number, h: number, channels: 3 | 4, data: Uint8Array): Buffer {
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = channels === 4 ? 6 : 2;
  const rows = Buffer.alloc(h * (w * channels + 1));
  for (let y = 0; y < h; y++) rows.set(data.subarray(y * w * channels, (y + 1) * w * channels), y * (w * channels + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(rows, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
export const pngUri = (w: number, h: number, channels: 3 | 4, data: Uint8Array): string => `data:image/png;base64,${png(w, h, channels, data).toString("base64")}`;
