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

/** A row of 64 dots packs as 257 bytes, so 127 rows back is 32,639, just inside the 32,768 a match may reach, and 128 rows back is just outside it. */
const LONG = { w: 64, h: 200 };
const PICTURES: ReadonlyArray<readonly [string, ClearPicture]> = [
  ["one clear dot", drawnBy(1, 1, () => 0)],
  ["one colour all over, for the longest matches", drawnBy(130, 9, (_x, _y, channel) => [212, 85, 63, 255][channel]!)],
  ["chance, which has no match and holds every byte", drawnBy(40, 40, chance)],
  ["a slope each way", drawnBy(60, 60, (x, y, channel) => (channel < 2 ? x * 4 : y * 4) & 255)],
  [
    "a repeat as far back as a match may reach",
    drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 127, channel)),
  ],
  ["a repeat too far back to match", drawnBy(LONG.w, LONG.h, (x, y, channel) => chance(x, y % 128, channel))],
];

test("every byte that goes into a small picture comes out of it again, read by a decoder that is not ours (Issue #1641)", () => {
  for (const [name, { w, h, rgba }] of PICTURES) {
    const read = decodePng(Buffer.from(encodeClear({ w, h, rgba })));
    assert.deepEqual([read.width, read.height, read.channels], [w, h, 4], `${name}: its size or its clearness`);
    const wrong = rgba.findIndex((v, i) => v !== read.bytes[i]);
    assert.equal(wrong, -1, `${name}: byte ${wrong} went in as ${rgba[wrong]} and came out as ${read.bytes[wrong]}`);
  }
});
