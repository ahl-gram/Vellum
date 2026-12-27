// node out/1611/mock/print.ts : what print, the PNG proof and the preview card make of each arm, through the repo's own paths (src/site/shared/rasterize.ts in a page, scripts/build/build-og.ts's card and rasterizer).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { embeddedFaces } from "../../../scripts/build/build-og.ts";
import { buildOgCard } from "../../../src/render/og-card.ts";
import { findBrowser, rasterizeSvg } from "../../../src/cli/raster.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { bundleTo } from "./bundle.ts";
import { jpegJs, webpWasm } from "./encoders.ts";
import { LOOKS } from "./looks.ts";
import { paintPlan, planSheet } from "./sheet.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../bench/arms");
mkdirSync(join(root, "print"), { recursive: true });
await bundleTo(join(here, "page/print-page.ts"), join(root, "print-page.js"));
writeFileSync(join(root, "print.html"), `<!doctype html><meta charset="utf-8"><title>print</title><link rel="icon" href="data:,"><script type="module" src="/print-page.js"></script>`);
const arms = ["today-antique", "vector-filtered", "baked-webp-1x", "baked-webp-2x", "baked-jpeg-1.5x", "laid-plain-sheet"];
const res = await shootAll([{ url: "/print.html", width: 1200, height: 800, mobile: false, out: join(root, "print/_page.png"), probe: `pressAll(${JSON.stringify(arms)})` }], { site: root });
console.table(JSON.parse(res[0]!.probe!));
console.log(res[0]!.http4xx, res[0]!.consoleErrors);

const faces = await embeddedFaces();
for (const arm of ["today-antique", "vector-filtered", "baked-webp-1x", "laid-plain-sheet"]) {
  const card = buildOgCard(readFileSync(join(root, `${arm}.svg`), "utf8"), { fontCss: faces });
  const at = join(root, "print", `card-${arm}.svg`);
  writeFileSync(at, card);
  await rasterizeSvg(findBrowser()!, at, at.replace(".svg", ".png"), 1);
  console.log("card", arm, card.length);
}

const plan = planSheet(generateWorld(defaultRecipe(42)), LOOKS.bright);
const rows: unknown[] = [];
for (const [name, width] of [["Desk", 2400], ["Wall", 3300], ["Grand", 4200]] as const) {
  const t = performance.now();
  const r = paintPlan(plan, width / 1500);
  const paintMs = Math.round(performance.now() - t);
  rows.push({ poster: name, px: `${r.w}x${r.h}`, paintMs, webp80: Math.ceil((await webpWasm(r, 80)).length / 3) * 4, jpeg80: Math.ceil(jpegJs(r, 80).length / 3) * 4 });
}
console.table(rows);
