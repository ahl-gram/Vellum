// Issue #1616. Where each name stands on a chart the decision pages crop, in sheet units, beside how it read. node out/1616/probe/boxes.ts : it draws nothing and changes no chart; the crops on the decision pages are chosen from it (mock/ask.ts).
import { readFileSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { OUT, PX, SITE } from "../mock/out-root.ts";
import { GEO, HEIGHT } from "./shots.ts";

const IDS = [
  ...["42", "61", "47", "34"].flatMap((s) => ["antique", "bright", "deep", "limned"].map((l) => `${s}-${l}`)),
  "42-bright-edge-one", "42-bright-edge-strong", "42-bright-winter", "42-bright-dots", "42-deepest-bright", "42-antique-inked", "42-bright-names-fall", "42-bright-names-keep", "42-bright-no-reeds", "42-bright-words-sea",
  ...["bright", "deep", "limned", "antique"].map((l) => `42-${l}-key`), "42-bright-key-night", "42-deep-key-night",
  ...["vegetation", "climate", "moisture", "population"].flatMap((t) => [`42-bright-${t}-aside`, `42-bright-${t}-beneath`, `42-antique-${t}`]),
];
type Read = { t: string; edge: number | null; on: number; ink: number };
const letters: Record<string, { rows: Array<{ w: number; mask: Read[] }> }> = Object.assign({}, ...["worlds", "closeups", "winter", "strength", "names", "themes", "keys", "dots"].map((s) => JSON.parse(readFileSync(`${OUT}/data/letters-${s}.json`, "utf8")) as object));
const res = await shootAll(IDS.map((id) => ({ url: `/out/1616/probe/inline.html#/out/1616/charts/${id}.svg,1500`, width: 1500, height: Math.ceil(HEIGHT), mobile: false, waitMs: 900, probe: GEO, out: `${PX}/box-${id}.png` })), { site: SITE });
const round = (n: number): number => Math.round(n * 10) / 10;
const all = Object.fromEntries(res.map((r, i) => {
  if (r.http4xx.length || r.consoleErrors.length) throw new Error(`${IDS[i]}: ${JSON.stringify([r.http4xx, r.consoleErrors])}`);
  const g = JSON.parse(r.probe!) as { names: Array<{ t: string; layer: string; fs: number; quads: Array<Array<[number, number]>> }>; obst: Array<{ k: string; id: string; b: number[] }>; panels: Array<{ k: string; b: number[] }> };
  const read = letters[IDS[i]!];
  const edge = (w: number, k: number): number | null => { const n = read?.rows.find((x) => x.w === w)?.mask[k]; if (n && n.t !== g.names[k]!.t) throw new Error(`${IDS[i]}: ${n.t} was read where ${g.names[k]!.t} stands`); return n?.edge ?? null; };
  return [IDS[i]!, {
    names: g.names.map((n, k) => { const xs = n.quads.flat().map((p) => p[0]), ys = n.quads.flat().map((p) => p[1]); return { t: n.t, layer: n.layer, fs: round(n.fs), box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(round), full: edge(1500, k), sharp: edge(1612, k), plain: edge(806, k) }; }),
    panels: g.panels.map((p) => ({ k: p.k, b: p.b.map(round) })),
    beast: g.obst.filter((o) => o.k === "beast").map((o) => o.b.map(round)),
  }];
}));
writeFileSync(`${OUT}/data/name-boxes.json`, JSON.stringify(all));
for (const id of ["42-antique", "42-bright", "42-limned", "47-limned", "34-limned", "34-bright", "42-bright-edge-one", "42-bright-winter"]) {
  console.log(id);
  for (const n of [...all[id]!.names].filter((x) => !/cartouche|scalebar|legend|compass|frame/.test(x.layer)).sort((a, b) => (a.plain ?? 99) - (b.plain ?? 99)).slice(0, 14)) console.log(`   ${n.t} fs ${n.fs} [${n.box.join(", ")}] full ${n.full} sharp ${n.sharp} plain ${n.plain}`);
}
