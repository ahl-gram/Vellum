import type { Pt } from "../geometry.ts";
import type { Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import type { Noise } from "./noise.ts";

/** A clump of reeds by its foot; a `size` of 1 is fourteen units across. */
export type Reeds = Pt & { readonly size: number };

export const drawReeds: (canvas: Canvas, look: PaintLook, n: Noise, reeds: Reeds) => void = () => {};
