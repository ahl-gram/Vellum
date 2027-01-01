import { test } from "node:test";
import assert from "node:assert/strict";
import { glyphsLayer, marshTufts } from "../../src/render/layers/glyphs.ts";
import { layOut } from "../../src/render/map-renderer.ts";
import { pictureSource } from "../../src/render/picture.ts";
import type { StyleName } from "../../src/render/style.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld } from "../../src/world/region.ts";
import type { World } from "../../src/world/types.ts";

const whole = generateWorld(defaultRecipe(42));
const closeUp = generateRegionWorld(whole, {
  window: { u0: 0.25, v0: 0.25, u1: 0.75, v1: 0.75 },
  gridW: 320,
  gridH: 240,
  title: "A close-up",
});
const TUFT = /href="#gl-marsh"[^>]*translate\((\S+) (\S+)\) scale\((\S+)\)/g;

const sheetOf = (world: World, style: StyleName) => {
  const { ctx, labelled } = layOut(world, { style, widthPx: 1500 });
  return { ctx, names: labelled.nameBoxes };
};
const engraved = (world: World): string[] => {
  const { ctx, names } = sheetOf(world, "antique");
  return [...renderSvg(glyphsLayer(ctx, names)!).matchAll(TUFT)].map(([, x, y, size]) => `${x} ${y} ${size}`);
};
const handedOver = (world: World, style: StyleName): string[] => {
  const { ctx, names } = sheetOf(world, style);
  return marshTufts(ctx, names).map(({ x, y, size }) => `${x.toFixed(1)} ${y.toFixed(1)} ${size.toFixed(2)}`);
};

test("the painter is handed every marsh tuft the engraved sheet draws, in its place and at its size and in the order it is drawn, and nothing else (Issue #1641)", () => {
  for (const [name, world] of [
    ["whole", whole],
    ["close-up", closeUp],
  ] as const) {
    const drawn = engraved(world);
    assert.ok(drawn.length > 0, `chart 42 ${name} draws no tuft, so this reads nothing`);
    assert.deepEqual(handedOver(world, "antique"), drawn, `chart 42 ${name}`);
  }
});

test("a style that draws no glyphs of its own hands over the same tufts (Issue #1641)", () => {
  assert.equal(glyphsLayer(sheetOf(whole, "nautical").ctx, []), null, "nautical draws glyphs, so this reads nothing");
  assert.deepEqual(handedOver(whole, "nautical"), engraved(whole));
});

test("the names the painter's tufts keep off are brought to the 1500 sheet's units, on a sheet of any width (Issue #1641)", () => {
  const reedsAt = (widthPx: number, named = true) => {
    const { ctx, labelled } = layOut(closeUp, { style: "antique", widthPx });
    return pictureSource(ctx, named ? labelled.nameBoxes : []).reeds;
  };
  const ruled = reedsAt(1500);
  assert.ok(ruled.length < reedsAt(1500, false).length, "no name keeps a tuft away, so their units go unread");
  for (const widthPx of [900, 2000, 3000]) assert.deepEqual(reedsAt(widthPx), ruled, `${widthPx} wide`);
});
