// Issue #1351 round: where this round reads and writes. The code runs in the design tree and writes to the main checkout's delivery folder, through this one constant.
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const TREE = fileURLToPath(new URL("../../..", import.meta.url)).replace(/\/$/, "");
export const MAIN = "/Users/ahl/CodeProjects/Vellum";
export const OUT = join(MAIN, "out/1351");
export const DIST = join(TREE, "dist");
export const SITES = join(OUT, ".sites");
export const STILLS = join(OUT, "stills");
export const MEASURE = join(OUT, "measure");
export const SHEETS = join(OUT, "sheets");
