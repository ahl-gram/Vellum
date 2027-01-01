import { test } from "node:test";
import assert from "node:assert/strict";
import { paint } from "../../../src/render/paint/paint.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { TEST_LOOK } from "../../../test-support/paint-look.ts";
import { readingOf } from "../../../test-support/paint-sheets.ts";

const SCALE = 0.75;
/** Two dots, in sheet units: a dab is never under two thirds of a dot across, so a small picture's paint runs that far past the drawing. */
const EDGE = 2 / SCALE;
/** The furthest a clump of size 1 is drawn from its foot, out of its own numbers: wet ground 1.5 * 5.4 + 1.9 to a side, a head 9 above, wet ground 3 below. 2026-12-31, 4,067 clumps of charts 1 to 61: 8.9, 8.4 and 1.3 at most. */
const REACH = { side: 10, above: 9, below: 3 };
/** Inside every clump, and out of its neighbours' reach. */
const HEART = { side: 2, above: 6, below: 0 };

type Clump = PaintReading["reeds"][number];
const within = ({ side, above, below }: typeof REACH, edge: number, x: number, y: number) => {
  return ({ x: cx, y: cy, size }: Clump): boolean =>
    Math.abs(x - cx) < side * size + edge && y > cy - above * size - edge && y < cy + below * size + edge;
};

test("a clump of reeds is painted where the reading has one, and nowhere else (Issue #1641)", () => {
  const { reading } = readingOf("42");
  assert.ok(reading.reeds.length > 0, "chart 42 has no marsh, so this reads nothing");
  const view = { scale: SCALE, zoom: 1 };
  const { w, rgb } = paint(reading, TEST_LOOK, view);
  const bare = paint({ ...reading, reeds: [] }, TEST_LOOK, view).rgb;
  const painted = new Set<Clump>();
  const strays: string[] = [];
  for (let i = 0; i < rgb.length; i += 3) {
    if (rgb[i] === bare[i] && rgb[i + 1] === bare[i + 1] && rgb[i + 2] === bare[i + 2]) continue;
    const x = ((i / 3) % w) / SCALE;
    const y = Math.floor(i / 3 / w) / SCALE;
    if (!reading.reeds.some(within(REACH, EDGE, x, y))) strays.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    for (const clump of reading.reeds.filter(within(HEART, 0, x, y))) painted.add(clump);
  }
  assert.deepEqual(strays, [], "the reeds change dots away from every clump");
  assert.deepEqual(
    reading.reeds.filter((clump) => !painted.has(clump)),
    [],
    "a clump in the reading is not painted",
  );
});
