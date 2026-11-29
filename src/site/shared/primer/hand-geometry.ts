import type { HandStep } from "./hand-steps.ts";
import type { Box } from "./judge.ts";

export const RING_PAD = 6;
export const HAND_GAP = 44;
export const HAND_MARGIN = 4;
export const NOTE_CAP = 620;
export const NOTE_CLEAR = 24;
export const STANDS_MIN = 2;
export const RING_LINE = 5;

export function ringBox(boxes: readonly Box[]): Box | null {
  const live = boxes.filter((b) => b.w >= STANDS_MIN && b.h >= STANDS_MIN);
  if (live.length === 0) return null;
  const left = Math.min(...live.map((b) => b.x));
  const top = Math.min(...live.map((b) => b.y));
  const right = Math.max(...live.map((b) => b.x + b.w));
  const bottom = Math.max(...live.map((b) => b.y + b.h));
  return { x: left - RING_PAD, y: top - RING_PAD, w: right - left + 2 * RING_PAD, h: bottom - top + 2 * RING_PAD };
}

const hull = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
};

const meet = (a: Box, b: Box): boolean =>
  Math.max(a.x, b.x) - Math.min(a.x + a.w, b.x + b.w) < 2 * RING_LINE &&
  Math.max(a.y, b.y) - Math.min(a.y + a.h, b.y + b.h) < 2 * RING_LINE;

const joined = (rings: readonly Box[]): Box[] => {
  for (const [i, a] of rings.entries()) {
    const b = rings.slice(i + 1).find((r) => meet(a, r));
    if (b !== undefined) return joined(rings.flatMap((r) => (r === a ? [hull(a, b)] : r === b ? [] : [r])));
  }
  return [...rings];
};

export const ringsOf = (groups: readonly (readonly Box[])[]): Box[] =>
  joined(groups.map(ringBox).filter((r): r is Box => r !== null));

export const handSpot = (ring: Box, glyph: { readonly h: number }): { x: number; y: number } => ({
  x: Math.max(HAND_MARGIN, ring.x - HAND_GAP),
  y: ring.y + ring.h / 2 - glyph.h / 2,
});

export const noteWidth = (headLeft: number, slipLeft: number | null, pageWidth: number): number =>
  Math.min(NOTE_CAP, (slipLeft ?? pageWidth) - headLeft - NOTE_CLEAR);

export function ringTargets(step: HandStep, stands: (css: string) => boolean): readonly string[] {
  const named = step.words.map((w) => w.css).filter(stands);
  if (named.length > 0) return named;
  const done = (i: number): boolean => {
    const a = step.first[i];
    return (
      a !== undefined &&
      a.kind !== "wait" &&
      stands(a.css) &&
      step.first.slice(i + 1).some((b) => b.kind === "wait" && stands(b.css))
    );
  };
  const first = step.first.find((a, i) => (i === 0 || a.kind !== "wait") && !done(i) && stands(a.css));
  if (first !== undefined) return [first.css];
  const presses = step.first.flatMap((a, i) => (a.kind === "wait" ? [] : [i]));
  if (presses.length === 0 || !presses.every(done)) return [];
  const own = step.do.find((a) => stands(a.css));
  return own === undefined ? [] : [own.css];
}
