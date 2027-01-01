import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { readWords } from "../../test-support/name-contrast.ts";

const LEAST = 4.5;

// 2026-12-31: read over charts 1 to 40 by hand, the least of any name was THE TSARDOM OF RYN on chart 5 at 10.50, and of any small word on a panel the scale's 0 on chart 4 at 6.94.
for (const seed of [42, 61, 47, 34]) {
  test(`every name on painted chart ${seed}, and every small word of its panels and margin, reads at 4.5 to 1 or better against the paint round it (Issue #1641)`, () => {
    const world = generateWorld(defaultRecipe(seed));
    const words = readWords(world);
    const layers = new Set(words.map((word) => word.layer));
    for (const layer of ["settlements", "feature-labels", "bestiary", "scalebar", "cartouche", "legend", "frame"])
      assert.ok(layers.has(`layer-${layer}`), `${layer} has a word to read`);
    assert.ok(
      words.some((word) => word.words.toUpperCase() === world.names.sea.toUpperCase()),
      "and so has the sea",
    );
    assert.ok(
      words.filter((word) => word.bare < LEAST).length > 30,
      "most names would be lost in the paint with no edge, so the edge is what is read here",
    );
    const faint = words.filter((word) => !(word.worst >= LEAST));
    assert.deepEqual(
      faint.map((word) => `${word.words} ${word.worst.toFixed(2)}`),
      [],
    );
  });
}
