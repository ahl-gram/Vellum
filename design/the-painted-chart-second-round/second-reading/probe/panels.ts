// Plate read 2: is any place under a panel once panels move? Windows centred on EVERY settlement at all five depths (the designer's sweep took capitals, seats and towns only). node panels.ts <seed>
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter } from "../../src/world/lod.ts";
import { generateRegionWorld, regionTitle } from "../../src/world/region.ts";
import { boxesOverlap } from "../../src/render/geometry.ts";
import { DRESSES } from "../1616-second/mock/dress.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { seatsOf } from "../1616-second/mock/names.ts";
import { covered, seatPanels } from "../1616-second/mock/panels.ts";
import { contextOf } from "../1616-second/mock/sheet.ts";
for (const seed of process.argv.slice(2).map(Number)) {
  const whole = generateWorld(defaultRecipe(seed)), great = new Set(whole.realms.seats), done = new Set<string>();
  for (const wanted of [true, false]) for (let band = 1; band < LOD_BANDS.length; band++) {
    const size = LOD_BANDS[band]!.sizeUV;
    whole.settlements.forEach((s, i) => {
      if ((s.kind === "capital" || s.kind === "town" || great.has(i)) !== wanted) return;
      const q = quantizeCenter(s.x / (whole.elev.w - 1), s.y / (whole.elev.h - 1), size), win = lodWindowFor(q.cx, q.cy, size), key = band + JSON.stringify(win);
      if (done.has(key)) return; done.add(key);
      const world = generateRegionWorld(whole, { window: win, gridW: LOD_BANDS[band]!.gridW, gridH: LOD_BANDS[band]!.gridH, title: regionTitle(whole, win), detail: true });
      const ctx = contextOf(world, LOOKS.deep), m = ctx.proj.margin, all = seatsOf(ctx, DRESSES.brush), inside = all.filter((t) => t.x >= m && t.y >= m && t.x <= ctx.proj.widthPx - m && t.y <= ctx.proj.heightPx - m);
      const inner = { x: m, y: m, w: ctx.proj.widthPx - 2 * m, h: ctx.proj.heightPx - 2 * m };
      const r: any = { seed, band, set: wanted ? "designer" : "extra", at: `${q.cx} ${q.cy}`, places: inside.length };
      for (const way of ["home", "move"] as const) {
        const p = seatPanels(ctx, inside, "vellum", DRESSES.brush, way), boxes = { title: p.title.rect, scale: p.scaleBox, key: p.key!.box };
        r[way] = inside.flatMap((t) => Object.entries(boxes).flatMap(([n, b]) => { const c = covered(t, b); return c > 0 ? [[t.name, t.kind, n, +c.toFixed(3)]] : []; }));
        // a mark standing inside the frame though its own point is outside it
        r[way + "Edge"] = all.filter((t) => !inside.includes(t) && boxesOverlap(t.box, inner, 0)).flatMap((t) => Object.entries(boxes).flatMap(([n, b]) => (covered(t, b) > 0 ? [[t.name, t.kind, n, +covered(t, b).toFixed(3)]] : [])));
      }
      console.log(JSON.stringify(r));
    });
  }
}
