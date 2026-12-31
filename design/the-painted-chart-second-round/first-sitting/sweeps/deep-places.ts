// Issue #1616, item 1. Every deepest close-up round each place on the charts named, and how many kinds of settlement each holds. node out/1616/sweeps/deep-places.ts 42
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../../src/world/lod.ts";
import type { World } from "../../../src/world/types.ts";
import { boxesOverlap } from "../../../src/render/geometry.ts";
import { LOOKS } from "../mock/looks.ts";
import { planSheet } from "../mock/sheet.ts";
import { closeUp, worldOf } from "../mock/worlds.ts";

const size = LOD_BANDS[5]!.sizeUV;
const kindsIn = (w: World): string[] => { const seats = new Set(w.realms.seats); return w.settlements.map((s, i) => (s.ruined ? "ruin" : s.kind === "capital" ? "capital" : seats.has(i) ? "seat" : s.kind)); };
for (const seed of process.argv.slice(2).map(Number)) {
  const w = worldOf(seed), seen = new Set<string>();
  const rows = w.settlements.flatMap((s) => [[0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25], [0.3, 0.3], [-0.3, -0.3]].flatMap(([dx, dy]) => {
    const at = quantizeCenter(s.x / (w.elev.w - 1) + dx! * size, s.y / (w.elev.h - 1) + dy! * size, size), win = lodWindowFor(at.cx, at.cy, size), key = `${win.u0} ${win.v0}`;
    if (seen.has(key)) return [];
    seen.add(key);
    const { world: r } = closeUp({ seed, cx: at.cx, cy: at.cy, band: 5, zoom: 1 });
    const inFrame = kindsIn(r).filter((_, i) => { const p = r.settlements[i]!; return p.x > 6 && p.y > 8 && p.x < 313 && p.y < 233; });
    const count = inFrame.reduce<Record<string, number>>((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {});
    if (Object.keys(count).length < 4) return [{ seed, cx: at.cx, cy: at.cy, title: r.title.title, kinds: Object.keys(count).length, clear: 0, open: 0, count }];
    const plan = planSheet(r, LOOKS.bright, { key: "vellum" }), m = plan.proj.margin + 6;
    const free = plan.seats.filter((q) => q.box.x > m && q.box.y > m && q.box.x + q.box.w < 1500 - m && q.box.y + q.box.h < plan.proj.heightPx - m && !plan.panels.some((b) => boxesOverlap(b, q.box, 4)));
    return [{ seed, cx: at.cx, cy: at.cy, title: r.title.title, kinds: Object.keys(count).length, clear: new Set(free.map((q) => q.kind)).size, open: free.length, count }];
  })).sort((a, b) => b.clear - a.clear || b.kinds - a.kinds || b.open - a.open);
  console.log(`chart ${seed}: ${rows.length} deepest close-ups built, most kinds in one ${rows[0]!.kinds}, with a mill ${rows.filter((r) => r.count["mill"]).length}, with a hamlet ${rows.filter((r) => r.count["hamlet"]).length}`);
  for (const r of rows.slice(0, 6)) console.log(`  ${JSON.stringify(r)}`);
  for (const r of rows.filter((x) => x.count["mill"]).slice(0, 4)) console.log(`  mill ${JSON.stringify(r)}`);
}
