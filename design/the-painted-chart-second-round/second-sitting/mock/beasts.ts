// Issue #1616, ruling 6 for the sea's beasts. A beast is drawn last, in whatever open water the names have left, and prints its byname only where the whole line fits (src/render/layers/beasts.ts). The new marks push names about, so a line that fitted today can find itself cut short. Here a beast that today's sheet names in full keeps its full name.
import type { RenderCtx } from "../../../src/render/context.ts";
import { boxesOverlap, type Box } from "../../../src/render/geometry.ts";
import { beastsLayer } from "../../../src/render/layers/beasts.ts";
import type { CartouchePlan } from "../../../src/render/layers/cartouche.ts";
import type { CompassPlan } from "../../../src/render/layers/compass.ts";
import type { SvgNode } from "../../../src/render/svg.ts";
import { recordingOf, type Named, type Recording, type Today } from "./names.ts";

const kids = (n: SvgNode): SvgNode[] => n.children.filter((c): c is SvgNode => typeof c !== "string");
const said = (layer: SvgNode | null): string[] => (layer === null ? [] : kids(layer).flatMap((g) => kids(g).filter((c) => c.tag === "text").map((t) => String(t.children[0]))));
const near = (a: Box, b: Box): boolean => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.w - b.w) + Math.abs(a.h - b.h) < 0.01;
/** An arena that grants only the boxes it is given, so the engine draws its beast at that spot and no other. */
const onlyAt = (boxes: ReadonlyArray<Box>): Recording => { const own = recordingOf(); return { ...own, tryClaimAll: (bs) => bs.every((b) => boxes.some((q) => near(b, q))) && boxes.length > 0 && (own.boxes.push(...bs), true) }; };

/** An arena that grants a beast no spot where its name would be cut shorter than `least`, so the engine looks through all its open water for the whole line before it gives the byname up. */
const wholeLines = (boxes: ReadonlyArray<Box>, least: number): Recording => { const own = recordingOf(boxes); return { ...own, tryClaimAll: (bs, pad) => bs.length === 2 && bs[1]!.w >= least - 0.01 && own.tryClaimAll(bs, pad) }; };

type Base = Today & { readonly panels: ReadonlyArray<Box>; readonly title: CartouchePlan; readonly compass: CompassPlan | null };
type Lay = (more: ReadonlyArray<Box>) => { readonly laid: Named; readonly arena: Recording };
/** Lays the names, then the beasts. Where a beast has lost a name that `base` prints, the names are laid again round the beast: at today's spot, or where a panel or the compass is on that, at the first spot that keeps off everything today's sheet prints. */
export function namesThenBeasts(lay: Lay, sea: RenderCtx, title: CartouchePlan, compass: CompassPlan | null, furniture: ReadonlyArray<Box>, base: Base | null, beasts: boolean): { readonly laid: Named; readonly bestiary: SvgNode | null; /** Every box claimed by then, the beasts' among them. */ readonly boxes: ReadonlyArray<Box> } {
  const first = lay([]), own = beasts ? beastsLayer({ ...sea, labels: first.arena }, title, compass) : null;
  if (!beasts || base === null) return { laid: first.laid, bestiary: own, boxes: first.arena.boxes };
  const was = recordingOf(base.boxes), before = was.boxes.length, today = beastsLayer({ ...sea, labels: was }, base.title, base.compass), at = was.boxes.slice(before), now = said(own);
  const lost = said(today).filter((t) => !now.some((n) => n === t || n.startsWith(`${t}, `)));
  if (lost.length === 0) return { laid: first.laid, bestiary: own, boxes: first.arena.boxes };
  const free = !at.some((b) => furniture.some((f) => boxesOverlap(b, f, 0)));
  const room = wholeLines([...furniture, ...base.boxes.slice(base.panels.length)], Math.min(...at.filter((_, i) => i % 2 === 1).map((b) => b.w))), then = room.boxes.length, layer = free ? null : beastsLayer({ ...sea, labels: room }, title, compass), held = free ? at : room.boxes.slice(then);
  if (!free && lost.some((t) => !said(layer).includes(t))) return { laid: first.laid, bestiary: own, boxes: first.arena.boxes };
  const again = lay(held);
  return { laid: again.laid, bestiary: free ? beastsLayer({ ...sea, labels: onlyAt(at) }, base.title, base.compass) : layer, boxes: again.arena.boxes };
}
