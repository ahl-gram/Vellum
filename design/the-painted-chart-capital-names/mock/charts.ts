// Issue #1611: every sheet the pages show. node out/1611-capital-names/mock/charts.ts [part of a name ...] ; with --list it only says what it would draw. A painted sheet is the ruled one (Issue #1616: its panels moved off the towns, its key on), a sheet of today's is what `node src/cli/main.ts chart --style <style>` draws.
import { mkdirSync, writeFileSync } from "node:fs";
import type { StyleName } from "../../../src/render/style.ts";
import { ARMS, under, type ArmId } from "./arms.ts";
import { landing } from "./depths.ts";
import { DRESSES } from "./dress.ts";
import { LOOKS, type LookId } from "./looks.ts";
import { OUT } from "./out-root.ts";
import { pictureFor, planSheet, sheetSvg } from "./sheet.ts";
import { renderMap } from "./today/map-renderer.ts";
import { closeUp, worldOf, type Place } from "./worlds.ts";
const jobs = new Map<string, () => string>();
const ALL = Object.keys(ARMS) as ArmId[], DRESS = ["antique", "topographic", "ink", "nautical"] as const satisfies ReadonlyArray<StyleName>;
const painted = (id: string, at: number | Place, look: LookId, arm: ArmId): void => { jobs.set(id, () => under(arm, () => { const place = typeof at === "number" ? null : at, plan = planSheet(place ? closeUp(place).world : worldOf(at as number), LOOKS[look], { dress: DRESSES.brush, key: "vellum", panels: "move", zoom: place?.zoom ?? 1 }); return sheetSvg(plan, pictureFor(plan)); })); };
const today = (id: string, at: number | Place, style: StyleName, arm: ArmId): void => { jobs.set(id, () => under(arm, () => { const c = typeof at === "number" ? null : closeUp(at); return renderMap(c?.world ?? worldOf(at as number), { style, ...(c ? { regionRecipe: c.recipe } : {}) }); })); };
/** Chart 42 is the one Alex pointed at; 59 is the painted chart where the two are alike in size and stand nearest; 87 the chart of today's where they stand nearest (sweeps/near.ts). */
for (const seed of [42, 59, 87]) for (const arm of ALL) { painted(`${seed}-deep-${arm}`, seed, "deep", arm); for (const s of DRESS) today(`${seed}-${s}-${arm}`, seed, s, arm); }
/** Chart 29 is the one where D brings the two together from far off (probe/moves.ts), so it is drawn as it is and under D alone. */
for (const arm of ["as-ruled", "size"] as const) painted(`29-deep-${arm}`, 29, "deep", arm);
for (const look of ["bright", "limned"] as const) for (const arm of ALL) painted(`42-${look}-${arm}`, 42, look, arm);
for (const depth of [1, 2]) for (const arm of ALL) { const p = landing(42, "Laukuwelua", depth); painted(`42-depth-${depth}-deep-${arm}`, p, "deep", arm); today(`42-depth-${depth}-antique-${arm}`, p, "antique", arm); }
const args = process.argv.slice(2), list = args.includes("--list"), only = args.filter((a) => a !== "--list");
const wanted = [...jobs].filter(([id]) => only.length === 0 || only.some((o) => (o.endsWith("$") ? id === o.slice(0, -1) : id.includes(o))));
if (list) console.log(wanted.map(([id]) => id).join("\n"));
else { mkdirSync(`${OUT}/charts`, { recursive: true }); for (const [id, draw] of wanted) { const svg = draw(); writeFileSync(`${OUT}/charts/${id}.svg`, svg); console.log(`${id} ${(svg.length / 1e6).toFixed(2)} MB`); } }
