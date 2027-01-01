import { coastId } from "../coast.ts";
import type { RenderCtx } from "../context.ts";
import { el, type SvgNode } from "../svg.ts";
import { borderPaths, realmGround } from "./realms.ts";

export function realmBandsLayer(ctx: RenderCtx): SvgNode | null {
  const { world, proj, style } = ctx;
  if (style.paint === null) return null;
  const bands = style.paint.realmBands;
  const borders = borderPaths(ctx).join("");
  if (borders === "") return null;
  const k = proj.widthPx / 1500;
  const seam = coastId(borders, "realm-seam");
  const nodes = world.realms.seats.flatMap((_, realm) => {
    const ground = realmGround(ctx, realm);
    if (ground === null) return [];
    const clip = coastId(ground, "realm-ground");
    return [
      el("clipPath", { id: clip }, [el("path", { d: ground, "clip-rule": "evenodd" })]),
      el(
        "g",
        { "clip-path": `url(#${clip})` },
        bands.map(({ width, opacity }) =>
          el("use", {
            href: `#${seam}`,
            fill: "none",
            stroke: style.realmTints[ctx.realmTint[realm] as number] as string,
            "stroke-width": width * k,
            "stroke-opacity": opacity,
            "stroke-linejoin": "round",
          }),
        ),
      ),
    ];
  });
  return el("g", { id: "layer-realm-bands" }, [el("defs", {}, [el("path", { id: seam, d: borders })]), ...nodes]);
}
