// Issue #1492 round: the bound atlas of seed 42 as the Print Room binds it (`composeAtlas`, then `atlasDocument` with anchor and motion off, the form `bound-atlas.ts` downloads), with the capital in plan as one more plate in the prospect's row, at the atlas's width, 1500; and today's bound atlas beside it. The plates are linked as files rather than data so the page stays small to serve; the plate title is mine. Run from the tree: node out/1492/mock/atlas.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { STYLES } from "../../../src/render/style.ts";
import { composeAtlas } from "../../../src/atlas/compose.ts";
import { atlasDocument, atlasPlateFilename, svgToDataUri, type AtlasDocumentData, type PlateSection } from "../../../src/atlas/document.ts";
import { engravePlan } from "./plan-plate.ts";
import { OUT_ROOT } from "./root.ts";

const world = generateWorld(defaultRecipe(42));
const atlas = composeAtlas(world, { width: 1500 });
const capital = world.settlements.findIndex((s) => s.kind === "capital");
const name = world.settlements[capital]!.name;
const sizes: Record<string, number> = {};
for (const d of ["a", "b"] as const) {
  const plan = { key: `plan-${d}-capital`, title: `The Plan of ${name}`, svg: engravePlan(world, capital, STYLES.antique, world.title.year, d, { widthPx: 1500 }).svg };
  for (const [label, prospects] of [["today", atlas.prospects], [`plan-${d}`, [...atlas.prospects, plan]]] as const) {
    if (label === "today" && d === "b") continue;
    const dir = `${OUT_ROOT}atlas/${label}/`;
    mkdirSync(dir, { recursive: true });
    const all = [atlas.hero, ...atlas.draughtings, ...atlas.themes, ...atlas.regions, ...prospects, ...atlas.ribbons];
    const section = (p: { key: string }): PlateSection =>
      p === atlas.hero ? "hero" : atlas.draughtings.includes(p as never) ? "draughting" : atlas.themes.includes(p as never) ? "theme" : atlas.regions.includes(p as never) ? "region" : prospects.includes(p as never) ? "prospect" : "ribbon";
    for (const p of all) writeFileSync(dir + atlasPlateFilename(p, section(p)), p.svg);
    const data: AtlasDocumentData = {
      title: world.title.title,
      subtitle: world.title.subtitle,
      seed: world.recipe.seed,
      hero: atlas.hero,
      draughtings: atlas.draughtings,
      themes: atlas.themes,
      regions: atlas.regions,
      prospects,
      ribbons: atlas.ribbons,
      bannersHtml: atlas.bannersHtml,
      chronicleHtml: atlas.chronicleHtml,
      gazetteerHtml: atlas.gazetteerHtml,
    };
    writeFileSync(dir + "index.html", atlasDocument(data, atlasPlateFilename, { anchor: true, motion: false }));
    sizes[`${label}-plates`] = all.reduce((n, p) => n + Buffer.byteLength(p.svg, "utf8"), 0);
    sizes[`${label}-download`] = Buffer.byteLength(atlasDocument(data, (p) => svgToDataUri(p.svg), { anchor: false, motion: false }), "utf8");
  }
  sizes[`plan-${d}-plate`] = Buffer.byteLength(plan.svg, "utf8");
}
writeFileSync(`${OUT_ROOT}atlas/sizes.json`, JSON.stringify(sizes, null, 1));
console.log(sizes);
