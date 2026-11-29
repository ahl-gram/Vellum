import { test } from "node:test";
import assert from "node:assert/strict";
import { BIOMES, type BiomeName } from "../../src/climate/biomes.ts";
import { landBehind, type Site } from "../../src/prospect/input.ts";
import type { World } from "../../src/world/types.ts";

const stubWorld = (cell: number): World => {
  const biomes = new Uint8Array(16);
  biomes[1 + 1 * 4] = cell;
  return { elev: { w: 4, h: 4 }, biomes } as unknown as World;
};
const site = { x: 1, y: 1 } as Site;

test("HM2 a dry hamlet's ground in front is the land behind the main chart's coast, else its own cell, else the open fields (Issue #1200)", () => {
  const band: ReadonlyArray<BiomeName> = ["ocean", "beach", "marsh", "ocean", "taiga"];
  assert.deepEqual(
    landBehind(stubWorld(BIOMES.taiga), site, band),
    ["marsh", "taiga"],
    "the coast's samples are left out",
  );
  const coast: ReadonlyArray<BiomeName> = ["ocean", "beach", "ocean", "beach"];
  assert.deepEqual(
    landBehind(stubWorld(BIOMES.taiga), site, coast),
    ["taiga"],
    "a band of nothing but coast reads the hamlet's own ground",
  );
  assert.deepEqual(
    landBehind(stubWorld(BIOMES.beach), site, coast),
    ["grassland"],
    "a hamlet's own beach reads the open fields",
  );
});
