// Issue #1611 spike, CONCEPT ONLY (D6 tier 3, D7): things a reader sets down by hand. Every stamp is drawn here in the round's own idiom; none is anyone else's.
import { el, type SvgNode } from "../../../src/render/svg.ts";
import type { Look } from "./looks.ts";
import { lettered, type SheetPlan } from "./sheet.ts";

const LINE = "#24150d";
const p = (d: string, fill: string, extra: Record<string, string | number> = {}): SvgNode => el("path", { d, fill, ...extra });
const o = { stroke: LINE, "stroke-width": 1.1, "stroke-linejoin": "round", "stroke-linecap": "round" } as const;
const pool = (rx: number, ry = rx * 0.26, cx = 3): SvgNode => el("ellipse", { cx, cy: 0.4, rx, ry, fill: "#0c120a", "fill-opacity": 0.42 });

const STONE = "#d8cbb0", STONE_DIM = "#8d7d68", ROCK = "#b08a5a", ROCK_DIM = "#5b4236", ROOF = "#c4502f", ROOF_DIM = "#7b2a1c", LEAF = "#5c8a34", LEAF_LIT = "#a3c253", LEAF_DIM = "#28481f", WOOD = "#8a5c35", WOOD_DIM = "#4e3220", CLOTH = "#efe0bb", CLOTH_DIM = "#b0966d", EMBER = "#ffb23e", GOLD = "#e9c35a";

const slab = (x: number, w: number, h: number, lean: number): SvgNode[] => [
  p(`M${x - w} 0L${x - w * 0.8 + lean} ${-h}L${x + w * 0.5 + lean} ${-h * 1.06}L${x + w} 0Z`, STONE, o),
  p(`M${x + w * 0.15} 0L${x + w * 0.05 + lean} ${-h * 1.03}L${x + w * 0.5 + lean} ${-h * 1.06}L${x + w} 0Z`, STONE_DIM),
];

export const STAMPS: Readonly<Record<string, { readonly name: string; readonly art: () => SvgNode[] }>> = {
  tower: { name: "watchtower", art: () => [pool(14), p("M-6 0L-5 -27H5L6 0Z", STONE, o), p("M1.2 0V-27H5L6 0Z", STONE_DIM), p("M-7.4 -27H7.4V-31H-7.4Z", STONE, o), p("M1.4 -27H7.4V-31H1.4Z", STONE_DIM), p("M-8 -31L0 -44L8 -31Z", ROOF, o), p("M1 -31L0 -44L8 -31Z", ROOF_DIM), p("M-1.6 0V-5Q0 -7.6 1.6 -5V0Z", LINE), p("M-2.4 -17V-20.4H-0.6V-17Z", LINE), p("M0 -44V-52", "none", o), p("M0 -52Q5 -53.6 9.4 -50Q5 -48.8 0 -47.6Z", GOLD, { ...o, "stroke-width": 0.8 })] },
  lair: { name: "a beast's lair", art: () => [pool(23), p("M-21 0L-17 -13L-10 -19L-6 -29L1 -33L8 -25L15 -20L18 -9L22 0Z", ROCK, o), p("M4 0L6 -14L1 -33L8 -25L15 -20L18 -9L22 0Z", ROCK_DIM), p("M-17 -13L-10 -19L-6 -29L1 -33L-3 -20L-9 -11Z", "#d9b780", { "fill-opacity": 0.75 }), p("M-10 0Q-11 -14 -1 -16Q9 -14 8.4 0Z", "#120a08", o), p("M-6.6 0Q-6 -8 -1 -9.6Q4.6 -8 5 0Z", EMBER, { "fill-opacity": 0.55 }), p("M-3.6 0Q-3 -5 -1 -6Q1.8 -5 2.2 0Z", "#fff0b0", { "fill-opacity": 0.75 }), p("M-15 -1.4L-9.6 0.2M-14.6 0.8L-10 -1.6M11 -0.6L16.4 1M12 1.6L15.6 -1.2", "none", { stroke: "#f3ead2", "stroke-width": 1.5, "stroke-linecap": "round" })] },
  stones: { name: "standing stones", art: () => [pool(22), ...slab(-7, 2.3, 13, 0.5), ...slab(6, 2.2, 14, -0.8), el("g", { transform: "translate(0 3.4)" }, [...slab(-15, 3, 17, 1), ...slab(-2.4, 2.9, 19, -0.7), ...slab(13.6, 3.1, 16, 1.4)]), p("M-16.6 -13.4L-1.6 -16L-1.8 -19L-16.8 -16.4Z", STONE, o)] },
  oak: { name: "the great tree", art: () => [pool(19), p("M-3.6 0Q-1.6 -8 -3 -14H3.4Q2 -8 4.4 0Z", WOOD, o), p("M0.6 0Q1.4 -8 0.6 -14H3.4Q2 -8 4.4 0Z", WOOD_DIM), p("M-18 -17Q-21 -27 -11 -30Q-9 -41 1 -40Q12 -42 14 -31Q22 -27 18 -18Q12 -10 0 -12.6Q-12 -10 -18 -17Z", LEAF, o), p("M-4 -13Q10 -14 18 -18Q22 -27 14 -31Q16 -22 6 -18Q0 -15 -4 -13Z", LEAF_DIM), p("M-14 -24Q-13 -30 -7 -31Q-5 -38 2 -37Q-3 -33 -4 -29Q-11 -28 -14 -24Z", LEAF_LIT)] },
  wreck: { name: "a wreck", art: () => [p("M-22 2Q-12 -1 -2 2T18 2", "none", { stroke: "#d7fbf4", "stroke-width": 1.4, "stroke-opacity": 0.8 }), p("M-18 0Q-19 -9 -14 -14L-11 -6L10 -3Q16 -6 18 -12Q19 -4 14 1Z", WOOD, o), p("M-11 -6L10 -3Q16 -6 18 -12Q19 -4 14 1H0Z", WOOD_DIM), p("M-3 -5L3 -31M-4.6 -21L9 -18.4", "none", { ...o, "stroke-width": 1.8 }), p("M2 -28L-7 -20L-4 -17L-6 -12L0.6 -15Z", CLOTH, o), p("M-15 -9L-12.6 -2M-8 -5.6L-7 -0.8M6 -3.4L6.4 0", "none", { ...o, "stroke-width": 0.8 })] },
  camp: { name: "a camp", art: () => [pool(20), p("M-17 0L-9 -16L-1 0Z", CLOTH, o), p("M-9 -16L-1 0H-6Z", CLOTH_DIM), p("M-11.4 0L-9 -9L-6.6 0Z", LINE), p("M5 0L12 -13L19 0Z", "#c98a5a", o), p("M12 -13L19 0H14Z", "#7a4b30"), p("M-0.4 1.6L6 0.2M0 0.2L5.6 1.6", "none", { stroke: WOOD_DIM, "stroke-width": 1.6 }), p("M2.8 0.6Q-0.6 -3.4 2.6 -8.4Q3 -5.4 5 -4.6Q6 -1.4 2.8 0.6Z", EMBER, { ...o, "stroke-width": 0.6 }), p("M3.6 -11Q1 -15 4.4 -19Q7 -22 4.6 -26", "none", { stroke: "#e9e2d2", "stroke-width": 1.6, "stroke-opacity": 0.5, "stroke-linecap": "round" })] },
  fire: { name: "a burning mountain", art: () => [pool(25), p("M-23 0L-12 -17L-6 -31H6L13 -16L23 0Z", ROCK, o), p("M2 0L4 -14L1 -31H6L13 -16L23 0Z", ROCK_DIM), p("M-6 -31Q0 -27 6 -31Q3 -34 0 -33.4Q-4 -34 -6 -31Z", "#ff8a2a", o), p("M-1 -30L-3.4 -20L0 -15L-2.4 -6L1.6 -12L0.8 -19L3.4 -25L2.4 -30Z", EMBER), p("M-2 -34Q-9 -40 -3 -46Q-8 -54 2 -56Q12 -58 11 -50Q17 -45 9 -41Q5 -36 -2 -34Z", "#5b5048", { ...o, "stroke-width": 0.8, "fill-opacity": 0.85 }), p("M-3 -46Q-8 -54 2 -56Q0 -50 4 -47Q-1 -44 -1 -40Q-6 -42 -3 -46Z", "#a79a8a", { "fill-opacity": 0.8 })] },
  shrine: { name: "a shrine", art: () => [pool(17), p("M-14 0H14V-3H-14Z", STONE, o), p("M-11.6 -3H11.6V-5.4H-11.6Z", STONE, o), p("M1 0H14V-3H11.6V-5.4H1Z", STONE_DIM), ...[-8.6, -3, 2.6, 8.2].map((x) => p(`M${x - 1.4} -5.4V-18H${x + 1.4}V-5.4Z`, "#efe6d0", o)), p("M-12 -18H12V-20.6H-12Z", STONE, o), p("M-13 -20.6L0 -28.6L13 -20.6Z", "#efe6d0", o), p("M0 -28.6L13 -20.6H2Z", STONE_DIM), el("circle", { cx: 0, cy: -23.4, r: 1.7, fill: GOLD })] },
  light: { name: "a sea light", art: () => [pool(13), p("M-8 0Q-6 -4 0 -4.4Q8 -4 9.4 0Z", ROCK_DIM, o), p("M-4.6 -3L-3.2 -30H3.2L4.6 -3Z", "#f3ead2", o), p("M-4.3 -9.6L-4 -15.4H4L4.3 -9.6ZM-3.7 -21L-3.4 -26H3.4L3.7 -21Z", ROOF), p("M1 -3V-30H3.2L4.6 -3Z", "#2a1a12", { "fill-opacity": 0.3 }), p("M-4.4 -30H4.4V-32H-4.4Z", STONE_DIM, o), p("M-2.8 -32V-37H2.8V-32Z", "#ffe9a0", o), p("M-3.8 -37L0 -42L3.8 -37Z", ROOF_DIM, o), p("M3 -34.4L25 -40V-29Z", "#fff3bf", { "fill-opacity": 0.4 })] },
  mine: { name: "a mine", art: () => [pool(19), p("M-18 0L-13 -12L-4 -21L6 -19L14 -9L19 0Z", "#9a8a6a", o), p("M3 0L4 -11L6 -19L14 -9L19 0Z", "#5c4f3d"), p("M-7 0V-11H7V0Z", "#140d09", o), p("M-8.6 0V-12.6H-6V0ZM6 0V-12.6H8.6V0ZM-10 -12.4H10V-15H-10Z", WOOD, o), p("M9 1H18L16.6 -5H10.4Z", WOOD_DIM, o), p("M10.8 -5L12.4 -8L14.6 -6.6L16.4 -8L16.6 -5Z", GOLD, { ...o, "stroke-width": 0.7 })] },
};

export type HandMark =
  | { readonly kind: "stamp"; readonly stamp: string; readonly x: number; readonly y: number; readonly size?: number; readonly name?: string; readonly dx?: number; readonly dy?: number }
  | { readonly kind: "name"; readonly text: string; readonly x: number; readonly y: number; readonly turn?: number; readonly size?: number }
  | { readonly kind: "road"; readonly points: ReadonlyArray<readonly [number, number]> };

const HAND_INK = "#ffd685";
export const handDefs = (): SvgNode[] => Object.entries(STAMPS).map(([id, s]) => el("g", { id: `hs-${id}` }, s.art()));

function curve(points: ReadonlyArray<readonly [number, number]>): string {
  let d = `M${points[0]![0]} ${points[0]![1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]!, [nx, ny] = points[i + 1]!;
    d += `Q${x} ${y} ${(x + nx) / 2} ${(y + ny) / 2}`;
  }
  const end = points[points.length - 1]!;
  return `${d}L${end[0]} ${end[1]}`;
}

export function handNodes(marks: ReadonlyArray<HandMark>, look: Look, font: string): SvgNode[] {
  const text = (t: string, x: number, y: number, size: number, turn = 0): SvgNode[] =>
    lettered(el("text", { x, y, "text-anchor": "middle", "font-family": font, "font-size": size, "font-style": "italic", "letter-spacing": 0.6, fill: HAND_INK, ...(turn ? { transform: `rotate(${turn} ${x} ${y})` } : {}) }, [t]), look, 1, 1.05);
  return marks.flatMap((m) => {
    if (m.kind === "road") return [p(curve(m.points), "none", { stroke: "#24110a", "stroke-width": 5.4, "stroke-opacity": 0.55, "stroke-linecap": "round" }), p(curve(m.points), "none", { stroke: HAND_INK, "stroke-width": 2.9, "stroke-dasharray": "0.1 7", "stroke-linecap": "round" })];
    if (m.kind === "name") return text(m.text, m.x, m.y, m.size ?? 17, m.turn);
    return [el("use", { href: `#hs-${m.stamp}`, transform: `translate(${m.x} ${m.y}) scale(${m.size ?? 1})` }), ...(m.name ? text(m.name, m.x + (m.dx ?? 0), m.y + (m.dy ?? 17), 14.5) : [])];
  });
}

const COUNT = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export function withHand(plan: SheetPlan, marks: ReadonlyArray<HandMark>): SheetPlan {
  const line = `CHART № ${plan.world.recipe.seed} · with ${COUNT[marks.length] ?? marks.length} marks by a later hand`;
  const say = (n: SvgNode): SvgNode => ({ ...n, attrs: n.tag === "text" && /^CHART №/.test(String(n.children[0])) ? { ...n.attrs, fill: "#a3281a", "letter-spacing": 1.1, "font-size": 12 } : n.attrs, children: n.children.map((c) => (typeof c === "string" ? (/^CHART № \d+$/.test(c) ? line : c.replace(/· PAINTED$/, "· PAINTED · BY TWO HANDS")) : say(c))) });
  return { ...plan, defs: [...plan.defs, ...handDefs()], over: [...plan.over, el("g", { id: "layer-hand" }, handNodes(marks, plan.look, "'Iowan Old Style', 'Palatino', 'Georgia', serif"))], furniture: plan.furniture.map(say) };
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
/** What the hand's work would add to a link: a place is two characters each way, a 4096-step grid over the sheet. */
export function handLink(marks: ReadonlyArray<HandMark>): string {
  const at = (x: number, y: number): string => { const u = Math.round((x / 1500) * 4095), v = Math.round((y / 1158) * 4095); return B64[u >> 6]! + B64[u & 63]! + B64[v >> 6]! + B64[v & 63]!; };
  const ids = Object.keys(STAMPS);
  return `&hand=1.${marks.map((m) => (m.kind === "road" ? `r${m.points.map(([x, y]) => at(x, y)).join("")}` : m.kind === "name" ? `n${at(m.x, m.y)}${encodeURIComponent(m.text)}` : `s${B64[ids.indexOf(m.stamp)]}${at(m.x, m.y)}${m.name ? encodeURIComponent(m.name) : ""}`)).join(".")}`;
}
