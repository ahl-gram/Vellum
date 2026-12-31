import { now } from "../arms.ts";
import { fellDefs } from "../fell.ts";
import { createRng } from "../../../../src/core/rng.ts";
import { minMax } from "../../../../src/core/grid.ts";
import { coastSmoothingIterations } from "../../../../src/terrain/contours.ts";
import { coastId, coastRingsGrid } from "../../../../src/render/coast.ts";
import type { World } from "../../../../src/world/types.ts";
import type { MapType } from "../../../../src/terrain/heightfield.ts";
import { createLabelArena, type PxRing, type RenderCtx } from "../../../../src/render/context.ts";
import { createProjection, marginFor, type Projection } from "../../../../src/render/transform.ts";
import { STYLES, type MapStyle, type StyleName } from "../../../../src/render/style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "../../../../src/render/svg.ts";
import { recipeAttrs, recipeMetadataNode, regionRecipeAttrs, type RegionRecipe } from "../../../../src/render/recipe-meta.ts";
import { oceanLayer, waterlinesLayer } from "../../../../src/render/layers/water.ts";
import { contoursLayer, hypsometricLayer, landLayer } from "../../../../src/render/layers/land.ts";
import { fieldLayer, type ThemeName } from "../../../../src/render/layers/field.ts";
import { isoLayer } from "../../../../src/render/layers/iso.ts";
import { riversLayer } from "../../../../src/render/layers/rivers.ts";
import { settlementsLayer } from "./settlements.ts";
import { frameLayer } from "../../../../src/render/layers/frame.ts";
import { glyphSymbolDefs } from "../../../../src/render/layers/glyph-symbols.ts";
import { glyphsLayer } from "../../../../src/render/layers/glyphs.ts";
import { realmNameBox } from "../../../../src/render/layers/glyph-clearance.ts";
import type { Box } from "../../../../src/render/geometry.ts";
import { cartoucheLayer, planCartouche, type CartouchePlan } from "../../../../src/render/layers/cartouche.ts";
import { compassLayer, planCompass, rhumbLayer, type CompassPlan } from "../../../../src/render/layers/compass.ts";
import { planScalebar, scalebarBacking, scalebarLayer, type ScalebarPlan } from "../../../../src/render/layers/scalebar.ts";
import { legendLayer, planLegend, type LegendPlan } from "../../../../src/render/layers/legend.ts";
import { featureLabelsLayer } from "./feature-labels.ts";
import type { CloseUpRoom } from "../../../../src/render/layers/realm-label-placement.ts";
import { boxMeetsRiver } from "../../../../src/render/layers/river-clearance.ts";
import { heraldryLayer } from "../../../../src/render/layers/heraldry.ts";
import { seaDecorLayer } from "../../../../src/render/layers/sea-decor.ts";
import { beastsLayer } from "../../../../src/render/layers/beasts.ts";
import { textureDefs, textureOverlay } from "../../../../src/render/layers/texture.ts";
import { roadsLayer } from "../../../../src/render/layers/roads.ts";
import { realmBordersLayer, realmTintsLayer } from "../../../../src/render/layers/realms.ts";
import { realmTintIndices } from "../../../../src/render/realm-tints.ts";
import { soundingsLayer } from "../../../../src/render/layers/soundings.ts";
import { windsLayer, windStreamsLayer } from "../../../../src/render/layers/winds.ts";
import { currentsLayer } from "../../../../src/render/layers/currents.ts";

export type RenderOptions = {
  widthPx?: number;
  style?: StyleName;
  legend?: boolean;
  arms?: boolean;
  beasts?: boolean;
  theme?: ThemeName;
  regionRecipe?: RegionRecipe;
};

const TYPE_NOUNS: Record<MapType, string> = {
  island: "island",
  archipelago: "archipelago",
  continent: "continent",
  citystate: "city-state",
};

const STYLE_ADJECTIVES: Record<StyleName, string> = {
  antique: "Antique",
  topographic: "Topographic",
  ink: "Pen-and-ink",
  nautical: "Nautical",
};

const THEME_LEADS: Record<ThemeName, string> = {
  vegetation: "Vegetation map",
  climate: "Temperature map",
  moisture: "Rainfall map",
  population: "Population map",
};

function describeChart(world: World, styleName: StyleName, theme: ThemeName | undefined): string {
  const noun = TYPE_NOUNS[world.recipe.mapType];
  const article = /^[aeiou]/.test(noun) ? "an" : "a";
  const lead = theme ? THEME_LEADS[theme] : `${STYLE_ADJECTIVES[styleName]} chart`;
  return `${lead} of ${world.title.title}, ${article} ${noun} in a ${world.recipe.band} climate.`;
}

function projectedCoastRings(world: World, proj: Projection): ReadonlyArray<PxRing> {
  const coastIters = coastSmoothingIterations(proj.widthPx);
  return coastRingsGrid(world, coastIters).map((ring) => ring.map(([x, y]) => [proj.px(x), proj.py(y)] as const));
}

function renderContext(
  world: World,
  style: MapStyle,
  proj: Projection,
  coastRings: ReadonlyArray<PxRing>,
  theme: ThemeName | undefined,
): RenderCtx {
  const { max } = minMax(world.elev);
  return {
    world,
    style,
    proj,
    coastRings,
    elevSpan: Math.max(1e-9, max - world.seaLevel),
    rng: createRng(world.recipe.seed).fork("render"),
    realmTint: world.region?.parentRealmLabels
      ? realmTintIndices(
          world.region.parentRealmLabels,
          world.region.worldGridW,
          world.region.worldGridH ?? world.elev.h,
          world.realms.seats.length,
          style,
        )
      : realmTintIndices(world.realms.labels, world.elev.w, world.elev.h, world.realms.seats.length, style),
    labels: createLabelArena(),
    theme,
  };
}

type ChartPlans = {
  readonly cartouche: CartouchePlan;
  readonly scalebar: ScalebarPlan;
  readonly legend: LegendPlan | null;
  readonly compass: CompassPlan | null;
};

function planFurniture(ctx: RenderCtx, opts: RenderOptions): ChartPlans {
  const cartouchePlan = planCartouche(ctx);
  ctx.labels.claim(cartouchePlan.rect);
  const scalebarPlan = planScalebar(ctx, cartouchePlan.rect);
  ctx.labels.claim(scalebarPlan.box);
  const legendPlan = opts.legend ? planLegend(ctx, [cartouchePlan.rect, scalebarPlan.box]) : null;
  if (legendPlan) ctx.labels.claim(legendPlan.box);
  const compassPlan = planCompass(ctx, cartouchePlan, scalebarPlan.box, legendPlan?.box);
  if (compassPlan) ctx.labels.claim(compassPlan.box);
  return { cartouche: cartouchePlan, scalebar: scalebarPlan, legend: legendPlan, compass: compassPlan };
}

function closeUpRoom(ctx: RenderCtx, plans: ChartPlans): CloseUpRoom | null {
  const { world, proj } = ctx;
  if (world.region === undefined) return null;
  const rivers = { cells: world.riverCells, w: world.elev.w, h: world.elev.h };
  return {
    furniture: [
      plans.cartouche.rect,
      scalebarBacking(plans.scalebar.box, proj.widthPx / 1500),
      ...(plans.legend ? [plans.legend.box] : []),
      ...(plans.compass ? [plans.compass.box] : []),
    ],
    dry: (b) => !boxMeetsRiver(b, rivers, proj),
  };
}

type LabelledLayers = {
  readonly settlements: SvgNode;
  readonly featureLabels: ReturnType<typeof featureLabelsLayer>;
  readonly bestiary: SvgNode | null;
  readonly seaDecor: SvgNode | null;
  readonly heraldry: SvgNode | null;
  readonly nameBoxes: ReadonlyArray<Box>;
};

function labelledLayers(ctx: RenderCtx, plans: ChartPlans, opts: RenderOptions): LabelledLayers {
  // Evaluation order IS label priority: settlements claim before feature labels, the finer tier's names after them, then decorative art.
  const settlementsDraft = settlementsLayer(ctx);
  const featureLabels = featureLabelsLayer(ctx, closeUpRoom(ctx, plans));
  const placed = settlementsDraft.finish();
  const bestiary = opts.beasts ? beastsLayer(ctx, plans.cartouche, plans.compass) : null;
  const seaDecor = seaDecorLayer(ctx, plans.cartouche, plans.compass, { serpent: bestiary === null });
  const heraldry = opts.arms ? heraldryLayer(ctx, featureLabels.realmAnchors) : null;
  const nameBoxes = [...placed.nameBoxes, ...featureLabels.realmAnchors.map(realmNameBox)];
  return { settlements: placed.node, featureLabels, bestiary, seaDecor, heraldry, nameBoxes };
}

function clipRegionLand(landClip: string | null, node: SvgNode): SvgNode {
  return landClip === null ? node : el("g", { "clip-path": `url(#${landClip})` }, [node]);
}

function clipRegionLandMaybe(landClip: string | null, node: SvgNode | null): SvgNode | null {
  return node === null ? null : clipRegionLand(landClip, node);
}

function mapLayersFor(
  ctx: RenderCtx,
  plans: ChartPlans,
  labelled: LabelledLayers,
  landClip: string | null,
): Array<SvgNode | null> {
  const { cartouche: cartouchePlan, compass: compassPlan } = plans;
  const themed = ctx.theme !== undefined;
  return [
    oceanLayer(ctx),
    compassPlan ? rhumbLayer(ctx, compassPlan) : null,
    waterlinesLayer(ctx),
    landLayer(ctx),
    themed ? fieldLayer(ctx) : null,
    themed ? windStreamsLayer(ctx) : null,
    themed ? isoLayer(ctx) : null,
    themed ? null : hypsometricLayer(ctx),
    themed ? null : contoursLayer(ctx),
    themed ? null : clipRegionLandMaybe(landClip, realmTintsLayer(ctx)),
    clipRegionLand(landClip, riversLayer(ctx)),
    themed ? null : glyphsLayer(ctx, labelled.nameBoxes),
    roadsLayer(ctx),
    clipRegionLandMaybe(landClip, realmBordersLayer(ctx)),
    soundingsLayer(ctx, cartouchePlan, compassPlan),
    currentsLayer(ctx, cartouchePlan, compassPlan),
    windsLayer(ctx, cartouchePlan, compassPlan),
    labelled.seaDecor,
    labelled.bestiary,
    labelled.settlements,
    labelled.featureLabels.node,
    labelled.heraldry,
  ];
}

function furnitureFor(ctx: RenderCtx, plans: ChartPlans): Array<SvgNode | null> {
  return [
    plans.compass ? compassLayer(ctx, plans.compass) : null,
    scalebarLayer(ctx, plans.scalebar),
    cartoucheLayer(ctx, plans.cartouche),
    plans.legend ? legendLayer(ctx, plans.legend) : null,
  ];
}

function chartDefs(ctx: RenderCtx, coastD: string, landClip: string | null): SvgNode {
  const { style, proj } = ctx;
  const margin = proj.margin;
  const id = coastId(coastD);
  return el("defs", {}, [
    el("path", { id, d: coastD }),
    el("clipPath", { id: "map-clip" }, [
      el("rect", {
        x: margin,
        y: margin,
        width: proj.widthPx - 2 * margin,
        height: proj.heightPx - 2 * margin,
      }),
    ]),
    ...(landClip === null
      ? []
      : [el("clipPath", { id: landClip }, [el("use", { href: `#${id}`, "clip-rule": "evenodd" })])]),
    ...(style.glyphs ? glyphSymbolDefs(style) : []),
    ...textureDefs(ctx),
    ...(now.arm.realm.face === "plate" ? fellDefs(ctx.world.names.realms) : []),
  ]);
}

type ChartBody = {
  readonly description: string;
  readonly defs: SvgNode;
  readonly mapLayers: ReadonlyArray<SvgNode | null>;
  readonly furniture: ReadonlyArray<SvgNode | null>;
};

function chartRoot(ctx: RenderCtx, opts: RenderOptions, body: ChartBody): SvgNode {
  const { world, style, proj } = ctx;
  const { description, defs, mapLayers, furniture } = body;
  const reproducible = world.region === undefined || opts.regionRecipe !== undefined;

  return el(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: Math.round(proj.widthPx),
      height: Math.round(proj.heightPx),
      viewBox: `0 0 ${proj.widthPx} ${proj.heightPx}`,
      // A self-contained aria-label avoids the duplicate-id hazard of aria-labelledby on multi-chart pages.
      role: "img",
      "aria-label": description,
      ...(reproducible ? recipeAttrs(world, style.name) : {}),
      ...(opts.regionRecipe ? regionRecipeAttrs(opts.regionRecipe) : {}),
    },
    [
      el("title", {}, [world.title.title]),
      el("desc", {}, [description]),
      ...(reproducible ? [recipeMetadataNode(world, style.name, opts.regionRecipe)] : []),
      defs,
      el("rect", {
        x: 0,
        y: 0,
        width: proj.widthPx,
        height: proj.heightPx,
        fill: style.paper,
      }),
      el(
        "g",
        { id: "map", "clip-path": "url(#map-clip)" },
        mapLayers.filter((l): l is SvgNode => l !== null),
      ),
      el(
        "g",
        { id: "furniture" },
        furniture.filter((l): l is SvgNode => l !== null),
      ),
      textureOverlay(ctx) ?? el("g", {}),
      frameLayer(ctx),
    ],
  );
}

export type SheetLayout = { readonly ctx: RenderCtx; readonly plans: ChartPlans; readonly labelled: LabelledLayers };

export function layOut(world: World, opts: RenderOptions = {}): SheetLayout {
  const style = STYLES[opts.style ?? "antique"];
  const widthPx = opts.widthPx ?? 1500;
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  const ctx = renderContext(world, style, proj, projectedCoastRings(world, proj), opts.theme);
  const plans = planFurniture(ctx, opts);
  return { ctx, plans, labelled: labelledLayers(ctx, plans, opts) };
}

export function renderMap(world: World, opts: RenderOptions = {}): string {
  const { ctx, plans, labelled } = layOut(world, opts);
  const description = describeChart(world, ctx.style.name, opts.theme);
  const coastD = ctx.coastRings.map((r) => pathFrom(r, true)).join("");
  const landClip = world.region ? coastId(coastD, "region-land-clip") : null;
  const mapLayers = mapLayersFor(ctx, plans, labelled, landClip);
  const furniture = furnitureFor(ctx, plans);
  const defs = chartDefs(ctx, coastD, landClip);

  return renderSvg(chartRoot(ctx, opts, { description, defs, mapLayers, furniture }));
}
