// Issue #1492 round: the plan's frame, north up, the town's world cell at the view's centre, scaled so the footprint and a cell of country each side fill the view's height (the Issue #793 round's own frame, `planFrame` in design/town-plans/mock/plan-view.ts).
import type { Pt } from "../../../src/prospect/geometry.ts";
import { VIEW_X0, VIEW_X1 } from "../../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../../src/prospect/birdseye/window.ts";
import type { PlanPoint } from "../../../src/prospect/town-plan/types.ts";
import { viewRight, type ProspectView } from "../../../src/prospect/transect.ts";

export const CXV = (VIEW_X0 + VIEW_X1) / 2;
export const CYV = (VIEW_TOP + VIEW_BOTTOM) / 2;
export const COUNTRY = 1.2;

export type PlanFrame = {
  readonly k: number;
  readonly c: PlanPoint;
  readonly to: (p: PlanPoint) => Pt;
  readonly from: (p: Pt) => PlanPoint;
  readonly halfW: number;
  readonly halfH: number;
  readonly turned?: boolean;
};

// Mine, drawn as the menu's other answer: the plan turned to the bird's-eye's own view, the far side up, so both views from above of one town face the same way.
export function planFrame(centre: PlanPoint, radius: number, turn?: ProspectView): PlanFrame {
  const k = (VIEW_BOTTOM - VIEW_TOP) / (2 * (radius + COUNTRY));
  const halfW = (VIEW_X1 - VIEW_X0) / 2 / k;
  const halfH = (VIEW_BOTTOM - VIEW_TOP) / 2 / k;
  if (turn === undefined)
    return {
      k,
      c: centre,
      to: (p) => ({ x: CXV + (p.x - centre.x) * k, y: CYV + (p.y - centre.y) * k }),
      from: (p) => ({ x: centre.x + (p.x - CXV) / k, y: centre.y + (p.y - CYV) / k }),
      halfW,
      halfH,
    };
  const n = Math.sqrt(turn.dx * turn.dx + turn.dy * turn.dy) || 1;
  const v = { dx: turn.dx / n, dy: turn.dy / n };
  const r = viewRight(v);
  return {
    k,
    c: centre,
    to: (p) => {
      const ox = p.x - centre.x;
      const oy = p.y - centre.y;
      return { x: CXV + (ox * r.dx + oy * r.dy) * k, y: CYV - (ox * v.dx + oy * v.dy) * k };
    },
    from: (p) => {
      const u = (p.x - CXV) / k;
      const w = -(p.y - CYV) / k;
      return { x: centre.x + u * r.dx + w * v.dx, y: centre.y + u * r.dy + w * v.dy };
    },
    halfW,
    halfH,
    turned: true,
  };
}

export const inView = (p: Pt, margin = 0): boolean =>
  p.x >= VIEW_X0 - margin && p.x <= VIEW_X1 + margin && p.y >= VIEW_TOP - margin && p.y <= VIEW_BOTTOM + margin;
