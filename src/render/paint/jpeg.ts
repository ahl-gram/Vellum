import type { Painting } from "./paint.ts";

export const encodeJpeg = ({ rgb }: Painting, quality: number): Uint8Array => rgb.slice(0, quality);
