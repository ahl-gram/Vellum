// Issue #1616, ruling 6 on close-ups: the names today's sheet of a window prints, with its key on, and the painted sheet of the same window does not. node out/1616-second/sweeps/close-words.ts <from> <to> > part.jsonl , a line a sheet; then: close-words.ts sum data/close-words.jsonl , which writes data/close-words.txt.
// The windows are sweeps/panels.ts's: every close-up, at each of the Glass's five depths, that a reader lands on by going to a town, a realm seat or a capital, each once. A close-up carries no beast. Words are counted as probe/words.ts counts them, and lost as it judges them: not printed, or printed wholly or in part under a panel where today's own panels leave the name clear. It reads boxes a little larger than the letters, so it errs towards calling a name covered; probe/clear.ts reads the letters themselves.
import { readFileSync, writeFileSync } from "node:fs";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../../src/world/region.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { OUT } from "../mock/out-root.ts";
import { covered } from "../mock/panels.ts";
import { planSheet, sheetSvg } from "../mock/sheet.ts";
import { cutOff, todayLaid, under, veiled, wordsOf } from "../probe/words.ts";

const WAYS = ["home", "move"] as const;
type Lost = { readonly name: string; readonly under: boolean };
type Arm = { words: number; lost: Lost[]; cut: string[]; hidden: number; under: string[]; veiled: string[]; touched: number; at: string };
type Row = { readonly seed: number; readonly band: number; readonly at: string; readonly today: number; readonly cutToday: string[]; readonly home: Arm; readonly move: Arm };
const total = (m: Map<string, number>): number => [...m.values()].reduce((a, b) => a + b, 0);
if (process.argv[2] === "sum") {
  const rows = readFileSync(process.argv[3]!, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row).sort((a, b) => a.seed - b.seed || a.band - b.band), seeds = [...new Set(rows.map((r) => r.seed))];
  const say = (way: (typeof WAYS)[number]): string => { const l = rows.flatMap((r) => r[way].lost.map((n) => ({ ...n, r }))); return `${rows.reduce((n, r) => n + r[way].words, 0)} words; ${l.length + rows.reduce((n, r) => n + r[way].veiled.length, 0)} of today's are lost: ${l.length} that today's prints are not on it, ${l.filter((q) => q.under).length} of them places lying under a panel: ${l.map((q) => `chart ${q.r.seed} depth ${q.r.band} at ${q.r.at} ${q.name}${q.under ? " (under a panel)" : ""}`).join("; ") || "none"}; places half hidden or more by a panel: ${rows.reduce((n, r) => n + r[way].hidden, 0)} on ${rows.filter((r) => r[way].hidden > 0).length} sheets, and touched on ${rows.filter((r) => r[way].touched > 0).length}; a panel stands elsewhere than where they stand today on ${rows.filter((r) => r[way].at !== r.home.at).length}; names lying under its own panels, wholly or in part: ${rows.reduce((n, r) => n + r[way].under.length, 0)}, and of those that today's prints clear: ${((u) => `${u.length}${u.length ? `: ${u.slice(0, 40).join("; ")}` : ""}`)(rows.flatMap((r) => r[way].veiled.map((n) => `chart ${r.seed} depth ${r.band} at ${r.at} ${n}`)))}`; };
  const cut = (f: (r: Row) => string[]): string => { const l = rows.flatMap((r) => f(r).map((n) => `chart ${r.seed} depth ${r.band} ${n}`)); return `${l.length}: ${l.slice(0, 40).join("; ")}`; };
  const out = `Charts ${seeds[0]} to ${seeds.at(-1)} (${seeds.length} charts), ${rows.length} close-ups. Today's sheets, their keys on, print ${rows.reduce((n, r) => n + r.today, 0)} words.\npainted, panels where they stand: ${say("home")}\npainted, panels moved off: ${say("move")}\nnames the map's edge cuts: today's ${cut((r) => r.cutToday)}\n  painted, panels where they stand ${cut((r) => r.home.cut)}\n  painted, panels moved off ${cut((r) => r.move.cut)}\n`;
  writeFileSync(`${OUT}/data/close-words.txt`, out); console.log(out);
} else {
  const [from, to] = process.argv.slice(2).map(Number) as [number, number];
  for (let seed = from; seed <= to; seed++) {
    const whole = generateWorld(defaultRecipe(seed)), great = new Set(whole.realms.seats);
    for (let band = 1; band < LOD_BANDS.length; band++) {
      const seen = new Set<string>(), size = LOD_BANDS[band]!.sizeUV;
      whole.settlements.forEach((s, i) => {
        if (s.kind !== "capital" && s.kind !== "town" && !great.has(i)) return;
        const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), size), win = lodWindowFor(q.cx, q.cy, size), key = JSON.stringify(win);
        if (seen.has(key)) return;
        seen.add(key);
        const w = generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true }), was = wordsOf(renderMap(w, { style: "antique", legend: true }));
        const before = todayLaid(w);
        const arm = (panels: (typeof WAYS)[number]): Row["home"] => { const p = planSheet(w, LOOKS.deep, { dress: DRESSES.brush, key: "vellum", panels }), now = wordsOf(sheetSvg(p, "")), hid = new Set(p.seats.filter((z) => p.panels.some((b) => covered(z, b) > 0)).map((z) => z.name.toUpperCase())); return { words: total(now), lost: [...was].filter(([t, n]) => (now.get(t) ?? 0) < n).map(([name]) => ({ name, under: hid.has(name) })), cut: cutOff(p), hidden: p.seats.filter((z) => p.panels.some((b) => covered(z, b) >= 0.5)).length, under: under(p), veiled: veiled(p, was, before), touched: p.seats.filter((z) => p.panels.some((b) => covered(z, b) > 0)).length, at: p.panels.map((b) => `${b.x.toFixed(0)} ${b.y.toFixed(0)}`).join(" ") }; };
        console.log(JSON.stringify({ seed, band, at: `${q.cx} ${q.cy}`, today: total(was), cutToday: cutOff(todayLaid(w)), home: arm("home"), move: arm("move") } satisfies Row));
      });
    }
  }
}
