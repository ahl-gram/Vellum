import fs from "node:fs";
const S = "/private/tmp/claude-501/s/966721801775/scratchpad/rr";
const rows = fs.readdirSync(S).filter((f) => /^close.*jsonl$/.test(f)).flatMap((f) => fs.readFileSync(`${S}/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l)));
const list = [];
for (const r of rows) for (const n of r.home.names) { const t = r.today.names.find((m) => m.t === n.t); if (n.under > 0 && t && t.under < 0.02) list.push({ c: `c${r.seed} d${r.band} @${r.at}`, name: n.t, painted: n.under, by: n.by.join() }); }
list.sort((a, b) => b.painted - a.painted);
console.log(list.length, "drawn, any part under a painted panel, clear on today's; half or more:", list.filter((l) => l.painted >= 0.5).length, "; wholly:", list.filter((l) => l.painted >= 0.98).length);
for (const l of list) console.log(l.painted, l.name, l.c, l.by);
fs.writeFileSync("/Users/ahl/CodeProjects/Vellum/out/1616-second-plates/reread/data/close-veiled.json", JSON.stringify(list, null, 1));
