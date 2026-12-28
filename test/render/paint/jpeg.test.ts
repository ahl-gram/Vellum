import { test } from "node:test";
import assert from "node:assert/strict";
import { decode, encode, type RawImageData } from "jpeg-js";
import { createRng } from "../../../src/core/rng.ts";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import type { Painting } from "../../../src/render/paint/paint.ts";
import { CLOSE_UP, paintingOf } from "../../../test-support/paint-sheets.ts";

const libraryJpeg = ({ rgb, w, h }: Painting, quality: number): Uint8Array => {
  const data = new Uint8Array(w * h * 4).fill(255);
  for (let i = 0; i < w * h; i++) data.set(rgb.subarray(i * 3, i * 3 + 3), i * 4);
  return encode({ data, width: w, height: h }, quality).data;
};

const readBack = (jpeg: Uint8Array): RawImageData<Uint8Array> => {
  try {
    return decode(jpeg, { useTArray: true, formatAsRGBA: false, tolerantDecoding: false });
  } catch (error) {
    return assert.fail(`the library cannot read this picture back: ${String(error)}`);
  }
};

const closeness = ({ rgb, w, h }: Painting, jpeg: Uint8Array): number => {
  const read = readBack(jpeg);
  assert.deepEqual([read.width, read.height], [w, h], "the picture read back is another size");
  const error = rgb.reduce((sum, v, i) => sum + (v - read.data[i]!) * (v - read.data[i]!), 0);
  return 10 * Math.log10((255 * 255 * rgb.length) / error);
};

const noise = (w: number, h: number): Painting => {
  const rng = createRng(1615);
  return { w, h, rgb: Uint8Array.from({ length: w * h * 3 }, () => rng.int(256)) };
};

// The opening mark, then the file, divisor, frame, code and scan segments: all that stands before the first coded bit.
const HEAD = 2 + 18 + 134 + 19 + 420 + 14;

test("the head of our picture is the library's own, byte for byte, at every quality from 1 to 100 (Issue #1615)", () => {
  const picture = noise(7, 9);
  for (let quality = 1; quality <= 100; quality++)
    assert.deepEqual(
      [...encodeJpeg(picture, quality).subarray(0, HEAD)],
      [...libraryJpeg(picture, quality).subarray(0, HEAD)],
      `the heads differ at quality ${quality}`,
    );
});

// 45.12 dB is the lowest of 1,000 noises a shape, a single pixel, and every swap of two zigzag places drops the larger two shapes under 29 dB (swept 2026-12-27).
const NOISE_READS_AT_LEAST = 44;

test("a picture one pixel wide, one with sides no multiple of eight and pure noise are each read back right at the highest quality (Issue #1615)", () => {
  for (const [w, h] of [
    [1, 1],
    [1, 40],
    [40, 1],
    [17, 31],
    [64, 64],
  ] as const) {
    const picture = noise(w, h);
    const read = closeness(picture, encodeJpeg(picture, 100));
    assert.ok(read >= NOISE_READS_AT_LEAST, `${w} by ${h} reads ${read.toFixed(2)} dB`);
  }
});

// Over seeds 1 to 40 and the close-up, two looks and qualities 72, 79, 80, 81 and 88, ours was always at least 0.11% lighter and 0.005 dB nearer, the close-up the worst of all (swept 2026-12-27).
test("our picture of a painted sheet is no heavier than the library's and no further from the paint, at quality 80 and a step either side (Issue #1615)", () => {
  for (const sheet of ["6", CLOSE_UP]) {
    const painting = paintingOf(sheet);
    for (const quality of [72, 80, 88]) {
      const [ours, theirs] = [encodeJpeg(painting, quality), libraryJpeg(painting, quality)];
      const [near, far] = [closeness(painting, ours), closeness(painting, theirs)];
      const said = `sheet ${sheet}, quality ${quality}: ours ${ours.length} bytes and ${near.toFixed(4)} dB, the library's ${theirs.length} bytes and ${far.toFixed(4)} dB`;
      assert.ok(ours.length <= theirs.length, `heavier. ${said}`);
      assert.ok(near >= far, `further from the paint. ${said}`);
    }
  }
});
