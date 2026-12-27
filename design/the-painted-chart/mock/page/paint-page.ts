// Issue #1611 spike. The painter in a browser: the page-laid arm, and the proof that Chromium computes the bytes Node does.
import { defaultRecipe, generateWorld } from "../../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor } from "../../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../../src/world/region.ts";
import { LOOKS, type LookId } from "../looks.ts";
import type { Raster } from "../paint.ts";
import { encodePng } from "../png.ts";
import { paintPlan, planSheet, sheetSvg } from "../sheet.ts";
import jpegEncode from "../../lib-spike/jpeg-js/node_modules/jpeg-js/lib/encoder.js";

// jpeg-js hands its bytes to Node's Buffer when it finds a module system, which a bundler gives it, so a page has to lend it one.
(globalThis as { Buffer?: unknown }).Buffer ??= { from: (a: ArrayLike<number>) => Uint8Array.from(a) };

const sha = async (b: Uint8Array): Promise<string> => [...new Uint8Array(await crypto.subtle.digest("SHA-256", b as BufferSource))].slice(0, 8).map((v) => v.toString(16).padStart(2, "0")).join("");
const rgbaOf = (r: Raster): Uint8ClampedArray<ArrayBuffer> => {
  const out = new Uint8ClampedArray(r.w * r.h * 4);
  for (let i = 0, o = 0; i < r.rgb.length; i += 3, o += 4) { out[o] = r.rgb[i]!; out[o + 1] = r.rgb[i + 1]!; out[o + 2] = r.rgb[i + 2]!; out[o + 3] = 255; }
  return out;
};

const api = {
  async hash(seed: number, look: LookId, scale: number) {
    const world = generateWorld(defaultRecipe(seed));
    const plan = planSheet(world, LOOKS[look]);
    const t = performance.now();
    const r = paintPlan(plan, scale);
    const paintMs = Math.round(performance.now() - t);
    const t2 = performance.now();
    const jpg = new Uint8Array((jpegEncode as (i: unknown, q: number) => { data: Uint8Array })({ data: rgbaOf(r), width: r.w, height: r.h }, 80).data);
    const jpegMs = Math.round(performance.now() - t2);
    return { seed, look, scale, rgb: await sha(r.rgb), jpeg: await sha(jpg), svg: await sha(new TextEncoder().encode(sheetSvg(plan, null))), paintMs, jpegMs };
  },
  region(seed: number, cx: number, cy: number, zoom: number, scale: number) {
    const whole = generateWorld(defaultRecipe(seed));
    const win = lodWindowFor(cx, cy, LOD_BANDS[2]!.sizeUV);
    const t0 = performance.now();
    const world = generateRegionWorld(whole, { window: win, gridW: 320, gridH: 240, title: regionTitle(whole, win), detail: true });
    const t1 = performance.now();
    const plan = planSheet(world, LOOKS.bright);
    paintPlan(plan, scale, { zoom });
    return { regionMs: Math.round(t1 - t0), paintMs: Math.round(performance.now() - t1) };
  },
  /** The page-laid arm: a canvas under the sheet, inside the same transformed layer. */
  lay(host: HTMLElement, seed: number, look: LookId, scale: number) {
    const plan = planSheet(generateWorld(defaultRecipe(seed)), LOOKS[look]);
    const r = paintPlan(plan, scale);
    const canvas = document.createElement("canvas");
    canvas.width = r.w; canvas.height = r.h;
    canvas.getContext("2d")!.putImageData(new ImageData(rgbaOf(r), r.w, r.h), 0, 0);
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    host.innerHTML = sheetSvg(plan, null);
    host.prepend(canvas);
  },
  encodePng,
};
export type PaintApi = typeof api;
(globalThis as unknown as { painted: PaintApi }).painted = api;
