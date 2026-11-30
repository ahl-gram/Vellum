import { test } from "node:test";
import assert from "node:assert/strict";
import { createRng } from "../../src/core/rng.ts";
import { hamletAt } from "../../src/society/hamlets.ts";
import { composeProspect } from "../../src/prospect/compose.ts";
import { plateCaption } from "../../src/prospect/caption.ts";
import { engravePlate, engravedHamletPlate } from "../../src/prospect/finished.ts";
import { composeLandDressing, treatmentFor } from "../../src/prospect/foreground.ts";
import { buildHamletInput } from "../../src/prospect/input.ts";
import { STYLES } from "../../src/render/style.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { band, bandOf, makeInput } from "../../test-support/prospect-fixtures.ts";

test("desert ground reads as the sands, and an even split keeps desert's place in the tie order (Issue #1525)", () => {
  assert.equal(treatmentFor(band("desert")), "sands");
  assert.equal(
    treatmentFor(bandOf(["desert", 16], ["grassland", 16], ["ocean", 1])),
    "sands",
    "a tie with the fields reads the sands",
  );
  assert.equal(
    treatmentFor(bandOf(["desert", 16], ["tundra", 16], ["ocean", 1])),
    "sands",
    "a tie with the scrub reads the sands",
  );
  assert.equal(
    treatmentFor(bandOf(["desert", 16], ["beach", 16], ["ocean", 1])),
    "strand",
    "a tie with the beach reads the strand",
  );
});

test("the sands are drawn through the strand's own dressing, draw for draw (Issue #1525)", () => {
  const ground = composeProspect(makeInput()).ground;
  const opts = { built: true, frontRow: [] };
  const strand = composeLandDressing("strand", "town", ground, createRng(11), opts);
  assert.deepEqual(
    strand.map((f) => f.kind),
    ["dunes"],
    "the premise: the strand draws its dunes and nothing else",
  );
  assert.deepEqual(
    composeLandDressing("sands", "town", ground, createRng(11), opts),
    strand,
    "the sands draw what the strand draws",
  );
});

test("a place on desert is called of the sands (Issue #1525)", () => {
  for (const [kind, words] of [
    ["hamlet", "a hamlet of the sands"],
    ["village", "a village of the sands"],
    ["town", "a market town of the sands"],
  ] as const) {
    const input = makeInput({ kind, foreground: band("desert") });
    assert.equal(plateCaption(input, composeProspect(input), "standing", 1300, null).epithet, words, kind);
  }
});

test("chart 44's desert hamlet at lattice spot (46, 38) reads as the sands, and chart 33's at (48, 42) takes the sands on an even split (Issue #1525)", () => {
  const world44 = generateWorld(defaultRecipe(44));
  const c44 = hamletAt(world44, 46, 38);
  assert.ok(c44 !== null, "a hamlet stands at chart 44's spot (46, 38)");
  const dry44 = { ix: 46, iy: 38, sea: false, river: false };
  const in44 = buildHamletInput(world44, c44, dry44);
  assert.ok(
    in44.foreground.length > 0 && in44.foreground.every((b) => b === "desert"),
    "the premise: its ground in front is desert alone",
  );
  assert.equal(
    engravedHamletPlate(world44, c44, dry44, STYLES.antique, world44.title.year).caption.epithet,
    "a hamlet of the sands",
  );
  assert.deepEqual(
    engravePlate(in44, STYLES.antique, world44.title.year).g.foreground.map((f) => f.kind),
    ["dunes"],
    "its plate draws the strand's dunes",
  );
  const world33 = generateWorld(defaultRecipe(33));
  const c33 = hamletAt(world33, 48, 42);
  assert.ok(c33 !== null, "a hamlet stands at chart 33's spot (48, 42)");
  const in33 = buildHamletInput(world33, c33, { ix: 48, iy: 42, sea: false, river: false });
  const fieldsCount = in33.foreground.filter(
    (b) => b === "steppe" || b === "grassland" || b === "shrubland" || b === "savanna",
  ).length;
  assert.ok(
    fieldsCount > 0 && fieldsCount === in33.foreground.filter((b) => b === "desert").length,
    "the premise: desert and the fields tie",
  );
  assert.equal(treatmentFor(in33.foreground), "sands", "the tie reads the sands");
});
