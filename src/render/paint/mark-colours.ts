import { mixRgb, type Rgb } from "./arithmetic.ts";
import type { Crown, PaintLook } from "./look.ts";
import type { Material } from "./mark-faces.ts";

type OwnMaterial = Exclude<Material, "realm">;

const OWN: Readonly<Record<OwnMaterial, Crown>> = {
  wall: { dark: [112, 90, 78], mid: [206, 180, 146], lit: [252, 240, 212] },
  tile: { dark: [88, 40, 34], mid: [158, 78, 55], lit: [208, 126, 92] },
  brown: { dark: [72, 50, 40], mid: [134, 96, 68], lit: [186, 146, 104] },
  slate: { dark: [46, 56, 74], mid: [92, 110, 130], lit: [160, 180, 192] },
  thatch: { dark: [84, 62, 36], mid: [164, 128, 72], lit: [230, 200, 130] },
  stone: { dark: [90, 82, 82], mid: [192, 178, 158], lit: [252, 242, 218] },
  timber: { dark: [44, 30, 22], mid: [92, 64, 42], lit: [150, 112, 74] },
  dark: { dark: [38, 28, 26], mid: [44, 33, 30], lit: [54, 42, 36] },
  earth: { dark: [74, 52, 36], mid: [122, 92, 60], lit: [168, 138, 94] },
  leaf: { dark: [42, 62, 28], mid: [84, 108, 44], lit: [136, 156, 70] },
  water: { dark: [38, 78, 88], mid: [74, 124, 132], lit: [140, 184, 186] },
};
/** How far each colour leans toward the sheet's own rock, so that a town belongs to its hills. */
const LEAN = 0.08;
const FLAG_SHADE: Rgb = [20, 14, 12];
const FLAG_LIGHT: Rgb = [255, 240, 214];

export const rampOf = (material: OwnMaterial, { rock }: PaintLook): Crown => {
  const own = OWN[material];
  if (material === "dark") return own;
  return {
    dark: mixRgb(own.dark, rock.shade, LEAN),
    mid: mixRgb(own.mid, rock.mid, LEAN),
    lit: mixRgb(own.lit, rock.lit, LEAN),
  };
};

export const flagRamp = (tint: Rgb): Crown => ({
  dark: mixRgb(tint, FLAG_SHADE, 0.5),
  mid: mixRgb(tint, FLAG_LIGHT, 0.16),
  lit: mixRgb(tint, FLAG_LIGHT, 0.42),
});
