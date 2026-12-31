// Issue #1611: the stills. node out/1611-capital-names/mock/stills.ts [part of a name ...] : every page whole, through the house's shooter. A page that lays out wider than it was shot is shot again at the width it asked for; a missing file or a console error stops the run.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { HERE, OUT, SITE } from "./out-root.ts";

const only = process.argv.slice(2);
const wanted = (n: string): boolean => only.length === 0 || only.some((o) => n.includes(o));
const pages = readdirSync(`${OUT}/sheets`).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).filter(wanted);
/** A decision page is laid out 390 wide on a phone and stands at three times that from 1170 up, which is a phone's own three dots to one. */
const widthOf = (p: string): number => /^(ask|see)-/.test(p) ? 1170 : Number(/<main style="width:(\d+)px"/.exec(readFileSync(`${OUT}/sheets/${p}.html`, "utf8"))![1]);
type Taken = { out: string; width: number; laidOut: number };
const LIST = `${OUT}/data/stills.json`;
const taken: Record<string, Taken> = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const shotOf = (p: string, width: number) => ({ url: `/out/${HERE}/sheets/${p}.html`, width, height: 1200, mobile: false, waitMs: 1500, full: true, probe: "document.documentElement.scrollWidth", out: `${OUT}/stills/${p}.png` });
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
writeFileSync(LIST, JSON.stringify(taken, null, 1));
console.log(`${pages.length} pages shot`);
