// Issue #1611 round. node out/1611/mock/webp-builds.ts : @jsquash/webp carries a SIMD build and a plain one and picks by what the machine offers. Do both write the same file?
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { rgba } from "./encoders.ts";
import { LOOKS } from "./looks.ts";
import { paintPlan, planSheet } from "./sheet.ts";
const base = join(dirname(fileURLToPath(import.meta.url)), "../lib-spike/jsquash-webp/node_modules/@jsquash/webp");
const { defaultOptions } = (await import(join(base, "meta.js"))) as { defaultOptions: object };
const { initEmscriptenModule } = (await import(join(base, "utils.js"))) as { initEmscriptenModule: (f: unknown, m: WebAssembly.Module) => Promise<{ encode(d: unknown, w: number, h: number, o: object): Uint8Array }> };
for (const [seed, look] of [[42, "bright"], [61, "deep"]] as const) {
  const r = paintPlan(planSheet(generateWorld(defaultRecipe(seed)), LOOKS[look]), 1);
  for (const build of ["webp_enc", "webp_enc_simd"]) {
    const factory = ((await import(join(base, `codec/enc/${build}.js`))) as { default: unknown }).default;
    const m = await initEmscriptenModule(factory, await WebAssembly.compile(readFileSync(join(base, `codec/enc/${build}.wasm`))));
    const t = performance.now(), out = m.encode(new Uint8ClampedArray(rgba(r)), r.w, r.h, { ...defaultOptions, quality: 80 });
    console.log(`seed ${seed} ${look} ${build.padEnd(14)} ${out.length} bytes ${createHash("sha256").update(out).digest("hex").slice(0, 16)} ${Math.round(performance.now() - t)} ms`);
  }
}
