// Issue #1611 spike. D6 tier 1, drawn: a season is a second set of colours over the same seats, so it changes nothing the world says. Mine, not asked for.
import { hex, mixRgb, type Rgb } from "./exact.ts";
import type { Ground, Look } from "./looks.ts";

const toward = (g: Ground, c: { base: Rgb; deep: Rgb; lit: Rgb }, k: number): Ground => ({ base: mixRgb(g.base, c.base, k), deep: mixRgb(g.deep, c.deep, k), lit: mixRgb(g.lit, c.lit, k) });
const crown = (a: string, b: string, c: string): { dark: Rgb; mid: Rgb; lit: Rgb } => ({ dark: hex(a), mid: hex(b), lit: hex(c) });

export function autumn(look: Look): Look {
  const gold = { base: hex("#c79a3c"), deep: hex("#96682c"), lit: hex("#ecc768") };
  return { ...look, id: `${look.id}-autumn`, ground: look.ground.map((g, b) => (b === 15 || b === 14 ? g : toward(g, gold, b === 8 || b === 6 || b === 7 ? 0.62 : 0.4))), wood: { ...look.wood, under: hex("#4c3518"), round: crown("#5c2410", "#b9531d", "#f3a93e"), palm: crown("#5a3a14", "#a97a26", "#e6c45a") } };
}

export function winter(look: Look): Look {
  const snow = { base: hex("#e6ebec"), deep: hex("#b3c5d1"), lit: hex("#ffffff") };
  return {
    ...look, id: `${look.id}-winter`, snowDown: 0.34, sun: hex("#fbfdff"),
    ground: look.ground.map((g) => toward(g, snow, 0.8)),
    sand: hex("#d9dcd2"), sandCold: hex("#e4eaea"),
    sea: look.sea.map(([d, c]) => [d, mixRgb(c, hex("#7f9fb3"), 0.34)] as const),
    wood: { under: hex("#6f8490"), round: crown("#5d5a5c", "#94999e", "#eef3f5"), pine: crown("#1d3a37", "#4a6b63", "#e6eff1"), palm: crown("#4d5c58", "#84958f", "#e6eeee") },
    dusk: hex("#33405c"), river: hex("#8fc0d2"), riverLit: hex("#e9f7fa"), bank: hex("#7d93a0"),
  };
}
