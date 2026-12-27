import { shootAll } from "../../../scripts/design/shoot.ts";
const ROOT = "/Users/ahl/CodeProjects/Vellum", OUT = ROOT + "/out/1611-plates";
await shootAll(["today-34-close", "today-61-close"].map((c) => ({ url: `/out/1611-plates/probe/inline.html#${c},1500`, width: 1500, height: 1158, mobile: false, waitMs: 1800, out: `${OUT}/stills/1x1-${c}.png` })), { site: ROOT });
