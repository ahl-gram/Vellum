import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { LOOKS } from "../1616-second/mock/looks.ts";
import { paintWith } from "../1616-second/mock/picture.ts";
import { extraOf, planSheet } from "../1616-second/mock/sheet.ts";
import { worldOf } from "../1616-second/mock/worlds.ts";
import { readSheet } from "../../src/render/paint/reading.ts";
const plan = planSheet(worldOf(42), LOOKS.deep, { key: "vellum" });
const reading = readSheet({ world: plan.world, proj: plan.proj, coast: plan.coast, names: plan.names });
const T = "/private/tmp/claude-501/s/966721801775/scratchpad/px";
const down = (extra: object, n: string): Buffer => { const p = paintWith(reading, LOOKS.deep, { scale: 1.5, zoom: 1 }, extra); writeFileSync(`${T}/${n}.rgb`, p.rgb); return execFileSync("magick", ["-size", `${p.w}x${p.h}`, "-depth", "8", `rgb:${T}/${n}.rgb`, "-resize", "806x622!", "rgb:-"], { maxBuffer: 1 << 28 }); };
const a = down(extraOf(plan), "with"), b = down({}, "without");
const lin = (v: number): number => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const L = (m: Buffer, i: number): number => 0.2126 * lin(m[i * 3]!) + 0.7152 * lin(m[i * 3 + 1]!) + 0.0722 * lin(m[i * 3 + 2]!);
let touched = 0, at15 = 0, at3 = 0;
for (let i = 0; i < 806 * 622; i++) { if (Math.max(...[0, 1, 2].map((c) => Math.abs(a[i * 3 + c]! - b[i * 3 + c]!))) <= 6) continue; touched++; const x = L(a, i), y = L(b, i), r = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); if (r >= 1.5) at15++; if (r >= 3) at3++; }
console.log("painterly reeds: tufts", plan.reeds.length, "dots changed per tuft", (touched / plan.reeds.length).toFixed(1), ">=1.5", (at15 / plan.reeds.length).toFixed(1), ">=3", (at3 / plan.reeds.length).toFixed(2));
