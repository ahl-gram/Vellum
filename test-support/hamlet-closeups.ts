import { generateRegionWorld } from "../src/world/region.ts";
import type { UvWindow } from "../src/terrain/heightfield.ts";
import type { World } from "../src/world/types.ts";

export const PAUKILUA3: UvWindow = { u0: 0.34375, v0: 0.65625, u1: 0.46875, v1: 0.78125 };
export const LAMAHAI5: UvWindow = { u0: 0.54296875, v0: 0.703125, u1: 0.57421875, v1: 0.734375 };
export const POAKOA_W: UvWindow = { u0: 0.453125, v0: 0.328125, u1: 0.578125, v1: 0.453125 };
export const POAKOA_E: UvWindow = { u0: 0.515625, v0: 0.375, u1: 0.640625, v1: 0.5 };

export const closeUpOf = (world: World, window: UvWindow): World =>
  generateRegionWorld(world, { window, gridW: 320, gridH: 240, title: "fixture", detail: true });
