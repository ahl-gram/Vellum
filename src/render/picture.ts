import type { RenderCtx } from "./context.ts";
import { dataUri } from "./data-uri.ts";
import type { Box } from "./geometry.ts";
import { encodeJpeg } from "./paint/jpeg.ts";
import type { PaintLook } from "./paint/look.ts";
import { paint } from "./paint/paint.ts";
import { readSheet, type PaintSource } from "./paint/reading.ts";
import type { PaintView } from "./paint/view.ts";
import { el, type SvgNode } from "./svg.ts";
import { createProjection, type Projection } from "./transform.ts";

const PAINTED_WIDTH = 1500;
const DOTS_PER_UNIT = 1.5;
const QUALITY = 80;
const FRAME = '<image id="layer-paint"';

export const pictureFrame = ({ widthPx, heightPx }: Projection): SvgNode =>
  el("image", { id: "layer-paint", x: 0, y: 0, width: widthPx, height: heightPx, preserveAspectRatio: "none" });

export const joinPicture = (lines: string, picture: string): string =>
  lines.replace(FRAME, () => `${FRAME} href="${picture}"`);

/** Trees, shore and mottle are sized in units of a 1500 sheet, so a sheet of any width is read as one: a wider sheet is the same picture enlarged. */
export function pictureSource({ world, proj, coastRings }: RenderCtx, names: ReadonlyArray<Box>): PaintSource {
  const k = proj.widthPx / PAINTED_WIDTH;
  return {
    world,
    proj: createProjection(world.elev.w, world.elev.h, PAINTED_WIDTH, proj.margin / k),
    coast: coastRings.map((ring) => ring.map(([x, y]) => [x / k, y / k] as const)),
    names: names.map((b) => ({ x: b.x / k, y: b.y / k, w: b.w / k, h: b.h / k })),
  };
}

export const pictureView = (widthPx: number): PaintView => ({
  scale: DOTS_PER_UNIT * Math.min(1, widthPx / PAINTED_WIDTH),
  zoom: 1,
});

export const PICTURE_VIEW: PaintView = { scale: 1.5, zoom: 1 };

export function paintPicture(ctx: RenderCtx, names: ReadonlyArray<Box>, look: PaintLook): string {
  const painting = paint(readSheet(pictureSource(ctx, names)), look, pictureView(ctx.proj.widthPx));
  return dataUri("image/jpeg", encodeJpeg(painting, QUALITY));
}
