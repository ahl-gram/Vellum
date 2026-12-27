// node out/1611/own-encoder/cost.ts: what our spike adds to a page, minified and gzipped, and what the house's exact-arithmetic rule says of it.
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import sourceShape from "../../../scripts/lint/source-shape.ts";
import { bundleTo } from "../mock/bundle.ts";
import { encodeJpeg } from "./encode.ts";
const here = dirname(fileURLToPath(import.meta.url)), dir = mkdtempSync(join(tmpdir(), "1611-cost-"));
console.log("our encoder, bundled:", await bundleTo(join(here, "entry.ts"), join(dir, "own.js")));
const eslint = new ESLint({
  cwd: join(here, "../../.."), overrideConfigFile: true, ignore: false,
  overrideConfig: [{ files: ["**/*.ts"], languageOptions: { parser: tseslint.parser as never }, plugins: { vellum: { rules: sourceShape.rules as never } }, rules: { "vellum/prospect-libm-clock-free": "error" } }],
});
writeFileSync(join(here, "witness.ts"), "export const bad = Math.sin(1);\n");
for (const r of await eslint.lintFiles([join(here, "encode.ts"), join(here, "witness.ts")])) console.log(r.filePath.split("/").pop(), r.messages.map((m) => `${m.line}: ${m.message.slice(0, 90)}`));
for (const [w, h] of [[1, 1], [7, 9], [8, 8], [17, 31], [160, 120]] as const) {
  const rgb = new Uint8Array(w * h * 3);
  let s = 12345;
  for (let i = 0; i < rgb.length; i++) rgb[i] = (s = (s * 1103515245 + 12345) & 0x7fffffff) >> 16;
  for (const q of [1, 80, 100]) console.log(`${w}x${h} q${q}`, encodeJpeg({ rgb, w, h }, q).length, encodeJpeg({ rgb, w, h }, q, true).length);
}
