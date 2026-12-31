// Issue #1616: the house's two byte-identity rules over the round's drawing code, naming every call that is not exactly rounded. node out/1616-second/probe/lint-bytes.ts
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import paintBounds from "../../../scripts/lint/paint-bounds.ts";
import sourceShape from "../../../scripts/lint/source-shape.ts";
import { OUT } from "../mock/out-root.ts";

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, "../../..");
const run = async (rule: string, rules: object, files: string[]): Promise<string[]> => {
  const eslint = new ESLint({
    cwd: root, overrideConfigFile: true, ignore: false,
    overrideConfig: [{ files: ["**/*.ts"], languageOptions: { parser: tseslint.parser as never }, plugins: { vellum: { rules: rules as never } }, rules: { [`vellum/${rule}`]: "error" } }],
  });
  return (await eslint.lintFiles(files.map((f) => (f.includes("/") ? join(root, f) : join(here, "../mock", f))))).map((r) => {
    const lines = readFileSync(r.filePath, "utf8").split("\n"), tally = new Map<string, number>();
    for (const m of r.messages) { const word = /"\*\*"|\*\*|exponent/.test(m.message) ? "**" : /^[\w.]+/.exec(lines[m.line - 1]!.slice(m.column - 1))?.[0] ?? "?"; if (process.argv.includes("--say")) console.log(r.filePath.split("/").at(-1), m.line, m.column, m.message.slice(0, 160)); tally.set(word, (tally.get(word) ?? 0) + 1); }
    return `  ${r.filePath.split("/").at(-1)}: ${tally.size === 0 ? "clean" : [...tally].map(([w, n]) => `${w} x${n}`).join(", ")}`;
  });
};
const DRAWING = ["solids.ts", "places.ts", "brush.ts", "pen.ts", "reeds.ts", "png.ts", "dress.ts", "antique.ts", "lettering.ts", "names.ts", "beasts.ts", "panels.ts", "growth.ts", "depths.ts", "lone-trees.ts", "lines.ts", "key.ts", "looks.ts", "looks-round-one.ts", "picture.ts", "sheet.ts", "exact.ts", /** The trial encoder, which holds the one half-colour path there is. */ "design/the-painted-chart/measure/own-encoder/encode.ts"];
const out = [
  "vellum/prospect-libm-clock-free (src/prospect/)", ...(await run("prospect-libm-clock-free", sourceShape.rules, DRAWING)),
  "vellum/paint-libm-clock-free (src/render/paint/)", ...(await run("paint-libm-clock-free", paintBounds.rules, DRAWING)),
];
writeFileSync(`${OUT}/data/byte-rules.txt`, `${out.join("\n")}\n`);
console.log(out.join("\n"));
