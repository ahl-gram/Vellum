// Issue #1616: the stills. node out/1616/mock/stills.ts [part of a name ...] : every page whole, and the main charts at full size, through the house's shooter. A page that lays out wider than it was shot is shot again at the width it asked for; a missing file or a console error stops the run.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { LOOK_IDS, SEEDS } from "./charts-list.ts";
import { OUT, SITE } from "./out-root.ts";

const only = process.argv.slice(2);
const wanted = (n: string): boolean => only.length === 0 || only.some((o) => n.includes(o));
const pages = readdirSync(`${OUT}/sheets`).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).filter(wanted);
/** A decision page is laid out 390 wide on a phone and stands at three times that from 1170 up, which is a phone's own three dots to one. */
const widthOf = (p: string): number => p.startsWith("ask-") ? 1170 : Number(/<main style="width:(\d+)px"/.exec(readFileSync(`${OUT}/sheets/${p}.html`, "utf8"))![1]);
const charts = [...SEEDS.map(String), "34-close", "61-close", "42-deepest"].flatMap((s) => ["antique", ...LOOK_IDS].map((l) => `${s}-${l}`)).concat(LOOK_IDS.map((l) => `42-${l}-winter`)).filter((c) => wanted(`full-${c}`));
type Taken = { out: string; width: number; laidOut: number };
const LIST = `${OUT}/data/stills.json`;
const taken: Record<string, Taken> = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const shotOf = (p: string, width: number) => ({ url: `/out/1616/sheets/${p}.html`, width, height: 1200, mobile: false, waitMs: 1500, full: true, probe: "document.documentElement.scrollWidth", out: `${OUT}/stills/${p}.png` });
async function shoot(list: ReadonlyArray<{ name: string; width: number }>): Promise<void> {
  const res = await shootAll(list.map((l) => shotOf(l.name, l.width)), { site: SITE });
  const wider: Array<{ name: string; width: number }> = [];
  res.forEach((r, i) => {
    const l = list[i]!, laidOut = Number(r.probe);
    if (r.http4xx.length || r.consoleErrors.length) throw new Error(`${l.name}: ${JSON.stringify([r.http4xx, r.consoleErrors])}`);
    if (laidOut > l.width) wider.push({ name: l.name, width: laidOut });
    taken[l.name] = { out: `${OUT}/stills/${l.name}.png`, width: l.width, laidOut };
  });
  if (wider.length) { console.log(`laid out wider, shot again: ${wider.map((w) => `${w.name} ${w.width}`).join(", ")}`); await shoot(wider); }
}
for (let i = 0; i < pages.length; i += 4) await shoot(pages.slice(i, i + 4).map((name) => ({ name, width: widthOf(name) })));
if (charts.length) {
  const res = await shootAll(charts.map((c) => ({ url: `/out/1616/probe/inline.html#/out/1616/charts/${c}.svg,1500`, width: 1500, height: 1158, mobile: false, waitMs: 1200, probe: "document.documentElement.scrollWidth", out: `${OUT}/stills/full-${c}.png` })), { site: SITE });
  res.forEach((r, i) => { if (r.http4xx.length || r.consoleErrors.length || Number(r.probe) > 1500) throw new Error(`${charts[i]}: ${JSON.stringify(r)}`); taken[`full-${charts[i]}`] = { out: `${OUT}/stills/full-${charts[i]}.png`, width: 1500, laidOut: Number(r.probe) }; });
}
writeFileSync(LIST, JSON.stringify(taken, null, 1));
console.log(`${pages.length} pages and ${charts.length} charts shot`);
