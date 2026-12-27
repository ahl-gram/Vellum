// node out/1611/mock/lint-bytes.ts : the house's own vellum/prospect-libm-clock-free rule, run over the paint path, naming every call that is not exactly rounded.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import sourceShape from "../../../scripts/lint/source-shape.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../../..");
const eslint = new ESLint({
  cwd: root, overrideConfigFile: true, ignore: false,
  overrideConfig: [{ files: ["**/*.ts"], languageOptions: { parser: tseslint.parser as never }, plugins: { vellum: { rules: sourceShape.rules as never } }, rules: { "vellum/prospect-libm-clock-free": "error" } }],
});
const paint = ["exact.ts", "plane.ts", "looks.ts", "stamps.ts", "paint.ts", "png.ts", "sheet.ts", "marks.ts", "vector.ts", "seasons.ts", "hand.ts"].map((f) => join(here, f));
const beneath = ["src/core/rng.ts", "src/core/grid.ts", "src/noise/gradient.ts", "src/render/transform.ts", "src/render/coast.ts", "src/terrain/polyline.ts", "src/terrain/contours.ts"].map((f) => join(root, f));
for (const r of await eslint.lintFiles([...paint, ...beneath])) {
  const lines = readFileSync(r.filePath, "utf8").split("\n");
  const tally = new Map<string, number>();
  for (const m of r.messages) { const word = /^[\w.]+/.exec(lines[m.line - 1]!.slice(m.column - 1))?.[0] ?? "?"; tally.set(word, (tally.get(word) ?? 0) + 1); }
  console.log(`${r.filePath.replace(root + "/", "")}: ${tally.size === 0 ? "clean" : [...tally].map(([w, n]) => `${w} x${n}`).join(", ")}`);
}
