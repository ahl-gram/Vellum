import { el, type SvgNode } from "../../../../src/render/svg.ts";
import { boxesOverlap, textBox, WIDTH_FACTOR, type Box } from "../../../../src/render/geometry.ts";
import type { RenderCtx } from "../../../../src/render/context.ts";
import type { SeatMark } from "../../../../src/render/seat-marks.ts";
import type { Projection } from "../../../../src/render/transform.ts";
import { boxMeetsRiver } from "../../../../src/render/layers/river-clearance.ts";
import { insideSheet } from "../../../../src/render/layers/sheet-room.ts";
import { roomOf, typeOf } from "../arms.ts";
import type { NamedSettlement, World } from "../../../../src/world/types.ts";
import {
  finerMarkBox,
  markBox,
  markGrowthGap,
  markScale,
  ruinGlyph,
  seatHalo,
  settlementGlyph,
  type SettlementTier,
} from "../../../../src/render/layers/settlement-marks.ts";

const FINER_TIER: ReadonlySet<SettlementTier> = new Set<SettlementTier>(["farmstead", "mill"]);

export const FONT_SIZE: Record<SettlementTier, number> = {
  capital: 19,
  seat: 14,
  town: 13,
  village: 10.5,
  hamlet: 8.5,
  farmstead: 8.5,
  mill: 8.5,
};

export const REGION_FONT_SIZE: Record<SettlementTier, number> = {
  capital: 24,
  seat: 20,
  town: 17.5,
  village: 15,
  hamlet: 13,
  farmstead: 13,
  mill: 13,
};

export type LabelAnchor = "start" | "middle" | "end";

export type LabelCandidate = {
  readonly x: number;
  readonly y: number;
  readonly anchor: LabelAnchor;
};

export function labelCandidates(px: number, py: number, fs: number, gap: number): LabelCandidate[] {
  return [
    { x: px + gap, y: py + fs * 0.34, anchor: "start" },
    { x: px - gap, y: py + fs * 0.34, anchor: "end" },
    { x: px, y: py - gap - 2, anchor: "middle" },
    { x: px, y: py + gap + fs * 0.75, anchor: "middle" },
    { x: px + gap * 0.8, y: py - gap * 0.7, anchor: "start" },
    { x: px + gap * 0.8, y: py + gap * 0.7 + fs * 0.6, anchor: "start" },
    { x: px - gap * 0.8, y: py - gap * 0.7, anchor: "end" },
    { x: px - gap * 0.8, y: py + gap * 0.7 + fs * 0.6, anchor: "end" },
  ];
}

function labelNode(
  display: string,
  tier: SettlementTier,
  x: number,
  y: number,
  anchor: LabelAnchor,
  fs: number,
  ruined: boolean,
  ctx: RenderCtx,
): SvgNode {
  const { style, proj } = ctx;
  const k = proj.widthPx / 1500;
  const own = tier === "capital" || tier === "seat" ? typeOf(tier) : null;
  return el(
    "text",
    {
      x,
      y,
      "text-anchor": anchor,
      "font-family": style.fontFamily,
      "font-size": fs.toFixed(1),
      ...(own?.bold ? { "font-weight": "bold" } : {}),
      ...(own ? { "letter-spacing": String(own.ls) } : {}),
      ...(ruined ? { "font-style": "italic", "fill-opacity": "0.7" } : {}),
      fill: style.labelColor,
      stroke: style.labelHalo,
      "stroke-width": 2.8 * k,
      "paint-order": "stroke",
      "stroke-linejoin": "round",
    },
    [display],
  );
}

type OrderedSettlement = { readonly s: NamedSettlement; readonly i: number; readonly tier: SettlementTier };

function settlementOrder(world: World): { ordered: OrderedSettlement[]; seatRealm: Map<number, number> } {
  const seats = world.realms.seats;
  const seatRealm = new Map<number, number>();
  seats.forEach((idx, realmId) => seatRealm.set(idx, realmId));

  const RANK: Record<SettlementTier, number> = {
    capital: 0,
    seat: 1,
    town: 2,
    village: 3,
    hamlet: 4,
    farmstead: 5,
    mill: 5,
  };
  const tierOf = (s: NamedSettlement, i: number): SettlementTier =>
    s.kind === "capital" ? "capital" : seatRealm.has(i) ? "seat" : s.kind;

  const ordered = world.settlements
    .map((s, i) => ({ s, i, tier: tierOf(s, i) }))
    .sort((a, b) => RANK[a.tier] - RANK[b.tier]);
  return { ordered, seatRealm };
}

export type NameTry = { readonly at: LabelCandidate; readonly box: Box };
export type NameSetting = { readonly display: string; readonly fs: number; readonly tries: ReadonlyArray<NameTry> };

export function nameSetting(
  world: World,
  proj: Projection,
  s: NamedSettlement,
  tier: SettlementTier,
  seatMark: SeatMark,
): NameSetting {
  const k = proj.widthPx / 1500;
  const sized = world.region !== undefined ? REGION_FONT_SIZE : FONT_SIZE;
  const own = tier === "capital" || tier === "seat" ? roomOf(tier) : null;
  const fs = (own ? (world.region !== undefined ? own.close : own.whole) : sized[tier]) * k;
  const small = tier === "hamlet" || FINER_TIER.has(tier);
  const gap =
    (tier === "capital" ? 11 : tier === "seat" ? 8 : small ? 5 : 7) * (sized[tier] / FONT_SIZE[tier]) * k +
    (s.ruined ? 0 : markGrowthGap(tier, world, seatMark)) * k;
  const upper = own?.caps ?? false;
  const text = tier === "mill" ? `${s.name} Mill` : s.name;
  const wf = upper ? WIDTH_FACTOR.caps : WIDTH_FACTOR.mixed;
  const ls = own?.ls ?? 0;
  const tries = labelCandidates(proj.px(s.x), proj.py(s.y), fs, gap).map((at) => ({
    at,
    box: textBox(at.x, at.y, text, fs, at.anchor, wf, ls),
  }));
  return { display: upper ? text.toUpperCase() : text, fs, tries };
}

type PlacedName = { readonly node: SvgNode; readonly box: Box };

export function forcedSpot(
  closeUp: boolean,
  tier: SettlementTier,
  tries: ReadonlyArray<NameTry>,
  whole: (b: Box) => boolean,
): NameTry | undefined {
  if (tier === "village" || tier === "hamlet" || FINER_TIER.has(tier)) return undefined;
  return closeUp ? (tries.find(({ box }) => whole(box)) ?? tries[0]) : tries[0];
}

function placeSettlementLabel(ctx: RenderCtx, s: NamedSettlement, tier: SettlementTier): PlacedName | null {
  const { world, proj, labels } = ctx;
  const { display, fs, tries } = nameSetting(world, proj, s, tier, ctx.style.seatMark);
  const inFrame = (b: Box): boolean => insideSheet(b, proj);
  const rivers = world.region === undefined ? null : { cells: world.riverCells, w: world.elev.w, h: world.elev.h };
  const dry = (b: Box): boolean => rivers === null || !boxMeetsRiver(b, rivers, proj);
  const own =
    world.region === undefined || s.ruined
      ? null
      : markBox(tier, proj.px(s.x), proj.py(s.y), (proj.widthPx / 1500) * markScale(tier, world), ctx.style.seatMark);
  const off = (b: Box): boolean => own === null || !boxesOverlap(b, own);
  const take = (fits: (b: Box) => boolean): NameTry | undefined =>
    tries.find(({ box }) => off(box) && fits(box) && labels.tryClaim(box));
  const claimed = take((b) => dry(b) && inFrame(b)) ?? (rivers === null ? undefined : take(inFrame));
  const forced = forcedSpot(world.region !== undefined, tier, tries, (b) => off(b) && inFrame(b));
  const placed = claimed ?? forced;
  if (placed === undefined) return null;
  const { at, box } = placed;
  const type = tier === "capital" || tier === "seat" ? typeOf(tier) : null;
  const set = type ? (world.region !== undefined ? type.close : type.whole) * (proj.widthPx / 1500) : fs;
  return { node: labelNode(type && !type.caps ? s.name : display, tier, at.x, at.y, at.anchor, set, !!s.ruined, ctx), box };
}

function settlementGroup(
  ctx: RenderCtx,
  entry: OrderedSettlement,
  seatRealm: ReadonlyMap<number, number>,
  showHalo: boolean,
): { readonly node: SvgNode; readonly nameBox: Box | null } {
  const { world, proj, style } = ctx;
  const { s, i, tier } = entry;
  const px = proj.px(s.x);
  const py = proj.py(s.y);

  const group: SvgNode[] = [];

  if (showHalo && (tier === "capital" || tier === "seat") && !s.ruined) {
    const realmId = seatRealm.get(i) as number;
    const color = style.realmTints[ctx.realmTint[realmId] as number] as string;
    group.push(seatHalo(px, py, tier, color, ctx));
  }
  group.push(s.ruined ? ruinGlyph(px, py, ctx) : settlementGlyph(tier, px, py, ctx, markScale(tier, world)));
  const label = placeSettlementLabel(ctx, s, tier);
  if (label) group.push(label.node);

  const node = el(
    "g",
    {
      class: "settlement",
      "data-idx": String(i),
      ...(world.region !== undefined ? { "data-tier": tier, "data-name": s.name } : {}),
    },
    group,
  );
  return { node, nameBox: label?.box ?? null };
}

export type SettlementsDraft = {
  readonly finish: () => { readonly node: SvgNode; readonly nameBoxes: ReadonlyArray<Box> };
};

export function settlementsLayer(ctx: RenderCtx): SettlementsDraft {
  const { world, style, proj } = ctx;
  const { ordered, seatRealm } = settlementOrder(world);
  const showHalo = style.politicalTints && world.realms.seats.length > 1 && world.region === undefined;
  const k = proj.widthPx / 1500;
  const finer = ordered.filter((e) => FINER_TIER.has(e.tier));
  for (const e of finer)
    ctx.labels.claim(finerMarkBox(e.tier, proj.px(e.s.x), proj.py(e.s.y), k * markScale(e.tier, world)));
  const early = ordered
    .filter((e) => !FINER_TIER.has(e.tier))
    .map((entry) => settlementGroup(ctx, entry, seatRealm, showHalo));
  if (style.seatMark.featureNamesKeepOff)
    for (const { s, tier } of ordered)
      if (tier === "capital" || tier === "seat")
        ctx.labels.claim(markBox(tier, proj.px(s.x), proj.py(s.y), k * markScale(tier, world), style.seatMark));

  return {
    finish: () => {
      const groups = [...early, ...finer.map((entry) => settlementGroup(ctx, entry, seatRealm, showHalo))];
      return {
        node: el(
          "g",
          { id: "layer-settlements" },
          groups.map((g) => g.node),
        ),
        nameBoxes: groups.flatMap((g) => (g.nameBox ? [g.nameBox] : [])),
      };
    },
  };
}
