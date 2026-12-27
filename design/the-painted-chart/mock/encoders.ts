// Issue #1611 spike. Every way of putting the raster into the sheet, as one table. The libraries come from out/1611/lib-spike/, never from the repo's own install.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";
import { encodePng } from "./png.ts";
import type { Raster } from "./paint.ts";

const LIB = join(dirname(fileURLToPath(import.meta.url)), "../lib-spike");
const from = (spike: string): NodeJS.Require => createRequire(join(LIB, spike, "package.json"));
const fflate = from("fflate")("fflate") as { zlibSync(b: Uint8Array, o: { level: number }): Uint8Array };
const jpeg = from("jpeg-js")("jpeg-js") as { encode(i: { data: Uint8Array; width: number; height: number }, q: number): { data: Uint8Array } };

export const rgba = (r: Raster): Uint8Array => {
  const out = new Uint8Array(r.w * r.h * 4);
  for (let i = 0, o = 0; i < r.rgb.length; i += 3, o += 4) { out[o] = r.rgb[i]!; out[o + 1] = r.rgb[i + 1]!; out[o + 2] = r.rgb[i + 2]!; out[o + 3] = 255; }
  return out;
};

export const pngZlib = (r: Raster): Uint8Array => encodePng(r.rgb, r.w, r.h, (b) => deflateSync(b));
export const pngFflate = (r: Raster): Uint8Array => encodePng(r.rgb, r.w, r.h, (b) => fflate.zlibSync(b, { level: 6 }));
export const jpegJs = (r: Raster, q: number): Uint8Array => new Uint8Array(jpeg.encode({ data: rgba(r), width: r.w, height: r.h }, q).data);

let webpReady: Promise<(d: unknown, o: { quality: number }) => Promise<ArrayBuffer>> | null = null;
export async function webpWasm(r: Raster, q: number): Promise<Uint8Array> {
  webpReady ??= (async () => {
    const base = join(LIB, "jsquash-webp/node_modules/@jsquash/webp");
    const mod = (await import(join(base, "encode.js"))) as { default: (d: unknown, o: { quality: number }) => Promise<ArrayBuffer>; init: (m: WebAssembly.Module) => Promise<unknown> };
    await mod.init(await WebAssembly.compile(readFileSync(join(base, "codec/enc/webp_enc_simd.wasm"))));
    return mod.default;
  })();
  const encode = await webpReady;
  return new Uint8Array(await encode({ data: new Uint8ClampedArray(rgba(r)), width: r.w, height: r.h }, { quality: q }));
}
