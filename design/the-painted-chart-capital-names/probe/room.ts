// Issue #1611: whether a relettered name's true letters stay inside the ground the engine keeps for it. node out/1611-capital-names/probe/room.ts : every capital's, seat's and realm's name of data/arms-sweep.json, measured in its own face by the browser; writes data/room.txt.
import { readFileSync, writeFileSync } from "node:fs";
import { WIDTH_FACTOR } from "../../../src/render/geometry.ts";
import { ARMS, type ArmId } from "../mock/arms.ts";
import { OUT } from "../mock/out-root.ts";
import { inkOf } from "../mock/widths.ts";
import type { Word } from "../mock/words.ts";
type Row = { seed: number; arm: ArmId; surface: string; words: Word[] };
const rows = JSON.parse(readFileSync(`${OUT}/data/arms-sweep.json`, "utf8")) as Row[], out: string[] = [];
const flat = rows.filter((r) => ["painted", "antique", "topographic"].includes(r.surface)).flatMap((r) => r.words.map((w) => ({ r, w })));
const seen = new Map<string, Word>(); for (const { w } of flat) seen.set(`${w.face} ${w.fs} ${w.ls} ${w.weight} ${w.text}`, w);
const list = [...seen], inked = new Map((await inkOf(list.map(([, w]) => w))).map((w, i) => [list[i]![0], w.box.w] as const));
for (const surface of ["painted", "antique", "topographic"]) for (const arm of ["as-ruled", "small", "sans", "size"] as const) for (const kind of ["capital", "seat", "realm"] as const) {
  const of = flat.filter(({ r, w }) => r.surface === surface && r.arm === arm && w.kind === kind).map(({ r, w }) => { const t = kind === "realm" ? null : (ARMS[arm][kind].room ?? ARMS[arm][kind]), keeps = t ? w.text.length * (t.whole * (t.caps ? WIDTH_FACTOR.caps : WIDTH_FACTOR.mixed) + t.ls) : w.text.length * (w.fs * WIDTH_FACTOR.caps + w.ls); return { seed: r.seed, t: w.text, f: inked.get(`${w.face} ${w.fs} ${w.ls} ${w.weight} ${w.text}`)! / keeps, over: inked.get(`${w.face} ${w.fs} ${w.ls} ${w.weight} ${w.text}`)! - keeps }; }).sort((a, b) => b.f - a.f);
  out.push(`${surface}, ${arm}, ${kind}s: ${of.length}; wider than their ground ${of.filter((x) => x.f > 1).length}; the fullest ${of[0]!.t} on chart ${of[0]!.seed} takes ${(of[0]!.f * 100).toFixed(0)}% of it (${of[0]!.over.toFixed(1)} units over)`);
}
writeFileSync(`${OUT}/data/room.txt`, `${out.join("\n")}\n`); console.log(out.join("\n"));
