import { smoothstep } from "../../core/math.ts";
import { boxOf, type Box, type Pt } from "../geometry.ts";
import { len } from "./arithmetic.ts";
import { castShadow, type Canvas } from "./canvas.ts";
import type { PaintLook } from "./look.ts";
import { rampOf } from "./mark-colours.ts";
import type { MarkKind } from "./mark-kinds.ts";
import { MARK_BOX, markParts } from "./mark-parts.ts";
import type { Noise } from "./noise.ts";
import { rampTone } from "./tree.ts";

export type Stand = { readonly kind: MarkKind; readonly foot: Pt; readonly growth: number; readonly seed: number };
type Clump = { readonly box: Box; readonly mid: number; readonly low: number };

const clumpOf = (box: Box): Clump => ({ box, mid: box.x + box.w / 2, low: box.y + box.h });
/** A hamlet's cottages and a farm's barn stand each in a shade of their own: one shade would join them into one shape on a small sheet. */
const standsApart = (kind: MarkKind): boolean => kind === "hamlet" || kind === "farmstead";
const clumpsOf = (kind: MarkKind, growth: number): Clump[] =>
  standsApart(kind)
    ? markParts(kind, growth)
        .filter((part) => part.faces.some((f) => f.material === "wall"))
        .map((part) => clumpOf(boxOf(part.hull)))
    : [clumpOf(MARK_BOX[kind])];

const treadBare = (canvas: Canvas, look: PaintLook, n: Noise, { foot, growth, seed }: Stand, clump: Clump): void => {
  const { w, h, scale: s } = canvas.raster;
  const earth = rampOf("earth", look);
  const wide = clump.box.w;
  for (let py = 0; py < h; py++) {
    const v = ((py / s - foot.y) / growth - (clump.low - wide * 0.13)) / (wide * 0.21);
    for (let px = 0; px < w; px++) {
      const u = ((px / s - foot.x) / growth - clump.mid) / (wide * 0.56);
      const x = px / s / growth;
      const y = py / s / growth;
      const d = len(u, v) + 0.22 * n(x / 2.6 + seed, y / 2.6);
      if (d >= 1) continue;
      canvas.lay(px + py * w, rampTone(earth, 0.56, 0.2 * n(x + seed, y * 1.7)), 0.5 * smoothstep(1, 0.55, d));
    }
  }
};

const shade = (canvas: Canvas, look: PaintLook, { kind, foot, growth }: Stand, { box, mid, low }: Clump): void => {
  const [wide, tall] = standsApart(kind) ? [0.9, 0.8] : [2.4, 2.2];
  castShadow(
    canvas,
    {
      x: foot.x + mid * growth,
      y: foot.y + (box.y + box.h * 0.52) * growth,
      rx: (box.w * 0.5 + wide) * growth,
      ry: (box.h * 0.5 + tall) * growth,
    },
    look.dusk,
    0.62 / Math.sqrt(growth),
  );
  castShadow(
    canvas,
    {
      x: foot.x + (mid + box.w * 0.13) * growth,
      y: foot.y + (low - box.w * 0.07) * growth,
      rx: box.w * 0.58 * growth,
      ry: box.w * 0.17 * growth,
    },
    look.dusk,
    0.62,
  );
};

/** What lies under a place: the ground it has trodden bare, a breath of shade all round, and the shade it throws east. */
export const layMarkGround = (canvas: Canvas, look: PaintLook, n: Noise, stand: Stand): void => {
  const bare = !standsApart(stand.kind) && stand.kind !== "ruin";
  for (const clump of clumpsOf(stand.kind, stand.growth)) {
    if (bare) treadBare(canvas, look, n, stand, clump);
    shade(canvas, look, stand, clump);
  }
};
