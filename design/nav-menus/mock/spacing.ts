// Issue #1351 round: the house's 24px rule read on the head's shut line, today's and each direction's. A target under 24px either way needs a 24px circle on its centre that meets no other target and no other small target's circle; the figure is what is left over, negative where it fails.
// node out/1351/mock/spacing.ts [direction ...] > measure/spacing.txt
import { join } from "node:path";
import { shoot, type Batch } from "./camera.ts";
import { MEASURE, SITES } from "./paths.ts";
import { ROOMS } from "./rooms.ts";

const SPACING = `JSON.stringify((() => {
  const b = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, cx: (r.left + r.right) / 2, cy: (r.top + r.bottom) / 2, w: r.width, h: r.height }; };
  const name = (e) => ((e.querySelector(".menu-name") || e).textContent || e.getAttribute("aria-label") || e.id || "").replace(/\\s+/g, " ").trim().slice(0, 26);
  const all = [...document.querySelectorAll("header.chrome a, header.chrome summary, .corner.tr :is(a, button, input, select)")].filter((e) => e.getBoundingClientRect().width > 0);
  const box = (x, y, q) => Math.hypot(Math.max(0, q.l - x, x - q.r), Math.max(0, q.t - y, y - q.b));
  const small = (p) => p.w < 24 || p.h < 24;
  return all.filter((e) => e.closest("header.chrome")).map((e) => { const p = b(e); const near = all.filter((x) => x !== e).map((x) => { const q = b(x); const t = []; if (small(p)) t.push(box(p.cx, p.cy, q) - 12); if (small(q)) t.push(box(q.cx, q.cy, p) - 12); if (small(p) && small(q)) t.push(Math.hypot(p.cx - q.cx, p.cy - q.cy) - 24); return { n: name(x), m: t.length ? Math.min(...t) : 99 }; }).sort((u, v) => u.m - v.m)[0]; return { n: name(e), w: Math.round(p.w * 10) / 10, h: Math.round(p.h * 10) / 10, left: Math.round(near.m * 10) / 10, to: near.n }; });
})())`;
const LOOK = ["print", "ribbon", "home", "faq"] as const;
const asked = process.argv.slice(2);
const batches: Batch[] = (asked.length > 0 ? asked : ["today", "five", "four", "opens"]).map((id) => ({ name: `spacing-${id}`, site: join(SITES, id), shots: LOOK.map((r) => ({ url: ROOMS[r], width: 1024, height: 768, mobile: false as const, out: join(MEASURE, "spacing", `${r}-${id}.png`), waitMs: 2000, probe: SPACING })) }));
const done = await shoot(batches);
for (const b of batches)
  LOOK.forEach((r, i) => {
    const rows = JSON.parse(done.get(b.name)![i]!.probe!) as { n: string; w: number; h: number; left: number; to: string }[];
    const worst = [...rows].sort((a, z) => a.left - z.left);
    console.log(`${b.name.slice(8).padEnd(6)} ${r.padEnd(7)} least room left ${worst.slice(0, 3).map((w) => `${w.left} (${w.n} ${w.w}x${w.h} to ${w.to})`).join("; ")}`);
  });
