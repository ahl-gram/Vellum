import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const DIR = "/Users/ahl/CodeProjects/Vellum/out/1616-plates/data";
const isMap = (n: any) => !/cartouche|scalebar|frame|legend|compass/.test(n.layer);
const W = [1500, 1612, 806];
const lines = ["per sheet: map names (compass N and panel words excluded, as round one). Each cell: under 4.5 [round-one mask / each letter once / letter as drawn], lowest (round-one mask | as drawn)"];
const marks: string[] = ["letters on TOWN marks at 1500 (round-one mask, body > 75): name n of ink dots (share) on whose mark"];
const panels: string[] = ["words in panels/key/margin/compass under 4.5 (round-one mask) ; letters under a panel"];
for (const f of readdirSync(`${DIR}/letters`).sort()) {
  const id = f.slice(0, -5), r = JSON.parse(readFileSync(`${DIR}/letters/${f}`, "utf8"));
  const cells = W.filter((w) => r[w]).map((w) => {
    const u = (m: string) => r[w][m].filter(isMap).filter((n: any) => n.edge !== null && n.edge < 4.5).length;
    const low = (m: string) => { const s = r[w][m].filter(isMap).filter((n: any) => n.edge !== null).sort((a: any, b: any) => a.edge - b.edge)[0]; return s ? `${s.t} ${s.edge}` : "none"; };
    return `${w}: ${u("mask")}/${u("once")}/${u("drawn")} of ${r[w].mask.filter(isMap).length}; low ${low("mask")} | ${low("drawn")}`;
  });
  lines.push(`${id}\n   ${cells.join("\n   ")}`);
  const hit = r[1500].mask.filter((n: any) => n.onTown > 0);
  marks.push(`${id}: ${hit.length ? hit.map((n: any) => `${n.t} ${n.onTown}/${n.ink} (${(100 * n.onTown / n.ink).toFixed(0)}%) on ${Object.entries(n.town).map(([k, v]) => `${k} ${v}`).join(", ")}`).join("; ") : "none"}`);
  const pw = W.filter((w) => r[w]).map((w) => `${w}: ${r[w].mask.filter((n: any) => !isMap(n) && n.edge < 4.5).map((n: any) => `${n.t} [${n.layer.slice(6)} ${n.css}px] ${n.edge}`).join(", ") || "none"}`);
  const under = r[1500].mask.filter((n: any) => Object.keys(n.panel).length).map((n: any) => `${n.t} ${JSON.stringify(n.panel)}`);
  panels.push(`${id}\n   ${pw.join("\n   ")}${under.length ? "\n   under panel: " + under.join("; ") : ""}`);
}
writeFileSync(`${DIR}/names.txt`, lines.join("\n") + "\n");
writeFileSync(`${DIR}/letters-on-marks.txt`, marks.join("\n") + "\n");
writeFileSync(`${DIR}/panel-words.txt`, panels.join("\n") + "\n");
