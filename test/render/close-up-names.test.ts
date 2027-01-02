import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { regionPlateSpec } from "../../src/atlas/compose.ts";
import { generateRegionWorld } from "../../src/world/region.ts";
import type { NamedSettlement, World } from "../../src/world/types.ts";
import { boxOf } from "../../src/render/geometry.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { STYLES } from "../../src/render/style.ts";
import { nameSetting } from "../../src/render/layers/settlements.ts";
import type { SettlementTier } from "../../src/render/layers/settlement-marks.ts";
import { boxMeetsRiver } from "../../src/render/layers/river-clearance.ts";
import { glyphDensity, glyphsLayer, markStandsOn } from "../../src/render/layers/glyphs.ts";
import { SYMBOL_EXTENT } from "../../src/render/layers/glyph-symbols.ts";
import type { MarkKind } from "../../src/render/layers/glyph-clearance.ts";
import { glyphPoly, polysOverlap, textNodes, type Poly } from "../../test-support/label-geometry.ts";
import { antiqueCtxOf, SHEET_WIDTH, projOf, sheetOf } from "../../test-support/antique-sheet.ts";

function closeUp(seed: number, window: { u0: number; v0: number; u1: number; v1: number }): World {
  const world = generateWorld(defaultRecipe(seed));
  return generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "The Environs (band 5)", detail: true });
}

const TZE_B5 = closeUp(23, { u0: 0.546875, v0: 0.671875, u1: 0.578125, v1: 0.703125 });
const MANGKOA_B5 = closeUp(42, { u0: 0.49609375, v0: 0.3828125, u1: 0.52734375, v1: 0.4140625 });
const SEVEN_B5 = closeUp(7, { u0: 0.26171875, v0: 0.29296875, u1: 0.29296875, v1: 0.32421875 });

const STAL_PLATE = ((): World => {
  const world = generateWorld(defaultRecipe(15));
  const stal = world.settlements.find((s) => s.name === "Stal");
  assert.ok(stal, "Stal is a settlement of chart 15");
  return generateRegionWorld(world, regionPlateSpec(world, stal));
})();

type DrawnName = { readonly tier: SettlementTier; readonly slice: string };

function drawnGroup(svg: string, name: string): DrawnName {
  const at = svg.indexOf(`data-name="${name}"`);
  assert.notEqual(at, -1, `${name} has a settlement group`);
  const tier = svg.slice(0, at).match(/data-tier="([a-z]+)" $/)?.[1];
  assert.ok(tier, `${name} group carries its tier`);
  const nextGroup = svg.indexOf('<g class="settlement"', at);
  const labels = svg.indexOf('<g id="layer-feature-labels"', at);
  assert.notEqual(labels, -1, "the feature-labels layer follows the settlements");
  const end = nextGroup !== -1 && nextGroup < labels ? nextGroup : labels;
  return { tier: tier as SettlementTier, slice: svg.slice(at, end) };
}

function drawnCandidate(
  region: World,
  s: NamedSettlement,
  drawn: DrawnName,
): { readonly index: number; readonly wet: boolean; readonly firstWet: boolean } {
  const proj = projOf(region);
  const rivers = { cells: region.riverCells, w: region.elev.w, h: region.elev.h };
  const nodes = textNodes(drawn.slice);
  const { tries } = nameSetting(region, proj, s, drawn.tier, STYLES.antique.seatMark);
  assert.equal(nodes.length, 1, `${s.name}'s name is drawn once`);
  const node = nodes[0]!;
  const index = tries.findIndex(({ at }) => at.x === node.x && at.y === node.y && at.anchor === node.anchor);
  assert.ok(index >= 0, `${s.name}'s drawn label is one of its candidates`);
  return {
    index,
    wet: boxMeetsRiver(tries[index]!.box, rivers, proj),
    firstWet: boxMeetsRiver(tries[0]!.box, rivers, proj),
  };
}

const settlementNamed = (region: World, name: string): NamedSettlement => {
  const s = region.settlements.find((c) => c.name === name);
  assert.ok(s, `${name} is a settlement of the close-up`);
  return s;
};

test("a place name steps off its river on a close-up (Tze, chart 23, band 5)", () => {
  const read = drawnCandidate(TZE_B5, settlementNamed(TZE_B5, "Tze"), drawnGroup(sheetOf(TZE_B5), "Tze"));
  assert.equal(read.firstWet, true, "Tze's first choice sits on its river");
  assert.equal(read.wet, false, "the drawn spot covers no river cell");
});

test("a place name with no dry spot free keeps its place on its river (Mangkoa Mill, chart 42, band 5)", () => {
  const drawn = drawnGroup(sheetOf(MANGKOA_B5), "Mangkoa");
  assert.equal(drawn.tier, "mill");
  const read = drawnCandidate(MANGKOA_B5, settlementNamed(MANGKOA_B5, "Mangkoa"), drawn);
  assert.equal(textNodes(drawn.slice)[0]!.text, "Mangkoa Mill");
  assert.equal(read.wet, true, "it came through the second pass, on its river");
});

type ReadMark = {
  readonly symbol: string;
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly poly: Poly;
};

const MARK_USE = /<use href="#([a-z0-9-]+)"[^>]*transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)"/g;

function marksIn(layerSvg: string): ReadMark[] {
  const at = layerSvg.indexOf('<g id="layer-glyphs"');
  assert.notEqual(at, -1, "the glyph layer is drawn");
  const end = layerSvg.indexOf("</g>", at);
  assert.notEqual(end, -1, "the glyph layer closes");
  const slice = layerSvg.slice(at, end);
  const marks = [...slice.matchAll(MARK_USE)].map((m) => {
    const [symbol, x, y, scale] = [m[1] as string, Number(m[2]), Number(m[3]), Number(m[4])];
    const [x0, y0, x1, y1] = SYMBOL_EXTENT[symbol]!;
    const poly = [
      { x: x + x0 * scale, y: y + y0 * scale },
      { x: x + x1 * scale, y: y + y0 * scale },
      { x: x + x1 * scale, y: y + y1 * scale },
      { x: x + x0 * scale, y: y + y1 * scale },
    ];
    return { symbol, x, y, scale, poly };
  });
  assert.equal(marks.length, slice.split("<use ").length - 1, "every mark of the layer is read");
  return marks;
}

function namePolys(region: World, svg: string): { readonly place: Poly[]; readonly realm: Poly[] } {
  const settlements = svg.indexOf('<g id="layer-settlements"');
  const labels = svg.indexOf('<g id="layer-feature-labels"');
  assert.notEqual(settlements, -1, "the settlements layer is drawn");
  assert.notEqual(labels, -1, "the feature-labels layer is drawn");
  const realmNames = new Set(region.names.realms.map((r) => r.toUpperCase()));
  return {
    place: textNodes(svg.slice(settlements, labels)).map((n) => glyphPoly(n)),
    realm: textNodes(svg.slice(labels))
      .filter((n) => realmNames.has(n.text))
      .map((n) => glyphPoly(n)),
  };
}

const marksMeeting = (marks: ReadonlyArray<ReadMark>, names: ReadonlyArray<Poly>): number =>
  marks.filter((m) => names.some((n) => polysOverlap(m.poly, n))).length;

function readClearance(region: World): {
  readonly witnessPlace: number;
  readonly witnessRealm: number;
  readonly place: number;
  readonly realm: number;
  readonly placeNames: number;
  readonly realmNames: number;
} {
  const svg = sheetOf(region);
  const names = namePolys(region, svg);
  const uncleared = marksIn(renderSvg(glyphsLayer(antiqueCtxOf(region), [])!));
  const built = marksIn(svg);
  return {
    witnessPlace: marksMeeting(uncleared, names.place),
    witnessRealm: marksMeeting(uncleared, names.realm),
    place: marksMeeting(built, names.place),
    realm: marksMeeting(built, names.realm),
    placeNames: names.place.length,
    realmNames: names.realm.length,
  };
}

function assertCleared(region: World): void {
  const read = readClearance(region);
  assert.ok(read.placeNames > 0 && read.realmNames > 0, "a place name and a realm name are drawn");
  assert.ok(read.witnessPlace > 0, "uncleared, marks stand on place names");
  assert.ok(read.witnessRealm > 0, "uncleared, marks stand on realm names");
  assert.equal(read.place, 0, "no mark meets a place name");
  assert.equal(read.realm, 0, "no mark meets a realm name");
}

test("on a close-up no terrain mark meets a place or realm name (chart 7, band 5)", () => {
  assertCleared(SEVEN_B5);
});

test("the bound atlas's regional plate clears its names too (chart 15, the plate round Stal)", () => {
  assertCleared(STAL_PLATE);
});

test("a name kept on its river by the second pass is cleared too (Mangkoa Mill, chart 42, band 5)", () => {
  const read = readClearance(MANGKOA_B5);
  assert.ok(read.witnessPlace > 0, "uncleared, marks stand on place names");
  assert.equal(read.place, 0, "no mark meets a place name");
});

// 2027-01-01: NUMOWOPUA at a close-up capital's size, as Brave draws it in Georgia bold, the widest of the faces the styles list, less the space after its last letter.
const NUMOWOPUA_DRAWN = 192.54;

test("on a close-up no terrain mark meets a letter of a name wider than its length alone would say (NUMOWOPUA, chart 7, band 1, Issue #1640)", () => {
  const region = closeUp(7, { u0: 0.5, v0: 0.125, u1: 1, v1: 0.625 });
  const svg = sheetOf(region);
  const [name, ...others] = textNodes(svg).filter((n) => n.text === "NUMOWOPUA");
  assert.ok(name && others.length === 0, "the capital's name is drawn once");
  const lettersOf = glyphPoly(name, (NUMOWOPUA_DRAWN / name.text.length - name.letterSpacing) / name.fontSize);
  const uncleared = marksIn(renderSvg(glyphsLayer(antiqueCtxOf(region), [boxOf(glyphPoly(name))])!));
  assert.ok(marksMeeting(uncleared, [lettersOf]) > 0, "cleared for its length alone, marks stand on its last letters");
  assert.equal(marksMeeting(marksIn(svg), [lettersOf]), 0, "no mark meets a letter");
});

const KIND_OF_PREFIX: ReadonlyArray<readonly [string, MarkKind]> = [
  ["gl-mtn", "mtn"],
  ["gl-hill", "hill"],
  ["gl-tree", "tree"],
  ["gl-marsh", "marsh"],
  ["gl-dune", "dune"],
];

test("every terrain mark on a close-up stands on ground of its own kind", () => {
  for (const region of [SEVEN_B5, STAL_PLATE]) {
    const proj = projOf(region);
    const { elevSpan } = antiqueCtxOf(region);
    const { w, data } = region.elev;
    const marks = marksIn(sheetOf(region));
    assert.ok(marks.length > 0, "the sheet draws marks");
    const strays = marks.filter((m) => {
      const kind = KIND_OF_PREFIX.find(([prefix]) => m.symbol.startsWith(prefix))![1];
      const gx = Math.round((m.x - proj.margin) / proj.scale);
      const gy = Math.round((m.y - proj.margin) / proj.scale);
      const i = gx + gy * w;
      const e = data[i] as number;
      return !(e > region.seaLevel && markStandsOn(kind, (e - region.seaLevel) / elevSpan, region.biomes[i] as number));
    });
    assert.equal(strays.length, 0, `${strays.length} marks stand on ground not their own`);
  }
});

const SPACING_BY_PREFIX: ReadonlyArray<readonly [string, number]> = [
  ["gl-mtn", 15],
  ["gl-hill", 13],
  ["gl-tree", 12.5],
  ["gl-marsh", 12],
  ["gl-dune", 17],
];

const markKey = (m: ReadMark): string => `${m.symbol}|${m.x}|${m.y}|${m.scale}`;

test("a slid mark moves no farther than half its kind's spacing at the sheet's spread", () => {
  for (const region of [SEVEN_B5, STAL_PLATE]) {
    const spread = (SHEET_WIDTH / 1500) * glyphDensity(region.elev.w, region.region).zoom;
    const uncleared = marksIn(renderSvg(glyphsLayer(antiqueCtxOf(region), [])!));
    const built = marksIn(sheetOf(region));
    const left = new Map<string, number>();
    for (const m of uncleared) left.set(markKey(m), (left.get(markKey(m)) ?? 0) + 1);
    const slid = built.filter((m) => {
      const n = left.get(markKey(m)) ?? 0;
      if (n === 0) return true;
      left.set(markKey(m), n - 1);
      return false;
    });
    const origins = uncleared.filter((m) => (left.get(markKey(m)) ?? 0) > 0);
    assert.ok(slid.length > 0, "the yield slides some marks");
    for (const m of slid) {
      const spacing = SPACING_BY_PREFIX.find(([prefix]) => m.symbol.startsWith(prefix))![1];
      const nearest = Math.min(
        ...origins
          .filter((o) => o.symbol === m.symbol && o.scale === m.scale)
          .map((o) => Math.abs(o.x - m.x) + Math.abs(o.y - m.y)),
      );
      assert.ok(
        nearest <= 0.5 * spacing * spread + 0.3,
        `${m.symbol} slid ${nearest} px, past half of ${spacing} x ${spread}`,
      );
    }
  }
});
