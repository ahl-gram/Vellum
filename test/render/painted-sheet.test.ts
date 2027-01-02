import { test } from "node:test";
import assert from "node:assert/strict";
import { insideRing } from "../../src/prospect/town-plan/geom.ts";
import { THEMES as FIELDS, type ThemeName } from "../../src/render/layers/field.ts";
import { drawInTwoParts, layOut, renderMap, type RenderOptions } from "../../src/render/map-renderer.ts";
import { encodeJpeg } from "../../src/render/paint/jpeg.ts";
import { paint } from "../../src/render/paint/paint.ts";
import { layPlanes } from "../../src/render/paint/planes.ts";
import { readSheet, type PaintSource } from "../../src/render/paint/reading.ts";
import { seatStamps } from "../../src/render/paint/seats.ts";
import { joinPicture, PICTURE_VIEW, pictureSource } from "../../src/render/picture.ts";
import { STYLES, type StyleName } from "../../src/render/style.ts";
import { marginFor } from "../../src/render/transform.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld } from "../../src/world/region.ts";
import { all, FULL, sheetOf } from "../../test-support/painted-dom.ts";

const realms = generateWorld(defaultRecipe(42, { gridW: 160, gridH: 120 }));
const lone = generateWorld(defaultRecipe(3, { gridW: 160, gridH: 120 }));
const THEMES = Object.keys(FIELDS) as ThemeName[];

const naming = (el: Element): string => el.id || `an unnamed <${el.localName}> of ${el.children.length}`;
const laidIn = (doc: Document, parent: string): string[] => [...doc.querySelector(parent)!.children].map(naming);
const attrs = (els: ReadonlyArray<Element>, name: string): string[] => [
  ...new Set(els.map((el) => String(el.getAttribute(name)))),
];

const standsOn = (d: string, at: { readonly x: number; readonly y: number }): boolean =>
  d
    .split("Z")
    .map((ring) => [...ring.matchAll(/([-\d.]+) ([-\d.]+)/g)].map(([, x, y]) => ({ x: Number(x), y: Number(y) })))
    .filter((ring) => insideRing(at, ring)).length %
    2 ===
  1;

const DRAWN_OVER_THE_LAND = ["layer-roads", "layer-realm-borders"];
const DRAWN_LAST = [
  "layer-sea-decor",
  "layer-bestiary",
  "layer-sea-name",
  "layer-settlements",
  "layer-feature-labels",
  "layer-heraldry",
];

test("a painted sheet draws the ruled layers over its paint and no other, so nothing hides the picture (Issue #1641)", () => {
  assert.ok(realms.realms.seats.length > 1, "chart 42 has several realms");
  assert.equal(lone.realms.seats.length, 1, "chart 3 has one");
  const sheet = sheetOf(realms);
  assert.deepEqual(laidIn(sheet, "#map"), [
    "layer-sea-rose",
    "layer-land",
    "layer-realm-bands",
    ...DRAWN_OVER_THE_LAND,
    ...DRAWN_LAST,
  ]);
  assert.deepEqual(
    laidIn(sheetOf(lone, { arms: false, beasts: false }), "#map"),
    [
      "layer-sea-rose",
      "layer-land",
      "layer-roads",
      "layer-sea-decor",
      "layer-sea-name",
      "layer-settlements",
      "layer-feature-labels",
    ],
    "one realm has no border and no colour along it",
  );
  assert.deepEqual(laidIn(sheet, "svg"), [
    "an unnamed <title> of 0",
    "an unnamed <desc> of 0",
    "an unnamed <metadata> of 0",
    `an unnamed <defs> of ${sheet.querySelector("defs")!.children.length}`,
    "an unnamed <rect> of 0",
    "layer-paint",
    "map",
    "furniture",
    "an unnamed <g> of 0",
    "layer-frame",
  ]);
});

test("under a theme the painted land is covered and the theme lies on plain ground, with its rivers drawn (Issue #1616, ruling 10)", () => {
  const themeLayers: Readonly<Record<string, ReadonlyArray<string>>> = {
    vegetation: ["layer-field"],
    climate: ["layer-field", "layer-iso"],
    moisture: ["layer-field", "layer-wind-streams", "layer-iso"],
    population: ["layer-field"],
  };
  for (const theme of THEMES) {
    const sheet = sheetOf(realms, { theme });
    assert.deepEqual(
      laidIn(sheet, "#map"),
      ["layer-sea-rose", "layer-land", ...themeLayers[theme]!, "layer-rivers", ...DRAWN_OVER_THE_LAND, ...DRAWN_LAST],
      theme,
    );
    assert.deepEqual(attrs(all(sheet, "#layer-land path"), "fill"), [STYLES.painted.land], `${theme}: plain ground`);
    assert.deepEqual(attrs(all(sheet, "#layer-rivers path"), "stroke"), ["#4f98a0"], `${theme}: the river's line`);
  }
  assert.deepEqual(attrs(all(sheetOf(realms), "#layer-land path"), "fill"), ["none"], "with no theme the land is bare");
});

test("a painted sheet wears antique's theme colours, as the round's did (Issue #1616)", () => {
  const cells = (style: StyleName, theme: ThemeName): string[] =>
    attrs(all(sheetOf(realms, { style, theme }), "#layer-field rect"), "fill");
  for (const theme of THEMES) {
    assert.ok(cells("antique", theme).length > 1, `${theme}: more than one colour to compare`);
    assert.deepEqual(cells("painted", theme), cells("antique", theme), theme);
  }
});

test("the coast of a painted sheet is one path in the land's layer, and it, the realms' colours and the casings are sized with the sheet (Issue #1641)", () => {
  const [plain, wide] = [sheetOf(realms), sheetOf(realms, { widthPx: 3000 })];
  assert.deepEqual(
    all(plain, "#layer-land path").map((p) => [p.getAttribute("stroke-width"), p.getAttribute("stroke-opacity")]),
    [["1.5", "0.9"]],
  );
  const widths = (doc: Document, selector: string, over: number): string[] =>
    attrs(all(doc, selector), "stroke-width").map((w) => (Number(w) / over).toFixed(2));
  for (const strokes of [
    "#layer-land path",
    "#layer-realm-bands use",
    "#layer-roads > g path",
    "#layer-realm-borders > g path",
  ]) {
    assert.ok(widths(plain, strokes, 1).length > 0, `${strokes}: drawn`);
    assert.deepEqual(widths(wide, strokes, 2), widths(plain, strokes, 1), strokes);
  }
});

test("a realm's colour lies along its own side of the borders and nowhere else (Issue #1611 comment 8257315520)", () => {
  const sheet = sheetOf(realms);
  const { realmTint, proj } = layOut(realms, FULL).ctx;
  const borders = all(sheet, "#layer-realm-borders > path").map((p) => p.getAttribute("d")!);
  assert.ok(borders.length > 0, "chart 42 has borders");
  const seam = sheet.querySelector("#layer-realm-bands defs path");
  assert.equal(seam?.getAttribute("d"), borders.join(""), "the bands follow the borders themselves");
  const sides = all(sheet, "#layer-realm-bands > g");
  assert.deepEqual(
    sides.map((side) => attrs([...side.children], "stroke")),
    realmTint.map((tint) => [STYLES.painted.realmTints[tint]]),
    "one side to a realm, in its own colour",
  );
  assert.deepEqual(
    [...sides[0]!.children].map((band) => [band.getAttribute("stroke-width"), band.getAttribute("stroke-opacity")]),
    [
      ["17", "0.18"],
      ["10.5", "0.216"],
      ["5", "0.252"],
    ],
    "three strokes, strongest at the border",
  );
  const grounds = sides.map((side) => {
    const clip = /^url\(#(.+)\)$/.exec(side.getAttribute("clip-path") ?? "")?.[1];
    assert.ok(clip !== undefined, "a side is held to its realm's ground");
    return sheet.querySelector(`#layer-realm-bands > clipPath[id="${clip}"] path`)!.getAttribute("d");
  });
  assert.equal(new Set(grounds).size, realms.realms.seats.length, "each held to a ground of its own");
  realms.realms.seats.forEach((seat, realm) => {
    const town = realms.settlements[seat]!;
    const at = { x: proj.px(town.x), y: proj.py(town.y) };
    const holding = grounds.flatMap((ground, side) => (standsOn(ground!, at) ? [side] : []));
    assert.deepEqual(holding, [realm], `the seat of realm ${realm} stands on the ground its colour is held to`);
  });
  for (const band of sides.flatMap((side) => [...side.children]))
    assert.equal(band.getAttribute("href"), `#${seam.id}`);
});

test("on a painted sheet every road and border has its casing under it, a road's pale on the paint and dark under a theme (Issue #1641 comment 8263347827)", () => {
  for (const [theme, road] of [[undefined, "#e8cf9c"], ...THEMES.map((name) => [name, "#20160c"] as const)] as const) {
    const sheet = sheetOf(realms, { theme });
    for (const [layer, color, extra, opacity] of [
      ["layer-roads", road, 1.7, "0.6"],
      ["layer-realm-borders", "#e8cf9c", 1.9, "0.5"],
    ] as const) {
      const said = `${layer}, ${theme ?? "no theme"}`;
      const lines = all(sheet, `#${layer} > path`);
      const [casing, ...rest] = all(sheet, `#${layer} > g`);
      assert.ok(lines.length > 0 && casing !== undefined && rest.length === 0, `${said}: lines over one casing`);
      assert.ok(sheet.querySelector(`#${layer}`)!.firstElementChild === casing, `${said}: the casing lies underneath`);
      assert.equal(casing.getAttribute("opacity"), opacity, said);
      assert.deepEqual(attrs([...casing.children], "stroke"), [color], said);
      const shape = (els: Iterable<Element>, add: number): string[] =>
        [...els].map((p) => `${p.getAttribute("d")} ${(Number(p.getAttribute("stroke-width")) + add).toFixed(3)}`);
      assert.deepEqual(shape(casing.children, 0), shape(lines, extra), said);
    }
  }
});

test("each part of a painted sheet that lies off the land wears that ground's own inks (Issue #1616)", () => {
  const sheet = sheetOf(realms);
  const inksOf = (selector: string): string[] =>
    [
      ...new Set(
        all(sheet, `${selector} *`)
          .flatMap((el) => [el.getAttribute("stroke"), el.getAttribute("fill")])
          .filter((c): c is string => c !== null && c !== "none"),
      ),
    ].sort();
  const { ink, inkSoft, paper, road, realmKeyStroke, realmTints } = STYLES.painted;
  assert.deepEqual(inksOf("#layer-sea-decor"), ["#16323b", "#9cc4bb"]);
  assert.deepEqual(inksOf("#layer-bestiary"), ["#03141b", "#16323b", "#9cc4bb", "#dcefe8"]);
  assert.deepEqual(inksOf("#layer-sea-rose > g"), ["#02070b"]);
  assert.deepEqual(inksOf("#layer-frame"), ["#a88a54", "#dcc286"]);
  assert.deepEqual(inksOf("#layer-scalebar"), [ink, paper].sort());
  assert.deepEqual(inksOf("#layer-cartouche"), [ink, inkSoft, paper].sort());
  assert.deepEqual(attrs(all(sheet, "#layer-legend text"), "fill").sort(), [ink, inkSoft].sort());
  assert.deepEqual(
    inksOf("#layer-legend"),
    [ink, inkSoft, paper, road, realmKeyStroke, realmTints[0]!, "#4f98a0"].sort(),
    "the key's river is the panel's own, and its names are edged in the panel's paper",
  );
});

test("the bottom margin names a painted sheet's sea, and every other style by its name alone (Issue #1616, rulings 3 and 9)", () => {
  for (const style of Object.keys(STYLES) as StyleName[]) {
    const words = sheetOf(realms, { style }).querySelector("#layer-frame text")!.textContent;
    const named = style === "painted" ? "PAINTED, DEEP SEA" : style.toUpperCase();
    assert.equal(words, `VELLUMWORLDS.COM · CHART № 42 · ${named}`);
  }
});

// 2027-01-02: the most a letter of this line rises, falls and, averaged over the line, widens, in shares of its size, as Brave draws it over the five styles, the seven faces they name or fall to on a Mac and chart numbers up to 4294967295.
const LETTER = { rise: 0.731, fall: 0.196, width: 0.614 };

test("the bottom margin's line stands clear of the ticks, the inner rule and the panel's sides at every width, and shrinks only where it must (Issues #1654 and #1655)", () => {
  const num = (el: Element, name: string): number => Number(el.getAttribute(name));
  const shrunk: number[] = [];
  for (const style of Object.keys(STYLES) as StyleName[]) {
    for (const seed of [42, 4294967295]) {
      for (const widthPx of [400, 600, 900, 1100, 1500]) {
        const named = `${style}, chart ${seed}, at ${widthPx}`;
        const sheet = sheetOf({ ...realms, recipe: { ...realms.recipe, seed } }, { style, widthPx });
        const line = sheet.querySelector("#layer-frame text")!;
        const [size, spacing, y] = [num(line, "font-size"), num(line, "letter-spacing"), num(line, "y")];
        const [, inner, map] = all(sheet, "#layer-frame > rect") as [Element, Element, Element];
        const rule = num(inner, "y") + num(inner, "height") - num(inner, "stroke-width") / 2;
        const ticks = Math.max(
          ...all(sheet, "#layer-frame line").flatMap((tick) => [num(tick, "y1"), num(tick, "y2")]),
        );
        const panel = num(map, "y") + num(map, "height");
        assert.ok(panel < ticks && ticks < rule, `${named}: no strip was read`);
        const thick = style === "painted" ? num(line, "stroke-width") / 2 : 0;
        const [top, foot] = [y - LETTER.rise * size - thick, y + LETTER.fall * size + thick];
        assert.ok(top > ticks, `${named}: the line's top at ${top.toFixed(2)} meets the ticks at ${ticks.toFixed(2)}`);
        assert.ok(foot < rule, `${named}: the line's foot at ${foot.toFixed(2)} meets the rule at ${rule.toFixed(2)}`);
        const wide = line.textContent.length * (size * LETTER.width + spacing);
        assert.ok(wide < widthPx - 2 * marginFor(widthPx), `${named}: the line draws ${wide.toFixed(1)} wide`);
        assert.ok(Math.abs(spacing / size - 2.5 / 11) < 1e-9, `${named}: the spacing keeps to the size`);
        if (style === "painted")
          assert.equal(num(line, "stroke-width"), Number(((0.35 * size) / 11).toFixed(2)), named);
        if (widthPx >= 900) assert.equal(size, 11, named);
        else {
          shrunk.push(size);
          assert.ok(foot - top > 0.9 * (rule - ticks), `${named}: the line is ${size.toFixed(2)} where more would fit`);
        }
      }
    }
  }
  assert.ok(Math.max(...shrunk) < 11, "no line here has to shrink, so this reads nothing");
});

test("a sheet is drawn in two parts, and the two joined are the whole sheet byte for byte (Issue #1616, ruling 17)", () => {
  for (const opts of [{ widthPx: 400 }, { widthPx: 400, theme: "climate" }] as const) {
    const { lines, picture } = drawInTwoParts(realms, { ...FULL, ...opts });
    assert.ok(picture !== null, "a painted sheet has a picture to come");
    const drawn = picture();
    assert.ok(!lines.includes("data:image"), "the lines carry no picture");
    assert.match(lines, /<image id="layer-paint" x=[^>]*\/>/, "they carry an empty place for it");
    assert.match(
      lines,
      /<rect x="0" y="0" width="400" height="[\d.]+" fill="#060d12"\/>/,
      "and the dark margin the gold words are read on",
    );
    assert.match(drawn, /^data:image\/jpeg;base64,/);
    assert.ok(
      joinPicture(lines, drawn) === renderMap(realms, { ...FULL, ...opts }),
      "joined, they are the whole sheet",
    );
    assert.ok(
      joinPicture(lines, drawn).replace(` href="${drawn}"`, "") === lines,
      "and nothing but the picture is added",
    );
  }
});

test("a style with no paint has no second part (Issue #1641)", () => {
  for (const style of (Object.keys(STYLES) as StyleName[]).filter((s) => STYLES[s].paint === null)) {
    const { lines, picture } = drawInTwoParts(realms, { style });
    assert.equal(picture, null, style);
    assert.ok(!lines.includes("<image"), style);
    assert.ok(lines === renderMap(realms, { style }), style);
  }
});

test("the picture is this sheet's own paint: its world, its names, the style's look and the ruled quality (Issue #1616, rulings 22 and 23)", () => {
  const opts: RenderOptions = { ...FULL, widthPx: 400 };
  const { picture } = drawInTwoParts(realms, opts);
  assert.ok(picture !== null, "a painted sheet has a picture to come");
  const { ctx, labelled } = layOut(realms, opts);
  const { look } = STYLES.painted.paint!;
  const bytesFor = (names: typeof labelled.nameBoxes): string =>
    Buffer.from(encodeJpeg(paint(readSheet(pictureSource(ctx, names)), look, PICTURE_VIEW), 80)).toString("base64");
  const drawn = picture().split(",")[1]!;
  assert.ok(drawn === bytesFor(labelled.nameBoxes), "the painter's own bytes for this layout");
  assert.ok(drawn !== bytesFor([]), "and the names are among what it was handed");
});

test("the paint is one and a half dots to a unit of a 1500 sheet, whatever the sheet's own width (Issue #1616, ruling 22)", () => {
  assert.deepEqual(PICTURE_VIEW, { scale: 1.5, zoom: 1 });
});

test("at every width the picture lies true under its sheet's lines: the land under the towns and the coast, the clearings under the names (Issue #1641)", () => {
  type Points = ReadonlyArray<readonly [number, number]>;
  for (const widthPx of [900, 1500, 2000, 3000]) {
    const opts: RenderOptions = { ...FULL, widthPx };
    const { ctx, labelled } = layOut(realms, opts);
    const source = pictureSource(ctx, labelled.nameBoxes);
    const frame = sheetOf(realms, opts).querySelector("#layer-paint")!;
    assert.equal(frame.getAttribute("preserveAspectRatio"), "none", "the picture fills its frame");
    const [left, top, width, height] = ["x", "y", "width", "height"].map((name) => Number(frame.getAttribute(name)));
    const across = width! / source.proj.widthPx;
    const down = height! / source.proj.heightPx;
    const towns = (proj: typeof ctx.proj): Points => realms.settlements.map((t) => [proj.px(t.x), proj.py(t.y)]);
    const corners = (boxes: typeof labelled.nameBoxes): Points =>
      boxes.flatMap(({ x, y, w, h }) => [[x, y] as const, [x + w, y + h] as const]);
    const pairs: ReadonlyArray<readonly [what: string, painted: Points, drawn: Points]> = [
      ["towns", towns(source.proj), towns(ctx.proj)],
      ["coast", source.coast.flat(), ctx.coastRings.flat()],
      ["names", corners(source.names), corners(labelled.nameBoxes)],
    ];
    for (const [what, painted, drawn] of pairs) {
      assert.ok(
        drawn.length > 0 && painted.length === drawn.length,
        `${widthPx} wide, ${what}: as many as the sheet has`,
      );
      const off = painted.map(([x, y], i) =>
        Math.hypot(left! + x * across - drawn[i]![0], top! + y * down - drawn[i]![1]),
      );
      assert.ok(Math.max(...off) < 1e-6, `${widthPx} wide, ${what}: ${Math.max(...off)} off`);
    }
  }
});

test("a sheet of any width has the mountains and hills of the 1500 one (Issue #1641)", () => {
  const heights = (source: PaintSource): string[] => {
    const reading = readSheet(source);
    return seatStamps(reading, layPlanes(reading, PICTURE_VIEW))
      .filter((stamp) => stamp.kind !== "tree")
      .map((stamp) => `${stamp.kind} ${stamp.x.toFixed(2)} ${stamp.y.toFixed(2)} ${stamp.hh.toFixed(2)}`);
  };
  const { ctx: plain, labelled: named } = layOut(realms, { ...FULL, widthPx: 1500 });
  const itself = { proj: plain.proj, coast: plain.coastRings, names: named.nameBoxes };
  const own = heights({ ...pictureSource(plain, named.nameBoxes), ...itself });
  assert.ok(own.length > 0, "chart 42 has mountains");
  for (const widthPx of [1500, 900, 2000, 3000]) {
    const { ctx, labelled } = layOut(realms, { ...FULL, widthPx });
    assert.deepEqual(heights(pictureSource(ctx, labelled.nameBoxes)), own, `${widthPx} wide`);
  }
});

test("a close-up is refused in the painted style with a sentence, until one can be painted (Issue #1641)", () => {
  const window = { u0: 0.25, v0: 0.25, u1: 0.5, v1: 0.5 };
  const closeUp = generateRegionWorld(realms, { window, gridW: 160, gridH: 120, title: "a close-up" });
  assert.throws(() => renderMap(closeUp, { style: "painted" }), {
    message: "a close-up cannot be painted yet: draw the whole map, or draw the close-up in another style",
  });
  assert.match(renderMap(closeUp, { style: "antique" }), /^<svg/, "another style still draws it");
});

test("a sheet of any width has the reeds of the 1500 one, which are an engraved sheet's marsh tufts, and none under a theme (Issue #1641)", () => {
  const marshy = generateWorld(defaultRecipe(19, { gridW: 160, gridH: 120 }));
  const engraved = (widthPx: number): string[] => {
    const tufts = all(sheetOf(marshy, { style: "antique", widthPx }), '#layer-glyphs use[href="#gl-marsh"]');
    return tufts.map((tuft) => tuft.getAttribute("transform")!);
  };
  const handed = (opts: RenderOptions): string[] => {
    const { ctx, labelled } = layOut(marshy, { ...FULL, ...opts });
    return pictureSource(ctx, labelled.nameBoxes).reeds.map(
      ({ x, y, size }) => `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size.toFixed(2)})`,
    );
  };
  const sizeOf = (tuft: string): number => Number(/scale\((.+)\)/.exec(tuft)![1]);
  const plain = engraved(1500);
  assert.ok(plain.length > 0, "chart 19 has a marsh");
  assert.deepEqual(handed({ widthPx: 1500 }), plain, "1500 wide");
  for (const widthPx of [900, 2000, 3000]) {
    const k = widthPx / 1500;
    assert.ok(
      engraved(widthPx).some((tuft, i) => Math.abs(sizeOf(tuft) / k / sizeOf(plain[i]!) - 1) > 0.1),
      `${widthPx} wide, the engraved sheet has a tuft a tenth larger or smaller, which the painted one must not follow`,
    );
    assert.deepEqual(handed({ widthPx }), plain, `${widthPx} wide`);
  }
  for (const theme of THEMES) assert.deepEqual(handed({ theme }), [], `${theme} lies on plain ground`);
});
