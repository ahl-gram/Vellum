import type { Rule } from "eslint";
import { dirname, resolve } from "node:path";
import { hostFree, repoPath, sourceBan } from "./source-shape.ts";

const PINS = "the painted sheet is byte-pinned on the Mac and on Linux (handbook/specs/rulebook.md, Painter byte pins)";

// A typed array is here because the language fixes to the bit how a number is stored in it; a built-in joins with its reason (handbook/specs/rulebook.md, Painter byte pins).
const PAINT_GLOBALS = new Set([
  "Array",
  "Float32Array",
  "Float64Array",
  "Int16Array",
  "Int32Array",
  "Math",
  "Uint8Array",
  "undefined",
]);

const paintLibmClockFree = hostFree(PAINT_GLOBALS, {
  power: `the painter squares by multiplying: ** and **= are a library power whose last bits differ between platforms, and ${PINS}`,
  libm: `the painter reads Math only as an exact member written out, one of EXACT_MATH in scripts/lint/source-shape.ts: the rest are libm or chance, and an alias or a computed key hides which member is read, and ${PINS}`,
  host: `the painter reads no global but a built-in PAINT_GLOBALS in scripts/lint/paint-bounds.ts approves, no locale member and no import.meta: anything else is a clock, chance or the host, and ${PINS}; a built-in joins that list with its reason`,
  module: `the painter imports no Node built-in module and no import() source computed at run time: Node's modules are the host's clock, chance and files, and ${PINS}`,
  ambient: `the painter declares no ambient binding: a declare line hides a global from this rule while the erased code still reads it, and ${PINS}`,
});

const NOISE_MESSAGE = `the painter has a noise of its own in src/render/paint/noise.ts and imports nothing under src/noise/, whose gradients are a sine and a cosine, and ${PINS}`;

const noiseBan = (folder: string): Rule.RuleModule =>
  sourceBan(NOISE_MESSAGE, (text) => text.startsWith(".") && repoPath(resolve(folder, text)).startsWith("src/noise/"));

const paintNoHouseNoise: Rule.RuleModule = {
  meta: noiseBan(".").meta,
  create: (context) => noiseBan(dirname(context.filename)).create(context),
};

export default {
  rules: {
    "paint-libm-clock-free": paintLibmClockFree,
    "paint-no-house-noise": paintNoHouseNoise,
  },
};
