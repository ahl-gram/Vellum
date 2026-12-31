// Issue #1611, after the independent read: what else than lettering differs between a sheet as it is and under each way. node out/1611-capital-names/probe/more-than-letters.ts : reads charts/, layer by layer, and writes data/more-than-letters.txt.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { OUT } from "../mock/out-root.ts";
const read = (id: string): string => readFileSync(`${OUT}/charts/${id}.svg`, "utf8"), sha = (s: string): string => createHash("sha256").update(s).digest("hex").slice(0, 8);
/** A sheet without its words: every <text> and its paths, a painted name's soft shadow included, taken out. */
const bare = (svg: string): string => svg.replace(/<text\b[\s\S]*?<\/text>/g, "");
const pieces = (svg: string): Map<string, string> => { const m = new Map<string, string>(), s = bare(svg), at = [...s.matchAll(/<g id="(layer-[\w-]+)"/g)]; m.set("before the layers", s.slice(0, at[0]?.index)); at.forEach((a, i) => m.set(a[1]!, s.slice(a.index, at[i + 1]?.index))); return m; };
const images = (svg: string): string[] => [...svg.matchAll(/<image\b[^>]*?href="([^"]+)"/g)].map((m) => `${sha(m[1]!)} (${m[1]!.length} characters)`);
const shields = (svg: string): string[] => [...svg.matchAll(/<g\b[^>]*class="vellum-arms"[^>]*>/g)].map((m) => m[0].replace(/^<g |>$/g, "")).concat([...svg.matchAll(/<(?:path|use|g)\b[^>]*class="[^"]*arms[^"]*"[^>]*>/g)].map((m) => m[0].slice(0, 220)));
const out: string[] = [], sheets = [...new Set(readdirSync(`${OUT}/charts`).filter((f) => f.endsWith("-as-ruled.svg")).map((f) => f.slice(0, -"-as-ruled.svg".length)))];
for (const s of sheets) for (const arm of ["small", "sans", "ink", "size"]) {
  const a = pieces(read(`${s}-as-ruled`)), b = pieces(read(`${s}-${arm}`)), diff = [...a].filter(([k, v]) => b.get(k) !== v).map(([k]) => k), ia = images(read(`${s}-as-ruled`)), ib = images(read(`${s}-${arm}`));
  out.push(`${s} ${arm}: ${diff.length === 0 ? "nothing but words differs" : `differs beyond its words in ${diff.join(", ")}`}${ia.length ? `; pictures inside ${ia.length}, different ${ia.filter((x, i) => x !== ib[i]).length}` : ""}`);
}
for (const s of ["42-deep", "59-deep", "87-antique"]) for (const arm of ["as-ruled", "size"]) out.push(`${s} ${arm} shields: ${shields(read(`${s}-${arm}`)).join(" | ") || "none found"}`);
writeFileSync(`${OUT}/data/more-than-letters.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
