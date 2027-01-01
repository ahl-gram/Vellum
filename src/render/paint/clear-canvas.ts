import { clamp, lerp } from "../../core/math.ts";
import { makeCanvas, type Canvas } from "./canvas.ts";
import type { ClearPicture } from "./clear-png.ts";
import type { Raster } from "./view.ts";

type ClearCanvas = Canvas & { picture(): ClearPicture };

const byte = (v: number): number => clamp(Math.round(v), 0, 255);

/** A canvas with nothing under the paint. It is laid over black and its cover kept beside it, so a dot's own colour is what stands on the black divided by its cover. */
export const makeClearCanvas = (raster: Raster): ClearCanvas => {
  const { w, h } = raster;
  const canvas = makeCanvas(raster);
  const cover = new Float32Array(w * h);
  return {
    ...canvas,
    lay(i, colour, share) {
      canvas.lay(i, colour, share);
      cover[i] = lerp(cover[i]!, 1, share);
    },
    picture() {
      const rgba = new Uint8Array(w * h * 4);
      for (let i = 0; i < w * h; i++) {
        const clearness = byte(cover[i]! * 255);
        if (clearness > 0) rgba.set([...canvas.at(i).map((v) => byte(v / cover[i]!)), clearness], i * 4);
      }
      return { w, h, rgba };
    },
  };
};
