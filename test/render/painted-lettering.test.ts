import { test } from "node:test";
import assert from "node:assert/strict";
import { layOut } from "../../src/render/map-renderer.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import type { World } from "../../src/world/types.ts";
import { all, attrsOf, FULL, sheetOf } from "../../test-support/painted-dom.ts";

const world = generateWorld(defaultRecipe(42));
const PLAIN = (Object.keys(STYLES) as StyleName[]).filter((name) => STYLES[name].paint === null);
/** No water further than seven cells from land, which is room for the small compass and its N, and not for a great rose. */
const hemmed: World = { ...world, oceanDist: world.oceanDist.map((d) => Math.min(d, 7)) };

const NAMED = ["settlements", "feature-labels", "bestiary", "sea-name", "compass"]
  .map((l) => `#layer-${l} text`)
  .join();

const EDGE = { narrow: { width: 3.8, opacity: "0.9" }, wide: { width: 7.4, opacity: "0.3" } };
const LAND = { fill: "#fbf2d8", edge: "#060a08" };
const INKS = {
  place: { ...LAND, weight: 1 },
  realm: { fill: "#f0c35a", edge: "#060a08", weight: 1.2 },
  range: { ...LAND, weight: 1.15 },
  wood: { ...LAND, weight: 0.96 },
  water: { fill: "#d4f2ee", edge: "#041318", weight: 0.96 },
  sea: { fill: "#dcefe8", edge: "#03141b", weight: 1.2 },
  beast: { fill: "#dcefe8", edge: "#03141b", weight: 1 },
  compass: { ...LAND, weight: 1 },
} as const;
type Kind = keyof typeof INKS;

function kindOf(name: Element): Kind {
  const layer = name.closest('[id^="layer-"]')!.id;
  if (layer === "layer-settlements") return "place";
  if (layer === "layer-bestiary") return "beast";
  if (layer === "layer-compass") return "compass";
  const { sea, range, forest, realms, rivers, lakes } = world.names;
  const words = name.textContent;
  if (words.toUpperCase() === sea.toUpperCase()) return "sea";
  if (words === range?.toUpperCase()) return "range";
  if (words === forest) return "wood";
  if (realms.some((realm) => realm.toUpperCase() === words)) return "realm";
  assert.ok([...rivers.values(), ...lakes.map((lake) => lake.name)].includes(words), `${words} is a water of chart 42`);
  return "water";
}

const INKED = [
  "fill",
  "fill-opacity",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linejoin",
  "paint-order",
  "aria-hidden",
];
const inkOf = (el: Element): Record<string, string | null> =>
  Object.fromEntries(INKED.map((name) => [name, el.getAttribute(name)]));
const settingOf = (el: Element): string =>
  JSON.stringify([...el.attributes].filter((a) => !INKED.includes(a.name)).map((a) => [a.name, a.value]));

const pairsOf = (doc: Document): ReadonlyArray<readonly [wide: Element, name: Element]> => {
  const names = all(doc, NAMED);
  assert.equal(names.length % 2, 0, "every name is written twice");
  return names.flatMap((name, i) => (i % 2 === 0 ? [[name, names[i + 1]!] as const] : []));
};

test("every name on a painted sheet is written twice in one place, its wide edge and then itself on its narrow one, in its own kind's ink (Issue #1616, ruling 1)", () => {
  for (const widthPx of [1500, 3000]) {
    const k = widthPx / 1500;
    const pairs = [world, hemmed].flatMap((of) => pairsOf(sheetOf(of, { widthPx })));
    for (const [wide, name] of pairs) {
      const what = `${name.textContent}, ${widthPx} wide`;
      const { fill, edge, weight } = INKS[kindOf(name)];
      assert.equal(wide.textContent, name.textContent, what);
      assert.equal(settingOf(wide), settingOf(name), `${what}: one setting`);
      const round = { stroke: edge, "stroke-linejoin": "round" };
      assert.deepEqual(
        inkOf(wide),
        {
          ...round,
          fill: "none",
          "fill-opacity": null,
          "stroke-width": (EDGE.wide.width * weight * k).toFixed(2),
          "stroke-opacity": EDGE.wide.opacity,
          "paint-order": null,
          "aria-hidden": "true",
        },
        `${what}: its wide edge, which no reader says aloud`,
      );
      assert.deepEqual(
        inkOf(name),
        {
          ...round,
          fill,
          "fill-opacity": null,
          "stroke-width": (EDGE.narrow.width * weight * k).toFixed(2),
          "stroke-opacity": EDGE.narrow.opacity,
          "paint-order": "stroke",
          "aria-hidden": null,
        },
        what,
      );
      const faint = name.closest("[opacity]:not(#layer-compass)");
      assert.equal(faint?.getAttribute("opacity"), undefined, `${what}: at full strength`);
    }
    const kinds = new Set(pairs.map(([, name]) => kindOf(name)));
    assert.deepEqual([...kinds].sort(), Object.keys(INKS).sort(), "the two sheets carry a name of every kind");
  }
});

test("a style with no paint writes each of its names once (Issue #1641)", () => {
  for (const style of PLAIN) {
    const names = all(sheetOf(world, { style }), NAMED).map((el) => `${el.textContent} ${settingOf(el)}`);
    assert.ok(names.length > 20, style);
    assert.deepEqual(names, [...new Set(names)], style);
  }
});

test("on a painted sheet a capital's and a castle town's names are in capitals and small letters, each at the spot its capitals have (Issue #1611 comment 8260566596)", () => {
  const place = ["x", "y", "text-anchor"];
  for (const widthPx of [1500, 3000]) {
    const k = widthPx / 1500;
    const painted = pairsOf(sheetOf(world, { widthPx })).map(([, name]) => name);
    const engraved = all(sheetOf(world, { widthPx, style: "antique" }), "#layer-settlements text");
    const great = world.settlements.flatMap((s, i) =>
      s.kind === "capital" || world.realms.seats.includes(i) ? [{ name: s.name, capital: s.kind === "capital" }] : [],
    );
    assert.ok(great.some((s) => s.capital) && great.some((s) => !s.capital), "chart 42 has both");
    for (const { name, capital } of great) {
      const drawn = painted.find((el) => el.textContent === name);
      assert.ok(drawn !== undefined, `${name} is in small letters`);
      const today = engraved.find((el) => el.textContent === name.toUpperCase())!;
      assert.deepEqual(attrsOf(drawn, place), attrsOf(today, place), name);
      assert.deepEqual(
        attrsOf(drawn, ["font-size", "letter-spacing", "font-weight"]),
        capital
          ? [(22 * k).toFixed(1), (0.3 * k).toFixed(2), "bold"]
          : [(16 * k).toFixed(1), (0.2 * k).toFixed(2), null],
        name,
      );
    }
  }
});

test("a painted sheet claims every room an antique one does and no other, so no name is lost or moved by its lettering (Issue #1611 comment 8260566596)", () => {
  for (const widthPx of [900, 1500, 3000]) {
    const roomsOf = (style: StyleName) => {
      const { ctx, labelled } = layOut(world, { ...FULL, style, widthPx });
      return { claimed: ctx.labels.claimed(), names: labelled.nameBoxes };
    };
    const painted = roomsOf("painted");
    assert.ok(painted.names.length > 20, "chart 42 has its names");
    assert.deepEqual(painted, roomsOf("antique"), `${widthPx} wide`);
  }
});

test("a painted sheet writes every name an antique one does, and each of them once, its sea's curved or slanted (Issue #1641)", () => {
  /** Water too near to land for the curve, and not for the plain name. */
  const shallow: World = { ...world, oceanDist: world.oceanDist.map((d) => Math.min(d, 5)) };
  const named = (doc: Document): string[] =>
    all(doc, NAMED)
      .filter((el) => el.getAttribute("aria-hidden") === null && el.closest("#layer-compass") === null)
      .map((el) => el.textContent.toUpperCase())
      .sort();
  const curves = [world, shallow].map((of) => {
    const painted = sheetOf(of);
    assert.deepEqual(named(painted), named(sheetOf(of, { style: "antique" })));
    return all(painted, "#layer-sea-name textPath").length;
  });
  assert.deepEqual(curves, [2, 0], "one sea's name is on its curve and the other's is not");
});

test("a realm's name on a painted sheet keeps its place, its size and its spacing (Issue #1611 comment 8260566596)", () => {
  const realms = world.names.realms.map((name) => name.toUpperCase());
  const settings = (els: ReadonlyArray<Element>): string[] =>
    els.filter((el) => realms.includes(el.textContent)).map(settingOf);
  const engraved = settings(all(sheetOf(world, { style: "antique" }), "#layer-feature-labels text"));
  assert.ok(engraved.length > 1, "chart 42 has several realms");
  assert.deepEqual(settings(pairsOf(sheetOf(world)).map(([, name]) => name)), engraved);
});

test("a small word on a painted sheet's panel or in its margin is thickened in its own colour, and no title is (Issue #1616)", () => {
  const panels = ["scalebar", "cartouche", "legend", "frame"].map((l) => `#layer-${l} text`).join();
  for (const widthPx of [1500, 3000]) {
    const sheet = sheetOf(world, { widthPx });
    const words = all(sheet, panels);
    const title = world.title.title;
    for (const word of words) {
      const inMargin = word.closest("#layer-frame") !== null;
      const own = word.getAttribute("fill");
      assert.deepEqual(
        attrsOf(word, ["stroke", "stroke-width", "stroke-linejoin", "paint-order"]),
        word.textContent === title
          ? [null, null, null, null]
          : [own, (0.35 * (inMargin ? 1 : widthPx / 1500)).toFixed(2), "round", null],
        `${word.textContent}, ${widthPx} wide`,
      );
    }
    assert.ok(words.some((word) => word.textContent === title) && words.length > 15, "the title is among them");
  }
  for (const style of PLAIN)
    assert.deepEqual(
      all(sheetOf(world, { style }), panels).filter((word) => word.getAttribute("stroke") !== null),
      [],
      style,
    );
});

test("the words a painted world was founded on are thickened in their own colour, as its chart number under them is (Issue #1616)", () => {
  const foundingText = "A cold green sea, and one town that will not say its name.";
  const founded: World = { ...world, recipe: { ...world.recipe, foundingText } };
  const words = all(sheetOf(founded), "#layer-cartouche text");
  const number = words.find((word) => word.textContent === `CHART № ${world.recipe.seed}`)!;
  const lines = words.filter((word) => word.closest("#cartouche-founding") !== null);
  assert.ok(lines.length > 1, "they run over a line");
  const [width, join] = attrsOf(number, ["stroke-width", "stroke-linejoin"]);
  for (const line of lines)
    assert.deepEqual(
      attrsOf(line, ["stroke", "stroke-width", "stroke-linejoin"]),
      [line.getAttribute("fill"), width, join],
      line.textContent,
    );
});
