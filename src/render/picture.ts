import type { RenderCtx } from "./context.ts";
import type { Box } from "./geometry.ts";
import type { PaintSource } from "./paint/reading.ts";
import type { PaintView } from "./paint/view.ts";

export const joinPicture = (lines: string, picture: string): string => lines + picture;

export const pictureSource = ({ world, proj, coastRings }: RenderCtx, names: ReadonlyArray<Box>): PaintSource => ({
  world,
  proj,
  coast: coastRings,
  names,
});

export const pictureView = (widthPx: number): PaintView => ({ scale: widthPx, zoom: 1 });
