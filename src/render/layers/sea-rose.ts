import type { RenderCtx } from "../context.ts";
import type { Box } from "../geometry.ts";
import type { SvgNode } from "../svg.ts";

/** A cell of the world and a reach in units of a 1500 sheet, so it can be found on one sheet and drawn on another. */
export type RoseSeat = { readonly gx: number; readonly gy: number; readonly reach: number };

export const seatRose: (ctx: RenderCtx, taken: ReadonlyArray<Box>) => RoseSeat | null = () => null;

export const seaRoseLayer: (ctx: RenderCtx, seat: RoseSeat) => SvgNode | null = () => null;
