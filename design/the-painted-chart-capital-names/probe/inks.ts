// Issue #1611, after the independent read: how clearly the realms' names read on more charts than 42, each letter's body against the ring round it at 806 across, as probe/contrast.ts reads chart 42. node out/1611-capital-names/probe/inks.ts <group> : draws into the tree's own pixel folder, writes data/inks-<group>.json and .txt.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { StyleName } from "../../../src/render/style.ts";
import { under, type ArmId } from "../mock/arms.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS, type LookId } from "../mock/looks.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
import { renderMap } from "../mock/today/map-renderer.ts";
import { worldOf } from "../mock/worlds.ts";
import { onMap, readLetters } from "./read.ts";
import { shootLetters } from "./shots.ts";
/** The charts the independent read took, chart 42 beside them. */
const CHARTS = [42, 1, 7, 12, 23, 40, 52, 61, 68, 77, 96, 104, 119], LIMIT = 4.5;
const GROUPS: Readonly<Record<string, ReadonlyArray<readonly [look: string, arm: ArmId]>>> = { antique: [["antique", "ink"], ["antique", "as-ruled"]], topographic: [["topographic", "sans"], ["topographic", "as-ruled"], ["topographic", "ink"]], others: [["ink", "ink"], ["nautical", "ink"]], painted: [["deep", "ink"], ["bright", "ink"], ["limned", "ink"]] };
const group = process.argv[2]!, FILE = `${OUT}/data/inks-${group}.json`, URL_PX = `/${PX.slice(SITE.length + 1)}`;
type One = { seed: number; look: string; arm: string; t: string; edge: number | null };
const kept: Record<string, One[]> = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const draw = (seed: number, look: string, arm: ArmId): string => under(arm, () => { if (look in LOOKS) { const p = planSheet(worldOf(seed), LOOKS[look as LookId], { dress: DRESSES.brush, key: "vellum", panels: "move", zoom: 1 }); return sheetSvg(p, pictureFor(p)); } return renderMap(worldOf(seed), { style: look as StyleName }); });
mkdirSync(PX, { recursive: true });
const jobs = GROUPS[group]!.flatMap(([look, arm]) => CHARTS.map((seed) => ({ seed, look, arm, id: `inks-${seed}-${look}-${arm}` }))).filter((j) => !kept[j.id]);
for (let i = 0; i < jobs.length; i += 4) {
  const part = jobs.slice(i, i + 4);
  for (const j of part) writeFileSync(`${PX}/${j.id}.svg`, draw(j.seed, j.look, j.arm));
  const geo = await shootLetters(part.map((j) => ({ id: j.id, url: `${URL_PX}/${j.id}.svg` })), [806], group === "painted" ? 900 : 500);
  for (const j of part) { const realms = new Set(worldOf(j.seed).names.realms.map((n) => n.toUpperCase())); kept[j.id] = readLetters(j.id, geo[j.id], 806, "once").filter((n) => onMap(n) && n.layer !== "layer-settlements" && realms.has(n.t.toUpperCase())).map((n) => ({ seed: j.seed, look: j.look, arm: j.arm, t: n.t, edge: n.edge })); }
  writeFileSync(FILE, JSON.stringify(kept));
}
const lines = [`Realms' names against what is round them, at 806 across, on charts ${CHARTS.join(", ")}. Under ${LIMIT} is faint.`];
for (const [look, arm] of GROUPS[group]!) { const l = Object.values(kept).flat().filter((n) => n.look === look && n.arm === arm).sort((a, b) => a.edge! - b.edge!), more = l.filter((n) => n.seed !== 42), low = (q: One[]): string => `${q.filter((n) => n.edge! < LIMIT).length} of ${q.length} under ${LIMIT}${q.some((n) => n.edge! < LIMIT) ? ` (${q.filter((n) => n.edge! < LIMIT).map((n) => `${n.seed} ${n.t} ${n.edge}`).join("; ")})` : ""}`; lines.push(`${look}, ${arm}: chart 42 ${low(l.filter((n) => n.seed === 42))}, the faintest ${l.find((n) => n.seed === 42)?.edge}; the other twelve ${low(more)}, the faintest ${more[0]?.edge} (${more[0]?.t}, chart ${more[0]?.seed})`); }
writeFileSync(`${OUT}/data/inks-${group}.txt`, `${lines.join("\n")}\n`); console.log(lines.join("\n"));
