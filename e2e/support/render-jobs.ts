import type { AtlasJob, DrawJob } from "../../src/site/explorer/worker-client.ts";
import type { WorldRecipe } from "../../src/world/types.ts";

export const jobText = (job: unknown): string => JSON.stringify(job);

export const chartDraw = (seed: number, overrides: Partial<WorldRecipe> = {}): DrawJob => ({
  kind: "draw",
  seed,
  overrides,
  render: { style: "antique", widthPx: 1500, legend: true },
});

export const ATLAS_42: AtlasJob = { kind: "atlas", seed: 42, overrides: {}, width: 1500 };
