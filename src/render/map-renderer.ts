import { createRng } from "../core/rng.ts";
import { minMax } from "../core/grid.ts";
import { coastSmoothingIterations } from "../terrain/contours.ts";
import { coastId, coastRingsGrid } from "./coast.ts";
import type { World } from "../world/types.ts";
import type { MapType } from "../terrain/heightfield.ts";
import { createLabelArena, type PxRing, type RenderCtx } from "./context.ts";
import { createProjection, marginFor, type Projection } from "./transform.ts";
import { STYLES, type MapStyle, type StyleName } from "./style.ts";
import { el, pathFrom, renderSvg, type SvgNode } from "./svg.ts";
import { recipeAttrs, recipeMetadataNode, regionRecipeAttrs, type RegionRecipe } from "./recipe-meta.ts";
import { oceanLayer, waterlinesLayer } from "./layers/water.ts";
import { contoursLayer, hypsometricLayer, landLayer } from "./layers/land.ts";
import { fieldLayer, type ThemeName } from "./layers/field.ts";
import { isoLayer } from "./layers/iso.ts";
import { riversLayer } from "./layers/rivers.ts";
import { settlementsLayer } from "./layers/settlements.ts";
import { frameLayer } from "./layers/frame.ts";
import { glyphSymbolDefs } from "./layers/glyph-symbols.ts";
import { glyphsLayer } from "./layers/glyphs.ts";
import { realmNameBox } from "./layers/glyph-clearance.ts";
import type { Box } from "./geometry.ts";
import { cartoucheLayer, planCartouche, type CartouchePlan } from "./layers/cartouche.ts";
import { compassLayer, planCompass, rhumbLayer, type CompassPlan } from "./layers/compass.ts";
import { planScalebar, scalebarBacking, scalebarLayer, type ScalebarPlan } from "./layers/scalebar.ts";
import { legendLayer, planLegend, type LegendPlan } from "./layers/legend.ts";
import { featureLabelsLayer } from "./layers/feature-labels.ts";
import type { CloseUpRoom } from "./layers/realm-label-placement.ts";
import { boxMeetsRiver } from "./layers/river-clearance.ts";
import { heraldryLayer } from "./layers/heraldry.ts";
import { seaDecorLayer } from "./layers/sea-decor.ts";
import { seatOpenWater, type OpenWater } from "./layers/open-water.ts";
import { seaNameLayer, type SeaSpot } from "./layers/sea-name.ts";
import { seaRoseLayer } from "./layers/sea-rose.ts";
import { beastsLayer } from "./layers/beasts.ts";
import { textureDefs, textureOverlay } from "./layers/texture.ts";
import { roadsLayer } from "./layers/roads.ts";
import { realmBandsLayer } from "./layers/realm-bands.ts";
import { realmBordersLayer, realmTintsLayer } from "./layers/realms.ts";
import type { InkedPart } from "./painted-style.ts";
import { joinPicture, paintPicture, pictureFrame } from "./picture.ts";
import { realmTintIndices } from "./realm-tints.ts";
import { soundingsLayer } from "./layers/soundings.ts";
import { windsLayer, windStreamsLayer } from "./layers/winds.ts";
import { currentsLayer } from "./layers/currents.ts";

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
  painted: "Painted",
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
  readonly seaSpot: SeaSpot | null;
  readonly openWater: OpenWater;
};

const inkedFor = (part: InkedPart, ctx: RenderCtx): RenderCtx =>
  ctx.style.paint === null ? ctx : { ...ctx, style: { ...ctx.style, ...ctx.style.paint.inks[part] } };

function openWaterFor(ctx: RenderCtx, { compass }: ChartPlans, sea: SeaSpot | null, opts: RenderOptions): OpenWater {
  if (ctx.style.paint === null) return { name: null, rose: null };
  const home = ctx.proj.widthPx === 1500 ? null : layOut(ctx.world, { ...opts, widthPx: 1500 }).labelled.openWater;
  return seatOpenWater(ctx, sea, compass, home);
}

function labelledLayers(ctx: RenderCtx, plans: ChartPlans, opts: RenderOptions): LabelledLayers {
  // Evaluation order IS label priority: settlements claim before feature labels, the finer tier's names after them, then decorative art.
  const settlementsDraft = settlementsLayer(ctx);
  const featureLabels = featureLabelsLayer(ctx, closeUpRoom(ctx, plans));
  const placed = settlementsDraft.finish();
  const seaCtx = inkedFor("openWater", ctx);
  const bestiary = opts.beasts ? beastsLayer(seaCtx, plans.cartouche, plans.compass) : null;
  const seaDecor = seaDecorLayer(seaCtx, plans.cartouche, plans.compass, { serpent: bestiary === null });
  const heraldry = opts.arms ? heraldryLayer(ctx, featureLabels.realmAnchors) : null;
  const nameBoxes = [...placed.nameBoxes, ...featureLabels.realmAnchors.map(realmNameBox)];
  return {
    settlements: placed.node,
    featureLabels,
    bestiary,
    seaDecor,
    heraldry,
    nameBoxes,
    seaSpot: featureLabels.sea,
    openWater: openWaterFor(ctx, plans, featureLabels.sea, opts),
  };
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
  const painted = ctx.style.paint !== null;
  const { name: seaName, rose } = labelled.openWater;
  return [
    painted ? null : oceanLayer(ctx),
    compassPlan ? rhumbLayer(ctx, compassPlan) : null,
    rose === null ? null : seaRoseLayer(ctx, rose),
    painted ? null : waterlinesLayer(ctx),
    landLayer(ctx),
    themed ? fieldLayer(ctx) : null,
    themed ? windStreamsLayer(ctx) : null,
    themed ? isoLayer(ctx) : null,
    themed ? null : hypsometricLayer(ctx),
    themed ? null : contoursLayer(ctx),
    themed || painted ? null : clipRegionLandMaybe(landClip, realmTintsLayer(ctx)),
    themed ? null : realmBandsLayer(ctx),
    painted && !themed ? null : clipRegionLand(landClip, riversLayer(inkedFor("themeRiver", ctx))),
    themed || painted ? null : glyphsLayer(ctx, labelled.nameBoxes),
    roadsLayer(ctx),
    clipRegionLandMaybe(landClip, realmBordersLayer(ctx)),
    soundingsLayer(ctx, cartouchePlan, compassPlan),
    currentsLayer(ctx, cartouchePlan, compassPlan),
    windsLayer(ctx, cartouchePlan, compassPlan),
    labelled.seaDecor,
    labelled.bestiary,
    painted ? seaNameLayer(ctx, seaName, labelled.seaSpot) : null,
    labelled.settlements,
    labelled.featureLabels.node,
    labelled.heraldry,
  ];
}

function furnitureFor(ctx: RenderCtx, plans: ChartPlans, { openWater }: LabelledLayers): Array<SvgNode | null> {
  const panelCtx = inkedFor("panel", ctx);
  return [
    plans.compass && openWater.rose === null ? compassLayer(inkedFor("compass", ctx), plans.compass) : null,
    scalebarLayer(panelCtx, plans.scalebar),
    cartoucheLayer(panelCtx, plans.cartouche),
    plans.legend ? legendLayer(panelCtx, plans.legend) : null,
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
        fill: style.paint?.margin ?? style.paper,
      }),
      ...(style.paint === null ? [] : [pictureFrame(ctx)]),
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
      frameLayer(inkedFor("margin", ctx)),
    ],
  );
}

export type SheetLayout = { readonly ctx: RenderCtx; readonly plans: ChartPlans; readonly labelled: LabelledLayers };

export function layOut(world: World, opts: RenderOptions = {}): SheetLayout {
  const style = STYLES[opts.style ?? "antique"];
  if (style.paint !== null && world.region !== undefined)
    throw new Error("a close-up cannot be painted yet: draw the whole map, or draw the close-up in another style");
  const widthPx = opts.widthPx ?? 1500;
  const proj = createProjection(world.elev.w, world.elev.h, widthPx, marginFor(widthPx));
  const ctx = renderContext(world, style, proj, projectedCoastRings(world, proj), opts.theme);
  const plans = planFurniture(ctx, opts);
  return { ctx, plans, labelled: labelledLayers(ctx, plans, opts) };
}

/** The lines come first, with an empty frame where the picture goes, because the paint takes about two seconds (Issue #1616, ruling 17). */
type TwoParts = { readonly lines: string; readonly picture: (() => string) | null };

export function drawInTwoParts(world: World, opts: RenderOptions = {}): TwoParts {
  const { ctx, plans, labelled } = layOut(world, opts);
  const description = describeChart(world, ctx.style.name, opts.theme);
  const coastD = ctx.coastRings.map((r) => pathFrom(r, true)).join("");
  const landClip = world.region ? coastId(coastD, "region-land-clip") : null;
  const mapLayers = mapLayersFor(ctx, plans, labelled, landClip);
  const furniture = furnitureFor(ctx, plans, labelled);
  const defs = chartDefs(ctx, coastD, landClip);

  const { paint } = ctx.style;
  return {
    lines: renderSvg(chartRoot(ctx, opts, { description, defs, mapLayers, furniture })),
    picture: paint === null ? null : () => paintPicture(ctx, labelled.nameBoxes, paint.look),
  };
}

export function renderMap(world: World, opts: RenderOptions = {}): string {
  const { lines, picture } = drawInTwoParts(world, opts);
  return picture === null ? lines : joinPicture(lines, picture());
}
