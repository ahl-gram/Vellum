import { BIOMES } from "../../climate/biomes.ts";
import { el, type SvgNode } from "../svg.ts";
import { boxesOverlap, type Box } from "../geometry.ts";
import type { RenderCtx } from "../context.ts";
import type { World } from "../../world/types.ts";
import { terrainGlyphsPresent } from "./glyphs.ts";
import { THEMES } from "./field.ts";
import { iconNode, type Icon } from "./legend-icons.ts";
import type { MapStyle } from "../style.ts";
import { smallPrint } from "./lettering.ts";

type Row = { icon: Icon; label: string };

export type LegendPlan = {
  readonly box: Box;
  readonly rows: ReadonlyArray<Row>;
  readonly note: string;
};

function metrics(k: number) {
  return {
    pad: 11 * k,
    titleFs: 9.5 * k,
    titleGap: 13 * k,
    rowH: 19 * k,
    iconCol: 24 * k,
    labelFs: 10.5 * k,
    noteFs: 8.5 * k,
    noteGap: 11 * k,
  };
}

const FOREST: ReadonlyArray<{ biomes: number[]; sym: string }> = [
  { biomes: [BIOMES.temperateForest, BIOMES.rainforest], sym: "gl-tree-round" },
  { biomes: [BIOMES.taiga], sym: "gl-tree-pine" },
  { biomes: [BIOMES.tropicalForest, BIOMES.jungle], sym: "gl-tree-palm" },
];

function dominantTree(ctx: RenderCtx): string | null {
  const counts = FOREST.map(() => 0);
  for (const b of ctx.world.biomes) {
    FOREST.forEach((f, i) => {
      if (f.biomes.includes(b)) counts[i] = (counts[i] as number) + 1;
    });
  }
  let best = -1;
  let bestN = 0;
  counts.forEach((n, i) => {
    if (n > bestN) {
      bestN = n;
      best = i;
    }
  });
  return best >= 0 ? (FOREST[best] as { sym: string }).sym : null;
}

function themeRows(ctx: RenderCtx): Row[] {
  const { style, world, theme } = ctx;
  const rows: Row[] = [];
  if (!theme) return rows;
  for (const sw of THEMES[theme].legendRows(world, style)) {
    rows.push({ icon: { kind: "swatch", color: sw.color }, label: sw.label });
  }
  const isoLabel = THEMES[theme].isoLabel;
  if (isoLabel) rows.push({ icon: { kind: "iso" }, label: isoLabel });
  return rows;
}

function settlementRows(world: World): Row[] {
  const rows: Row[] = [];
  const tiers = new Set(world.settlements.map((s) => s.kind));
  if (tiers.has("capital")) rows.push({ icon: { kind: "settlement", tier: "capital" }, label: "Capital" });
  const seatDrawn = world.realms.seats.some((i) => i >= 0 && world.settlements[i]?.kind !== "capital");
  if (seatDrawn) rows.push({ icon: { kind: "settlement", tier: "seat" }, label: "Realm seat" });
  if (tiers.has("town")) rows.push({ icon: { kind: "settlement", tier: "town" }, label: "Town" });
  if (tiers.has("village")) rows.push({ icon: { kind: "settlement", tier: "village" }, label: "Village" });
  if (tiers.has("hamlet")) rows.push({ icon: { kind: "settlement", tier: "hamlet" }, label: "Hamlet" });
  if (tiers.has("farmstead")) rows.push({ icon: { kind: "settlement", tier: "farmstead" }, label: "Farmstead" });
  if (tiers.has("mill")) rows.push({ icon: { kind: "settlement", tier: "mill" }, label: "Mill" });
  if (world.settlements.some((s) => s.ruined)) rows.push({ icon: { kind: "ruin" }, label: "Ruins" });
  return rows;
}

function terrainRows(ctx: RenderCtx): Row[] {
  const { style } = ctx;
  const rows: Row[] = [];
  if (style.soundings) {
    rows.push({ icon: { kind: "sounding" }, label: "Depth, fathoms" });
    rows.push({ icon: { kind: "rock" }, label: "Rock awash" });
    if (style.winds) rows.push({ icon: { kind: "wind" }, label: "Prevailing wind" });
    if (style.currents) rows.push({ icon: { kind: "current" }, label: "Ocean current" });
  } else if (style.glyphs) {
    const terrain = terrainGlyphsPresent(ctx);
    rows.push({ icon: { kind: "glyph", sym: "gl-mtn-1" }, label: "Mountains" });
    if (terrain.hill) rows.push({ icon: { kind: "glyph", sym: "gl-hill-1" }, label: "Hills" });
    const tree = dominantTree(ctx);
    if (tree) rows.push({ icon: { kind: "glyph", sym: tree }, label: "Forest" });
    if (terrain.marsh) rows.push({ icon: { kind: "glyph", sym: "gl-marsh" }, label: "Marsh" });
    if (terrain.dune) rows.push({ icon: { kind: "glyph", sym: "gl-dune" }, label: "Dunes" });
  } else if (style.hypsometric) {
    rows.push({ icon: { kind: "hypso" }, label: "Low to high ground" });
    if (style.contourStroke) rows.push({ icon: { kind: "contour" }, label: "Contour line" });
  }
  return rows;
}

function waterAndRoadRows(ctx: RenderCtx): Row[] {
  const { style, world, theme } = ctx;
  const rows: Row[] = [];
  if (world.rivers.length > 0) rows.push({ icon: { kind: "river" }, label: "River" });
  const roadRanks = new Set(world.roads.map((r) => r.rank));
  if (roadRanks.has("trunk")) rows.push({ icon: { kind: "road", rank: "trunk" }, label: "Road" });
  if (roadRanks.has("lane")) rows.push({ icon: { kind: "road", rank: "lane" }, label: "Track" });
  if (!theme && style.politicalTints && world.realms.seats.length > 1) {
    rows.push({ icon: { kind: "realm" }, label: "Realm & border" });
  }
  return rows;
}

function legendNote(ctx: RenderCtx): string {
  const { style, theme } = ctx;
  return theme
    ? THEMES[theme].note
    : style.soundings
      ? "italic = water · numbers = fathoms"
      : "italic = water · SPACED CAPS = realm";
}

function buildRows(ctx: RenderCtx): { rows: Row[]; note: string } {
  const rows: Row[] = [
    ...themeRows(ctx),
    ...settlementRows(ctx.world),
    ...(ctx.theme ? [] : terrainRows(ctx)),
    ...waterAndRoadRows(ctx),
  ];
  return { rows, note: legendNote(ctx) };
}

export function planLegend(ctx: RenderCtx, reserved: ReadonlyArray<Box>): LegendPlan | null {
  const { proj } = ctx;
  const k = proj.widthPx / 1500;
  const { rows, note } = buildRows(ctx);
  if (rows.length === 0) return null;
  const m = metrics(k);

  const textW = (s: string, fs: number): number => s.length * fs * 0.55;
  const maxRowText = Math.max(...rows.map((r) => textW(r.label, m.labelFs)));
  const contentW = Math.max(m.iconCol + maxRowText, textW(note, m.noteFs));
  const bw = m.pad * 2 + contentW;
  const bh = m.pad * 2 + m.titleFs + m.titleGap + rows.length * m.rowH + m.noteGap + m.noteFs;

  const inset = 16 * k;
  const mg = proj.margin;
  const right = proj.widthPx - mg - inset - bw;
  const bottom = proj.heightPx - mg - inset - bh;
  const top = mg + inset;
  const left = mg + inset;
  const corners: Array<{ x: number; y: number }> = [
    { x: right, y: bottom },
    { x: right, y: top },
    { x: left, y: top },
    { x: left, y: bottom },
  ];

  let best = corners[0] as { x: number; y: number };
  let bestHits = Infinity;
  for (const c of corners) {
    const box: Box = { x: c.x, y: c.y, w: bw, h: bh };
    const hits = reserved.filter((r) => boxesOverlap(box, r, 6 * k)).length;
    if (hits < bestHits) {
      bestHits = hits;
      best = c;
    }
    if (hits === 0) break;
  }

  return { box: { x: best.x, y: best.y, w: bw, h: bh }, rows, note };
}

function legendPanel(style: MapStyle, box: Box, m: ReturnType<typeof metrics>, k: number): SvgNode[] {
  const children: SvgNode[] = [
    el("rect", {
      x: box.x,
      y: box.y,
      width: box.w,
      height: box.h,
      rx: 3 * k,
      fill: style.paper,
      "fill-opacity": 0.82,
      stroke: style.inkSoft,
      "stroke-width": 0.8 * k,
      "stroke-opacity": 0.6,
    }),
    el(
      "text",
      {
        x: box.x + m.pad,
        y: box.y + m.pad + m.titleFs,
        "text-anchor": "start",
        "font-family": style.fontFamily,
        "font-size": m.titleFs.toFixed(1),
        "letter-spacing": (2 * k).toFixed(1),
        ...smallPrint(style, style.inkSoft, k),
      },
      ["KEY"],
    ),
  ];
  return children;
}

export function legendLayer(ctx: RenderCtx, plan: LegendPlan): SvgNode {
  const { style, proj } = ctx;
  const k = proj.widthPx / 1500;
  const m = metrics(k);
  const { box, rows, note } = plan;

  const children = legendPanel(style, box, m, k);

  const rowTop = box.y + m.pad + m.titleFs + m.titleGap;
  const iconCx = box.x + m.pad + m.iconCol / 2;
  const textX = box.x + m.pad + m.iconCol;
  rows.forEach((row, i) => {
    const cy = rowTop + i * m.rowH + m.rowH / 2;
    children.push(iconNode(row.icon, iconCx, cy, ctx));
    children.push(
      el(
        "text",
        {
          x: textX,
          y: cy + m.labelFs * 0.34,
          "text-anchor": "start",
          "font-family": style.fontFamily,
          "font-size": m.labelFs.toFixed(1),
          ...smallPrint(style, style.labelColor, k),
        },
        [row.label],
      ),
    );
  });

  children.push(
    el(
      "text",
      {
        x: box.x + m.pad,
        y: rowTop + rows.length * m.rowH + m.noteGap + m.noteFs * 0.3,
        "text-anchor": "start",
        "font-family": style.fontFamily,
        "font-size": m.noteFs.toFixed(1),
        "font-style": "italic",
        ...smallPrint(style, style.inkSoft, k),
      },
      [note],
    ),
  );

  return el("g", { id: "layer-legend" }, children);
}
