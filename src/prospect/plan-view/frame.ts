import type { Pt } from "../geometry.ts";
import { VIEW_X0, VIEW_X1 } from "../geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../birdseye/window.ts";
import type { PlanPoint } from "../town-plan/types.ts";

const CXV = (VIEW_X0 + VIEW_X1) / 2;
const CYV = (VIEW_TOP + VIEW_BOTTOM) / 2;
const COUNTRY = 1.2;

export type PlanFrame = {
  readonly k: number;
  readonly c: PlanPoint;
  readonly to: (p: PlanPoint) => Pt;
  readonly from: (p: Pt) => PlanPoint;
  readonly halfW: number;
  readonly halfH: number;
};

export function planFrame(centre: PlanPoint, radius: number): PlanFrame {
  const k = (VIEW_BOTTOM - VIEW_TOP) / (2 * (radius + COUNTRY));
  const halfW = (VIEW_X1 - VIEW_X0) / 2 / k;
  const halfH = (VIEW_BOTTOM - VIEW_TOP) / 2 / k;
  return {
    k,
    c: centre,
    to: (p) => ({ x: CXV + (p.x - centre.x) * k, y: CYV + (p.y - centre.y) * k }),
    from: (p) => ({ x: centre.x + (p.x - CXV) / k, y: centre.y + (p.y - CYV) / k }),
    halfW,
    halfH,
  };
}

export const inView = (p: Pt, margin = 0): boolean =>
  p.x >= VIEW_X0 - margin && p.x <= VIEW_X1 + margin && p.y >= VIEW_TOP - margin && p.y <= VIEW_BOTTOM + margin;
