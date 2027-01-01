import type { RenderCtx } from "./context.ts";
import { dataUri } from "./data-uri.ts";
import type { Box } from "./geometry.ts";
import { marshTufts } from "./layers/glyphs.ts";
import { encodeJpeg } from "./paint/jpeg.ts";
import type { PaintLook } from "./paint/look.ts";
import { paint } from "./paint/paint.ts";
import { readSheet, type PaintSource } from "./paint/reading.ts";
import type { PaintView } from "./paint/view.ts";
import { el, type SvgNode } from "./svg.ts";
import { createProjection, marginFor, type Projection } from "./transform.ts";

const PAINTED_WIDTH = 1500;
const QUALITY = 80;
const FRAME = '<image id="layer-paint"';

type Seat = { readonly painted: Projection; readonly k: number; readonly corner: number };

const seatOf = ({ world, proj }: RenderCtx): Seat => {
  const painted = createProjection(world.elev.w, world.elev.h, PAINTED_WIDTH, marginFor(PAINTED_WIDTH));
  const k = proj.scale / painted.scale;
  return { painted, k, corner: proj.margin - painted.margin * k };
};

export function pictureFrame(ctx: RenderCtx): SvgNode {
  const { painted, k, corner } = seatOf(ctx);
  return el("image", {
    id: "layer-paint",
    x: corner,
    y: corner,
    width: painted.widthPx * k,
    height: painted.heightPx * k,
    preserveAspectRatio: "none",
  });
}

export const joinPicture = (lines: string, picture: string): string =>
  lines.replace(FRAME, () => `${FRAME} href="${picture}"`);

export function pictureSource(ctx: RenderCtx, names: ReadonlyArray<Box>): PaintSource {
  const { painted, k, corner } = seatOf(ctx);
  const at = (v: number): number => (v - corner) / k;
  const clearings = names.map((b) => ({ x: at(b.x), y: at(b.y), w: b.w / k, h: b.h / k }));
  return {
    world: ctx.world,
    proj: painted,
    coast: ctx.coastRings.map((ring) => ring.map(([x, y]) => [at(x), at(y)] as const)),
    names: clearings,
    reeds: ctx.theme === undefined ? marshTufts({ ...ctx, proj: painted }, clearings) : [],
  };
}

export const PICTURE_VIEW: PaintView = { scale: 1.5, zoom: 1 };

export function paintPicture(ctx: RenderCtx, names: ReadonlyArray<Box>, look: PaintLook): string {
  const painting = paint(readSheet(pictureSource(ctx, names)), look, PICTURE_VIEW);
  return dataUri("image/jpeg", encodeJpeg(painting, QUALITY));
}
