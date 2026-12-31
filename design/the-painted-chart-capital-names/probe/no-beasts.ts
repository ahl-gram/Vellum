// Issue #1611, after the independent read: today's sheets counted as the command line draws them, with no sea beast on them. sweeps/arms.ts laid them out with the beast on, so its 4,867 holds the beasts' names. node out/1611-capital-names/probe/no-beasts.ts : charts 1 to 120, as they are and under each way, writes data/no-beasts.json and .txt.
import { readFileSync, writeFileSync } from "node:fs";
import type { SvgNode } from "../../../src/render/svg.ts";
import { under, type ArmId } from "../mock/arms.ts";
import { OUT } from "../mock/out-root.ts";
import { layOut } from "../mock/today/map-renderer.ts";
import { every } from "../mock/words.ts";
import { worldOf } from "../mock/worlds.ts";
type Printed = { readonly t: string; readonly at: string };
const textOf = (n: SvgNode): string => n.children.map((c) => (typeof c === "string" ? c : textOf(c))).join("");
/** sweeps/arms.ts's own reading of a sheet's names. */
const printed = (nodes: ReadonlyArray<SvgNode>): Printed[] => nodes.flatMap(every).filter((n) => n.tag === "text" && n.attrs["aria-hidden"] !== "true").map((n) => ({ t: textOf(n).toUpperCase(), at: `${n.attrs["x"] ?? "arc"} ${n.attrs["y"] ?? ""} ${n.attrs["text-anchor"] ?? ""} ${n.attrs["transform"] ?? ""}` }));
const sweep = JSON.parse(readFileSync(`${OUT}/data/arms-sweep.json`, "utf8")) as Array<{ seed: number; arm: string; surface: string; names: Printed[] }>;
const facts: Record<string, { all: number; withBeast: number; beasts: number; lost: string[]; gained: string[]; moved: string[] }> = {}, out: string[] = [];
const tally = (l: ReadonlyArray<Printed>): Map<string, number> => { const m = new Map<string, number>(); for (const n of l) m.set(n.t, (m.get(n.t) ?? 0) + 1); return m; };
for (const style of ["antique", "topographic", "ink", "nautical"] as const) for (const arm of ["small", "sans", "ink", "size"] as const satisfies ReadonlyArray<ArmId>) {
  const f = { all: 0, withBeast: 0, beasts: 0, lost: [] as string[], gained: [] as string[], moved: [] as string[] };
  for (let seed = 1; seed <= 120; seed++) {
    const world = worldOf(seed), lay = (a: ArmId): Printed[] => under(a, () => { const { labelled: l } = layOut(world, { style }); return printed([l.settlements, l.featureLabels.node, ...(l.bestiary ? [l.bestiary] : []), ...(l.seaDecor ? [l.seaDecor] : [])]); });
    const was = lay("as-ruled"), is = lay(arm), a = tally(was), b = tally(is), full = sweep.find((r) => r.seed === seed && r.surface === style && r.arm === "as-ruled")!.names, extra = [...tally(full)].flatMap(([t, n]) => Array.from({ length: Math.max(0, n - (a.get(t) ?? 0)) }, () => t));
    const beast = (world.beasts ?? []).map((q: { name: string }) => q.name.toUpperCase());
    f.all += was.length; f.withBeast += full.length; for (const t of extra) { if (!beast.some((q) => t.startsWith(q))) throw new Error(`chart ${seed}: ${t} is no beast`); f.beasts++; }
    for (const [t, n] of a) if ((b.get(t) ?? 0) < n) f.lost.push(`${seed} ${t}`); for (const [t, n] of b) if ((a.get(t) ?? 0) < n) f.gained.push(`${seed} ${t}`);
    const own = new Set([...world.realms.seats.map((s) => world.settlements[s]!.name.toUpperCase()), ...world.names.realms.map((n) => n.toUpperCase())]), spots = new Set(was.map((n) => `${n.t} ${n.at}`));
    for (const n of is) if (!own.has(n.t) && a.has(n.t) && !spots.has(`${n.t} ${n.at}`)) f.moved.push(`${seed} ${n.t}`);
  }
  if (f.all + f.beasts !== f.withBeast) throw new Error(`${style}: ${f.all} and ${f.beasts} do not make ${f.withBeast}`);
  facts[`${style} ${arm}`] = f;
  out.push(`${style}, ${arm}: ${f.all} names with no beast drawn; ${f.withBeast} in sweeps/arms.ts, ${f.beasts} of them a sea beast's; lost ${f.lost.length}${f.lost.length ? ` (${f.lost.join("; ")})` : ""}; gained ${f.gained.length}${f.gained.length ? ` (${f.gained.join("; ")})` : ""}; other names moved ${f.moved.length}${f.moved.length ? ` (${f.moved.join("; ")})` : ""}`);
}
writeFileSync(`${OUT}/data/no-beasts.json`, JSON.stringify(facts, null, 1)); writeFileSync(`${OUT}/data/no-beasts.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
