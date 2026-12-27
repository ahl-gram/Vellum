// node out/1611/lib-spike/measure-bundles.ts : what each library adds to a page, minified and gzipped, with only the part this work would call.
import { readdirSync, statSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { bundleTo } from "../mock/bundle.ts";
const here = dirname(fileURLToPath(import.meta.url));
const rows: unknown[] = [];
for (const f of readdirSync(join(here, "entries"))) {
  try { rows.push({ library: f.replace(".js", ""), ...(await bundleTo(join(here, "entries", f), join(here, "dist", f))) }); }
  catch (e) { rows.push({ library: f, error: String(e).slice(0, 200) }); }
}
for (const w of ["webp_enc.wasm", "webp_enc_simd.wasm"]) {
  const p = join(here, "jsquash-webp/node_modules/@jsquash/webp/codec/enc", w);
  rows.push({ library: `  and its ${w}`, min: statSync(p).size, gz: gzipSync(readFileSync(p)).length });
}
console.table(rows);
