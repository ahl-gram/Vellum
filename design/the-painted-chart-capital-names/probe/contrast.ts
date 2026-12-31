// Issue #1611: how clearly the capital's, the seats' and the realms' names read on a plain screen (806 across), each letter's body against the ring round it, as Issue #1616 read them. node out/1611-capital-names/probe/contrast.ts [chart ...] : writes data/contrast.json and .txt.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { HERE, OUT } from "../mock/out-root.ts";
import { readLetters, onMap, type Read } from "./read.ts";
import { shootLetters } from "./shots.ts";
const W = 806, only = process.argv.slice(2), FILE = `${OUT}/data/contrast.json`;
type Kept = Record<string, { drawn: number; read: Read[] }>;
const kept: Kept = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const drawn = (id: string): number => Math.round(statSync(`${OUT}/charts/${id}.svg`).mtimeMs);
const ids = readdirSync(`${OUT}/charts`).filter((f) => f.endsWith(".svg")).map((f) => f.slice(0, -4)).filter((id) => only.length === 0 || only.some((o) => id.includes(o)));
const due = ids.filter((id) => kept[id]?.drawn !== drawn(id));
for (let i = 0; i < due.length; i += 4) {
  const part = due.slice(i, i + 4), geo = await shootLetters(part.map((id) => ({ id, url: `/out/${HERE}/charts/${id}.svg` })), [W]);
  for (const id of part) kept[id] = { drawn: drawn(id), read: readLetters(id, geo[id], W, "once") };
  writeFileSync(FILE, JSON.stringify(kept));
}
const lines = [`Contrast of a name's letters with what is round them, at ${W} across.`];
for (const id of Object.keys(kept).sort()) {
  const r = kept[id]!.read.filter(onMap), realms = r.filter((n) => n.layer === "layer-feature-labels" && /^(THE |FAIR |GREATER |LESSER |OLD |HIGH )/.test(n.t)), under = r.filter((n) => n.edge !== null && n.edge < 4.5);
  lines.push(`${id}: ${realms.map((n) => `${n.t} ${n.edge}`).join(", ")}; names on the map under 4.5: ${under.length} of ${r.length}`);
}
writeFileSync(`${OUT}/data/contrast.txt`, `${lines.join("\n")}\n`);
console.log(lines.filter((l) => only.length === 0 || only.some((o) => l.includes(o))).join("\n"));
