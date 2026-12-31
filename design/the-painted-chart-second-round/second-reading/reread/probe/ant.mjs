import fs from "node:fs";
const S = "/private/tmp/claude-501/s/966721801775/scratchpad/rr";
const rows = fs.readdirSync(S).filter((f) => /^antique.*jsonl$/.test(f)).flatMap((f) => fs.readFileSync(`${S}/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l))).sort((a, b) => a.seed - b.seed);
const bag = (ns) => ns.reduce((m, n) => m.set(n.t, (m.get(n.t) ?? 0) + 1), new Map());
for (const base of ["today", "todayB"]) for (const arm of ["stay", "fall"]) {
  let lost = [], gained = 0, total = 0;
  for (const r of rows) { const was = bag(r[base].names), now = bag(r[arm].names); total += r[arm].names.length; for (const [t, n] of was) if ((now.get(t) ?? 0) < n && ![...now.keys()].some((k) => k.startsWith(`${t}, `))) lost.push(`c${r.seed} ${t}`); for (const [t, n] of now) if (!was.has(t) && !(t.includes(", ") && was.has(t.split(", ")[0]))) gained++; }
  const marks = rows.reduce((n, r) => n + r[arm].names.filter((x) => x.mark.length).length, 0);
  console.log(`${arm} vs ${base}: words ${total}, lost ${lost.length} on ${new Set(lost.map((l) => l.split(" ")[0])).size} charts, gained ${gained}, names on a mark(15%+) ${marks}`);
  if (lost.length && lost.length < 60) console.log("  ", lost.join("; "));
}
const c42 = rows.find((r) => r.seed === 42);
for (const k of ["today", "stay", "fall"]) console.log("c42", k, c42[k].names.filter((n) => /WUWATAU|LALO|LAUKUWELUA/.test(n.t)).map((n) => `${n.t} (${n.at}) mark ${JSON.stringify(n.mark)}`).join("; "));
