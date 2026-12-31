// Issue #1616, second sitting: one page for each decision, for a phone. node out/1616-second/mock/ask.ts : the whole sheet for the glance and under it the same place at full size or larger. data/ask-crops.txt says how large each close view stands.
import { mkdirSync, writeFileSync } from "node:fs";
import { OUT } from "./out-root.ts";
mkdirSync(`${OUT}/sheets`, { recursive: true });
mkdirSync(`${OUT}/stills`, { recursive: true });
await import("./ask-marks.ts");
await import("./ask-paint.ts");
const { held } = await import("./ask-kit.ts");
writeFileSync(`${OUT}/data/ask-crops.txt`, `Each close view on a decision page: where it is on its sheet, and how many page dots to one sheet unit.\n${held.join("\n")}\n`);
