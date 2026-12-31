// Issue #1616, second sitting, B. One of today's dresses set from the engine's own layers in renderMap's order (src/render/map-renderer.ts), so that its marks and its name rule can be changed and nothing else. Changed in nothing, it is renderMap's sheet byte for byte (probe/checks.ts), which is what makes the changed ones true placings and not stand-ins.
import { createRng } from "../../../src/core/rng.ts";
import { minMax } from "../../../src/core/grid.ts";
import { coastId, coastRingsGrid } from "../../../src/render/coast.ts";
import { createLabelArena, type RenderCtx } from "../../../src/render/context.ts";
import type { Box } from "../../../src/render/geometry.ts";
import { beastsLayer } from "../../../src/render/layers/beasts.ts";
import { cartoucheLayer, planCartouche } from "../../../src/render/layers/cartouche.ts";
import { compassLayer, planCompass, rhumbLayer } from "../../../src/render/layers/compass.ts";
import { currentsLayer } from "../../../src/render/layers/currents.ts";
import { featureLabelsLayer } from "../../../src/render/layers/feature-labels.ts";
import { frameLayer } from "../../../src/render/layers/frame.ts";
import { glyphSymbolDefs } from "../../../src/render/layers/glyph-symbols.ts";
import { glyphsLayer } from "../../../src/render/layers/glyphs.ts";
import { realmNameBox } from "../../../src/render/layers/glyph-clearance.ts";
import { heraldryLayer } from "../../../src/render/layers/heraldry.ts";
import { contoursLayer, hypsometricLayer, landLayer } from "../../../src/render/layers/land.ts";
import { legendLayer, planLegend } from "../../../src/render/layers/legend.ts";
import { realmBordersLayer, realmTintsLayer } from "../../../src/render/layers/realms.ts";
import { boxMeetsRiver } from "../../../src/render/layers/river-clearance.ts";
import { riversLayer } from "../../../src/render/layers/rivers.ts";
import { roadsLayer } from "../../../src/render/layers/roads.ts";
import { planScalebar, scalebarBacking, scalebarLayer } from "../../../src/render/layers/scalebar.ts";
import { seaDecorLayer } from "../../../src/render/layers/sea-decor.ts";
import { markGrowth } from "../../../src/render/layers/settlement-marks.ts";
import { settlementsLayer } from "../../../src/render/layers/settlements.ts";
import { soundingsLayer } from "../../../src/render/layers/soundings.ts";
import { textureDefs, textureOverlay } from "../../../src/render/layers/texture.ts";
import { oceanLayer, waterlinesLayer } from "../../../src/render/layers/water.ts";
import { windsLayer } from "../../../src/render/layers/winds.ts";
import { realmTintIndices } from "../../../src/render/realm-tints.ts";
import { recipeAttrs, recipeMetadataNode, regionRecipeAttrs, type RegionRecipe } from "../../../src/render/recipe-meta.ts";
import { STYLES, type MapStyle } from "../../../src/render/style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { createProjection, marginFor } from "../../../src/render/transform.ts";
import { coastSmoothingIterations } from "../../../src/terrain/contours.ts";
import type { World } from "../../../src/world/types.ts";
import { namesThenBeasts } from "./beasts.ts";
import { penDress } from "./dress.ts";
import { byDepth, DOT, layNames, recordingOf, seatsOf, todaysSheet, type Loose, type Rule, type Seat, type SetName, type WaterName } from "./names.ts";
import { dressNib } from "./pen.ts";
import { FINE_FROM } from "./places.ts";

const A = STYLES.antique;
/** Antique's own ink and paper. The shade between them, for the side of a roof away from the sun, is mine, and so is the weight of the pen: heavier and darker on the whole map, where a fine line would fade beside the mountains, finer on a close-up. */
export const ANTIQUE_NIB = dressNib("antique", A.ink, A.paper, "#d9c8a4");
export const ANTIQUE_FAR = { ...dressNib("antique", A.ink, A.paper, "#b39a70"), line: 1.75 }, ANTIQUE_NEAR = { ...ANTIQUE_NIB, line: 1.3 };
/** "today" is the engine's own marks; "pictures" the redrawn ones; "dots" the redrawn castles beside today's dots for a town and a village. */
export type Marks = "today" | "pictures" | "dots";
export type AntiqueOptions = { readonly marks?: Marks; readonly rule?: Rule; readonly recipe?: RegionRecipe; readonly legend?: boolean };
export type AntiquePlan = { readonly svg: string; readonly seats: ReadonlyArray<Seat>; readonly placed: ReadonlyArray<SetName>; readonly waters: ReadonlyArray<WaterName>; readonly stayed: ReadonlyArray<WaterName>; readonly loose: ReadonlyArray<Loose>; readonly realms: ReadonlyArray<Box>; readonly panels: ReadonlyArray<Box> };

const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");
const SHAPES = "0.7";
/** The engine's own lettering for each kind of name (labelNode in settlements.ts, and the river, lake and forest nodes in feature-labels.ts). */
const settled = (n: SetName, s: MapStyle, k: number): SvgNode => ({ ...n.node, attrs: { ...n.node.attrs, ...(n.seat.ruined ? { "fill-opacity": SHAPES } : {}), fill: s.labelColor, stroke: s.labelHalo, "stroke-width": 2.8 * k, "paint-order": "stroke" } });
const watered = (n: WaterName, s: MapStyle, k: number): SvgNode => ({
  ...n.node,
  attrs: { ...n.node.attrs, ...(n.kind === "river" ? { fill: s.river, stroke: s.labelHalo, "stroke-width": (2.4 * k).toFixed(1), "paint-order": "stroke", "stroke-linejoin": "round" } : n.kind === "lake" ? { fill: s.river, "fill-opacity": 0.9 } : { fill: s.labelColor, "fill-opacity": 0.75, stroke: s.labelHalo, "stroke-width": 2.2 * k, "paint-order": "stroke" }) },
});

export function antiqueSheet(world: World, opts: AntiqueOptions = {}): AntiquePlan {
  const marks = opts.marks ?? "today", rule = opts.rule ?? "fall", style = A, widthPx = 1500, k = 1, region = world.region, growth = markGrowth(world), dress = penDress(growth < FINE_FROM ? ANTIQUE_FAR : ANTIQUE_NEAR);
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  const coast = coastRingsGrid(world, coastSmoothingIterations(widthPx)).map((ring) => ring.map(([x, y]) => [proj.px(x), proj.py(y)] as const));
  const arena = marks === "today" ? createLabelArena() : recordingOf();
  const ctx: RenderCtx = {
    world, style, proj, coastRings: coast, elevSpan: Math.max(1e-9, minMax(world.elev).max - world.seaLevel), rng: createRng(world.recipe.seed).fork("render"), labels: arena, theme: undefined,
    realmTint: region?.parentRealmLabels ? realmTintIndices(region.parentRealmLabels, region.worldGridW, region.worldGridH ?? world.elev.h, world.realms.seats.length, style) : realmTintIndices(world.realms.labels, world.elev.w, world.elev.h, world.realms.seats.length, style),
  };
  const cartouche = planCartouche(ctx); arena.claim(cartouche.rect);
  const scalebar = planScalebar(ctx, cartouche.rect); arena.claim(scalebar.box);
  const legend = opts.legend ? planLegend(ctx, [cartouche.rect, scalebar.box]) : null; if (legend) arena.claim(legend.box);
  const compass = planCompass(ctx, cartouche, scalebar.box, legend?.box); if (compass) arena.claim(compass.box);
  const room = region === undefined ? null : { furniture: [cartouche.rect, scalebarBacking(scalebar.box, k), ...(legend ? [legend.box] : []), ...(compass ? [compass.box] : [])], dry: (b: Box) => !boxMeetsRiver(b, { cells: world.riverCells, w: world.elev.w, h: world.elev.h }, proj) };

  const seats = marks === "today" ? [] : seatsOf(ctx, dress, marks === "dots");
  let settlements: SvgNode, features: ReturnType<typeof featureLabelsLayer>, nameBoxes: ReadonlyArray<Box>, placed: ReadonlyArray<SetName> = [], waters: ReadonlyArray<WaterName> = [], stayed: ReadonlyArray<WaterName> = [], loose: ReadonlyArray<Loose> = [];
  let bestiary: SvgNode | null;
  if (marks === "today") {
    const draft = settlementsLayer(ctx);
    features = featureLabelsLayer(ctx, room);
    const done = draft.finish();
    settlements = done.node; nameBoxes = done.nameBoxes; bestiary = beastsLayer(ctx, cartouche, compass);
  } else {
    const own = arena as ReturnType<typeof recordingOf>, set0 = [...own.boxes], walls = [cartouche.rect, scalebarBacking(scalebar.box, k), ...(legend ? [legend.box] : [])], base = rule === "stay" ? todaysSheet({ ...ctx, labels: recordingOf() }, seats, !!legend) : null;
    const done = namesThenBeasts((more) => { const l = layNames(ctx, seats, rule, room, [...set0, ...more], base, walls); return { laid: l, arena: recordingOf(l.boxes) }; }, ctx, cartouche, compass, set0, base, true), { laid } = done;
    for (const b of done.boxes.slice(set0.length)) own.claim(b);
    bestiary = done.bestiary;
    ({ placed, waters, stayed, loose } = laid);
    features = { ...laid.features, node: { ...laid.features.node, children: [...laid.features.node.children, ...[...waters].sort((a, b) => ORDER[a.kind] - ORDER[b.kind]).map((n) => watered(n, style, k))] } };
    nameBoxes = placed.map((p) => p.box);
    const tintOf = (r: number | null): string | null => (r === null ? null : style.realmTints[ctx.realmTint[r]!]!);
    settlements = el("g", { id: "layer-settlements" }, [
      ...[...seats].sort(byDepth).map((s) => el("g", { class: "settlement", "data-idx": String(s.i) }, s.dot ? [dotMark(s, style)] : dress.on(s.kind, { x: s.x, y: s.y, k: s.k }, growth, tintOf(s.realm), undefined as never))),
      ...placed.map((p) => settled(p, style, k)),
    ]);
  }
  const decor = seaDecorLayer(ctx, cartouche, compass, { serpent: bestiary === null }), heraldry = heraldryLayer(ctx, features.realmAnchors);
  const boxes = [...nameBoxes, ...features.realmAnchors.map(realmNameBox)];
  const coastD = coast.map((r) => pathFrom(r, true)).join(""), id = coastId(coastD), landClip = region ? coastId(coastD, "region-land-clip") : null;
  const clip = (n: SvgNode | null): SvgNode | null => (n === null || landClip === null ? n : el("g", { "clip-path": `url(#${landClip})` }, [n]));
  const here = (ns: ReadonlyArray<SvgNode | null>): SvgNode[] => ns.filter((n): n is SvgNode => n !== null);
  const m = proj.margin, reproducible = region === undefined || opts.recipe !== undefined, description = `Antique chart of ${world.title.title}, ${/^[aeiou]/.test(NOUN[world.recipe.mapType]) ? "an" : "a"} ${NOUN[world.recipe.mapType]} in a ${world.recipe.band} climate.`;
  const map = here([
    oceanLayer(ctx), compass ? rhumbLayer(ctx, compass) : null, waterlinesLayer(ctx), landLayer(ctx), hypsometricLayer(ctx), contoursLayer(ctx), clip(realmTintsLayer(ctx)), clip(riversLayer(ctx)), glyphsLayer(ctx, boxes), roadsLayer(ctx), clip(realmBordersLayer(ctx)),
    soundingsLayer(ctx, cartouche, compass), currentsLayer(ctx, cartouche, compass), windsLayer(ctx, cartouche, compass), decor, bestiary, settlements, features.node, heraldry,
  ]);
  const furniture = here([compass ? compassLayer(ctx, compass) : null, scalebarLayer(ctx, scalebar), cartoucheLayer(ctx, cartouche), legend ? legendLayer(ctx, legend) : null]);
  const svg = renderSvg(el("svg", {
    xmlns: "http://www.w3.org/2000/svg", width: Math.round(proj.widthPx), height: Math.round(proj.heightPx), viewBox: `0 0 ${proj.widthPx} ${proj.heightPx}`, role: "img", "aria-label": description,
    ...(reproducible ? recipeAttrs(world, style.name) : {}), ...(opts.recipe ? regionRecipeAttrs(opts.recipe) : {}),
  }, [
    el("title", {}, [world.title.title]), el("desc", {}, [description]), ...(reproducible ? [recipeMetadataNode(world, style.name, opts.recipe)] : []),
    el("defs", {}, [
      el("path", { id, d: coastD }), el("clipPath", { id: "map-clip" }, [el("rect", { x: m, y: m, width: proj.widthPx - 2 * m, height: proj.heightPx - 2 * m })]),
      ...(landClip === null ? [] : [el("clipPath", { id: landClip }, [el("use", { href: `#${id}`, "clip-rule": "evenodd" })])]), ...(style.glyphs ? glyphSymbolDefs(style) : []), ...textureDefs(ctx), ...(marks === "today" ? [] : dress.defs(growth)),
    ]),
    el("rect", { x: 0, y: 0, width: proj.widthPx, height: proj.heightPx, fill: style.paper }),
    el("g", { id: "map", "clip-path": "url(#map-clip)" }, map), el("g", { id: "furniture" }, furniture), textureOverlay(ctx) ?? el("g", {}), frameLayer(ctx),
  ]));
  return { svg, seats, placed, waters, stayed, loose, realms: features.realmAnchors.map(realmNameBox), panels: [cartouche.rect, scalebarBacking(scalebar.box, k), ...(legend ? [legend.box] : [])] };
}
const ORDER = { river: 0, lake: 1, wood: 2 } as const;
const NOUN = { island: "island", archipelago: "archipelago", continent: "continent", citystate: "city-state" } as const;
/** Today's own town and village dots (settlementGlyph in settlements.ts). */
const dotMark = (s: Seat, style: MapStyle): SvgNode => { const town = s.kind === "town"; return el("circle", { cx: s.x.toFixed(2), cy: s.y.toFixed(2), r: ((town ? DOT.town : DOT.village) * s.k).toFixed(2), fill: town ? style.ink : style.paper, stroke: town ? style.paper : style.ink, "stroke-width": (town ? 1.2 : 1.3) * s.k }); };
