import { test } from "node:test";
import assert from "node:assert/strict";
import type { BiomeName } from "../../src/climate/biomes.ts";
import { createRng } from "../../src/core/rng.ts";
import { STYLES } from "../../src/render/style.ts";
import { composeProspect } from "../../src/prospect/compose.ts";
import { engravePlate } from "../../src/prospect/finished.ts";
import { treatmentFor } from "../../src/prospect/foreground.ts";
import { engraver } from "../../src/prospect/dress/burin.ts";
import { hamletLayer, layoutHamlet } from "../../src/prospect/dress/hamlet.ts";
import { LIFT } from "../../src/prospect/dress/rise.ts";
import { band, bandOf, makeInput } from "../../test-support/prospect-fixtures.ts";

const fieldsHamlet = makeInput({ kind: "hamlet" });
const seaHamlet = makeInput({ kind: "hamlet", harbor: true, subject: { kind: "hamlet", ix: 35, iy: 19 } });
const riverHamlet = makeInput({ kind: "hamlet", onRiver: true, subject: { kind: "hamlet", ix: 24, iy: 35 } });

const layoutOf = (input: typeof fieldsHamlet) => layoutHamlet(input, composeProspect({ ...input, ruined: false }));

test("HM5 a hamlet's households come down onto the near meadow with its byre and rick, the far ground stands empty, and the key names its water's work (Issue #1200)", () => {
  assert.deepEqual(
    layoutOf(fieldsHamlet).front.map((i) => i.kind),
    ["rick", "cottage", "well", "cottage", "cottage", "byre"],
    "a dry hamlet gathers about a green with its well",
  );
  for (const [name, input] of [
    ["sea", seaHamlet],
    ["river", riverHamlet],
  ] as const) {
    assert.deepEqual(
      layoutOf(input).front.map((i) => i.kind),
      ["byre", "cottage", "cottage", "cottage", "rick"],
      `a ${name} hamlet has no well`,
    );
  }
  for (const input of [fieldsHamlet, seaHamlet, riverHamlet]) {
    assert.equal(layoutOf(input).back.length, 2, "two cottages stand behind");
    const plate = engravePlate(input, STYLES.antique, 1300);
    assert.equal(plate.g.masses.length, 0, "the far ground carries no masses");
    assert.equal(plate.g.walls.length, 0, "the far ground carries no walls");
  }

  const keyOf = (input: typeof fieldsHamlet) => engravePlate(input, STYLES.antique, 1300).key.map((k) => k.label);
  assert.deepEqual(keyOf(fieldsHamlet), ["The Well", "In Testrealm"]);
  assert.deepEqual(keyOf(seaHamlet), ["The Jetty", "In Testrealm"]);
  assert.deepEqual(keyOf(riverHamlet), ["The Ford", "In Testrealm"]);

  const todaySea = composeProspect(seaHamlet).foreground.map((f) => f.kind);
  assert.ok(
    todaySea.includes("beachedHulls") && todaySea.includes("jetty"),
    "the premise: today's sea hamlet beaches hulls and builds a jetty",
  );
  const sea = engravePlate(seaHamlet, STYLES.antique, 1300).g;
  assert.equal(sea.water?.kind, "sea");
  assert.equal(sea.water.y0, layoutOf(seaHamlet).y + 5 - LIFT, "the water band is moved down to the shore");
  for (const kind of ["beachedHulls", "jetty", "nets"]) {
    assert.ok(!sea.foreground.some((f) => f.kind === kind), `the layer draws the ${kind}, so the geometry has none`);
  }
  const river = engravePlate(riverHamlet, STYLES.antique, 1300).g;
  assert.equal(river.water, null, "the layer draws the ford, so the geometry has no water");
  assert.ok(
    river.foreground.some((f) => f.kind === "fieldRows"),
    "a river hamlet's land dressing stands in front",
  );

  for (const input of [fieldsHamlet, seaHamlet, riverHamlet]) {
    assert.deepEqual(engravePlate(input, STYLES.antique, 1040).key, [], "before its founding a hamlet keys nothing");
    const ruined = { ...input, ruined: true, ruinedYear: 1150 };
    assert.equal(engravePlate(ruined, STYLES.antique, 1200).era, "ruined");
    assert.deepEqual(
      engravePlate(ruined, STYLES.antique, 1200).key.map((k) => k.label),
      ["In Testrealm"],
      "a ruined hamlet is not drawn as a living one",
    );
  }
});

test("a hamlet whose ground reads as the strand plants no tree in its foreground, dry or by a river (Issue #1524)", () => {
  const north = bandOf(["beach", 17], ["taiga", 16]);
  for (const [name, input] of [
    ["standing dry", makeInput({ kind: "hamlet", foreground: north })],
    [
      "by a river",
      makeInput({ kind: "hamlet", onRiver: true, subject: { kind: "hamlet", ix: 24, iy: 35 }, foreground: north }),
    ],
  ] as const) {
    const g = engravePlate(input, STYLES.antique, 1300).g;
    assert.ok(
      g.foreground.some((f) => f.kind === "dunes"),
      `the premise: the hamlet ${name} stands on the strand`,
    );
    assert.ok(!g.foreground.some((f) => f.kind === "trees"), `no tree stands on the strand of the hamlet ${name}`);
  }
});

test("a hamlet plants no tree clump beside its households on the strand, the sands or the bare hills, and plants every other ground's own (Issues #1525, #1540)", () => {
  const layerNodes = (b: BiomeName): number => {
    const input = makeInput({ kind: "hamlet", foreground: band(b) });
    return hamletLayer(engraver(STYLES.antique), createRng(7), input, layoutOf(input)).nodes.length;
  };
  assert.deepEqual(
    [treatmentFor(band("beach")), treatmentFor(band("desert")), treatmentFor(band("tundra"))],
    ["strand", "sands", "scrub"],
    "the premise: beach reads the strand, desert the sands, tundra the scrub",
  );
  assert.ok(
    layerNodes("grassland") > layerNodes("tundra"),
    "the witness: a hamlet of the fields plants its clumps where one of the bare hills plants none",
  );
  assert.equal(layerNodes("beach"), layerNodes("tundra"), "a hamlet of the strand plants none");
  assert.equal(layerNodes("desert"), layerNodes("tundra"), "a hamlet of the sands plants none");
  const fields = layerNodes("grassland");
  assert.equal(
    layerNodes("temperateForest"),
    fields,
    "a hamlet under the greenwood plants the round clumps of the fields",
  );
  assert.equal(layerNodes("marsh"), fields, "a hamlet of the fens plants the round clumps of the fields");
  assert.ok(
    layerNodes("taiga") > layerNodes("tundra") && layerNodes("taiga") < fields,
    "a hamlet under the pinewood plants pine clumps, which are not the round ones",
  );
  assert.ok(
    layerNodes("tropicalForest") > layerNodes("tundra") && layerNodes("tropicalForest") < layerNodes("taiga"),
    "a hamlet under the palms plants palm clumps, which are neither the pines nor the round ones",
  );
});
