// Writes the job lists: validation on round one's sheets, then every round-two sheet, split in N parts. node jobs.ts <N>
import { readdirSync, writeFileSync } from "node:fs";
const ROOT = "/Users/ahl/CodeProjects/Vellum", PROBE = `${ROOT}/out/1616-plates/probe`;
const all = [1500, 1612, 806];
const r1 = ["today-42-antique", "42-bright", "42-deep", "42-limned"].map((n) => ({ id: `r1-${n}`, url: `/design/the-painted-chart/charts/${n}.svg`, widths: all }));
const r2 = readdirSync(`${ROOT}/out/1616/charts`).filter((f) => f.endsWith(".svg") && !/ribbon|^marks-|^probe-/.test(f)).map((f) => f.slice(0, -4)).map((id) => ({ id, url: `/out/1616/charts/${id}.svg`, widths: /names-(fall|keep)/.test(id) ? [1500] : /-(vegetation|climate|moisture|population)/.test(id) || /-key|words|no-reeds|inked/.test(id) ? [1500, 806] : all }));
writeFileSync(`${PROBE}/jobs-r1.json`, JSON.stringify(r1));
const n = Number(process.argv[2] ?? 4);
for (let i = 0; i < n; i++) writeFileSync(`${PROBE}/jobs-${i}.json`, JSON.stringify(r2.filter((_, j) => j % n === i)));
console.log(r2.length);
