import { test } from "node:test";
import assert from "node:assert/strict";
import { createRng } from "../../src/core/rng.ts";
import { createLoreWriter } from "../../src/society/lore.ts";
import { hamletAt, type HamletCandidate, type HamletPlace } from "../../src/society/hamlets.ts";
import { buildHamletInput, hamletSiteOf } from "../../src/prospect/input.ts";
import { hamletSurroundings, plateSurroundings } from "../../src/prospect/surroundings.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import type { World } from "../../src/world/types.ts";

const world42 = generateWorld(defaultRecipe(42));
const world15 = generateWorld(defaultRecipe(15));
const dry = { sea: false, river: false };

function found(world: World, ix: number, iy: number, name: string): HamletCandidate {
  const c = hamletAt(world, ix, iy);
  assert.ok(c !== null && c.name === name, `${name} stands at lattice spot (${ix}, ${iy})`);
  return c;
}

const taumotai = found(world42, 29, 33, "Taumotai");
const poakoa = found(world42, 35, 19, "Poakoa");
const raukona = found(world42, 24, 35, "Raukona");
const kaki = found(world42, 35, 33, "Kaki");
const vlarvladov = found(world15, 46, 36, "Vlarvladov");

const place = (c: HamletCandidate, water: { sea: boolean; river: boolean }): HamletPlace => ({
  ix: c.ix,
  iy: c.iy,
  ...water,
});
const coastIn = (band: ReadonlyArray<string>): number => band.filter((b) => b === "ocean" || b === "beach").length;

test("HM4 a hamlet's plate input is set on the main chart at its spot with the water its link names, and its surroundings name no road (Issue #1200)", () => {
  const input = buildHamletInput(world42, taumotai, place(taumotai, dry));
  const site = hamletSiteOf(world42, taumotai, place(taumotai, dry));
  assert.deepEqual(input.subject, { kind: "hamlet", ix: 29, iy: 33 });
  assert.equal(input.kind, "hamlet");
  assert.equal(input.name, "Taumotai");
  assert.equal(input.founded, taumotai.founded);
  assert.equal(input.harbor, false);
  assert.equal(input.onRiver, false);
  assert.equal(input.ruined, false);
  assert.equal(input.ruinedYear, null);
  const realm = world42.realms.labels[site.x + site.y * world42.elev.w] as number;
  assert.ok(realm >= 0, "Taumotai stands in a realm");
  assert.equal(input.arms, world42.arms[realm]);
  assert.equal(coastIn(input.foreground), 0, "a dry hamlet's ground in front holds no sea or beach");
  assert.equal(input.foreground.length, 24, "the land behind the coast is 24 of the band's 33 samples");

  const wet = buildHamletInput(world42, taumotai, place(taumotai, { sea: true, river: false }));
  assert.equal(wet.harbor, true);
  assert.equal(wet.foreground.length, 33);
  assert.equal(coastIn(wet.foreground), 10, "by the sea the band keeps the main chart's coast");

  for (const [c, water] of [
    [poakoa, { sea: true, river: false }],
    [raukona, { sea: false, river: true }],
    [taumotai, dry],
  ] as const) {
    const s = hamletSiteOf(world42, c, place(c, water));
    const w2 = { ...world42, settlements: [...world42.settlements, s] };
    const at = world42.settlements.length;
    assert.deepEqual(
      hamletSurroundings(world42, s, world42.title.year),
      { ...plateSurroundings(w2, at, world42.title.year), roadTowns: [], roadCount: 0 },
      `${c.name}'s surroundings are a town's with no road`,
    );
  }
});

test("HM7 a hamlet's engraver's note is the round's line for its water and ground (Issue #1200)", () => {
  const noteOf = (world: World, c: HamletCandidate, water: { sea: boolean; river: boolean }): string =>
    createLoreWriter(world, createRng(world.recipe.seed).fork("seed-of-the-day")).settlementNote(
      hamletSiteOf(world, c, place(c, water)),
    );
  assert.equal(noteOf(world42, kaki, dry), "Every hand turns out at harvest, and the children glean after.");
  assert.equal(
    noteOf(world42, poakoa, { sea: true, river: false }),
    "A lantern in the last cottage is the only light on this shore.",
  );
  assert.equal(
    noteOf(world42, raukona, { sea: false, river: true }),
    "The spring flood reaches the byre door most years.",
  );
  assert.equal(
    noteOf(world15, vlarvladov, dry),
    "A handful of households share one well and one oven. Reed-cutters work the fens at low water.",
  );
});
