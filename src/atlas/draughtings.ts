import type { StyleName } from "../render/style.ts";

/** The bound atlas's draughtings after its antique first plate, in the atlas's own order. A leaf, for the reason `THEMATIC` in `src/atlas/thematic.ts` is one. */
export const DRAUGHTINGS: ReadonlyArray<{ readonly style: StyleName; readonly title: string }> = [
  { style: "topographic", title: "Topographic" },
  { style: "ink", title: "Pen & ink" },
  { style: "nautical", title: "Nautical" },
];
