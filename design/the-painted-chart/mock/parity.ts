// Issue #1611 round. node out/1611/mock/parity.ts (after measure-frames.ts, which writes the browser's side): the same five sheets in Node, compared hash for hash.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { jpegJs } from "./encoders.ts";
import { LOOKS, type LookId } from "./looks.ts";
import { paintPlan, planSheet, sheetSvg } from "./sheet.ts";
const sha = (b: Uint8Array | string): string => createHash("sha256").update(b).digest("hex").slice(0, 16);
const theirs = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../bench/arms/chromium-hashes.json"), "utf8")) as Array<{ seed: number; look: LookId; scale: number; rgb: string; jpeg: string; svg: string; paintMs: number }>;
for (const t of theirs) {
  const plan = planSheet(generateWorld(defaultRecipe(t.seed)), LOOKS[t.look]), r = paintPlan(plan, t.scale);
  const same = { paint: sha(r.rgb) === t.rgb, jpeg: sha(jpegJs(r, 80)) === t.jpeg, vectors: sha(sheetSvg(plan, null)) === t.svg };
  console.log(`seed ${t.seed} ${t.look} at ${t.scale}x`, JSON.stringify(same), `paint ${t.rgb}, ${t.paintMs} ms in Chromium`);
}
