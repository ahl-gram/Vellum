// Beast names alone: the shipped sheet with beasts on, keyed and not, against what my browser sweep read off the painted sheets.
import { readFileSync, readdirSync } from "node:fs";
import { renderMap } from "../../../src/render/map-renderer.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
const texts = (s: string): string[] => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1]!.replace(/<title>[\s\S]*?<\/title>/g, "").replace(/<[^>]+>/g, "").replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&amp;", "&").replace(/\s+/g, " ").trim().toUpperCase());
const S = "/private/tmp/claude-501/s/966721801775/scratchpad/rr", rows = readdirSync(S).filter((f) => /^world.*jsonl$/.test(f)).flatMap((f) => readFileSync(`${S}/${f}`, "utf8").trim().split("\n").map((l) => JSON.parse(l))).sort((a, b) => a.seed - b.seed);
const tot: Record<string, string[]> = {};
for (const r of rows) {
  const w = generateWorld(defaultRecipe(r.seed)), nk = texts(renderMap(w, { style: "antique", beasts: true })), k = texts(renderMap(w, { style: "antique", legend: true, beasts: true })), noB = texts(renderMap(w, { style: "antique" }));
  const beast = nk.filter((t) => !noB.includes(t)), keyed = k.filter((t) => !texts(renderMap(w, { style: "antique", legend: true })).includes(t));
  if (JSON.stringify(beast.slice().sort()) !== JSON.stringify(keyed.slice().sort())) console.log(`c${r.seed} today no key: ${beast.join(" / ") || "none"} | today keyed: ${keyed.join(" / ") || "none"} | painted home: ${r.home.names.map((n: any) => n.t).filter((t: string) => !noB.includes(t) || beast.some((b) => b.startsWith(t))).filter((t: string) => beast.some((b) => b === t || b.startsWith(`${t},`)) || keyed.includes(t)).join(" / ") || "none"} | move: ${r.move.names.map((n: any) => n.t).filter((t: string) => beast.some((b) => b === t || b.startsWith(`${t},`)) || keyed.includes(t)).join(" / ") || "none"} | none: ${r.none.names.map((n: any) => n.t).filter((t: string) => beast.some((b) => b === t || b.startsWith(`${t},`))).join(" / ") || "none"}`);
  for (const arm of ["home", "move", "none"]) {
    const has = r[arm].names.map((n: any) => n.t as string);
    for (const b of beast) if (!has.includes(b)) (tot[`${arm} vs today-no-key beasts`] ??= []).push(`c${r.seed} ${b}${has.some((t: string) => b.startsWith(`${t},`)) ? " (cut short)" : " (missing)"}`);
    for (const b of keyed) if (!has.includes(b) && !has.some((t: string) => t.startsWith(`${b},`))) (tot[`${arm} vs today-keyed beasts`] ??= []).push(`c${r.seed} ${b}`);
  }
}
console.log(JSON.stringify(tot, null, 1));
