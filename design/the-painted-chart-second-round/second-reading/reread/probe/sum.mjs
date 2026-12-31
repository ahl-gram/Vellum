// Sum my own sweep. A name counts as SEEN when fewer than half of its sampled letter points lie under a panel; partial and cut are listed apart.
import fs from "node:fs";
const S = "/private/tmp/claude-501/s/966721801775/scratchpad/rr", mode = process.argv[2];
const rows = fs.readdirSync(S).filter((f) => f.startsWith(mode) && f.endsWith(".jsonl")).flatMap((f) => fs.readFileSync(`${S}/${f}`, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l))).sort((a, b) => a.seed - b.seed || (a.band ?? 0) - (b.band ?? 0));
const tag = (r) => `c${r.seed}${r.band ? ` d${r.band} @${r.at}` : ""}`;
const count = (ns) => ns.reduce((m, n) => m.set(n.t, [...(m.get(n.t) ?? []), n]), new Map());
const beastFull = (t, now) => [...now.keys()].some((k) => k.startsWith(`${t}, `));
function compare(r, base, arm, th) {
  const was = count(r[base].names.filter((n) => n.under < th || (th > 1))), now = count(r[arm].names.filter((n) => n.under < th)), gone = [];
  for (const [t, l] of was) if ((now.get(t)?.length ?? 0) < l.length && !beastFull(t, now)) gone.push(`${tag(r)} ${t}${r[arm].names.some((n) => n.t === t) ? " [drawn, under " + Math.max(...r[arm].names.filter((n) => n.t === t).map((n) => n.under)) + "]" : ""}`);
  return gone;
}
const out = {};
const say = (k, v) => { out[k] = v; console.log(k, Array.isArray(v) ? `${v.length}${v.length ? ": " + v.slice(0, 30).join("; ") : ""}` : v); };
console.log("sheets", rows.length);
const arms = mode === "world" ? ["home", "move", "none"] : ["home", "move"];
for (const a of ["today", ...arms]) say(`words drawn ${a}`, rows.reduce((n, r) => n + r[a].names.length, 0));
for (const a of arms) {
  for (const base of mode === "world" ? ["today", "todayB", "todayN"] : ["today"]) {
    say(`${a} lost vs ${base} (absent or half+ under panel)`, rows.flatMap((r) => compare(r, base, a, 0.5)));
    say(`${a} lost vs ${base} (absent altogether)`, rows.flatMap((r) => compare(r, base, a, 1.01)));
  }
  const all = rows.flatMap((r) => r[a].names.map((n) => ({ r, n })));
  const L = (f, g) => all.filter(({ n }) => f(n)).map(({ r, n }) => `${tag(r)} ${n.t} ${g(n)}`);
  say(`${a} drawn names with any letter point under a panel`, L((n) => n.under > 0, (n) => `${n.under} ${n.by}`));
  const todayClear = (r, t) => r.today.names.some((n) => n.t === t && n.under === 0);
  say(`${a} under a panel (any) where today's shows the name clear`, all.filter(({ r, n }) => n.under > 0 && todayClear(r, n.t)).map(({ r, n }) => `${tag(r)} ${n.t} ${n.under}`));
  say(`${a} cut by the map edge`, L((n) => n.cut > 0.02, (n) => n.cut));
  say(`${a} under the compass`, L((n) => n.comp > 0.02, (n) => n.comp));
  say(`${a} letters over another name (15%+)`, all.flatMap(({ r, n }) => n.over.map(([m, f]) => `${tag(r)} ${n.t}/${m} ${f}`)));
}
say("today cut by the map edge", rows.flatMap((r) => r.today.names.filter((n) => n.cut > 0.02).map((n) => `${tag(r)} ${n.t} ${n.cut}`)));
say("today letters over another name (15%+)", rows.flatMap((r) => r.today.names.flatMap((n) => n.over.map(([m, f]) => `${tag(r)} ${n.t}/${m} ${f}`))));
say("today under own panels", rows.flatMap((r) => r.today.names.filter((n) => n.under > 0).map((n) => `${tag(r)} ${n.t} ${n.under}`)));
if (mode === "world") {
  for (const a of arms) {
    say(`${a} names whose letters lie 15%+ on another place's mark`, rows.flatMap((r) => r[a].names.filter((n) => n.mark.length).map((n) => `${tag(r)} ${n.t} ${Math.max(...n.mark.map((m) => m[1]))}`)));
    say(`${a} places half+ under a panel`, rows.flatMap((r) => r[a].marks.filter((m) => m.u >= 0.5).map((m) => `${tag(r)} ${m.n} ${m.u}`)));
  }
  // the names at today's spot?
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const where = (c, t) => { const r = rows.find((x) => x.seed === c); if (!r) return "?"; return ["today", "todayN", "home", "move", "none"].map((k) => `${k}=${r[k].names.filter((n) => n.t === t).map((n) => `(${n.at}) u${n.under} c${n.cut} over[${n.over.map((o) => o.join(" "))}] mark[${n.mark.map((o) => o.join(" "))}]`).join("+") || "-"}`).join("  "); };
  for (const [c, t] of [[16, "THE LORALELAE DOWNS"], [33, "THE SVO REKA"], [45, "RIVER MATLUA"], [100, "THE DEMARGYA FANGS"], [33, "THE VLIDKRUN BALKA"], [46, "KRO"], [46, "BRIKDITSA"], [61, "NAIRZA"], [2, "THE KRYGREL OZERO"], [6, "FENEN"], [34, "DUUGBALIK"], [84, "CASSO"], [97, "CAINEAN"]]) if (rows.some((r) => r.seed === c)) console.log("SPOT", c, t, "|", where(c, t));
  for (const a of arms) { let same = 0, near = 0, far = 0; const fars = []; for (const r of rows) for (const n of r.today.names) { const c = r[a].names.filter((m) => m.t === n.t); if (!c.length) continue; const d = Math.min(...c.map((m) => dist(m.at, n.at))); if (d < 1) same++; else if (d <= 20) near++; else { far++; fars.push(Math.round(d)); } } console.log(a, "today's names: at today's spot", same, "within 20 units", near, "further", far); }
  console.log("beasts and Vlidod:");
  for (const r of rows) { const beasts = [...new Set([...r.todayN.names, ...r.todayB.names, ...r.home.names, ...r.move.names].map((n) => n.t).filter((t) => t.includes(", ")))]; if (![32, 42, 52, 72, 81, 90, 98, 104, 115, 117].includes(r.seed)) continue; const names = (k) => r[k].names.map((n) => n.t); const extra = names("todayN").filter((t) => !names("todayB").includes(t)).concat(names("todayB").filter((t) => !names("todayN").includes(t))); const d = [...new Set([...extra, ...beasts])]; console.log(r.seed, d.map((t) => `${t}: ` + ["todayN", "todayB", "home", "move", "none"].filter((k) => names(k).includes(t)).join(",")).join(" | ") || "no difference", ); }
}
fs.writeFileSync(`/Users/ahl/CodeProjects/Vellum/out/1616-second-plates/reread/data/${mode}-counts.json`, JSON.stringify({ sheets: rows.length, ...out }, null, 1));
