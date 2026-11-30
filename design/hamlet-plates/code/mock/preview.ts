// node out/1200-round/mock/preview.ts <out dir> <slug...>   (Issue #1200 design round: a quick look at chosen places while drawing, never the delivery)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PLACES } from "./places.ts";
import { armsFor, draw, findHamlet } from "./render.ts";

const [out, ...slugs] = process.argv.slice(2);
mkdirSync(out!, { recursive: true });
for (const place of PLACES.filter((p) => slugs.length === 0 || slugs.includes(p.slug))) {
  const { world, hamlet } = findHamlet(place);
  for (const arm of armsFor(place)) {
    const d = draw(place, world, hamlet, arm, "antique");
    writeFileSync(join(out!, `${place.slug}-${arm.id}.svg`), d.plate.svg);
    console.log(place.slug, arm.id, d.epithet, "|", d.note, "|", d.plate.svg.length, "bytes", d.plate.svg.includes("NaN") ? "NaN!" : "");
  }
}
