// node out/1611/mock/measure-encoders.ts : seed 42, bright; bytes and time for each way of writing the paint, at one, one and a half and two pixels to a chart pixel.
import { createHash } from "node:crypto";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { jpegJs, pngFflate, pngZlib, webpWasm } from "./encoders.ts";
import { LOOKS } from "./looks.ts";
import { paintPlan, planSheet, sheetSvg } from "./sheet.ts";

const world = generateWorld(defaultRecipe(42));
const plan = planSheet(world, LOOKS.bright);
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex").slice(0, 16);
paintPlan(plan, 1);
const rows: unknown[] = [];
console.log("vector part alone", sheetSvg(plan, null).length);
for (const scale of [1, 1.5, 2]) {
  const t0 = performance.now();
  const r = paintPlan(plan, scale);
  const paintMs = Math.round(performance.now() - t0);
  for (const [name, run] of [
    ["png, node zlib", () => pngZlib(r)],
    ["png, fflate", () => pngFflate(r)],
    ["jpeg q80, jpeg-js", () => jpegJs(r, 80)],
    ["jpeg q88, jpeg-js", () => jpegJs(r, 88)],
    ["webp q80, wasm", () => webpWasm(r, 80)],
    ["webp q88, wasm", () => webpWasm(r, 88)],
  ] as Array<[string, () => Uint8Array | Promise<Uint8Array>]>) {
    const t = performance.now();
    const b = await run();
    rows.push({ scale, px: `${r.w}x${r.h}`, paintMs, rgb: sha(r.rgb), encoder: name, bytes: b.length, inSheet: Math.ceil(b.length / 3) * 4, encodeMs: Math.round(performance.now() - t), sha: sha(b) });
  }
}
console.table(rows);
