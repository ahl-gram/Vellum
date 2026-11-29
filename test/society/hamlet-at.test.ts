import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { HAMLET_LATTICE_WORLD_CELLS, hamletAt, hamletCandidates } from "../../src/society/hamlets.ts";

const world42 = generateWorld(defaultRecipe(42));
const PAUKILUA3 = { u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 };
const LAMAHAI5 = { u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 };

test("HM1 a hamlet is found again from the main chart alone by its lattice spot, the same candidate every window lists (Issue #1200)", () => {
  const stepU = HAMLET_LATTICE_WORLD_CELLS / (world42.recipe.gridW - 1);
  const stepV = HAMLET_LATTICE_WORLD_CELLS / (world42.recipe.gridH - 1);
  const listed = [...hamletCandidates(world42, PAUKILUA3), ...hamletCandidates(world42, LAMAHAI5)];
  assert.ok(listed.length >= 3, `the two windows list hamlets to find again (${listed.length})`);
  for (const c of listed) {
    assert.equal(c.ix, Math.floor(c.u / stepU), `${c.name}'s ix is its lattice column`);
    assert.equal(c.iy, Math.floor(c.v / stepV), `${c.name}'s iy is its lattice row`);
    assert.deepEqual(hamletAt(world42, c.ix, c.iy), c, `${c.name} is found again by its spot`);
  }
  assert.equal(hamletAt(world42, 35, 19)?.name, "Poakoa");
  assert.equal(hamletAt(world42, 0, 0), null, "a lattice spot with no hamlet is null");
  assert.equal(hamletAt(world42, -1, 19), null, "a negative column is null");
  assert.equal(hamletAt(world42, 35.5, 19), null, "a fractional column is null");
});
