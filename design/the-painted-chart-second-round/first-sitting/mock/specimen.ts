// Issue #1616, item 1: the marks as specimens. node out/1616/mock/specimen.ts : on the four grounds the brief names, at the two sizes a sheet draws them and at one zoom, with the box a name keeps out of; and inked for today's four dresses beside today's own marks. The two -phone drawings are the same for a decision page, one unit to one dot of a phone's screen.
import { writeFileSync } from "node:fs";
import { BIOMES } from "../../../src/climate/biomes.ts";
import { createLabelArena, type RenderCtx } from "../../../src/render/context.ts";
import { markGrowth, markScale, ruinGlyph, seatHalo, settlementGlyph } from "../../../src/render/layers/settlement-marks.ts";
import { paint } from "../../../src/render/paint/paint.ts";
import type { PaintReading } from "../../../src/render/paint/reading.ts";
import { STYLES, type StyleName } from "../../../src/render/style.ts";
import { el, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import { createProjection } from "../../../src/render/transform.ts";
import { createRng } from "../../../src/core/rng.ts";
import { LOOKS, type Look } from "./looks.ts";
import { boxAt, KINDS, markDefs, markUse, PAINTED, type Kind, type MarkInk } from "./marks.ts";
import { OUT } from "./out-root.ts";
import { asJpeg } from "./picture.ts";
import { DRESS_INK } from "./today.ts";
import { DEEPEST } from "./charts-list.ts";
import { closeUp, worldOf } from "./worlds.ts";

/** The two sizes this round's sheets draw a mark at: the whole map's, and the deepest close-up's by the engine's own growth with depth. Every mark on one line of a specimen stands at one of them, never at its own. */
const DEEP = closeUp(DEEPEST).world, UP = markGrowth(DEEP);
/** A hamlet, a farm and a mill are not drawn on a whole map at all. */
const ON_WORLD: ReadonlyArray<Kind> = ["capital", "seat", "town", "village", "ruin"];
const NAMES: Readonly<Record<Kind, string>> = { capital: "Capital", seat: "Realm seat", town: "Town", village: "Village", hamlet: "Hamlet", farmstead: "Farmstead", mill: "Mill", ruin: "Ruins" };
const FACE = "'EB Garamond', serif", CAPS = "'IM Fell English SC', serif";
const W = 1500;

type Ground = { readonly name: string; readonly growth: number; readonly warmth: number; readonly rel: number };
const GROUNDS: ReadonlyArray<Ground> = [
  { name: "Snow", growth: BIOMES.snow, warmth: 0.04, rel: 0.12 }, { name: "Sand", growth: BIOMES.desert, warmth: 0.85, rel: 0.08 },
  { name: "Wood", growth: BIOMES.temperateForest, warmth: 0.55, rel: 0.12 }, { name: "Grass", growth: BIOMES.grassland, warmth: 0.55, rel: 0.12 },
];

function ground(look: Look, g: Ground, w: number, h: number, towns: PaintReading["towns"]): string {
  const cell = 4.3, gridW = Math.ceil(w / cell) + 3, gridH = Math.ceil(h / cell) + 3, n = gridW * gridH;
  const reading: PaintReading = {
    sheet: { seed: 42, gridW, gridH, widthPx: w, heightPx: h, margin: 0, cell }, land: new Float64Array(n).fill(g.rel), temperature: new Float64Array(n).fill(g.warmth), growth: new Int16Array(n).fill(g.growth),
    rivers: [], coast: [[[-9, -9], [w + 9, -9], [w + 9, h + 9], [-9, h + 9]]], towns, names: [],
  };
  return asJpeg(paint(reading, { ...look.paint, vignetteK: 0 }, { scale: 1.5, zoom: 1 }));
}

const flagOf = (kind: Kind, tints: ReadonlyArray<string>): string | null => (kind === "capital" ? tints[0]! : kind === "seat" ? tints[1]! : null);
const words = (x: number, y: number, s: string, size: number, fill: string, extra: Record<string, string | number> = {}): SvgNode => el("text", { x, y, "font-family": FACE, "font-size": size, fill, ...extra }, [s]);
const svg = (h: number, defs: SvgNode[], body: SvgNode[]): string => renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: W, height: h, viewBox: `0 0 ${W} ${h}` }, [el("defs", {}, defs), ...body]));

export function grounds(look: Look): string {
  const tints = ["#d4553f", "#3f8f5a"], top = 92, rowH = 176, cellW = 104, big0 = 180, small0 = 1080, smallW = 88;
  const body: SvgNode[] = [el("rect", { width: W, height: top + rowH * 4 + 8, fill: "#3a2c1e" }), words(big0 - 40, 34, "As the deepest close-up draws them, with the box a name keeps out of", 21, "#e8d9b6"), words(small0 - 40, 34, "As the whole map draws them", 21, "#e8d9b6")];
  KINDS.forEach((k, i) => body.push(words(big0 + i * cellW, 74, NAMES[k], 20, "#fdf3d8", { "text-anchor": "middle", "font-family": CAPS })));
  ON_WORLD.forEach((k, i) => body.push(words(small0 + i * smallW, 74, NAMES[k], 20, "#fdf3d8", { "text-anchor": "middle", "font-family": CAPS })));
  GROUNDS.forEach((g, r) => {
    const y = top + r * rowH, w = W - 120, h = rowH - 10;
    const spots = [...KINDS.map((k, i) => ({ k, x: big0 - 120 + i * cellW, y: h - (k === "capital" || k === "seat" ? 40 : 54), s: UP, big: true })), ...ON_WORLD.map((k, i) => ({ k, x: small0 - 120 + i * smallW, y: h / 2 + 14, s: 1, big: false }))];
    const picture = ground(look, g, w, h, []);
    body.push(words(100, y + h / 2 + 8, g.name, 25, "#fdf3d8", { "text-anchor": "end", "font-family": CAPS }), el("image", { href: picture, x: 120, y, width: w, height: h, preserveAspectRatio: "none" }));
    for (const s of spots) {
      const at = { x: 120 + s.x, y: y + s.y, k: s.s }, b = boxAt(s.k, at.x, at.y, at.k);
      if (s.big) body.push(el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, fill: "none", stroke: "#ffffff", "stroke-width": 1.4, "stroke-dasharray": "5 4", "stroke-opacity": 0.9 }), el("rect", { x: b.x - 1, y: b.y - 1, width: b.w + 2, height: b.h + 2, fill: "none", stroke: "#000000", "stroke-width": 0.7, "stroke-opacity": 0.6 }));
      body.push(...markUse(s.k, PAINTED, at, flagOf(s.k, tints)));
    }
  });
  return svg(top + rowH * 4 + 8, markDefs(PAINTED), body);
}

const DRESSES: ReadonlyArray<{ readonly id: StyleName; readonly name: string }> = [{ id: "antique", name: "Antique" }, { id: "ink", name: "Ink" }, { id: "topographic", name: "Topographic" }, { id: "nautical", name: "Nautical" }];
/** Today's own mark at its own size on a whole map or on the deepest close-up, from the engine's own functions; today's ruin does not grow, and a close-up's castle has no disc behind it. */
function todays(kind: Kind, x: number, y: number, deep: boolean, style: StyleName): SvgNode[] {
  const world = deep ? DEEP : worldOf(42), s = STYLES[style];
  const ctx: RenderCtx = { world, style: s, proj: { ...createProjection(world.elev.w, world.elev.h, 1500, 68), widthPx: 1500 }, coastRings: [], elevSpan: 1, rng: createRng(42), realmTint: [], labels: createLabelArena() };
  if (kind === "ruin") return [ruinGlyph(x, y, ctx)];
  const tint = flagOf(kind, s.realmTints);
  return [...(tint && !deep && s.politicalTints ? [seatHalo(x, y, kind as "capital" | "seat", tint, ctx)] : []), settlementGlyph(kind, x, y, ctx, markScale(kind, world))];
}
const flownIn = (k: Kind, s: (typeof STYLES)[StyleName], ink: MarkInk): string | null => (s.monochrome || !s.politicalTints ? (k === "capital" || k === "seat" ? ink.wall : null) : flagOf(k, s.realmTints));

export function dresses(): string {
  const top = 96, rowH = 262, left = 150, cellW = 162;
  const body: SvgNode[] = [el("rect", { width: W, height: top + rowH * DRESSES.length, fill: "#3a2c1e" })];
  KINDS.forEach((k, i) => body.push(words(left + 100 + i * cellW, 78, NAMES[k], 20, "#fdf3d8", { "text-anchor": "middle", "font-family": CAPS })));
  body.push(words(left + 14, 36, "Upper row: today's own mark. Lower row: the painted set's shapes, inked. Large is the deepest close-up's size, small the whole map's.", 21, "#e8d9b6"));
  DRESSES.forEach(({ id, name }, r) => {
    const s = STYLES[id], y = top + r * rowH, h = rowH - 12, ink = DRESS_INK[id];
    body.push(words(left - 16, y + h / 2 + 8, name, 25, "#fdf3d8", { "text-anchor": "end", "font-family": CAPS }), el("rect", { x: left, y, width: W - left - 20, height: h, fill: s.land }));
    KINDS.forEach((k, i) => {
      const x = left + 74 + i * cellW, small = ON_WORLD.includes(k);
      body.push(...todays(k, x, y + 78, true, id), ...(small ? todays(k, x + 66, y + 78, false, id) : []));
      const tint = flownIn(k, s, ink);
      body.push(...markUse(k, ink, { x, y: y + 230, k: UP }, tint), ...(small ? markUse(k, ink, { x: x + 66, y: y + 230, k: 1 }, tint) : []));
    });
  });
  return svg(top + rowH * DRESSES.length, DRESSES.flatMap(({ id }) => markDefs(DRESS_INK[id])), body);
}

/** For a phone: eight marks in 366 dots, the four wide ones in a line and the four narrow ones two and two. */
const PW = 366, SPOT: Readonly<Record<Kind, readonly [x: number, y: number]>> = { capital: [46, 108], seat: [126, 108], town: [193, 108], village: [250, 108], hamlet: [298, 42], ruin: [340, 42], farmstead: [298, 108], mill: [340, 108] };
const SHORT: Readonly<Record<Kind, string>> = { ...NAMES, seat: "Seat", farmstead: "Farm" };
const phoneSvg = (h: number, defs: SvgNode[], body: SvgNode[]): string => renderSvg(el("svg", { xmlns: "http://www.w3.org/2000/svg", width: PW, height: h, viewBox: `0 0 ${PW} ${h}` }, [el("defs", {}, defs), ...body]));
const said = (x: number, y: number, s: string, dark: boolean): SvgNode => words(x, y, s, 13, dark ? "#1c0e05" : "#fffaf0", { "text-anchor": "middle", ...(dark ? {} : { stroke: "#16110a", "stroke-width": 3, "stroke-linejoin": "round", "paint-order": "stroke" }) });
const head = (y: number, s: string): SvgNode => words(0, y, s, 15, "#fdf3d8", { "font-family": CAPS });

export function groundsForPhone(look: Look): string {
  const tints = ["#d4553f", "#3f8f5a"], big = 132, small = 62, rowH = big + small + 26, body: SvgNode[] = [];
  GROUNDS.forEach((g, r) => {
    const y = r * rowH + 20, h = big + small;
    body.push(head(y - 6, g.name), el("image", { href: ground(look, g, PW, h, []), x: 0, y, width: PW, height: h, preserveAspectRatio: "none" }));
    for (const k of KINDS) body.push(...markUse(k, PAINTED, { x: SPOT[k][0], y: y + SPOT[k][1], k: UP }, flagOf(k, tints)), said(SPOT[k][0], y + SPOT[k][1] + 17, SHORT[k], false));
    body.push(el("path", { d: `M8 ${y + big + 1}H${PW - 8}`, stroke: "#16110a", "stroke-width": 1, "stroke-opacity": 0.55, "stroke-dasharray": "3 4" }));
    ON_WORLD.forEach((k, i) => body.push(...markUse(k, PAINTED, { x: 46 + i * 68, y: y + big + 40, k: 1 }, flagOf(k, tints)), said(46 + i * 68, y + big + 56, SHORT[k], false)));
  });
  return phoneSvg(rowH * 4 - 6, markDefs(PAINTED), body);
}

export function dressesForPhone(): string {
  const old = 100, big = 134, rowH = old + big + 26, body: SvgNode[] = [];
  DRESSES.forEach(({ id, name }, r) => {
    const s = STYLES[id], y = r * rowH + 20, ink = DRESS_INK[id];
    body.push(head(y - 6, name), el("rect", { x: 0, y, width: PW, height: old + big, fill: s.land }), el("path", { d: `M8 ${y + old}H${PW - 8}`, stroke: s.ink, "stroke-width": 1, "stroke-opacity": 0.4, "stroke-dasharray": "3 4" }));
    KINDS.forEach((k) => {
      const [x, at] = SPOT[k], up = at < 60;
      body.push(...todays(k, x, y + (x > 280 ? (up ? 38 : 72) : k === "town" || k === "village" || s.seatMark.glyph === "star" ? 52 : 78), true, id), ...markUse(k, ink, { x, y: y + old + at, k: UP }, flownIn(k, s, ink)), said(x, y + old + at + 17, SHORT[k], true));
    });
  });
  return phoneSvg(rowH * DRESSES.length - 6, DRESSES.flatMap(({ id }) => markDefs(DRESS_INK[id])), body);
}

for (const l of ["bright", "deep"] as const) writeFileSync(`${OUT}/charts/marks-on-grounds-${l}.svg`, grounds(LOOKS[l]));
writeFileSync(`${OUT}/charts/marks-in-four-dresses.svg`, dresses());
writeFileSync(`${OUT}/charts/marks-phone.svg`, groundsForPhone(LOOKS.bright));
writeFileSync(`${OUT}/charts/marks-phone-inked.svg`, dressesForPhone());
