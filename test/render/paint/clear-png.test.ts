import { test } from "node:test";
import assert from "node:assert/strict";
import { fmix32 } from "../../../src/core/rng.ts";
import { encodeClear, type ClearPicture } from "../../../src/render/paint/clear-png.ts";
import { decodePng } from "../../../test-support/png-decode.ts";

const drawnBy = (w: number, h: number, byteAt: (x: number, y: number, channel: number) => number): ClearPicture => ({
  w,
  h,
  rgba: Uint8Array.from({ length: w * h * 4 }, (_, i) => byteAt((i >> 2) % w, Math.floor((i >> 2) / w), i & 3)),
});
const chance = (x: number, y: number, channel: number): number => fmix32(x + 71 * y + 9973 * channel) & 255;

/** A row of 54 dots packs as 217 bytes and one of 8 as 33, so 151 rows back is 32,767 and 993 rows back is 32,769: one byte each side of the 32,768 a match may reach. */
const PICTURES: ReadonlyArray<readonly [string, ClearPicture]> = [
  ["one clear dot", drawnBy(1, 1, () => 0)],
  ["one colour all over, for the longest matches", drawnBy(130, 9, (_x, _y, channel) => [212, 85, 63, 255][channel]!)],
  ["chance, which has no match and holds every byte", drawnBy(40, 40, chance)],
  ["a slope each way", drawnBy(60, 60, (x, y, channel) => (channel < 2 ? x * 4 : y * 4) & 255)],
  ["a repeat just near enough to match", drawnBy(54, 200, (x, y, channel) => chance(x, y % 151, channel))],
  ["a repeat just too far back to match", drawnBy(8, 1100, (x, y, channel) => chance(x, y % 993, channel))],
];

test("every byte that goes into a small picture comes out of it again, read by a decoder that is not ours (Issue #1641)", () => {
  for (const [name, { w, h, rgba }] of PICTURES) {
    const read = decodePng(Buffer.from(encodeClear({ w, h, rgba })));
    assert.deepEqual([read.width, read.height, read.channels], [w, h, 4], `${name}: its size or its clearness`);
    const wrong = rgba.findIndex((v, i) => v !== read.bytes[i]);
    assert.equal(wrong, -1, `${name}: byte ${wrong} went in as ${rgba[wrong]} and came out as ${read.bytes[wrong]}`);
  }
});
