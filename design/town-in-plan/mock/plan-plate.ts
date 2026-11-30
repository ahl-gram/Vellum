// Issue #1492 round: the plan plate, the picture of plan-dress.ts under the built furniture of the rise view and the bird's-eye (src/prospect/dress/furniture.ts, the plate face, `plateSheet` and its small-size rule), as `engraveC` in src/prospect/dress/compose-c.ts assembles the bird's-eye.
import { el, renderSvg, type SvgNode } from "../../../src/render/svg.ts";
import type { MapStyle } from "../../../src/render/style.ts";
import type { World } from "../../../src/world/types.ts";
import { createRng } from "../../../src/core/rng.ts";
import { clamp } from "../../../src/core/math.ts";
import { VIEW_X0, VIEW_X1 } from "../../../src/prospect/geometry.ts";
import { VIEW_BOTTOM, VIEW_TOP } from "../../../src/prospect/birdseye/window.ts";
import { buildProspectInput } from "../../../src/prospect/input.ts";
import { eraFor, plateCaption, type PlateCaption, type PlateEra } from "../../../src/prospect/caption.ts";
import { composeProspect } from "../../../src/prospect/compose.ts";
import { plateSurroundings } from "../../../src/prospect/surroundings.ts";
import type { PlateKeyEntry } from "../../../src/prospect/key.ts";
import { createLettering, runBox, type Lettering, type RunSpec } from "../../../src/prospect/letter/letter.ts";
import { SEA_NAME_RUN } from "../../../src/prospect/birdseye/names.ts";
import { engraver, type Engraver } from "../../../src/prospect/dress/burin.ts";
import type { Box } from "../../../src/prospect/birdseye/types.ts";
import { banderole, cardinalWords, chartRoundel, footerLine, frameNodes, keyPanel, keyTags, tagSpec, titleCartouche, wreathedArms, type Cardinals, type Tag } from "../../../src/prospect/dress/furniture.ts";
import { bandText, boxesOf, cardinalsFor, furnitureGroup, plateSheet } from "../../../src/prospect/dress/plate-sheet.ts";
import { composePlan, type PlanGeometry } from "./plan-compose.ts";
import { planPicture, type Direction } from "./plan-dress.ts";

// Mine: north is up, so the built cardinal words take fixed words, set where the prospect's stand: west and east at the top corners, north at the top's middle, south at the foot.
const NORTH_UP: Cardinals = { far: "Septentrio", near: "Meridies", left: "Occidens", right: "Oriens" };

export type Corner = "bottom-right" | "bottom-left" | "top-right" | "top-left";
export type EngravedPlan = {
  readonly svg: string;
  readonly houseBytes: number;
  readonly era: PlateEra;
  readonly caption: PlateCaption;
  readonly key: ReadonlyArray<PlateKeyEntry>;
  readonly geometry: PlanGeometry;
  readonly corner: Corner | null;
  readonly keyCrowd: number;
  readonly bottomRightCrowd: number;
  readonly seaNamed: boolean;
  readonly seaBox: Box | null;
  readonly keyBox: Box | null;
  readonly tags: ReadonlyArray<SeatedTag>;
  readonly seaDropped: boolean;
};
export type KeyRule = "drawn" | "sea-first";
export type PlanOptions = {
  readonly widthPx?: number;
  readonly houses?: boolean;
  readonly corner?: Corner;
  readonly turned?: boolean;
  readonly keyRule?: KeyRule;
  readonly tagRule?: "seated" | "north-east";
};
export type SeatedTag = Tag & { readonly box: Box };

const apart = (a: Box, b: Box): boolean => a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0;
const pad = (b: Box, by: number): Box => ({ x0: b.x0 - by, x1: b.x1 + by, y0: b.y0 - by, y1: b.y1 + by });

const ORDER: ReadonlyArray<Corner> = ["bottom-right", "bottom-left", "top-right", "top-left"];

function cornerSeats(e: Engraver, g: PlanGeometry) {
  const probe = keyPanel(e, createLettering("probe"), g.key, VIEW_BOTTOM + 4, VIEW_X1).boxes[0]!;
  const sideGap = VIEW_X1 - probe.x1;
  const footGap = VIEW_BOTTOM - probe.y1;
  const seats: Record<Corner, { bottom: number; right: number }> = {
    "bottom-right": { bottom: VIEW_BOTTOM + 4, right: VIEW_X1 },
    "bottom-left": { bottom: VIEW_BOTTOM + 4, right: VIEW_X1 + VIEW_X0 + sideGap - probe.x0 },
    "top-right": { bottom: VIEW_BOTTOM + 4 + VIEW_TOP + footGap - probe.y0, right: VIEW_X1 },
    "top-left": { bottom: VIEW_BOTTOM + 4 + VIEW_TOP + footGap - probe.y0, right: VIEW_X1 + VIEW_X0 + sideGap - probe.x0 },
  };
  const boxAt = (c: Corner): Box => {
    const dx = seats[c].right - VIEW_X1;
    const dy = seats[c].bottom - (VIEW_BOTTOM + 4);
    return pad({ x0: probe.x0 + dx, x1: probe.x1 + dx, y0: probe.y0 + dy, y1: probe.y1 + dy }, 4);
  };
  return { seats, boxAt };
}

// Mine: the key panel takes the corner of the view with the fewest of the plan's marks under it, the bird's-eye's corner first on a tie (the Issue #793 round's plan view chose its corner the same way).
function keySeat(e: Engraver, g: PlanGeometry, force: Corner | undefined) {
  if (g.key.length === 0) return { corner: null, crowd: 0, br: 0, at: { bottom: VIEW_BOTTOM + 4, right: VIEW_X1 } };
  const { seats, boxAt } = cornerSeats(e, g);
  const marks = [...(g.town?.marksForSeat ?? []), ...g.ships.map((s) => ({ x: s.x, y: s.y })), ...g.neighbours.map((n) => ({ x: n.x, y: n.y }))];
  const crowd = (c: Corner): number => {
    const b = boxAt(c);
    return marks.filter((m) => m.x > b.x0 && m.x < b.x1 && m.y > b.y0 && m.y < b.y1).length;
  };
  const corner = force ?? ORDER.reduce((a, b) => (crowd(b) < crowd(a) ? b : a));
  return { corner, crowd: crowd(corner), br: crowd("bottom-right"), at: seats[corner] };
}

const inside = (p: { x: number; y: number }, b: Box): boolean => p.x > b.x0 && p.x < b.x1 && p.y > b.y0 && p.y < b.y1;

// Mine, the redraw's rule: the sea's name and the neighbours' names are seated first, clear of the key as it would stand at the bird's-eye's corner, so they stand alike wherever the key goes; the key then takes the corner covering the fewest houses and key numbers, then the fewest towers, gates, landmarks, ships and neighbours' marks, never the sea's name or a neighbour's name, the bird's-eye's corner first on a tie.
function visibleSeat(e: Engraver, g: PlanGeometry, tags: ReadonlyArray<SeatedTag>, names: ReadonlyArray<Box>, sea: Box | null, force: Corner | undefined) {
  if (g.key.length === 0) return { corner: null, crowd: 0, br: 0, at: { bottom: VIEW_BOTTOM + 4, right: VIEW_X1 }, covers: false };
  const { seats, boxAt } = cornerSeats(e, g);
  const t = g.town;
  const points = [...(t?.wall?.towers ?? []), ...(t?.wall?.gates ?? []), ...(t?.marks ?? []).map((m) => m.at), ...g.ships, ...g.neighbours];
  const panel = (c: Corner): Box => pad(boxAt(c), -4);
  const crowd = (c: Corner): number => {
    const b = panel(c);
    const first = (t?.houses ?? []).filter((q) => q.some((p) => inside(p, b))).length + tags.filter((x) => !apart(x.box, b)).length;
    return first * 1000 + points.filter((p) => inside(p, b)).length + names.filter((n) => !apart(n, b)).length;
  };
  const free = (c: Corner): boolean => (sea === null || apart(pad(sea, 2), panel(c))) && names.every((n) => apart(n, panel(c)));
  const open = ORDER.filter(free);
  const corner = force ?? (open.length === 0 ? ORDER : open).reduce((a, b) => (crowd(b) < crowd(a) ? b : a));
  return { corner, crowd: crowd(corner), br: crowd("bottom-right"), at: seats[corner], covers: !free(corner) };
}

const TAG_HALO = 1.2;
// Mine: a key number takes the first of eight seats about its landmark whose haloed box clears every number seated before it, in key order: north-east (where every number stood before), north-west, south-east, south-west, east, west, north, south; where none clears it keeps the north-east. Offsets are from the north-east seat, 5 units right of the landmark and its baseline 5 above.
const TAG_SEATS: ReadonlyArray<readonly [number, number]> = [[0, 0], [-10, 0], [0, 15], [-10, 15], [3, 7], [-13, 7], [-5, -4], [-5, 18]];

export function seatTags(e: Engraver, entries: ReadonlyArray<PlateKeyEntry>, rule: "seated" | "north-east"): SeatedTag[] {
  const out: SeatedTag[] = [];
  for (const k of entries) {
    if (k.x === null || k.y === null) continue;
    const at = (dx: number, dy: number): SeatedTag => {
      const t = { n: k.letter, x: clamp(k.x! + dx, VIEW_X0 + 8, VIEW_X1 - 8), y: clamp(k.y! + dy, VIEW_TOP + 10, VIEW_BOTTOM - 4) };
      const r = runBox(tagSpec(e, t));
      return { ...t, box: pad({ x0: r.x0, x1: r.x1, y0: r.top, y1: r.bottom }, TAG_HALO) };
    };
    const seats = rule === "north-east" ? [at(0, 0)] : TAG_SEATS.map(([dx, dy]) => at(dx, dy));
    out.push(seats.find((c) => out.every((o) => apart(c.box, o.box))) ?? seats[0]!);
  }
  return out;
}

export function tagsClash(tags: ReadonlyArray<SeatedTag>): number {
  let n = 0;
  for (let i = 0; i < tags.length; i++) for (let j = i + 1; j < tags.length; j++) if (!apart(tags[i]!.box, tags[j]!.box)) n++;
  return n;
}

function seaNameAt(e: Engraver, letters: Lettering, g: PlanGeometry, avoid: ReadonlyArray<Box>) {
  if (g.seaName === null) return null;
  const text = g.seaName.toUpperCase();
  const spec = (x: number, y: number): RunSpec => ({ text, x, y, ...SEA_NAME_RUN, fill: e.ink, opacity: 0.8 });
  const { sea } = g;
  const open = (b: Box, m: number): boolean => {
    const i0 = Math.floor((b.x0 - m - sea.x0) / sea.step);
    const i1 = Math.floor((b.x1 + m - sea.x0) / sea.step);
    const j0 = Math.floor((b.y0 - m - sea.y0) / sea.step);
    const j1 = Math.floor((b.y1 + m - sea.y0) / sea.step);
    if (b.x0 < VIEW_X0 + 6 || b.x1 > VIEW_X1 - 6 || b.y0 < VIEW_TOP + 4 || b.y1 > VIEW_BOTTOM - 4) return false;
    if (i0 < 0 || j0 < 0 || i1 >= sea.cols || j1 >= sea.rows) return false;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (sea.sea[j * sea.cols + i] !== "1") return false;
    return true;
  };
  let best: { x: number; y: number; m: number } | null = null;
  for (const m of [12, 8, 4, 0]) {
    for (let y = VIEW_TOP + 14; y < VIEW_BOTTOM - 4 && best === null; y += 3) {
      for (let x = VIEW_X0 + 40; x < VIEW_X1 - 40; x += 3) {
        const r = runBox(spec(x, y));
        const box = { x0: r.x0, x1: r.x1, y0: r.top, y1: r.bottom };
        if (!open(box, m) || !avoid.every((a) => apart(pad(box, 2), a))) continue;
        best = { x, y, m };
        break;
      }
    }
    if (best !== null) break;
  }
  if (best === null) return null;
  const r = runBox(spec(best.x, best.y));
  return { node: letters.run(spec(best.x, best.y)), box: { x0: r.x0, x1: r.x1, y0: r.top, y1: r.bottom } };
}

// Mine: a neighbour's name stands above its marks, or under them where a key number stands above, or is left off.
function neighbourNames(e: Engraver, letters: Lettering, g: PlanGeometry, taken: ReadonlyArray<Box>) {
  const nodes: SvgNode[] = [];
  const boxes: Box[] = [];
  for (const n of g.neighbours) {
    boxes.push({ x0: n.x - 0.4 * g.k, x1: n.x + 0.4 * g.k, y0: n.y - 0.4 * g.k, y1: n.y + 0.4 * g.k });
    for (const y of [n.y - 0.45 * g.k, n.y + 0.45 * g.k + 5]) {
      const spec: RunSpec = { text: n.name, x: n.x, y, size: 6.2, italic: true, anchor: "middle", fill: e.ink, halo: { color: e.paper, width: 1.8 } };
      const r = runBox(spec);
      const box = pad({ x0: r.x0, x1: r.x1, y0: r.top, y1: r.bottom }, 1);
      if (!taken.every((t) => apart(box, t)) || box.x0 < VIEW_X0 || box.x1 > VIEW_X1) continue;
      boxes.push(box);
      nodes.push(letters.run(spec));
      break;
    }
  }
  return { nodes, boxes };
}

export function engravePlan(world: World, index: number, style: MapStyle, year: number, d: Direction, opts: PlanOptions = {}): EngravedPlan {
  const input = buildProspectInput(world, index);
  const surroundings = plateSurroundings(world, index, year);
  const era = eraFor(input, year);
  const rise = era === "before-founding" ? composeProspect(input, { era }) : composeProspect(era === "ruined" ? input : { ...input, ruined: false });
  const caption = plateCaption(input, rise, era, year, surroundings.seaName);
  const g = composePlan(world, input, year, surroundings, opts.turned === true);
  const e = engraver(style);
  const suffix = `plan-${d}-${style.name}-${input.seed}-${index}`;
  const letters = createLettering(suffix);
  const fork = (name: string) => createRng(input.seed).fork(`prospect:${index}:plan:${name}`);
  const standing = era !== "before-founding";
  const tags = seatTags(e, g.key, opts.tagRule ?? "seated");
  const tagBoxes = tags.map((t) => pad(t.box, -TAG_HALO));
  const ships = g.ships.map((s) => ({ x0: s.x - s.len, x1: s.x + s.len, y0: s.y - s.len, y1: s.y + s.len }));
  const townMarks = (g.town?.marksForSeat ?? []).map((m) => ({ x0: m.x - 3, x1: m.x + 3, y0: m.y - 3, y1: m.y + 3 }));
  const cartouche = [titleCartouche(e, letters, input.name, 44), banderole(e, letters, bandText(caption, era, input.founded), 70)];
  const medals = [...(standing && surroundings.realmProclaimed && input.arms !== null ? [wreathedArms(e, input.arms, suffix)] : []), chartRoundel(e, letters, input.seed, year)];
  const marginOf = () => [cardinalWords(e, letters, opts.turned === true ? cardinalsFor(input.view) : NORTH_UP), footerLine(e, letters, caption.yearLine, input.seed)];
  let margin: ReturnType<typeof marginOf>;
  let seat: { corner: Corner | null; crowd: number; br: number; at: { bottom: number; right: number } };
  let key: ReturnType<typeof keyPanel>[];
  let names: ReturnType<typeof neighbourNames>;
  let sea: ReturnType<typeof seaNameAt>;
  let seaDropped = false;
  if (opts.keyRule === "sea-first") {
    const held = g.key.length === 0 ? [] : [keyPanel(e, createLettering("probe"), g.key, VIEW_BOTTOM + 4, VIEW_X1), keyTags(e, createLettering("probe"), tags)];
    names = neighbourNames(e, letters, g, [...tagBoxes, ...boxesOf(held.slice(0, 1))]);
    sea = seaNameAt(e, letters, g, [...townMarks, ...ships, ...names.boxes, ...boxesOf(held)]);
    const v = visibleSeat(e, g, tags, names.boxes, sea === null ? null : sea.box, opts.corner);
    seat = v;
    seaDropped = v.covers;
    key = [keyPanel(e, letters, g.key, seat.at.bottom, seat.at.right), keyTags(e, letters, tags)];
    margin = marginOf();
  } else {
    seat = keySeat(e, g, opts.corner);
    key = [keyPanel(e, letters, g.key, seat.at.bottom, seat.at.right), keyTags(e, letters, tags)];
    margin = marginOf();
    names = neighbourNames(e, letters, g, [...tagBoxes, ...boxesOf([key[0]!])]);
    sea = seaNameAt(e, letters, g, [...townMarks, ...ships, ...names.boxes, ...boxesOf(key)]);
  }
  const picture = planPicture(e, g, d, fork);
  const houses = opts.houses === false ? [] : picture.houses;
  const furniture = [
    el("g", { class: `pt-${suffix}` }, [...names.nodes, ...(sea === null ? [] : [sea.node])]),
    furnitureGroup(`pc-${suffix}`, cartouche),
    furnitureGroup(`pd-${suffix}`, medals),
    furnitureGroup(`pk-${suffix}`, key),
    furnitureGroup(`pm-${suffix}`, margin),
    ...frameNodes(e),
  ];
  const node = plateSheet({
    suffix,
    ...(opts.widthPx === undefined ? {} : { widthPx: opts.widthPx }),
    label: `The plan of ${input.name}, chart ${input.seed}`,
    e,
    letters,
    grain: (input.seed * 31 + index * 7) % 9973,
    picture: [...picture.before, ...houses, ...picture.after],
    furniture,
  });
  return {
    svg: renderSvg(node),
    houseBytes: houses.reduce((n, h) => n + renderSvg(h).length, 0),
    era,
    caption,
    key: g.key,
    geometry: g,
    corner: seat.corner,
    keyCrowd: seat.crowd,
    bottomRightCrowd: seat.br,
    seaNamed: sea !== null,
    seaBox: sea === null ? null : sea.box,
    keyBox: g.key.length === 0 ? null : (boxesOf([key[0]!])[0] ?? null),
    tags,
    seaDropped,
  };
}
