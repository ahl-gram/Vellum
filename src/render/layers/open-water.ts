import type { RenderCtx } from "../context.ts";
import { boxesOverlap, type Box } from "../geometry.ts";
import type { CompassPlan } from "./compass.ts";
import { arcBox, seatSeaName, type ArcSeat, type SeaSpot } from "./sea-name.ts";
import { OUTER_RING, roomRound, seatRose, type RoseSeat } from "./sea-rose.ts";

export type OpenWater = { readonly name: ArcSeat | null; readonly rose: RoseSeat | null };

/** What lies in the water of a painted sheet once every box on it is claimed. `home` is what the 1500 sheet has there: another width keeps each, unless something of its own stands in that place. */
export function seatOpenWater(
  ctx: RenderCtx,
  sea: SeaSpot | null,
  compass: CompassPlan | null,
  home: OpenWater | null,
): OpenWater {
  const taken = ctx.labels.claimed();
  const but = (...own: ReadonlyArray<Box | undefined>): Box[] => taken.filter((b) => !own.includes(b));
  const k = ctx.proj.widthPx / 1500;
  const nameStands = (seat: ArcSeat): boolean => !but(sea?.box).some((b) => boxesOverlap(b, arcBox(ctx, seat)));
  const keep = <T>(had: T | null, stands: (seat: T) => boolean, seek: () => T | null): T | null =>
    home !== null && (had === null || stands(had)) ? had : seek();

  const name = keep(home?.name ?? null, nameStands, () => (sea === null ? null : seatSeaName(ctx, but(sea.box))));
  const arc = name === null ? [] : [arcBox(ctx, name)];
  const drawn = name === null ? but(compass?.box) : [...but(sea?.box, compass?.box), ...arc];
  const roseStands = ({ gx, gy, reach }: RoseSeat): boolean =>
    roomRound(drawn, ctx.proj.px(gx), ctx.proj.py(gy)) > reach * OUTER_RING * k;
  const rose = keep(home?.rose ?? null, roseStands, () =>
    compass === null ? null : seatRose(ctx, [...but(compass.box), ...arc]),
  );
  return { name, rose };
}
