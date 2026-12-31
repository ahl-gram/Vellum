// Issue #1616, second sitting, E (item 8). Where the title, the scale and the key stand. "home" is today's own choice for each. "move" keeps each at its own size and takes the nearest corner that lies on no place, or failing a corner the nearest spot along the frame; where none is clear it takes the spot that hides least, a town or greater counting for more than anything smaller.
import type { RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, type Box } from "../../../src/render/geometry.ts";
import { planCartouche, type CartouchePlan } from "../../../src/render/layers/cartouche.ts";
import { planScalebar, scalebarBacking, type ScalebarPlan } from "../../../src/render/layers/scalebar.ts";
import type { Dress } from "./dress.ts";
import { planKey, type KeyGround, type KeyPlan } from "./key.ts";
import type { Seat } from "./names.ts";

export type PanelWay = "home" | "move" | "through";
export type Panels = { readonly title: CartouchePlan; readonly scale: ScalebarPlan; readonly scaleBox: Box; readonly key: KeyPlan | null };
/** What a panel may not come nearer to than this, in sheet units. A value picked by eye. */
const CLEAR = 3, APART = 6, INSET = 18, STEPS = 24;
const GREAT = new Set(["capital", "seat", "town"]);
const weightOf = (s: Seat): number => (GREAT.has(s.tier) ? 100 : s.tier === "village" ? 10 : 3);
export const isGreat = (s: Seat): boolean => GREAT.has(s.tier);

function round(ctx: RenderCtx, w: number, h: number): Box[] {
  const { proj } = ctx, m = proj.margin + INSET, x1 = proj.widthPx - m - w, y1 = proj.heightPx - m - h, out: Box[] = [];
  for (let i = 0; i <= STEPS; i++) { const x = m + ((x1 - m) * i) / STEPS, y = m + ((y1 - m) * i) / STEPS; out.push({ x, y: m, w, h }, { x, y: y1, w, h }, { x: m, y, w, h }, { x: x1, y, w, h }); }
  return out;
}
/** `names` are the spots of names with nowhere else to go; one of them weighs as a hamlet does. */
const cost = (b: Box, seats: ReadonlyArray<Seat>, names: ReadonlyArray<Box>): number => seats.reduce((n, s) => n + (boxesOverlap(b, s.box, CLEAR) ? weightOf(s) : 0), 0) + (names.some((f) => boxesOverlap(b, f, CLEAR)) ? 3 : 0);
function moved(ctx: RenderCtx, home: Box, seats: ReadonlyArray<Seat>, others: ReadonlyArray<Box>, names: ReadonlyArray<Box>): Box {
  if (cost(home, seats, names) === 0 && !others.some((o) => boxesOverlap(home, o, APART))) return home;
  const far = (b: Box): number => Math.abs(b.x - home.x) + Math.abs(b.y - home.y);
  const m = ctx.proj.margin + INSET, ends = (v: number, last: number): boolean => Math.abs(v - m) < 0.5 || Math.abs(v - last) < 0.5;
  const off = (b: Box): number => (ends(b.x, ctx.proj.widthPx - m - b.w) && ends(b.y, ctx.proj.heightPx - m - b.h) ? 0 : 1);
  const free = [home, ...round(ctx, home.w, home.h)].filter((b) => !others.some((o) => boxesOverlap(b, o, APART)));
  return [...free].sort((a, b) => cost(a, seats, names) - cost(b, seats, names) || off(a) - off(b) || far(a) - far(b))[0] ?? home;
}

export function seatPanels(ctx: RenderCtx, seats: ReadonlyArray<Seat>, ground: KeyGround | null, dress: Dress, way: PanelWay, names: ReadonlyArray<Box> = []): Panels {
  const k = ctx.proj.widthPx / 1500, title = planCartouche(ctx), scale = planScalebar(ctx, title.rect);
  const key = ground ? planKey(ctx, [title.rect, scale.box], ground, dress) : null;
  if (way !== "move") return { title, scale, scaleBox: scalebarBacking(scale.box, k), key };
  const rect = moved(ctx, title.rect, seats, [], names), back = scalebarBacking(scale.box, k), bar = moved(ctx, back, seats, [rect], names);
  return { title: { ...title, rect }, scale: { box: { ...scale.box, x: scale.box.x + bar.x - back.x, y: scale.box.y + bar.y - back.y } }, scaleBox: bar, key: key ? { ...key, box: moved(ctx, key.box, seats, [rect, bar], names) } : null };
}

/** How much of a mark's box lies under a panel, from none to all of it. */
export const covered = (s: Seat, panel: Box): number => { const w = Math.min(s.box.x + s.box.w, panel.x + panel.w) - Math.max(s.box.x, panel.x), h = Math.min(s.box.y + s.box.h, panel.y + panel.h) - Math.max(s.box.y, panel.y); return w > 0 && h > 0 ? (w * h) / (s.box.w * s.box.h) : 0; };
