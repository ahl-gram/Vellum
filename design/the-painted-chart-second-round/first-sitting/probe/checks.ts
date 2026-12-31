// Issue #1616. The checks on the round's own code. node out/1616/probe/checks.ts : the season's picture with nothing lowered must be the shipped picture byte for byte.
import { createHash } from "node:crypto";
import { readSheet } from "../../../src/render/paint/reading.ts";
import { paint } from "../../../src/render/paint/paint.ts";
import { LOOKS } from "../mock/looks.ts";
import { FINENESS, paintSnowedDown } from "../mock/picture.ts";
import { planSheet } from "../mock/sheet.ts";
import { worldOf } from "../mock/worlds.ts";

const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex").slice(0, 16);
for (const [seed, look] of [[42, LOOKS.bright], [34, LOOKS.deep]] as const) {
  const p = planSheet(worldOf(seed), look);
  const reading = readSheet({ world: p.world, proj: p.proj, coast: p.coast, names: p.names });
  const view = { scale: FINENESS, zoom: 1 };
  const a = sha(paint(reading, look.paint, view).rgb), b = sha(paintSnowedDown(reading, look, view, 0).rgb), c = sha(paintSnowedDown(reading, look, view, 0.34).rgb);
  console.log(`chart ${seed} ${look.id}: shipped ${a}, the season's copy with nothing lowered ${b}, ${a === b ? "EQUAL" : "DIFFERENT"}; lowered by 0.34 ${c}, ${a === c ? "NO CHANGE, broken" : "changed, as it must"}`);
}
