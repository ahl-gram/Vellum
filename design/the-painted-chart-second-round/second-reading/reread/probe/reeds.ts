// Reeds per clump and the faintest village, by my own count: shot with and without in the browser, and the paint shrunk by ImageMagick beside it.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { shootAll } from "../../../scripts/design/shoot.ts";
import { defaultRecipe, generateWorld } from "../../../src/world/generate.ts";
import { DRESSES } from "../mock/dress.ts";
import { LOOKS } from "../mock/looks.ts";
import { pictureFor, planSheet, sheetSvg } from "../mock/sheet.ts";
const D = "/private/tmp/claude-501/s/966721801775/scratchpad/rr/reeds"; mkdirSync(D, { recursive: true });
const H = 1157.9310344827586;
const shots: any[] = [], villages: any[] = [];
const svgOf = (seed: number, dress: "brush" | "pen" | "first", panels: "home" | "move", reeds = true) => { const plan = planSheet(generateWorld(defaultRecipe(seed)), LOOKS.deep, { dress: DRESSES[dress], key: "vellum", panels, reeds, ...(dress === "first" ? { rule: "seek" as const } : {}) }); return { plan, svg: sheetSvg(plan, pictureFor(plan)) }; };
const shoot = (name: string, svg: string, w: number, script?: string) => { writeFileSync(`${D}/${name}.svg`, svg); shots.push({ url: `/${name}.svg`, width: w, height: Math.ceil((w * H) / 1500), mobile: false, waitMs: 900, ...(script ? { script, scriptWaitMs: 250 } : {}), out: `${D}/${name}${script ? "-bare" : ""}.${w}.png` }); };
const sized = (s: string, w: number) => s.replace(/width="\d+" height="\d+"/, `width="${w}" height="${(w * H) / 1500}"`);
let tufts = 0;
for (const d of ["brush", "pen", "first"] as const) { const a = svgOf(42, d, "move"), b = svgOf(42, d, "move", false); tufts = a.plan.reeds.length || tufts; for (const w of [806, 1612]) { shoot(`42-${d}-${w}`, sized(a.svg, w), w); shoot(`42-${d}-none-${w}`, sized(b.svg, w), w); } }
for (const seed of [34, 47, 61]) for (const d of ["brush", "pen"] as const) for (const p of ["home", "move"] as const) { const s = svgOf(seed, d, p), n = `${seed}-${d}-${p}`; shoot(n, sized(s.svg, 806), 806); shoot(n, sized(s.svg, 806), 806, `document.querySelectorAll("g.settlement > *").forEach(e=>e.style.display="none")`); villages.push({ n, seats: s.plan.seats.filter((q) => q.tier === "village" && q.kind !== "ruin").map((q) => ({ name: q.name, box: q.box })) }); }
for (let i = 0; i < shots.length; i += 6) await shootAll(shots.slice(i, i + 6), { site: D });
const rgb = (p: string, extra: string[] = []) => execFileSync("magick", [p, ...extra, "-alpha", "off", "-depth", "8", "rgb:-"], { maxBuffer: 1 << 28 });
const lin = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const L = (m: Buffer, i: number) => 0.2126 * lin(m[i * 3]!) + 0.7152 * lin(m[i * 3 + 1]!) + 0.0722 * lin(m[i * 3 + 2]!);
const seen = (a: Buffer, b: Buffer, w: number, x0: number, y0: number, x1: number, y1: number) => { let n = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * w + x; if (Math.max(...[0, 1, 2].map((c) => Math.abs(a[i * 3 + c]! - b[i * 3 + c]!))) <= 6) continue; const p = L(a, i), q = L(b, i); if ((Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05) >= 1.5) n++; } return n; };
console.log("tufts", tufts);
for (const d of ["brush", "pen", "first"]) {
  const at = (w: number, extra: string[] = []) => [rgb(`${D}/42-${d}-${w}.${w}.png`, extra), rgb(`${D}/42-${d}-none-${w}.${w}.png`, extra)] as const;
  const [a, b] = at(806); const H8 = Math.ceil((806 * H) / 1500);
  const [c, e] = at(1612, ["-resize", `806x${H8}!`]);
  console.log(d, "reeds per clump: browser at 806", (seen(a, b, 806, 0, 0, 806, H8) / tufts).toFixed(1), "; browser at 1612 shrunk by ImageMagick", (seen(c, e, 806, 0, 0, 806, H8) / tufts).toFixed(1));
}
for (const v of villages) {
  const a = rgb(`${D}/${v.n}.806.png`), b = rgb(`${D}/${v.n}-bare.806.png`), k = 806 / 1500, H8 = Math.ceil((806 * H) / 1500);
  const r = v.seats.map((s: any) => ({ n: s.name, d: seen(a, b, 806, Math.max(0, Math.floor(s.box.x * k) - 2), Math.max(0, Math.floor(s.box.y * k) - 2), Math.min(806, Math.ceil((s.box.x + s.box.w) * k) + 2), Math.min(H8, Math.ceil((s.box.y + s.box.h) * k) + 2)) })).sort((x: any, y: any) => x.d - y.d);
  console.log(v.n, "villages", r.length, "faintest", r.slice(0, 3).map((x: any) => `${x.n} ${x.d}`).join(", "));
}
