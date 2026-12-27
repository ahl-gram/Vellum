import { readFileSync } from "node:fs";
import { diffSvg } from "/Users/ahl/CodeProjects/Vellum/.claude/worktrees/design-1611/test-support/svg-drift.ts";
const svg = readFileSync("/Users/ahl/CodeProjects/Vellum/out/1611/charts/42-bright.svg", "utf8");
const at = svg.indexOf("base64,") + 7;
const end = svg.indexOf('"', at);
console.log("sheet chars", svg.length, "picture chars", end - at);
const show = (label: string, other: string) => {
  const d = diffSvg(svg, other) as any;
  console.log(label, d === null ? "null (identical)" : JSON.stringify({ ...d, committed: d.committed?.slice(0, 40), fresh: d.fresh?.slice(0, 40), examples: d.examples?.slice(0, 2) }));
};
show("same", svg);
const flip = (pos: number) => {
  const c = svg[pos]!;
  const n = /[0-9]/.test(c) ? String((Number(c) + 1) % 10) : c === "A" ? "B" : "A";
  return svg.slice(0, pos) + n + svg.slice(pos + 1);
};
let structure = 0, numbers = 0, silent = 0, under = 0;
const step = Math.floor((end - at) / 200);
for (let i = 0; i < 200; i++) {
  const d = diffSvg(svg, flip(at + i * step)) as any;
  if (d === null) silent++;
  else if (d.kind === "structure") structure++;
  else if (d.overTol === 0) under++;
  else numbers++;
}
console.log({ structure, numbersOver: numbers, numbersUnderTolerance: under, silent });
