import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { drawInTwoParts, renderMap } from "../../src/render/map-renderer.ts";
import { createProjection } from "../../src/render/transform.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";
import { createRng } from "../../src/core/rng.ts";
import { createLabelArena, type RenderCtx } from "../../src/render/context.ts";
import type { World } from "../../src/world/types.ts";
import { planCartouche } from "../../src/render/layers/cartouche.ts";
import { planCompass } from "../../src/render/layers/compass.ts";
import { planScalebar } from "../../src/render/layers/scalebar.ts";
import { planLegend } from "../../src/render/layers/legend.ts";
import { THEMES, type ThemeName } from "../../src/render/layers/field.ts";
import { boxesOverlap } from "../../src/render/geometry.ts";

const world = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));

function ctxFor(w: World, name: StyleName): RenderCtx {
  const widthPx = 1500;
  const margin = Math.round(widthPx * 0.045);
  const proj = createProjection(w.elev.w, w.elev.h, widthPx, margin);
  return {
    world: w,
    style: STYLES[name],
    proj,
    coastRings: [],
    elevSpan: 1,
    rng: createRng(w.recipe.seed).fork("render"),
    realmTint: w.realms.seats.map((_, i) => i),
    labels: createLabelArena(),
  };
}

test("the legend is drawn only when requested", () => {
  assert.ok(!renderMap(world, { style: "antique" }).includes("layer-legend"));
  assert.ok(renderMap(world, { style: "antique", legend: true }).includes("layer-legend"));
});

test("the legend adapts to the style", () => {
  const naut = renderMap(world, { style: "nautical", legend: true });
  assert.ok(/fathom/i.test(naut), "nautical key should mention fathoms");
  const antique = renderMap(world, { style: "antique", legend: true });
  assert.ok(/Mountains|Forest/.test(antique), "antique key should name terrain glyphs");
  const topo = renderMap(world, { style: "topographic", legend: true });
  assert.ok(/high ground|Contour/.test(topo), "topographic key should name elevation tints");
});

test("legend output is free of NaN/undefined across styles", () => {
  for (const style of Object.keys(STYLES) as StyleName[]) {
    const svg = drawInTwoParts(world, { style, legend: true }).lines;
    assert.ok(!svg.includes("NaN"), `NaN in ${style} legend`);
    assert.ok(!svg.includes("undefined"), `undefined in ${style} legend`);
  }
});

test("the legend stays in frame and clears the other furniture", () => {
  for (let seed = 1; seed <= 30; seed++) {
    const w = generateWorld(defaultRecipe(seed, { gridW: 160, gridH: 120 }));
    for (const name of ["antique", "topographic", "nautical"] as const) {
      const ctx = ctxFor(w, name);
      const cart = planCartouche(ctx);
      const scale = planScalebar(ctx, cart.rect);
      const compass = planCompass(ctx, cart, scale.box);
      const reserved = [cart.rect, scale.box];
      if (compass) reserved.push(compass.box);
      const legend = planLegend(ctx, reserved);
      assert.ok(legend, `no legend planned (seed ${seed}, ${name})`);
      const { box } = legend;
      const m = ctx.proj.margin;
      assert.ok(box.x >= m && box.y >= m, `legend off the left/top edge (seed ${seed}, ${name})`);
      assert.ok(
        box.x + box.w <= ctx.proj.widthPx - m && box.y + box.h <= ctx.proj.heightPx - m,
        `legend off the right/bottom edge (seed ${seed}, ${name})`,
      );
      for (const r of reserved) {
        assert.ok(!boxesOverlap(box, r), `legend overlaps other furniture (seed ${seed}, ${name})`);
      }
    }
  }
});

test("the legend names the iso lines on the climate and moisture plates only", () => {
  const w = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));
  assert.match(renderMap(w, { theme: "moisture", legend: true }), /Isohyet/);
  assert.match(renderMap(w, { theme: "climate", legend: true }), /Isotherm/);
  assert.doesNotMatch(renderMap(w, { theme: "vegetation", legend: true }), /Isohyet|Isotherm/);
  assert.doesNotMatch(renderMap(w, { theme: "population", legend: true }), /Isohyet|Isotherm/);
  assert.doesNotMatch(renderMap(w, { legend: true }), /Isohyet|Isotherm/);
});

test("a themed legend keys its theme alone: no row a style adds of its own reaches it, though the same style unthemed carries them", () => {
  const styles = Object.keys(STYLES) as StyleName[];
  const duneWorld = generateWorld(defaultRecipe(6, { gridW: 160, gridH: 120 }));
  for (const w of [world, duneWorld]) {
    const labels = (style: StyleName, theme?: ThemeName): string[] =>
      planLegend({ ...ctxFor(w, style), theme }, [])?.rows.map((r) => r.label) ?? [];
    const common = styles.map((s) => labels(s)).reduce((a, b) => a.filter((l) => b.includes(l)));
    if (w === duneWorld)
      assert.ok(labels("antique").includes("Dunes"), "seed 6 no longer keys dunes, so the dune row is checked nowhere");
    for (const style of styles) {
      const own = labels(style).filter((l) => !common.includes(l));
      assert.ok(
        own.length > 0,
        `${style} adds no row of its own to the unthemed legend, so the themed checks below would pass without looking`,
      );
      for (const theme of Object.keys(THEMES) as ThemeName[]) {
        const themeRows = [...THEMES[theme].legendRows(w, STYLES[style]).map((r) => r.label), THEMES[theme].isoLabel];
        const leaked = labels(style, theme).filter((l) => own.includes(l) && !themeRows.includes(l));
        assert.deepEqual(
          leaked,
          [],
          `seed ${w.recipe.seed}: ${style} under the ${theme} theme keys the style's own rows beside the theme's`,
        );
      }
    }
  }
});

test("the key lists roads by rank, and only when present", () => {
  assert.ok(
    world.roads.some((r) => r.rank === "trunk"),
    "fixture should have trunk roads",
  );
  assert.ok(
    world.roads.some((r) => r.rank === "lane"),
    "fixture should have lane roads",
  );

  const labels = (w: World): string[] => {
    const plan = planLegend(ctxFor(w, "antique"), []);
    return plan ? plan.rows.map((r) => r.label) : [];
  };

  const both = labels(world);
  assert.ok(both.includes("Road"), "trunk roads should add a 'Road' row");
  assert.ok(both.includes("Track"), "lane roads should add a 'Track' row");

  const none = labels({ ...world, roads: [] });
  assert.ok(!none.includes("Road"), "no roads should add no 'Road' row");
  assert.ok(!none.includes("Track"), "no roads should add no 'Track' row");

  const trunkOnly = labels({ ...world, roads: world.roads.filter((r) => r.rank === "trunk") });
  assert.ok(trunkOnly.includes("Road"), "trunk-only should keep 'Road'");
  assert.ok(!trunkOnly.includes("Track"), "trunk-only should omit 'Track'");

  const laneOnly = labels({ ...world, roads: world.roads.filter((r) => r.rank === "lane") });
  assert.ok(laneOnly.includes("Track"), "lane-only should keep 'Track'");
  assert.ok(!laneOnly.includes("Road"), "lane-only should omit 'Road'");
});
