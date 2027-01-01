import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld, windowAround } from "../../src/world/region.ts";
import { THEMES, type ThemeName } from "../../src/render/layers/field.ts";
import { drawInTwoParts, renderMap } from "../../src/render/map-renderer.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";

// Structural tests, not red-green: aesthetics are not unit-assertable, so these pin the contract instead.

const world = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));

const count = (svg: string, needle: string): number => svg.split(needle).length - 1;

const capital = world.settlements.find((s) => s.kind === "capital")!;
const farthest = [...world.settlements].sort(
  (a, b) => Math.hypot(b.x - capital.x, b.y - capital.y) - Math.hypot(a.x - capital.x, a.y - capital.y),
)[0]!;

const closeUps = [capital, farthest].map((at) =>
  generateRegionWorld(world, {
    window: windowAround(world, at, 0.38),
    gridW: world.recipe.gridW,
    gridH: world.recipe.gridH,
    title: "Test Region",
  }),
);
const closeUp = closeUps[0]!;

const coastSheets = (): ReadonlyArray<{ readonly name: string; readonly svg: string; readonly lines: number }> => [
  { name: "world antique", svg: renderMap(world, { style: "antique" }), lines: 3 },
  { name: "world rainfall plate", svg: renderMap(world, { style: "antique", theme: "moisture" }), lines: 7 },
  { name: "close-up rainfall plate", svg: renderMap(closeUp, { style: "antique", theme: "moisture" }), lines: 8 },
];

function coastCopy(svg: string): { readonly id: string; readonly d: string } {
  const copy = /<defs><path id="([^"]+)" d="([^"]*)"\/>/.exec(svg);
  assert.ok(copy !== null, "the sheet's defs open on its coast copy");
  return { id: copy[1]!, d: copy[2]! };
}

test("renderMap emits a complete SVG document with all core layers", () => {
  const svg = renderMap(world, { style: "antique" });
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.endsWith("</svg>"));
  for (const layer of [
    "layer-ocean",
    "layer-waterlines",
    "layer-land",
    "layer-rivers",
    "layer-settlements",
    "layer-frame",
    "layer-cartouche",
    "layer-glyphs",
    "layer-scalebar",
  ]) {
    assert.ok(svg.includes(`id="${layer}"`), `missing ${layer}`);
  }
});

test("no NaN coordinates leak into the document", () => {
  for (const style of Object.keys(STYLES) as StyleName[]) {
    const svg = drawInTwoParts(world, { style }).lines;
    assert.ok(!svg.includes("NaN"), `NaN in ${style} output`);
    assert.ok(!svg.includes("undefined"), `undefined in ${style} output`);
  }
});

test("nautical style carries soundings, winds, and the shoal wash", () => {
  const svg = renderMap(world, { style: "nautical" });
  assert.ok(svg.includes("layer-soundings"), "soundings missing");
  assert.ok(svg.includes("layer-winds"), "wind arrows missing");
  assert.ok(!svg.includes("layer-glyphs"), "nautical land stays sparse");
  const antique = renderMap(world, { style: "antique" });
  assert.ok(!antique.includes("layer-soundings"));
  assert.ok(!antique.includes("layer-winds"));
});

test("rendering is deterministic", () => {
  const a = renderMap(world, { style: "antique" });
  const b = renderMap(world, { style: "antique" });
  assert.equal(a, b);
});

test("styles produce genuinely different documents", () => {
  const antique = renderMap(world, { style: "antique" });
  const topo = renderMap(world, { style: "topographic" });
  const ink = renderMap(world, { style: "ink" });
  assert.notEqual(antique, topo);
  assert.notEqual(topo, ink);
  assert.ok(topo.includes("layer-hypsometric"), "topo needs hypsometric tints");
  assert.ok(!antique.includes("layer-hypsometric"));
  assert.ok(antique.includes("layer-texture"), "antique needs parchment");
});

test("tags are balanced", () => {
  const svg = renderMap(world, { style: "antique" });
  const opens = (svg.match(/<g[ >]/g) ?? []).length;
  const closes = (svg.match(/<\/g>/g) ?? []).length;
  assert.equal(opens, closes, "unbalanced <g> tags");
  const texts = (svg.match(/<text[ >]/g) ?? []).length;
  const textCloses = (svg.match(/<\/text>/g) ?? []).length;
  assert.equal(texts, textCloses, "unbalanced <text> tags");
});

test("title and settlement names appear in the document", () => {
  const svg = renderMap(world, { style: "antique" });
  assert.ok(svg.includes(world.title.title));
  assert.ok(svg.includes(capital.name.toUpperCase()));
});

test("custom width scales the document", () => {
  const svg = renderMap(world, { style: "ink", widthPx: 800 });
  assert.ok(svg.includes(`width="800"`));
});

test("the SVG carries an accessible name and description", () => {
  const svg = renderMap(world, { style: "antique" });
  assert.match(svg, /<svg\b[^>]*\srole="img"/, "root needs role=img");
  assert.match(svg, /<svg\b[^>]*\saria-label="[^"]+"/, "root needs aria-label");
  assert.ok(/<title>.+<\/title>/.test(svg), "needs a <title>");
  assert.ok(/<desc>.+<\/desc>/.test(svg), "needs a <desc>");
  assert.ok(svg.includes(world.title.title), "name derived from the world");
});

test("the coast is written twice on a world sheet, a rainfall plate and a close-up: once as the copy every other coast line draws from, and once as the land (Issue #1475)", () => {
  for (const { name, svg } of coastSheets()) {
    const land = /<g id="layer-land"><path d="([^"]*)"/.exec(svg)?.[1];
    assert.ok(land !== undefined && land.length > 0, `${name}: the land layer opens on the coast`);
    assert.equal(count(svg, `d="${land}"`), 2, name);
  }
});

test("every coast line on a sheet draws from that sheet's own copy, and a close-up names its copy apart from its world sheet's, since the Explorer lays the close-up inline beside the world sheet (Issue #1475)", () => {
  const sheets = coastSheets();
  const copies = sheets.map(({ svg }) => coastCopy(svg));
  for (const [i, { name, svg, lines }] of sheets.entries()) {
    assert.equal(
      svg.includes('id="layer-iso"') && svg.includes('id="layer-wind-streams"'),
      lines > 3,
      `${name}: a plate draws its isohyets and streaks, the plain sheet neither, or the line count reads another case`,
    );
    assert.equal(
      count(svg, `href="#${copies[i]!.id}"`),
      lines,
      `${name}: every coast line draws from the sheet's own copy`,
    );
    assert.equal(count(svg, `id="${copies[i]!.id}"`), 1, `${name}: the copy is named once`);
  }
  assert.equal(copies[0]!.id, copies[1]!.id, "a plate draws its world's coast, so it names the same copy");
  assert.notEqual(
    copies[0]!.d,
    copies[2]!.d,
    "the close-up draws another coast, or its copy may rightly share the name",
  );
  assert.notEqual(copies[0]!.id, copies[2]!.id);
});

const LAND_CLIPS = ["region-land-clip", "field-clip", "iso-clip", "wind-streams-clip"];
const DRESSES: ReadonlyArray<ThemeName | undefined> = [undefined, ...(Object.keys(THEMES) as ThemeName[])];

const glassSheets = (theme: ThemeName | undefined): ReadonlyArray<string> =>
  [world, ...closeUps].map((w) =>
    renderMap(w, { style: "antique", legend: true, arms: true, beasts: true, ...(theme ? { theme } : {}) }),
  );

function drawnFrom(svg: string): ReadonlyMap<string, string> {
  const ids = new Set([...svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)].map((m) => m[1]!));
  return new Map(
    [...ids].map((id) => {
      const [, from, ...again] = svg.split(new RegExp(`(?=<\\w+ id="${id}")`));
      assert.ok(from !== undefined && again.length === 0, `${id} is drawn from, so the sheet defines it, and once`);
      const [open, tag] = /^<(\w+)[^>]*>/.exec(from)!;
      return [id, open.endsWith("/>") ? open : from.slice(0, from.indexOf(`</${tag}>`))] as const;
    }),
  );
}

test("the Glass's world sheet and the two close-ups it crossfades share no id that draws a different thing in each, since url(#id) takes the page's first (Issue #1482)", () => {
  const rainfall = glassSheets("moisture");
  assert.equal(
    new Set(rainfall.map((svg) => coastCopy(svg).d)).size,
    3,
    "three coasts, or the sheets could rightly share a clip",
  );
  for (const svg of rainfall.slice(1)) {
    for (const clip of LAND_CLIPS) {
      assert.ok(
        [...drawnFrom(svg).keys()].some((id) => id.startsWith(clip)),
        `a rainfall close-up draws through its ${clip}, or this test cannot fail on it`,
      );
    }
  }
  const clashes = DRESSES.flatMap((theme) => {
    const drawn = glassSheets(theme).map(drawnFrom);
    const ids = new Set(drawn.flatMap((sheet) => [...sheet.keys()]));
    return [...ids]
      .filter((id) => new Set(drawn.flatMap((sheet) => sheet.get(id) ?? [])).size > 1)
      .map((id) => `${theme ?? "no theme"}: ${id}`);
  });
  assert.deepEqual(clashes, []);
});
