import { contrast } from "../e2e/suites/cluster/trail.ts";
import { lerp } from "../src/core/math.ts";
import { hexToRgb } from "../src/render/cvd.ts";
import { boxesOverlap, type Box } from "../src/render/geometry.ts";
import { layOut } from "../src/render/map-renderer.ts";
import { mixRgb, type Rgb } from "../src/render/paint/arithmetic.ts";
import { paint } from "../src/render/paint/paint.ts";
import { readSheet } from "../src/render/paint/reading.ts";
import { PICTURE_VIEW, pictureSource } from "../src/render/picture.ts";
import { STYLES } from "../src/render/style.ts";
import type { World } from "../src/world/types.ts";
import { all, FULL, sheetOf } from "./painted-dom.ts";

export type Spot = readonly [x: number, y: number];
/** `worst` is a word's least contrast with what lies round its letters, and `bare` the same with its edges left off. */
export type WordRead = {
  readonly words: string;
  readonly layer: string;
  readonly worst: number;
  readonly bare: number;
};

const num = (el: Element, name: string, otherwise = 0): number => Number(el.getAttribute(name) ?? otherwise);

/** Where a word's letters are, from its own attributes: a stand-in half an em to a letter, two units apart. */
export function spotsOf(doc: Document, word: Element): Spot[] {
  const fs = num(word, "font-size");
  const rises = [-0.1, 0.1, 0.3, 0.5, 0.7].map((share) => share * fs);
  const href = word.querySelector("textPath")?.getAttribute("href");
  if (href !== undefined && href !== null) {
    const d = doc.querySelector(`[id="${href.slice(1)}"]`)!.getAttribute("d")!;
    const [x0, y0, cx, cy, x1, y1] = d.match(/-?[\d.]+/g)!.map(Number) as [
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    return Array.from({ length: 200 }, (_, i) => i / 199).flatMap((t) => {
      const x = lerp(lerp(x0, cx, t), lerp(cx, x1, t), t);
      const y = lerp(lerp(y0, cy, t), lerp(cy, y1, t), t);
      return rises.map((up): Spot => [x, y - up]);
    });
  }
  const long = word.textContent.length * (fs * 0.5 + num(word, "letter-spacing"));
  const from = { start: 0, middle: -long / 2, end: -long }[word.getAttribute("text-anchor") ?? "start"]!;
  const [x, y] = [num(word, "x"), num(word, "y")];
  const turn = (Number(/rotate\((-?[\d.]+)/.exec(word.getAttribute("transform") ?? "")?.[1] ?? 0) * Math.PI) / 180;
  return Array.from({ length: Math.ceil(long / 2) + 1 }, (_, i) => from + Math.min(i * 2, long)).flatMap((along) =>
    rises.map((up): Spot => [
      x + along * Math.cos(turn) + up * Math.sin(turn),
      y + along * Math.sin(turn) - up * Math.cos(turn),
    ]),
  );
}

/** Every word of a painted sheet against the painter's own colours under it, one unit out from its letters, where an edge wider than two lies. A name that lies under a panel is left out: the panel hides it on every style. */
export function readWords(world: World): WordRead[] {
  const { ctx, labelled } = layOut(world, FULL);
  const picture = paint(readSheet(pictureSource(ctx, labelled.nameBoxes)), STYLES.painted.paint!.look, PICTURE_VIEW);
  const doc = sheetOf(world);
  const margin = hexToRgb(doc.querySelector("svg > rect")!.getAttribute("fill")!);
  const painted = ([x, y]: Spot): Rgb => {
    const [px, py] = [x, y].map((v) => Math.round(v * PICTURE_VIEW.scale)) as [number, number];
    if (px < 0 || py < 0 || px >= picture.w || py >= picture.h) return margin;
    return [0, 1, 2].map((channel) => picture.rgb[(py * picture.w + px) * 3 + channel]!) as unknown as Rgb;
  };
  const panels = ["scalebar", "cartouche", "legend"].flatMap((name) => {
    const rect = doc.querySelector(`#layer-${name} > rect`);
    if (rect === null) return [];
    const box: Box = { x: num(rect, "x"), y: num(rect, "y"), w: num(rect, "width"), h: num(rect, "height") };
    const ground = { colour: hexToRgb(rect.getAttribute("fill")!), strength: num(rect, "fill-opacity", 1) };
    return [{ layer: `layer-${name}`, box, ground }];
  });

  return all(doc, "text:not([aria-hidden])").flatMap((word) => {
    const layer = word.closest('[id^="layer-"]')!.id;
    const spots = spotsOf(doc, word);
    const own = panels.find((panel) => panel.layer === layer);
    if (own === undefined && spots.some(([x, y]) => panels.some(({ box }) => boxesOverlap({ x, y, w: 0, h: 0 }, box))))
      return [];
    const wide = word.previousElementSibling;
    const edges = [...(wide?.getAttribute("aria-hidden") === "true" ? [wide] : []), word].filter(
      (el) => num(el, "stroke-width") > 2,
    );
    const ink = hexToRgb(word.getAttribute("fill")!);
    const strength = num(word, "fill-opacity", 1) * num(word.closest("[opacity]") ?? word, "opacity", 1);
    const reads = spots.map((spot) => {
      const under = layer === "layer-frame" ? margin : painted(spot);
      const ground = own === undefined ? under : mixRgb(under, own.ground.colour, own.ground.strength);
      const edged = edges.reduce(
        (colour, el) => mixRgb(colour, hexToRgb(el.getAttribute("stroke")!), num(el, "stroke-opacity", 1)),
        ground,
      );
      const letter = mixRgb(ground, ink, strength);
      return [contrast(letter, edged), contrast(letter, ground)] as const;
    });
    return [
      {
        words: word.textContent,
        layer,
        worst: Math.min(...reads.map(([edged]) => edged)),
        bare: Math.min(...reads.map(([, bare]) => bare)),
      },
    ];
  });
}
