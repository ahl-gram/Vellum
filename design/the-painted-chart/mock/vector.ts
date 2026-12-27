// Issue #1611 spike. The arm of vectors and filters alone: no pixel is painted, every mark is a path, a gradient or an SVG filter the browser runs.
import { BIOMES } from "../../../src/climate/biomes.ts";
import { boxBlur } from "../../../src/core/box-blur.ts";
import { createField, minMax } from "../../../src/core/grid.ts";
import { el, pathFrom, type SvgNode } from "../../../src/render/svg.ts";
import { chaikinSmooth, filledIsoRings } from "../../../src/terrain/contours.ts";
import type { Rgb } from "./exact.ts";
import type { SheetPlan } from "./sheet.ts";
import type { Stamp } from "./stamps.ts";

const css = (c: Rgb): string => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const r1 = (v: number): string => String(Math.round(v * 10) / 10);

export function vectorDefs(plan: SheetPlan, filters: boolean): SvgNode[] {
  const { look } = plan;
  const { rock, snow, wood } = look;
  const poly = (d: string, fill: string, extra: Record<string, string | number> = {}): SvgNode => el("path", { d, fill, ...extra });
  const defs: SvgNode[] = [
    el("clipPath", { id: "land-clip" }, [el("use", { href: "#coast-line", "clip-rule": "evenodd" })]),
    ...[0, 1, 2, 3].flatMap((i) => {
      const lean = [-0.12, 0.06, -0.02, 0.14][i]!, zig = [0.2, 0.32, 0.12, 0.26][i]!;
      const crest = `L${lean + zig} -0.62L${lean + zig * 0.35} -0.44L${lean + zig * 1.25} -0.18L${zig} 0`;
      const body = [
        poly(`M-1 0L-0.62 -0.3L-0.3 -0.7L${lean} -1${crest}Z`, css(rock.lit)),
        poly(`M1 0L0.66 -0.34L0.36 -0.66L${lean} -1${crest}Z`, css(rock.shade)),
        poly(`M-0.5 -0.1L-0.18 -0.6L${lean} -1L-0.05 -0.4Z`, css(rock.mid), { "fill-opacity": 0.7 }),
      ];
      const cap = [
        poly(`M-0.42 -0.56L-0.3 -0.7L${lean} -1L${lean + zig} -0.62L${lean + zig * 0.35} -0.44L${lean - 0.02} -0.56L-0.12 -0.4L-0.24 -0.58L-0.34 -0.46Z`, css(snow.lit)),
        poly(`M${lean} -1L${lean + zig} -0.62L${lean + zig * 0.35} -0.44L0.24 -0.5L0.3 -0.38L0.42 -0.6L0.36 -0.66Z`, css(snow.shade)),
      ];
      const edge = poly(`M-1 0L-0.62 -0.3L-0.3 -0.7L${lean} -1L0.36 -0.66L0.66 -0.34L1 0`, "none", { stroke: css(rock.ink), "stroke-width": 0.05, "stroke-linejoin": "round" });
      return [el("g", { id: `pk${i}` }, [...body, edge]), el("g", { id: `ps${i}` }, [...body, ...cap, edge])];
    }),
    el("g", { id: "hl" }, [poly("M-1 0Q-0.5 -0.9 0 -0.9Q0.6 -0.85 1 0Z", css(look.ground[BIOMES.steppe]!.base)), poly("M0.1 -0.9Q0.6 -0.85 1 0L0.3 0Q0.5 -0.5 0.1 -0.9Z", css(look.dusk), { "fill-opacity": 0.42 }), poly("M-1 0Q-0.5 -0.9 0 -0.9Q0.6 -0.85 1 0", "none", { stroke: css(rock.ink), "stroke-width": 0.09, "stroke-opacity": 0.6 })]),
    ...(["round", "palm"] as const).map((f) => el("g", { id: `t${f[0]}` }, [el("ellipse", { cx: 0.5, cy: 0, rx: 1.2, ry: 0.55, fill: css(wood.under), "fill-opacity": 0.55 }), el("circle", { cx: 0, cy: -0.85, r: 1, fill: css(wood[f].dark) }), el("circle", { cx: -0.18, cy: -1, r: 0.76, fill: css(wood[f].mid) }), el("circle", { cx: -0.38, cy: -1.22, r: 0.36, fill: css(wood[f].lit) })])),
    el("g", { id: "ti" }, [el("ellipse", { cx: 0.5, cy: 0, rx: 1.1, ry: 0.45, fill: css(wood.under), "fill-opacity": 0.55 }), poly("M-0.95 0L0 -2.6L0.95 0Z", css(wood.pine.dark)), poly("M-0.95 0L0 -2.6L0.1 0Z", css(wood.pine.mid)), poly("M-0.6 -0.9L0 -2.6L-0.1 -1Z", css(wood.pine.lit))]),
  ];
  if (!filters) return defs;
  return [
    ...defs,
    el("filter", { id: "soft-sea", filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 1500, height: 1158 }, [el("feGaussianBlur", { stdDeviation: 9 })]),
    el("filter", { id: "soft-land", filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 1500, height: 1158 }, [el("feGaussianBlur", { stdDeviation: 6 })]),
    el("filter", { id: "soft-relief", filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 1500, height: 1158 }, [el("feGaussianBlur", { stdDeviation: 1.6 })]),
    el("filter", { id: "mottle-sea", x: 0, y: 0, width: "100%", height: "100%" }, [
      el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.007 0.012", numOctaves: 4, seed: plan.world.recipe.seed }),
      el("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.02  0 0 0 0 0.12  0 0 0 0 0.24  2.4 0 0 0 -0.95" }),
    ]),
    el("filter", { id: "mottle-land", x: 0, y: 0, width: "100%", height: "100%" }, [
      el("feTurbulence", { type: "fractalNoise", baseFrequency: 0.028, numOctaves: 4, seed: plan.world.recipe.seed + 1 }),
      el("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.18  0 0 0 0 0.2  0 0 0 0 0.06  0 2.6 0 0 -1.05" }),
    ]),
    el("radialGradient", { id: "edge-dark", cx: "50%", cy: "50%", r: "72%" }, [el("stop", { offset: "62%", "stop-color": css(look.vignette), "stop-opacity": 0 }), el("stop", { offset: "100%", "stop-color": css(look.vignette), "stop-opacity": look.vignetteK })]),
  ];
}

/** Everything below the names, back to front. */
export function vectorGround(plan: SheetPlan, stamps: ReadonlyArray<Stamp>, filters: boolean): SvgNode[] {
  const { world, proj, look } = plan;
  const { w, h } = world.elev;
  const fx = (id: string): Record<string, string> => (filters ? { filter: `url(#${id})` } : {});
  const project = (rings: ReadonlyArray<ReadonlyArray<readonly [number, number]>>): string => rings.map((r) => pathFrom(r.map(([x, y]) => [proj.px(x), proj.py(y)] as const), true)).join("");
  const plot = { x: proj.margin, y: proj.margin, width: proj.widthPx - 2 * proj.margin, height: proj.heightPx - 2 * proj.margin };

  const deepest = look.sea[look.sea.length - 2]![1];
  const halo = [...look.sea].slice(1, -2).reverse().map(([d, c]) => el("use", { href: "#coast-line", fill: css(c), stroke: css(c), "stroke-width": r1(d * 2), "stroke-linejoin": "round" }));

  const present = [...new Set(world.biomes)].filter((b) => b !== BIOMES.ocean).sort((a, b) => a - b);
  const count = new Map(present.map((b) => [b, world.biomes.reduce((n, v) => n + (v === b ? 1 : 0), 0)]));
  const commonest = present.reduce((a, b) => (count.get(b)! > count.get(a)! ? b : a));
  const patches = present.filter((b) => b !== commonest && count.get(b)! > 20).map((b) => {
    const field = boxBlur(createField(w, h, (x, y) => (world.biomes[x + y * w] === b ? 1 : 0)), 2);
    return el("path", { d: project(filledIsoRings(field, 0.42, (p) => chaikinSmooth(p, true, 1))), fill: css(look.ground[b]!.base), "fill-rule": "evenodd" });
  });

  const span = minMax(world.elev).max - world.seaLevel;
  const rel = boxBlur(createField(w, h, (x, y) => (world.elev.data[x + y * w]! - world.seaLevel) / span), 1);
  const relief: SvgNode[] = [];
  for (let level = 0.08; level < 0.92; level += 0.075) {
    const d = project(filledIsoRings(rel, level, (p) => chaikinSmooth(p, true, 1)));
    if (d === "") continue;
    relief.push(
      el("path", { d, transform: "translate(2.4 2.6)", fill: css(look.dusk), "fill-opacity": 0.24, "fill-rule": "evenodd" }),
      el("path", { d, transform: "translate(-1.6 -1.8)", fill: css(look.sun), "fill-opacity": 0.16, "fill-rule": "evenodd" }),
    );
  }

  const river = world.rivers.map((r) => {
    const pts = chaikinSmooth(r.points.map((p) => [proj.px(p.x), proj.py(p.y)] as const), false, 2);
    const wide = Math.min(5.4, Math.max(1.6, 0.9 + Math.sqrt(Math.max(...r.points.map((p) => p.acc))) * 0.06)) * (proj.scale / 4.3);
    const d = pathFrom(pts, false);
    return [d, wide] as const;
  });
  const water = [
    ...river.map(([d, wide]) => el("path", { d, fill: "none", stroke: css(look.bank), "stroke-width": r1(wide + 1.6), "stroke-opacity": 0.6, "stroke-linecap": "round" })),
    ...river.map(([d, wide]) => el("path", { d, fill: "none", stroke: css(look.river), "stroke-width": r1(wide), "stroke-linecap": "round" })),
  ];

  const stood = stamps.map((s) => {
    if (s.kind === "tree") return el("use", { href: `#t${s.form === "pine" ? "i" : s.form[0]}`, transform: `translate(${r1(s.x)} ${r1(s.y)})scale(${r1(s.r)})` });
    if (s.kind === "hill") return el("use", { href: "#hl", transform: `translate(${r1(s.x)} ${r1(s.y)})scale(${r1(s.hw)} ${r1(s.hh)})` });
    return el("use", { href: `#p${s.snow < 0.72 ? "s" : "k"}${Math.floor(s.seed) % 4}`, transform: `translate(${r1(s.x)} ${r1(s.y)})scale(${r1(s.hw)} ${r1(s.hh)})` });
  });

  return [
    el("rect", { x: 0, y: 0, width: proj.widthPx, height: proj.heightPx, fill: css(look.mat) }),
    el("g", { "clip-path": "url(#map-clip)" }, [
      el("rect", { ...plot, fill: css(deepest) }),
      el("g", { ...fx("soft-sea") }, halo),
      ...(filters ? [el("rect", { ...plot, filter: "url(#mottle-sea)", opacity: 0.5 })] : []),
      el("g", { "clip-path": "url(#land-clip)" }, [
        el("rect", { ...plot, fill: css(look.ground[commonest]!.base) }),
        el("g", { ...fx("soft-land") }, patches),
        el("g", { ...fx("soft-relief") }, relief),
        ...(filters ? [el("rect", { ...plot, filter: "url(#mottle-land)", opacity: 0.42 })] : []),
        ...water,
      ]),
      el("g", {}, stood),
      ...(filters ? [el("rect", { ...plot, fill: "url(#edge-dark)" })] : []),
    ]),
    ...plan.panels.map((b) => el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, fill: css(look.panel.fair) })),
  ];
}
