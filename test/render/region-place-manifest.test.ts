import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld, windowAround } from "../../src/world/region.ts";
import { buildPlaceManifest, regionPlaceManifest } from "../../src/render/place-manifest.ts";
import { plateTargetOf } from "../../src/site/shared/living-chart/place-overlay-card.ts";
import type { UvWindow } from "../../src/terrain/heightfield.ts";
import type { World } from "../../src/world/types.ts";

const world = generateWorld(defaultRecipe(42, { gridW: 320, gridH: 240 }));
const closeUp = (at: number, size: number): World =>
  generateRegionWorld(world, {
    window: windowAround(world, world.settlements[at]!, size),
    gridW: 320,
    gridH: 240,
    title: "fixture",
  });
const BAND3 = closeUp(0, 0.125);
const BAND5 = closeUp(6, 1 / 32);
const TEWETULUA = closeUp(24, 0.125);
const SMALL = ["hamlet", "farmstead", "mill"];

test("RP1 a close-up's manifest names each town by its world settlement and a hamlet, farmstead or mill by none, on band 3's and band 5's windows (Issue #403)", () => {
  const sets = [BAND3, BAND5].map((region) => buildPlaceManifest(region, 1500).places);
  const kinds = new Set(sets.flat().map((p) => p.kind));
  for (const kind of SMALL) assert.ok(kinds.has(kind as never), `a ${kind} stands in the two windows`);
  const loatunui = sets[0]![1]!;
  assert.equal(loatunui.name, "Loatunui");
  assert.notEqual(loatunui.worldIdx, loatunui.idx, "a town whose world number is not its close-up number");
  for (const places of sets) {
    for (const p of places) {
      if (SMALL.includes(p.kind)) {
        assert.equal(p.worldIdx, null, `${p.name} (${p.kind}) is not in the world`);
        continue;
      }
      assert.notEqual(p.worldIdx, null, `${p.name} is a town the world holds`);
      const w = world.settlements[p.worldIdx!]!;
      assert.deepEqual(
        [w.name, w.kind, w.founded],
        [p.name, p.kind, p.founded],
        `${p.name} names its world settlement`,
      );
    }
  }
});

test("RP3 a close-up's road flag reads the main chart's network at the town's world number, so its card offers the road exactly where the main chart's card does (Issue #403)", () => {
  const worldM = buildPlaceManifest(world, 1500);
  assert.equal(buildPlaceManifest(BAND3, 1500).places[1]!.roads, false, "Loatunui's close-up flag is false");
  assert.equal(worldM.places[5]!.roads, true, "while the main chart's road leaves world town 5");
  const tewetulua = regionPlaceManifest(world, TEWETULUA, 1500).places[0]!;
  assert.equal(tewetulua.worldIdx, 24, "Tewetulua is world town 24");
  assert.equal(worldM.places[24]!.roads, false, "no road leaves it on the main chart");
  assert.equal(worldM.places[0]!.roads, true, "though one leaves world town 0, its close-up number");
  for (const region of [BAND3, TEWETULUA]) {
    for (const p of regionPlaceManifest(world, region, 1500).places) {
      if (p.worldIdx === null) continue;
      assert.equal(p.roads, worldM.places[p.worldIdx]!.roads, `${p.name} (world ${p.worldIdx}) road flag`);
    }
  }
});

const windowed = (window: UvWindow): World =>
  generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "fixture", detail: true });
const PAUKILUA3 = windowed({ u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 });
const LAMAHAI5 = windowed({ u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 });
const POAKOA_W = windowed({ u0: 0.453125, v0: 0.328125, u1: 0.578125, v1: 0.453125 });
const POAKOA_E = windowed({ u0: 0.515625, v0: 0.375, u1: 0.640625, v1: 0.5 });

test("PM2 a close-up's hamlet carries its lattice spot and the water that close-up drew; a town, a farmstead and a mill carry none (Issue #1200)", () => {
  const kinds = new Set<string>();
  for (const region of [PAUKILUA3, LAMAHAI5, POAKOA_W, POAKOA_E]) {
    const places = buildPlaceManifest(region, 1500).places;
    region.settlements.forEach((s, i) => {
      kinds.add(s.kind);
      const mark = places[i]!;
      assert.equal(
        mark.hamlet !== null,
        s.kind === "hamlet",
        `${s.name} (${s.kind}) names a hamlet exactly when it is one`,
      );
      if (mark.hamlet !== null) {
        assert.deepEqual(mark.hamlet, { ...region.region!.hamletKeys[i]!, sea: s.harbor, river: s.onRiver });
        assert.deepEqual(
          plateTargetOf(mark),
          { kind: "hamlet", hamlet: mark.hamlet },
          `${s.name}'s card opens its hamlet`,
        );
      } else if (mark.worldIdx !== null) {
        assert.deepEqual(
          plateTargetOf(mark),
          { kind: "settlement", index: mark.worldIdx },
          `${s.name}'s card opens its town`,
        );
      } else {
        assert.equal(plateTargetOf(mark), null, `${s.name} (${s.kind}) opens nothing`);
      }
    });
  }
  for (const kind of ["hamlet", "farmstead", "mill"]) assert.ok(kinds.has(kind), `${kind} stood in a fixture`);
  const poakoa = (region: World) => buildPlaceManifest(region, 1500).places.find((p) => p.name === "Poakoa")!.hamlet!;
  assert.deepEqual([poakoa(POAKOA_W).ix, poakoa(POAKOA_W).iy], [35, 19]);
  assert.equal(poakoa(POAKOA_W).sea, false, "Poakoa inland on the western close-up");
  assert.equal(poakoa(POAKOA_E).sea, true, "Poakoa by the sea on the eastern one");
});
