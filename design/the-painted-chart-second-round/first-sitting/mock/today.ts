// Issue #1616. Today's own sheets, for the controls: renderMap as the site calls it, and one stand-in, today's antique with this round's marks inked in its two colours.
import { renderMap } from "../../../src/render/map-renderer.ts";
import { renderSvg } from "../../../src/render/svg.ts";
import { STYLES, type StyleName } from "../../../src/render/style.ts";
import type { ThemeName } from "../../../src/render/layers/field.ts";
import { createProjection, marginFor } from "../../../src/render/transform.ts";
import type { World } from "../../../src/world/types.ts";
import { inked, MARK_BOX, markDefs, markUse, type Kind, type MarkInk } from "./marks.ts";
import { closeUp, type Place } from "./worlds.ts";

export const today = (world: World, style: StyleName = "antique", opts: { legend?: boolean; theme?: ThemeName } = {}): string => renderMap(world, { style, ...opts });
export function todayClose(place: Place, legend = false): string {
  const { world, recipe } = closeUp(place);
  return renderMap(world, { style: "antique", regionRecipe: recipe, legend });
}

/** Each dress's ink and paper from its own tokens, and one shade between them that is mine. */
export const DRESS_INK: Readonly<Record<StyleName, MarkInk>> = {
  antique: { ...inked(STYLES.antique.ink, STYLES.antique.paper, "#bba888"), id: "antique" },
  ink: { ...inked(STYLES.ink.ink, STYLES.ink.paper, "#c9c2b2"), id: "ink" },
  topographic: { ...inked(STYLES.topographic.ink, STYLES.topographic.paper, "#c4beb0"), id: "topographic" },
  nautical: { ...inked(STYLES.nautical.ink, STYLES.nautical.paper, "#c3bda9"), id: "nautical" },
};

const numbers = (tag: string, a: string): number => Number(new RegExp(` ${a}="(-?[\\d.]+)"`).exec(tag)![1]);
/** Stand-in: the finished antique sheet with its own marks taken out and these put in, each place's name moved out by the difference in width. A build would place the names afresh. */
export function withInkedMarks(svg: string, world: World, ink: MarkInk, styleName: StyleName): string {
  const seats = new Map(world.realms.seats.map((s, r) => [s, r] as const)), tints = STYLES[styleName].realmTints;
  const proj = createProjection(world.elev.w, world.elev.h, 1500, marginFor(1500));
  const start = svg.indexOf('<g id="layer-settlements">'), end = svg.indexOf('<g id="layer-feature-labels"');
  const body = svg.slice(start, end);
  const out = body.split('<g class="settlement"').slice(1).map((chunk) => {
    const i = Number(/data-idx="(\d+)"/.exec(chunk)![1]), s = world.settlements[i]!;
    const tier = s.kind === "capital" ? "capital" : seats.has(i) ? "seat" : s.kind, kind = (s.ruined ? "ruin" : tier) as Kind;
    const at = { x: proj.px(s.x), y: proj.py(s.y) }, box = MARK_BOX[kind];
    const own = { capital: 11, seat: 8, town: 7, village: 7, hamlet: 5, farmstead: 5, mill: 5, ruin: 7 }[kind];
    const text = /<text[\s\S]*?<\/text>/.exec(chunk)?.[0] ?? "";
    const moved = text === "" ? "" : (() => {
      const x = numbers(text, "x"), y = numbers(text, "y"), anchor = /text-anchor="(\w+)"/.exec(text)![1]!;
      const dx = anchor === "start" ? Math.max(0, box.x + box.w + 2.4 - own) : anchor === "end" ? Math.min(0, box.x - 2.4 + own) : 0;
      const dy = anchor !== "middle" ? 0 : y < at.y ? Math.min(0, box.y - 2.4 + own) : Math.max(0, box.y + box.h);
      return text.replace(/ x="[^"]+"/, ` x="${(x + dx).toFixed(1)}"`).replace(/ y="[^"]+"/, ` y="${(y + dy).toFixed(1)}"`);
    })();
    const tint = s.ruined || !seats.has(i) || STYLES[styleName].monochrome ? null : tints[seats.get(i)! % tints.length]!;
    return { y: at.y, mark: markUse(kind, ink, { ...at, k: 1 }, kind === "capital" || kind === "seat" ? (tint ?? ink.wall) : null).map((n) => renderSvg(n)).join(""), text: moved };
  });
  const layer = `<g id="layer-settlements">${out.sort((a, b) => a.y - b.y).map((o) => o.mark).join("")}${out.map((o) => o.text).join("")}</g>`;
  return svg.slice(0, start).replace("</defs>", `${markDefs(ink).map((n) => renderSvg(n)).join("")}</defs>`) + layer + svg.slice(end);
}
