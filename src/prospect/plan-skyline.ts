import type { World } from "../world/types.ts";
import type { ProspectInput } from "./input.ts";
import type { PlateEra } from "./caption.ts";
import { composeProspect } from "./compose.ts";
import type { ProspectGeometry } from "./geometry.ts";
import { planTown } from "./town-plan/plan.ts";
import type { TownPlan } from "./town-plan/types.ts";

export function planSkyline(
  world: World,
  input: ProspectInput,
  plan: TownPlan,
  today: ProspectGeometry,
): ProspectGeometry {
  return today;
}

export function composeWorldProspect(world: World, input: ProspectInput, era: PlateEra): ProspectGeometry {
  if (era === "before-founding") return composeProspect(input, { era });
  if (era === "ruined") return composeProspect(input);
  return planSkyline(world, input, planTown(world, input.index), composeProspect({ ...input, ruined: false }));
}
