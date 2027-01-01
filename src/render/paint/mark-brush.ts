import { distanceToPolyline, insideRing } from "../../prospect/town-plan/geom.ts";
import { boxOf, type Pt } from "../geometry.ts";
import type { Rgb } from "./arithmetic.ts";
import { makeCanvas, type Canvas } from "./canvas.ts";
import type { Crown, PaintLook } from "./look.ts";
import { flagRamp, rampOf } from "./mark-colours.ts";
import type { Face, LoneTree, Material, Part } from "./mark-faces.ts";
import { layMarkGround, type Stand } from "./mark-ground.ts";
import { markParts } from "./mark-parts.ts";
import { fbm, type Noise } from "./noise.ts";
import { drawTree, rampTone } from "./tree.ts";

/** Samples across one dot of the picture, each way. */
const SAMPLES = 3;
/** Each sample's weight in the dot it is laid down in, by its distance from the dot's middle: a tent a little over a dot wide, so a wall's edge is as soft as a crag's and no softer. */
const TENT = [1, 1, 0.3];
const SOFT = 0.75;
const ROOFS: ReadonlyArray<Material> = ["tile", "brown", "slate", "thatch"];

type Sampled = { readonly o: number; readonly at: Pt };
type Samples = {
  readonly w: number;
  readonly h: number;
  readonly colours: Canvas;
  readonly covered: (o: number) => boolean;
  readonly cover: (o: number, colour: Rgb) => void;
  readonly clear: () => void;
  readonly within: (outline: ReadonlyArray<Pt>, grow: number, visit: (sample: Sampled) => void) => void;
};

const samplesOver = ({ raster }: Canvas, { foot, growth }: Stand): Samples => {
  const w = raster.w * SAMPLES;
  const h = raster.h * SAMPLES;
  const step = 1 / (raster.scale * SAMPLES * growth);
  const left = -foot.x / growth;
  const top = -foot.y / growth;
  const colours = makeCanvas({ ...raster, w, h });
  const held = new Uint8Array(w * h);
  return {
    w,
    h,
    colours,
    covered: (o) => held[o] === 1,
    cover(o, colour) {
      colours.set(o, colour);
      held[o] = 1;
    },
    clear: () => void held.fill(0),
    within(outline, grow, visit) {
      const box = boxOf(outline);
      const i0 = Math.max(0, Math.floor((box.x - grow - left) / step));
      const i1 = Math.min(w - 1, Math.ceil((box.x + box.w + grow - left) / step));
      const j0 = Math.max(0, Math.floor((box.y - grow - top) / step));
      const j1 = Math.min(h - 1, Math.ceil((box.y + box.h + grow - top) / step));
      for (let j = j0; j <= j1; j++)
        for (let i = i0; i <= i1; i++)
          visit({ o: i + j * w, at: { x: left + (i + 0.5) * step, y: top + (j + 0.5) * step } });
    },
  };
};

/** What stands behind falls a little into shade beside a nearer wall: that, and no line, parts one house from the next. */
const shadeBehind = ({ within, covered, colours }: Samples, { hull }: Part, dusk: Rgb): void =>
  within(hull, SOFT, ({ o, at }) => {
    if (!covered(o)) return;
    const d = insideRing(at, hull) ? 0 : distanceToPolyline(at, hull, true);
    if (d < SOFT) colours.lay(o, dusk, 0.42 * (1 - d / SOFT));
  });

type Hand = {
  readonly n: Noise;
  readonly seed: number;
  readonly wobble: number;
  readonly grain: number;
  readonly keen: number;
};

/** The smaller a place, the further apart its light and shade are set, or they would melt together. */
const handFor = (n: Noise, { growth, seed }: Stand, scale: number): Hand => ({
  n,
  seed,
  wobble: 0.1 / Math.sqrt(growth),
  grain: Math.min(2.2, 0.36 * scale * growth),
  keen: 1 + 0.45 / growth,
});

/** Slate, tile and straw are laid in strokes down the roof; stone and plaster are dabbed. */
const toneAt = (face: Face, tone: number, id: number, { n, seed, grain, keen }: Hand): ((at: Pt) => number) => {
  if (face.even) return () => face.light;
  const { run, light, outline, material } = face;
  const { y: top, h } = boxOf(outline);
  const tall = Math.max(0.2, h);
  const roof = ROOFS.includes(material);
  const base = 0.5 + (light - 0.5) * keen + tone;
  return ({ x, y }) => {
    const down = (y - top) / tall;
    const along = x * run.x + y * run.y;
    const across = x * run.y - y * run.x;
    const stroke = roof
      ? fbm(n, across * grain + seed * 3 + id * 5.1, along * grain * 0.38 + id, 2)
      : 1.25 * fbm(n, across * grain * 0.5 + seed * 3 + id * 5.1, along * grain * 0.62 + id, 2);
    return base + 0.15 * stroke + (roof ? 0.1 - 0.2 * down : 0.08 - 0.12 * (1 - down));
  };
};

const layFace = (samples: Samples, face: Face, ramp: Crown, tone: number, id: number, hand: Hand): void => {
  const { n, seed, wobble } = hand;
  const lit = toneAt(face, tone, id, hand);
  samples.within(face.outline, 0.3, ({ o, at }) => {
    const x = at.x + wobble * n(at.x * 1.4 + seed + id, at.y * 1.4);
    const y = at.y + wobble * n(at.x * 1.4 + 31.7, at.y * 1.4 + seed + id);
    if (!insideRing({ x, y }, face.outline)) return;
    samples.cover(o, rampTone(ramp, lit(at), 0));
  });
};

const REACH = TENT.length - 1;
const TENT_SUM = TENT.reduce((sum, q, i) => sum + (i === 0 ? q : 2 * q), 0);

const layDot = (canvas: Canvas, { w, h, colours, covered }: Samples, px: number, py: number): void => {
  const ci = px * SAMPLES + 1;
  const cj = py * SAMPLES + 1;
  let red = 0;
  let green = 0;
  let blue = 0;
  let sum = 0;
  for (let j = Math.max(0, cj - REACH); j <= Math.min(h - 1, cj + REACH); j++) {
    for (let i = Math.max(0, ci - REACH); i <= Math.min(w - 1, ci + REACH); i++) {
      if (!covered(i + j * w)) continue;
      const q = TENT[Math.abs(i - ci)]! * TENT[Math.abs(j - cj)]!;
      const [r, g, b] = colours.at(i + j * w);
      red += r * q;
      green += g * q;
      blue += b * q;
      sum += q;
    }
  }
  if (sum > 0) canvas.lay(px + py * canvas.raster.w, [red / sum, green / sum, blue / sum], sum / (TENT_SUM * TENT_SUM));
};

const layDown = (canvas: Canvas, samples: Samples): void => {
  const { w, h } = canvas.raster;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) layDot(canvas, samples, px, py);
  samples.clear();
};

/** One place, painted: worked at SAMPLES samples a dot, then laid down softened, so that no edge is harder than the painter's own. */
export const paintMark = (canvas: Canvas, look: PaintLook, n: Noise, stand: Stand, tint: Rgb | null): void => {
  const { kind, foot, growth, seed } = stand;
  layMarkGround(canvas, look, n, stand);
  const samples = samplesOver(canvas, stand);
  const hand = handFor(n, stand, canvas.raster.scale);
  const flag = tint === null ? rampOf("dark", look) : flagRamp(tint);
  const plant = ({ x, y, r }: LoneTree, id: number): void => {
    layDown(canvas, samples);
    drawTree(canvas, look, n, {
      kind: "tree",
      x: foot.x + x * growth,
      y: foot.y + y * growth,
      r: r * growth,
      form: "round",
      tone: -0.12 + 0.05 * ((id % 3) - 1),
      seed: seed + id * 7.3,
    });
  };
  markParts(kind, growth).forEach((part, id) => {
    if (part.tree !== null) {
      plant(part.tree, id);
      return;
    }
    shadeBehind(samples, part, look.dusk);
    for (const face of part.faces) {
      const ramp = face.material === "realm" ? flag : rampOf(face.material, look);
      layFace(samples, face, ramp, part.tone, id, hand);
    }
  });
  layDown(canvas, samples);
};
