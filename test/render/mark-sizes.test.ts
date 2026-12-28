import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { generateRegionWorld, regionTitle } from "../../src/world/region.ts";
import type { NamedSettlement, World } from "../../src/world/types.ts";
import { createRng } from "../../src/core/rng.ts";
import { minMax } from "../../src/core/grid.ts";
import { createLabelArena, type RenderCtx } from "../../src/render/context.ts";
import { boxesOverlap, type Box } from "../../src/render/geometry.ts";
import { createProjection, marginFor } from "../../src/render/transform.ts";
import { featureLabelsLayer } from "../../src/render/layers/feature-labels.ts";
import { nameSetting, settlementsLayer } from "../../src/render/layers/settlements.ts";
import { renderMap } from "../../src/render/map-renderer.ts";
import { glyphPoly, overlapFraction, polysOverlap, textNodes, type Poly } from "../../test-support/label-geometry.ts";
import { renderSvg } from "../../src/render/svg.ts";
import { STYLES, type MapStyle, type StyleName } from "../../src/render/style.ts";
import { MAX_DETAIL } from "../../src/terrain/heightfield.ts";
import {
  finerMarkBox,
  markBox,
  markGrowth,
  markLadder,
  markScale,
  settlementGlyph,
  type SettlementTier,
} from "../../src/render/layers/settlement-marks.ts";
import { attrsOf, inkExtent, type Extent } from "../../test-support/dress-svg.ts";
import { sheetOf } from "../../test-support/antique-sheet.ts";

const largerSide = (e: Extent): number => Math.max(e.x1 - e.x0, e.y1 - e.y0);

const world56 = generateWorld(defaultRecipe(56));
const AELEGWEI_B5 = { u0: 191 / 256, v0: 183 / 256, u1: 191 / 256 + 1 / 32, v1: 183 / 256 + 1 / 32 };
const spec = {
  window: AELEGWEI_B5,
  gridW: 320,
  gridH: 240,
  title: regionTitle(world56, AELEGWEI_B5),
};
const BARE = generateRegionWorld(world56, spec);

const atDepth = (level: number): World => ({ ...BARE, region: { ...BARE.region!, detail: level } });

const glyphCtx = (world: World, name: StyleName): RenderCtx =>
  ({ world, style: STYLES[name], proj: { widthPx: 1500 } }) as unknown as RenderCtx;

const sizeOf = (tier: SettlementTier, world: World, name: StyleName): number =>
  largerSide(inkExtent(renderSvg(settlementGlyph(tier, 100, 100, glyphCtx(world, name), markScale(tier, world)))));

const DRESSES: ReadonlyArray<StyleName> = ["antique", "topographic", "ink", "nautical"];

test("on a close-up the marks keep the ruled order at every depth, in every dress (Issue #1104)", () => {
  for (const dress of DRESSES) {
    for (let level = 0; level <= 5; level++) {
      const w = atDepth(level);
      const size = (tier: SettlementTier): number => sizeOf(tier, w, dress);
      const where = `${dress}, level ${level}`;
      const chain: ReadonlyArray<readonly [SettlementTier, SettlementTier]> = [
        ["capital", "seat"],
        ["seat", "town"],
        ["town", "village"],
        ["village", "hamlet"],
        ["village", "farmstead"],
        ["village", "mill"],
      ];
      for (const [bigger, smaller] of chain) {
        assert.ok(
          size(bigger) > size(smaller),
          `${where}: ${bigger} ${size(bigger).toFixed(2)} is not over ${smaller} ${size(smaller).toFixed(2)}`,
        );
      }
    }
  }
});

const DEEP = generateRegionWorld(world56, { ...spec, detail: true });

function sheetMark(svg: string, tier: SettlementTier, nth = 0): Extent {
  let at = -1;
  for (let i = 0; i <= nth; i++) {
    at = svg.indexOf(`data-tier="${tier}"`, at + 1);
    assert.notEqual(at, -1, `the sheet draws a ${tier} (number ${nth})`);
  }
  const stops = ["<text", '<g class="settlement"', '<g id="layer-'].map((s) => svg.indexOf(s, at));
  const end = Math.min(...stops.filter((n) => n !== -1));
  return inkExtent(svg.slice(at, end));
}

function keyCapital(svg: string): Extent {
  const legend = svg.indexOf('<g id="layer-legend"');
  assert.notEqual(legend, -1, "the sheet draws a key");
  const at = svg.indexOf('<g class="settlement-capital">', legend);
  assert.notEqual(at, -1, "the key has a capital row");
  return inkExtent(svg.slice(at, svg.indexOf("</g></g>", at)));
}

const sideOf = (e: Extent): readonly [number, number] => [e.x1 - e.x0, e.y1 - e.y0];

test("a detailed close-up draws its marks larger by its depth's growth, its key keeps the ladder, and the order holds on the drawn sheet (Issue #1104)", () => {
  assert.equal(DEEP.region!.detail, 5, "the detailed close-up carries the Glass's deepest band");
  assert.equal(BARE.region!.detail, 0, "a bare survey carries level 0");
  for (const w of [DEEP, BARE])
    assert.ok(
      w.settlements.some((s) => s.kind === "capital"),
      "it holds a capital",
    );
  const deep = sheetOf(DEEP);
  const bare = sheetOf(BARE);

  const growth = largerSide(sheetMark(deep, "capital")) / largerSide(sheetMark(bare, "capital"));
  assert.ok(markGrowth(DEEP) > 1, "a detailed band-5 survey grows its marks");
  assert.ok(
    Math.abs(growth / markGrowth(DEEP) - 1) < 1e-6,
    `the drawn capital grows ${growth}, the growth is ${markGrowth(DEEP)}`,
  );

  const [kdw, kdh] = sideOf(keyCapital(deep));
  const [kbw, kbh] = sideOf(keyCapital(bare));
  assert.ok(Math.abs(kdw - kbw) < 1e-6 && Math.abs(kdh - kbh) < 1e-6, "the key's capital does not grow with depth");
  const sheetBare = sideOf(sheetMark(bare, "capital"));
  assert.ok(Math.abs(kbw - sheetBare[0]) < 1e-6 && Math.abs(kbh - sheetBare[1]) < 1e-6, "the key draws the ladder");

  const capital = largerSide(sheetMark(deep, "capital"));
  const village = largerSide(sheetMark(deep, "village"));
  const hamlet = largerSide(sheetMark(deep, "hamlet"));
  assert.ok(capital > village && village > hamlet, `drawn capital ${capital} > village ${village} > hamlet ${hamlet}`);
  for (const tier of ["farmstead", "mill"] as const) {
    const count = deep.split(`data-tier="${tier}"`).length - 1;
    assert.ok(count > 0, `the sheet draws a ${tier}`);
    for (let n = 0; n < count; n++) {
      const side = largerSide(sheetMark(deep, tier, n));
      assert.ok(side < village, `a drawn ${tier} (${side}) stays under the village (${village})`);
    }
  }
});

const TIERS: ReadonlyArray<SettlementTier> = ["capital", "seat", "town", "village", "hamlet", "farmstead", "mill"];

test("growth rises with the survey's depth, stops at the Glass's deepest band, and never reaches a world sheet (Issue #1104)", () => {
  assert.equal(markGrowth(atDepth(0)), 1, "a bare survey draws the ladder alone");
  for (let n = 0; n < 5; n++) {
    assert.ok(markGrowth(atDepth(n + 1)) > markGrowth(atDepth(n)), `level ${n + 1} grows past level ${n}`);
  }
  assert.equal(markGrowth(atDepth(MAX_DETAIL)), markGrowth(atDepth(5)), "growth stops at the deepest band");
  for (const tier of TIERS) {
    assert.equal(markLadder(tier, world56), 1, `a world sheet draws the ${tier} on no ladder`);
    assert.equal(markScale(tier, world56), 1, `a world sheet draws the ${tier} ungrown`);
  }
});

function layerCtx(region: World, style: MapStyle = STYLES.antique): RenderCtx {
  const { max } = minMax(region.elev);
  return {
    world: region,
    style,
    proj: createProjection(region.elev.w, region.elev.h, 1500, marginFor(1500)),
    coastRings: [],
    elevSpan: Math.max(1e-9, max - region.seaLevel),
    rng: createRng(region.recipe.seed).fork("render"),
    realmTint: [],
    labels: createLabelArena(),
  };
}

const extentBox = (e: Extent): Box => ({ x: e.x0, y: e.y0, w: e.x1 - e.x0, h: e.y1 - e.y0 });

const corners = ({ x0, x1, y0, y1 }: Extent): Poly => [
  { x: x0, y: y0 },
  { x: x1, y: y0 },
  { x: x1, y: y1 },
  { x: x0, y: y1 },
];

function seatedDeep(): { readonly world: World; readonly seat: NamedSettlement } {
  const at = DEEP.settlements.findIndex((s) => s.kind === "capital");
  assert.notEqual(at, -1, "the close-up holds a capital");
  const seat = { ...DEEP.settlements[at]!, kind: "town" as const };
  const settlements = DEEP.settlements.map((s, i) => (i === at ? seat : s));
  return { world: { ...DEEP, settlements, realms: { ...DEEP.realms, seats: [at] } }, seat };
}

for (const tier of ["capital", "seat"] as const) {
  test(`on a close-up a ${tier}'s name is never set on its own mark (Issue #1104)`, () => {
    const { world, seat } =
      tier === "seat" ? seatedDeep() : { world: DEEP, seat: DEEP.settlements.find((s) => s.kind === "capital") };
    assert.ok(seat, "the close-up holds the settlement");
    const ctx = layerCtx(world);
    const { tries } = nameSetting(world, ctx.proj, seat, tier, ctx.style.seatMark);
    ctx.labels.claim(tries[0]!.box);
    ctx.labels.claim(tries[1]!.box);
    const svg = renderSvg(settlementsLayer(ctx).finish().node);

    const at = svg.indexOf(`data-tier="${tier}"`);
    assert.notEqual(at, -1, `the ${tier} is drawn`);
    const textAt = svg.indexOf("<text", at);
    assert.notEqual(textAt, -1, `the ${tier} is named`);
    const castle = inkExtent(svg.slice(at, textAt));
    assert.ok(
      boxesOverlap(tries[2]!.box, extentBox(castle)),
      "the north spot lies on the castle, so the hazard is live",
    );

    const names = textNodes(svg.slice(textAt, svg.indexOf("</g>", textAt)));
    assert.equal(names.length, 1, "the name is drawn once");
    assert.equal(polysOverlap(glyphPoly(names[0]!), corners(castle)), false, "the name stands off its own castle");
  });
}

test("on a close-up a capital's or a seat's name begins past the outer edge of its own mark, a star's ring included, in every dress (Issue #1133)", () => {
  for (const dress of DRESSES) {
    for (const [tier, world] of [["capital", DEEP] as const, ["seat", seatedDeep().world] as const]) {
      const svg = renderMap(world, { style: dress });
      const at = svg.indexOf(`data-tier="${tier}"`);
      const outline = /<(?:path|circle)\b[^>]*>/.exec(svg.slice(at))![0];
      const edge = sheetMark(svg, tier).x1 + Number(attrsOf(outline)["stroke-width"]) / 2;
      const name = textNodes(svg.slice(at))[0]!;
      assert.equal(name.anchor, "start", `${dress} ${tier}: its name is set east of its mark`);
      assert.ok(
        name.x > edge,
        `${dress} ${tier}: its name begins ${(name.x - edge).toFixed(2)} px past its mark's edge`,
      );
    }
  }
});

test("the room between a capital's or a seat's mark and the name east of it is the same at every depth, in every dress (Issue #1133)", () => {
  const { proj } = layerCtx(BARE);
  const seat = BARE.settlements.find((s) => s.kind === "capital")!;
  for (const dress of DRESSES) {
    const { seatMark } = STYLES[dress];
    for (const tier of ["capital", "seat"] as const) {
      const room = (level: number): number => {
        const world = atDepth(level);
        const east = nameSetting(world, proj, seat, tier, seatMark).tries.find(({ at }) => at.anchor === "start")!;
        const { x, w } = markBox(tier, proj.px(seat.x), proj.py(seat.y), markScale(tier, world), seatMark);
        return east.at.x - (x + w);
      };
      for (let level = 1; level <= 5; level++)
        assert.ok(
          Math.abs(room(level) - room(0)) < 1e-6,
          `${dress} ${tier}, level ${level}: ${room(level).toFixed(2)} px of room, ${room(0).toFixed(2)} at level 0`,
        );
    }
  }
});

const castleStyle = (featureNamesKeepOff: boolean): MapStyle => ({
  ...STYLES.antique,
  seatMark: { ...STYLES.antique.seatMark, featureNamesKeepOff },
});

const world24 = generateWorld(defaultRecipe(24));

function castleBoxes({ world, proj, style }: RenderCtx): Map<string, Box> {
  const boxes = new Map<string, Box>();
  for (const [i, s] of world.settlements.entries()) {
    const tier = s.kind === "capital" ? "capital" : world.realms.seats.includes(i) ? "seat" : null;
    if (tier) boxes.set(s.name, markBox(tier, proj.px(s.x), proj.py(s.y), markScale(tier, world), style.seatMark));
  }
  return boxes;
}

test("a mark that asks feature names to keep off claims the box it is drawn in after the place names set before them, and one that does not claims nothing (Issue #1617)", () => {
  for (const [where, world] of [["chart 24", world24] as const, ["the close-up", DEEP] as const]) {
    const [off, on] = [false, true].map((asks) => {
      const ctx = layerCtx(world, castleStyle(asks));
      const draft = settlementsLayer(ctx);
      const boxes = castleBoxes(ctx);
      assert.ok(boxes.size > 0, `${where} draws a castle`);
      for (const [name, box] of boxes) {
        const corner = { x: box.x + 0.05, y: box.y + 0.05, w: 0.1, h: 0.1 };
        assert.equal(ctx.labels.tryClaim(corner, 0), !asks, `${where}, ${name}: asking ${asks}, its corner is free`);
      }
      return renderSvg(draft.finish().node);
    });
    assert.ok(off === on, `${where}: asking moves no place name`);
  }
});

test("The Rawechou Waters lies on chart 24's castle, and no feature name lies there when the mark asks (Issue #1617)", () => {
  const onCastle = (asks: boolean): number => {
    const ctx = layerCtx(world24, castleStyle(asks));
    settlementsLayer(ctx);
    const names = textNodes(renderSvg(featureLabelsLayer(ctx, null).node));
    const { x, y, w, h } = castleBoxes(ctx).get("Doun")!;
    const castle = corners({ x0: x, x1: x + w, y0: y, y1: y + h });
    return Math.max(...names.map((n) => overlapFraction(glyphPoly(n), castle)));
  };
  assert.ok(onCastle(false) > 0.5, "not asked, it covers the castle");
  assert.equal(onCastle(true), 0, "asked, it leaves the castle clear");
});

test("inkExtent reads lines, curves and circles, and refuses an empty fragment (Issue #1104)", () => {
  const e = inkExtent('<path d="M0 0Q5 -9 10 0L10 4Z"/><circle cx="20" cy="2" r="3"/>');
  assert.deepEqual(e, { x0: 0, y0: -9, x1: 23, y1: 5 });
  assert.throws(() => inkExtent('<text x="1">none</text>'));
});

test("the box a name must clear is the box the mark is drawn in, for every tier in every dress (Issue #1104)", () => {
  const deep = atDepth(5);
  for (const dress of DRESSES) {
    for (const tier of TIERS) {
      const scale = markScale(tier, deep);
      const drawn = inkExtent(renderSvg(settlementGlyph(tier, 100, 100, glyphCtx(deep, dress), scale)));
      const box = markBox(tier, 100, 100, scale, STYLES[dress].seatMark);
      const where = `${dress} ${tier}`;
      for (const [got, want] of [
        [box.x, drawn.x0],
        [box.y, drawn.y0],
        [box.x + box.w, drawn.x1],
        [box.y + box.h, drawn.y1],
      ] as const) {
        assert.ok(Math.abs(got - want) < 0.02, `${where}: the box edge ${got} is not the drawn edge ${want}`);
      }
    }
  }
});

test("a farmstead's or mill's room is claimed at the size its mark is drawn (Issue #1104)", () => {
  const ctx = layerCtx(DEEP);
  settlementsLayer(ctx);
  const k = ctx.proj.widthPx / 1500;
  const finer = DEEP.settlements.filter((s) => s.kind === "farmstead" || s.kind === "mill");
  assert.ok(finer.length > 0, "the close-up holds a farmstead or a mill");
  for (const s of finer) {
    const box = finerMarkBox(s.kind, ctx.proj.px(s.x), ctx.proj.py(s.y), k * markScale(s.kind, DEEP));
    const corner = { x: box.x + 0.05, y: box.y + 0.05, w: 0.1, h: 0.1 };
    assert.equal(ctx.labels.tryClaim(corner, 0), false, `${s.name}: the corner of its drawn mark is already claimed`);
  }
});
