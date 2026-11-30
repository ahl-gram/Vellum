import { readFileSync, writeFileSync } from "node:fs";
import { shootAll, type Shot } from "../../../scripts/design/shoot.ts";
const PROBE = `JSON.stringify({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, sh: document.documentElement.scrollHeight, wide: [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5).length, imgs: [...document.images].filter((i) => i.naturalWidth === 0).length })`;
const out: unknown[] = [];
for (const [list, site] of [["shots.json", "/Users/ahl/CodeProjects/Vellum"]] as const) {
  const all: Shot[] = JSON.parse(readFileSync("/Users/ahl/CodeProjects/Vellum/out/1492/sheets/" + list, "utf8"));
  const seen = new Set<string>();
  const shots = all.filter((s) => { const k = s.url + s.width; if (seen.has(k) || s.clip || s.url.endsWith(".svg")) return false; seen.add(k); return true; }).map((s, i) => ({ ...s, probe: PROBE, full: undefined, out: `/Users/ahl/CodeProjects/Vellum/out/1492/plate-read/.scratch/sc${i}.png` }));
  const res = await shootAll(shots, { site });
  out.push(...res.map((r) => ({ url: r.url, w: r.viewport, p: JSON.parse(r.probe ?? "null"), e: r.consoleErrors, x: r.http4xx })));
}
writeFileSync("/Users/ahl/CodeProjects/Vellum/out/1492/plate-read/scroll-probe.json", JSON.stringify(out, null, 1));
