// A hamlet drawn as a hamlet, Issue #1200's direction B as its design round drew it (its sitting, comment 7261188158): where its households stand, the layer drawn over the vignette, the geometry and the key.
import { createRng, type Rng } from "../../core/rng.ts";
import { el, type SvgNode } from "../../render/svg.ts";
import { composeLandDressing, treatmentFor, type Treatment } from "../foreground.ts";
import type { ProspectInput } from "../input.ts";
import { VIEW_X0, VIEW_X1, type Mass, type ProspectGeometry, type Pt } from "../geometry.ts";
import { MAX_ENTRIES, type PlateKeyEntry } from "../key.ts";
import { subjectStream } from "../subject.ts";
import { LIFT } from "./rise.ts";
import { r1, stroke, treeClump, type Engraver } from "./burin.ts";
import { waterEngraved } from "./townscape.ts";
import { figureNodes } from "./figures.ts";
import {
  BYRE,
  RICK,
  boat,
  byre,
  cottage,
  goose,
  green,
  hearthTop,
  jetty,
  nets,
  punt,
  rick,
  shoreStrip,
  smoke,
  stones,
  washing,
  well,
} from "./hamlet-parts.ts";

type WaterKind = "sea" | "river" | "none";
const waterOf = (input: ProspectInput): WaterKind => (input.harbor ? "sea" : input.onRiver ? "river" : "none");

const S_FRONT = 1.55;
const S_BACK = 1.3;
const BACK_RAISE = 7;
const CLUSTER_CX = 372;
const DROP: Record<WaterKind, number> = { sea: 36, river: 40, none: 42 };
const RIVER_BAND = 16;
const WELL_GAP = 30;

type Item =
  | { readonly kind: "cottage"; readonly m: Mass; readonly x: number; readonly w: number }
  | { readonly kind: "byre"; readonly x: number; readonly w: number }
  | { readonly kind: "rick"; readonly x: number; readonly w: number }
  | { readonly kind: "well"; readonly x: number; readonly w: number };

export type HamletLayout = {
  readonly water: WaterKind;
  readonly horizon: number;
  readonly y: number;
  readonly front: ReadonlyArray<Item>;
  readonly back: ReadonlyArray<{ readonly m: Mass; readonly x: number }>;
  readonly ford: number;
  readonly washing: readonly [number, number];
  readonly punt: number;
  readonly boats: ReadonlyArray<number>;
  readonly nets: number;
  readonly jetty: number;
};

export function layoutHamlet(input: ProspectInput, g0: ProspectGeometry): HamletLayout {
  const water = waterOf(input);
  const horizon = g0.ground.base + 2 + LIFT;
  const y = horizon + DROP[water];
  const rng = createRng(input.seed).fork(`prospect:${subjectStream(input.subject)}:e:hamlet-seat`);
  const front0 = g0.masses.filter((m) => m.raise === 0 && (m.form === "gable" || m.form === "ridge"));
  const back0 = g0.masses.filter((m) => m.raise > 0 && (m.form === "gable" || m.form === "ridge"));
  const byreRight = rng.next() < 0.5;
  const cottages: Item[] = front0.map((m) => ({ kind: "cottage", m, x: 0, w: m.w * S_FRONT }));
  const middle: Item[] =
    water === "none" && cottages.length >= 2
      ? [...cottages.slice(0, 1), { kind: "well", x: 0, w: WELL_GAP }, ...cottages.slice(1)]
      : cottages;
  const ends: [Item, Item] = [
    { kind: "rick", x: 0, w: RICK.w * S_FRONT },
    { kind: "byre", x: 0, w: BYRE.w * S_FRONT },
  ];
  const row = byreRight ? [ends[0], ...middle, ends[1]] : [ends[1], ...middle, ends[0]];
  const gaps = row.slice(1).map(() => 2 + rng.next() * 6);
  const total = row.reduce((sum, it) => sum + it.w, 0) + gaps.reduce((s, g) => s + g, 0);
  const x0 = Math.min(VIEW_X1 - 14 - total, CLUSTER_CX - total / 2);
  let x = x0;
  const front = row.map((it, i) => {
    const placed = { ...it, x };
    x += it.w + (gaps[i] ?? 0);
    return placed;
  });
  const placedCottages = front.filter((it) => it.kind === "cottage");
  const back = back0.map((m, i) => {
    const anchor = placedCottages[i % Math.max(1, placedCottages.length)];
    const ax = anchor === undefined ? CLUSTER_CX : anchor.x + anchor.w * (0.55 + rng.next() * 0.35);
    return { m, x: ax };
  });
  const left = x0;
  const right = x0 + total;
  return {
    water,
    horizon,
    y,
    front,
    back,
    ford: left - 34 - rng.next() * 10,
    washing: [right - 62 - rng.next() * 20, right - 20 - rng.next() * 10],
    punt: left + 10 + rng.next() * 30,
    boats: [left + 12 + rng.next() * 20, left + 56 + rng.next() * 30],
    nets: left - 32 - rng.next() * 8,
    jetty: Math.min(VIEW_X1 - 60, right - 8),
  };
}

const CLUMP_OF: Record<Treatment, "round" | "pine" | "palm" | null> = {
  fields: "round",
  forest: "round",
  pines: "pine",
  palms: "palm",
  strand: null,
  sands: "round",
  marsh: "round",
  scrub: null,
};

const speciesFor = (input: ProspectInput): "round" | "pine" | "palm" | null => CLUMP_OF[treatmentFor(input.foreground)];

export type HamletLayer = { readonly nodes: SvgNode[]; readonly serpentY: number | null };

export type HamletLayerArgs = { readonly layout: HamletLayout; readonly rng: Rng; readonly input: ProspectInput };

export function hamletLayer(e: Engraver, rng: Rng, input: ProspectInput, L: HamletLayout): HamletLayer {
  const y = L.y;
  const out: SvgNode[] = [];
  if (L.water === "sea") out.push(...shoreStrip(e, L.horizon, y + 5, rng));
  if (L.water === "river") {
    const y0 = y + 6;
    const y1 = y0 + RIVER_BAND;
    const ford = stones(e, L.ford, y0, y1, rng);
    out.push(
      ...waterEngraved(
        e,
        VIEW_X0,
        VIEW_X1,
        y0,
        y1,
        [...ford.gaps, { x0: L.punt - 12, x1: L.punt + 12, y0: y0, y1: y0 + 4 }],
        rng,
      ),
    );
    out.push(el("path", { d: `M${VIEW_X0} ${r1(y1)}H${VIEW_X1}`, fill: "none", ...stroke(e, 1.0) }));
    out.push(...ford.nodes, ...punt(e, L.punt, y0 + 1.2));
  }
  const sp = speciesFor(input);
  const cluster = L.front.map((it) => ({ x0: it.x, x1: it.x + it.w }));
  const lo = Math.min(...cluster.map((b) => b.x0));
  const hi = Math.max(...cluster.map((b) => b.x1));
  if (sp !== null) {
    out.push(...treeClump(e, lo - 6, y - 1, 3.6 + rng.next() * 0.8, rng, sp));
    out.push(...treeClump(e, hi + 4, y - 3, 3.2 + rng.next() * 0.8, rng, sp));
  }
  for (const b of L.back) out.push(cottage(e, b.m, b.x, y - BACK_RAISE, S_BACK));
  const hearths: Pt[] = L.back.map((b) => hearthTop(b.m, b.x, y - BACK_RAISE, S_BACK));
  const wellAt = L.front.find((it) => it.kind === "well");
  if (wellAt !== undefined) out.push(...green(e, wellAt.x + wellAt.w / 2, y + 5, wellAt.w * 0.9 + 18, 4.2, rng));
  for (const it of L.front) {
    if (it.kind === "cottage") {
      out.push(cottage(e, it.m, it.x + it.w / 2, y, S_FRONT));
      hearths.push(hearthTop(it.m, it.x + it.w / 2, y, S_FRONT));
    } else if (it.kind === "byre") out.push(byre(e, it.x, y, S_FRONT));
    else if (it.kind === "rick") out.push(rick(e, it.x, y, S_FRONT));
  }
  const lean = rng.next() < 0.5 ? -1.2 : 1.2;
  const lit = hearths.filter((_, i) => i % 2 === 0 || hearths.length <= 2).slice(0, 3);
  for (const h of lit) out.push(smoke(e, h, lean, rng));
  if (wellAt !== undefined) {
    const wx = wellAt.x + wellAt.w / 2;
    out.push(well(e, wx, y + 5.5, S_FRONT));
    out.push(goose(e, wx - 22, y + 8.5, false), goose(e, wx - 14, y + 9.5, false), goose(e, wx + 16, y + 8, true));
    out.push(figureNodes(e, { kind: "waterbearer", x: wx + 9, y: y + 6.5, h: 15, flip: true }, input.arms));
  }
  if (L.water === "river") {
    out.push(...washing(e, L.washing[0], L.washing[1], y + 4, rng));
    out.push(figureNodes(e, { kind: "waterbearer", x: L.washing[0] - 7, y: y + 5, h: 15, flip: false }, input.arms));
  }
  if (L.water === "sea") {
    out.push(...nets(e, L.nets, y + 3));
    out.push(boat(e, L.boats[0]!, y + 3.5, -6, 1.15), boat(e, L.boats[1]!, y + 4, 5, 1.05));
    out.push(...jetty(e, L.jetty, y + 4.5));
    out.push(figureNodes(e, { kind: "fisher", x: L.nets + 30, y: y + 4, h: 15, flip: true }, input.arms));
  }
  return { nodes: out, serpentY: L.water === "sea" ? y + 34 : null };
}

export function hamletGeometry(g: ProspectGeometry, input: ProspectInput, L: HamletLayout): ProspectGeometry {
  const base = { ...g, masses: [], walls: [] };
  if (L.water === "sea" && g.water !== null) {
    const y0 = L.y + 5 - LIFT;
    return {
      ...base,
      water: { kind: "sea", y0, y1: g.water.y1 },
      foreground: g.foreground
        .filter((f) => f.kind !== "beachedHulls" && f.kind !== "jetty" && f.kind !== "nets")
        .map((f) => (f.kind === "seaSerpent" ? { ...f, y: y0 + 24 } : f)),
    };
  }
  if (L.water === "river") {
    const rng = createRng(input.seed).fork(`prospect:${subjectStream(input.subject)}:e:hamlet-land`);
    const land = composeLandDressing(treatmentFor(input.foreground), input.kind, g.ground, rng, {
      built: true,
      frontRow: [],
    });
    return { ...base, water: null, foreground: [...land, ...g.foreground] };
  }
  return base;
}

export function hamletKeyEntries(L: HamletLayout): ReadonlyArray<PlateKeyEntry> {
  const at = (label: string, x: number, plateY: number): PlateKeyEntry => ({
    letter: "",
    label,
    x,
    y: plateY - LIFT,
    town: null,
  });
  if (L.water === "river") return [at("The Ford", L.ford + 13, L.y - 4)];
  if (L.water === "sea") return [at("The Jetty", L.jetty + 34, L.y + 1)];
  const w = L.front.find((it) => it.kind === "well");
  return w === undefined ? [] : [at("The Well", w.x + w.w / 2, L.y - 20)];
}

export function withHamletKey(
  today: ReadonlyArray<PlateKeyEntry>,
  extra: ReadonlyArray<PlateKeyEntry>,
): ReadonlyArray<PlateKeyEntry> {
  if (extra.length === 0) return today;
  const placed = today.filter((k) => k.x !== null);
  const plain = today.filter((k) => k.x === null);
  return [...placed, ...extra, ...plain].slice(0, MAX_ENTRIES).map((k, i) => ({ ...k, letter: String(i + 1) }));
}
