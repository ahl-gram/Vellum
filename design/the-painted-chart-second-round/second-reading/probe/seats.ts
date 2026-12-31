import { layPlanes } from "../../src/render/paint/planes.ts";
import { readSheet } from "../../src/render/paint/reading.ts";
import { seatStamps } from "../../src/render/paint/seats.ts";
import { landing, zoomFor } from "../1616-second/mock/depths.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { planted, keeping } from "../1616-second/mock/lone-trees.ts";
import { planSheet } from "../1616-second/mock/sheet.ts";
import { closeUp, worldOf } from "../1616-second/mock/worlds.ts";
const stamps = (world: ReturnType<typeof worldOf>, zoom: number, scale: number) => { const p = planSheet(world, LOOKS.deep, { key: "vellum", zoom }); return { p, reading: readSheet({ world: p.world, proj: p.proj, coast: p.coast, names: p.names }) }; };
const count = (s: ReturnType<typeof seatStamps>, k: string): number => s.filter((x) => x.kind === k).length;
for (const d of [1, 2, 3, 4, 5]) for (const pace of ["step", "round-one"] as const) {
  const zoom = zoomFor(pace, d), { p } = stamps(closeUp({ ...landing(42, "Toatauhe", d), zoom }).world, zoom, 1.5);
  const reading = readSheet({ world: p.world, proj: p.proj, coast: p.coast, names: p.names }), s = seatStamps(reading, layPlanes(reading, { scale: 1.5, zoom }));
  console.log("depth", d, pace, "peaks", count(s, "peak"), "hills", count(s, "hill"), "trees", count(s, "tree"));
}
const { p } = stamps(worldOf(42), 1, 1.5), r = readSheet({ world: p.world, proj: p.proj, coast: p.coast, names: p.names });
const at = (scale: number) => seatStamps(r, layPlanes(r, { scale, zoom: 1 })).filter((s) => s.kind === "peak");
const full = at(1.5);
for (const sc of [0.5, 1, 2]) { const set = new Set(at(sc).map((s) => `${s.x.toFixed(2)} ${s.y.toFixed(2)}`)); console.log("chart 42 peaks at fineness", sc, ":", at(sc).length, "; of the", full.length, "at 1.5 stay put", full.filter((s) => set.has(`${s.x.toFixed(2)} ${s.y.toFixed(2)}`)).length); }
const view = { scale: 1.5, zoom: 1 }, all = planted(r, view, "paint-stamps"), lone = all.filter((t) => t.lone);
for (const share of [1, 0.5, 0]) { const keep = keeping(r, view, "paint-stamps", share); console.log("lone share", share, "lone trees kept", lone.filter((t) => keep(t)).length, "of", lone.length, "; wood trees kept", all.filter((t) => !t.lone && keep(t)).length, "of", all.length - lone.length); }
