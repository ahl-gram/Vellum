import type { RenderCtx } from "../context.ts";
import type { Box } from "../geometry.ts";
import type { CompassPlan } from "./compass.ts";
import { arcBox, seatSeaName, type ArcSeat, type SeaSpot } from "./sea-name.ts";
import { seatRose, type RoseSeat } from "./sea-rose.ts";

export type OpenWater = { readonly name: ArcSeat | null; readonly rose: RoseSeat | null };

/** What lies in the water of a painted sheet once every box on it is claimed. */
export function seatOpenWater(ctx: RenderCtx, sea: SeaSpot | null, compass: CompassPlan | null): OpenWater {
  const taken = ctx.labels.claimed();
  const but = (own: Box | undefined): Box[] => taken.filter((b) => b !== own);
  const name = sea === null ? null : seatSeaName(ctx, but(sea.box));
  const round = [...but(compass?.box), ...(name === null ? [] : [arcBox(ctx, name)])];
  return { name, rose: compass === null ? null : seatRose(ctx, round) };
}
