// Plate read 2: does every name today's map draws still stand on the ruled sheet (key on, as the pictures wear it)? node names.ts <from> <to>
import { polyBoxOverlapFraction } from "../../src/render/geometry.ts";
import { renderMap } from "../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import { antiqueSheet } from "../1616-second/mock/antique.ts";
import { DRESSES } from "../1616-second/mock/dress.ts";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { corners } from "../1616-second/mock/names.ts";
import { planSheet, sheetSvg } from "../1616-second/mock/sheet.ts";

type T = { name: string; at: string };
/** every name drawn inside the map group, with where it stands */
const names = (svg: string): Map<string, string> => {
  const a = svg.indexOf('<g id="map"'), b = svg.indexOf('<g id="furniture"'), body = svg.slice(a, b);
  const out = new Map<string, string>();
  for (const m of body.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const text = m[2]!.replace(/<title>[\s\S]*?<\/title>/g, "").replace(/<[^>]+>/g, "").replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&amp;", "&").trim().toUpperCase();
    if (!text || /^[\d\s.,]+$/.test(text) || text === "N") continue;
    const g = (k: string): string => new RegExp(` ${k}="([^"]*)"`).exec(m[1]!)?.[1] ?? "";
    const dy = /<tspan dy="([^"]*)"/.exec(m[2]!)?.[1] ?? "";
    out.set(text, [Number(g("x")).toFixed(0), Number(g("y")).toFixed(0), dy && Number(dy).toFixed(0), g("transform")].join("|"));
  }
  return out;
};
const [from, to] = process.argv.slice(2).map(Number) as [number, number];
for (let seed = from; seed <= to; seed++) {
  const w = generateWorld(defaultRecipe(seed));
  const today = { bare: names(renderMap(w, { style: "antique" })), key: names(renderMap(w, { style: "antique", legend: true })), full: names(renderMap(w, { style: "antique", arms: true, beasts: true })) };
  const arm = (key: "vellum" | null) => {
    const plan = planSheet(w, LOOKS.deep, { rule: "stay", dress: DRESSES.brush, key });
    const drawn = names(sheetSvg(plan, ""));
    const on = [...plan.placed.map((p) => ({ name: p.seat.name, ink: corners(p.box), own: p.seat.i })), ...plan.waters.map((q) => ({ name: q.name, ink: q.ink, own: -1 }))].map((n) => ({ name: n.name, f: Math.max(0, ...plan.seats.filter((s) => s.i !== n.own).map((s) => polyBoxOverlapFraction(n.ink, s.box))) })).filter((n) => n.f > 0.005);
    const lost = (base: Map<string, string>): string[] => [...base.keys()].filter((n) => !drawn.has(n));
    const stayed = plan.stayed.map((s) => ({ name: s.name, asToday: today.bare.get(s.name.toUpperCase()) === drawn.get(s.name.toUpperCase()), asTodayKey: today.key.get(s.name.toUpperCase()) === drawn.get(s.name.toUpperCase()), bare: today.bare.has(s.name.toUpperCase()) }));
    return { waters: plan.waters.length, places: plan.placed.length, on: on.length, onNames: on.map((o) => `${o.name} ${(o.f * 100).toFixed(0)}`), lostBare: lost(today.bare), lostKey: lost(today.key), lostFull: lost(today.full), stayed };
  };
  const onAntique = (rule: "fall" | "stay") => { const r = antiqueSheet(w, { marks: "pictures", rule }); const drawn = names(r.svg); const base = names(renderMap(w, { style: "antique", arms: true, beasts: true })); return { lost: [...base.keys()].filter((n) => !drawn.has(n)), gained: [...drawn.keys()].filter((n) => !base.has(n)).length }; };
  console.log(JSON.stringify({ seed, nPlaces: w.settlements.length, withKey: arm("vellum"), noKey: arm(null), antStay: onAntique("stay"), antFall: onAntique("fall") }));
}
