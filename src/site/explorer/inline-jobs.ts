// The backup copy: the page's own answer to every job kind, loaded on demand by runInline in ./worker-client.ts; it mirrors ./worker.ts exactly so the worker/inline byte-identity checks (e2e R2/R3, test/site/prospect-job.test.ts) stay a clean compare.
import { renderMap } from "../../render/map-renderer.ts";
import { buildPlaceManifest, regionPlaceManifest } from "../../render/place-manifest.ts";
import { buildSurvey } from "../../render/survey.ts";
import { generateRegionWorld, regionDetailLevel, regionTitle } from "../../world/region.ts";
import { serializableAtlas } from "./serializable-atlas.ts";
import { ribbonResultFor } from "./ribbon-job.ts";
import { tourOrderFor } from "./tour-job.ts";
import { worldFor } from "./world-cache.ts";
import { regionChainCache } from "./region-chain-cache.ts";
import type { AtlasJob, AtlasResult, JobResult, ProspectJob, ProspectResult, RenderJob } from "./worker-client.ts";

async function inlinePlate(msg: AtlasJob | ProspectJob): Promise<AtlasResult | ProspectResult> {
  const { world } = worldFor(msg.seed, msg.overrides);
  if (msg.kind === "prospect") {
    const { prospectResultFor } = await import("./prospect-job.ts");
    return { ok: true, ...prospectResultFor(world, msg) };
  }
  const { composeAtlas } = await import("../../atlas/compose.ts");
  return {
    ok: true,
    atlas: serializableAtlas(composeAtlas(world, { width: msg.width, bannerStyle: msg.bannerStyle })),
  };
}

export function answerInline(msg: RenderJob): JobResult | Promise<JobResult> {
  if (msg.kind === "atlas" || msg.kind === "prospect") return inlinePlate(msg);
  if (msg.kind === "tour") return { ok: true, order: tourOrderFor(msg) };
  if (msg.kind === "draw") {
    const { world } = worldFor(msg.seed, msg.overrides);
    return {
      ok: true,
      svg: renderMap(world, msg.render),
      manifest: buildPlaceManifest(world, msg.render.widthPx ?? 1500),
      survey: buildSurvey(world.elev, world.seaLevel, world.roads),
      title: world.title.title,
      subtitle: world.title.subtitle,
      mapType: world.recipe.mapType,
      band: world.recipe.band,
    };
  }
  if (msg.kind === "region") {
    const { world, cached } = worldFor(msg.seed, msg.overrides);
    const title = msg.title ?? regionTitle(world, msg.window);
    const spec = {
      window: msg.window,
      gridW: msg.gridW,
      gridH: msg.gridH,
      title,
      detail: true,
      chainCache: regionChainCache,
    };
    const region = generateRegionWorld(world, spec);
    const regionRecipe = { window: msg.window, worldGridW: world.recipe.gridW, detail: regionDetailLevel(spec) };
    return {
      ok: true,
      svg: renderMap(region, { ...msg.render, regionRecipe }),
      manifest: regionPlaceManifest(world, region, msg.render.widthPx ?? 1500),
      window: msg.window,
      band: msg.band,
      title,
      worldTitle: world.title.title,
      cached,
    };
  }
  const { world } = worldFor(msg.seed, msg.overrides);
  return { ok: true, ...ribbonResultFor(world, msg) };
}
