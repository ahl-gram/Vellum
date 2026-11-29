import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld } from "../../src/world/region.ts";
import { hamletAt } from "../../src/society/hamlets.ts";
import type { UvWindow } from "../../src/terrain/heightfield.ts";

const world = generateWorld(defaultRecipe(42));
const closeUp = (window: UvWindow) =>
  generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "fixture", detail: true });

const PAUKILUA3 = { u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 };
const LAMAHAI5 = { u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 };
const POAKOA_W = { u0: 0.453125, v0: 0.328125, u1: 0.578125, v1: 0.453125 };
const POAKOA_E = { u0: 0.515625, v0: 0.375, u1: 0.640625, v1: 0.5 };

test("HK1 every hamlet a close-up draws carries its lattice spot in the carry, and nothing else does (Issue #1200)", () => {
  const lamahai = closeUp(LAMAHAI5);
  const kinds = new Set(lamahai.settlements.map((s) => s.kind));
  for (const kind of ["hamlet", "farmstead", "mill"]) assert.ok(kinds.has(kind as never), `LAMAHAI5 holds a ${kind}`);
  for (const region of [closeUp(PAUKILUA3), lamahai]) {
    const keys = region.region!.hamletKeys;
    assert.equal(keys.length, region.settlements.length);
    const seen = new Set<string>();
    region.settlements.forEach((s, i) => {
      const key = keys[i] ?? null;
      assert.equal(key !== null, s.kind === "hamlet", `${s.name} (${s.kind}) keys exactly when it is a hamlet`);
      if (key === null) return;
      const c = hamletAt(world, key.ix, key.iy);
      assert.notEqual(c, null, `${s.name}'s spot holds a hamlet`);
      assert.deepEqual([c!.name, c!.founded], [s.name, s.founded], `${s.name}'s spot names it`);
      const id = `${key.ix},${key.iy}`;
      assert.ok(!seen.has(id), `${id} is one hamlet's`);
      seen.add(id);
    });
    assert.ok(seen.size >= 1, "the close-up draws a hamlet");
  }
});

test("HK2 a hamlet's key is the same from two close-ups that both draw it (Issue #1200)", () => {
  const keyOf = (window: UvWindow) => {
    const region = closeUp(window);
    const i = region.settlements.findIndex((s) => s.name === "Poakoa");
    assert.notEqual(i, -1, "Poakoa stands in the window");
    return region.region!.hamletKeys[i];
  };
  assert.deepEqual(keyOf(POAKOA_W), { ix: 35, iy: 19 });
  assert.deepEqual(keyOf(POAKOA_E), { ix: 35, iy: 19 });
});
