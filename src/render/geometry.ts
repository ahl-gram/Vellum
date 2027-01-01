export type Pt = { readonly x: number; readonly y: number };

export function prunePoints<T extends Pt>(candidates: ReadonlyArray<T>, minDist: number, cap: number): T[] {
  const accepted: T[] = [];
  const d2 = minDist * minDist;
  for (const c of candidates) {
    if (accepted.length >= cap) break;
    let ok = true;
    for (const a of accepted) {
      const dx = a.x - c.x;
      const dy = a.y - c.y;
      if (dx * dx + dy * dy < d2) {
        ok = false;
        break;
      }
    }
    if (ok) accepted.push(c);
  }
  return accepted;
}

export function clearOfCircles(
  avoid: ReadonlyArray<{ x: number; y: number; r: number }>,
): (px: number, py: number, extra: number) => boolean {
  return (px, py, extra) => avoid.every((a) => Math.hypot(px - a.x, py - a.y) > a.r + extra);
}

const turn = (o: Pt, a: Pt, b: Pt): number => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

export function convexHull<T extends Pt>(points: ReadonlyArray<T>): T[] {
  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const half = (src: ReadonlyArray<T>): T[] => {
    const h: T[] = [];
    for (const p of src) {
      while (h.length >= 2 && turn(h[h.length - 2]!, h[h.length - 1]!, p) <= 0) h.pop();
      h.push(p);
    }
    return h.slice(0, -1);
  };
  return [...half(pts), ...half([...pts].reverse())];
}

export function centroidOf(points: ReadonlyArray<Pt>): Pt {
  let sx = 0;
  let sy = 0;
  for (const p of points) {
    sx += p.x;
    sy += p.y;
  }
  const n = Math.max(1, points.length);
  return { x: sx / n, y: sy / n };
}

// Principal axis angle of a point cloud, in radians, for label rotation.
export function principalAngle(points: ReadonlyArray<Pt>): number {
  if (points.length < 2) return 0;
  const c = centroidOf(points);
  let xx = 0;
  let xy = 0;
  let yy = 0;
  for (const p of points) {
    const dx = p.x - c.x;
    const dy = p.y - c.y;
    xx += dx * dx;
    xy += dx * dy;
    yy += dy * dy;
  }
  return 0.5 * Math.atan2(2 * xy, xx - yy);
}

export type Box = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
};

type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };

export const edgesOf = (points: ReadonlyArray<Pt>): Edges => ({
  left: Math.min(...points.map((p) => p.x)),
  top: Math.min(...points.map((p) => p.y)),
  right: Math.max(...points.map((p) => p.x)),
  bottom: Math.max(...points.map((p) => p.y)),
});

export const boxOf = (points: ReadonlyArray<Pt>): Box => {
  const { left, top, right, bottom } = edgesOf(points);
  return { x: left, y: top, w: right - left, h: bottom - top };
};

export function boxesOverlap(a: Box, b: Box, pad = 0): boolean {
  return a.x - pad < b.x + b.w && a.x + a.w + pad > b.x && a.y - pad < b.y + b.h && a.y + a.h + pad > b.y;
}

export function pointBoxDistance(x: number, y: number, b: Box): number {
  return Math.hypot(Math.max(b.x - x, 0, x - (b.x + b.w)), Math.max(b.y - y, 0, y - (b.y + b.h)));
}

export function textBox(
  x: number,
  y: number,
  text: string,
  fontSize: number,
  anchor: "start" | "middle" | "end",
  widthFactor = 0.56,
  letterSpacing = 0,
): Box {
  const w = text.length * (fontSize * widthFactor + letterSpacing);
  const h = fontSize * 1.15;
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return { x: left, y: y - fontSize, w, h };
}

export const WIDTH_FACTOR = {
  mixed: 0.56,
  caps: 0.72,
} as const;

export function spacedTextBox(
  x: number,
  y: number,
  text: string,
  fontSize: number,
  letterSpacing: number,
  widthFactor: number = WIDTH_FACTOR.mixed,
): Box {
  const w = text.length * (fontSize * widthFactor + letterSpacing);
  return { x: x - w / 2, y: y - fontSize, w, h: fontSize * 1.2 };
}

function spinAbout(degrees: number, originX: number, originY: number): (px: number, py: number) => Pt {
  const a = (degrees * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return (px, py) => ({
    x: originX + (px - originX) * cos - (py - originY) * sin,
    y: originY + (px - originX) * sin + (py - originY) * cos,
  });
}

export function rotatedSpanBoxes(box: Box, degrees: number, originX: number, originY: number, segments = 6): Box[] {
  const spin = spinAbout(degrees, originX, originY);
  const out: Box[] = [];
  const step = box.w / segments;
  for (let i = 0; i < segments; i++) {
    const x0 = box.x + i * step;
    const x1 = x0 + step;
    const corners = [spin(x0, box.y), spin(x1, box.y), spin(x1, box.y + box.h), spin(x0, box.y + box.h)];
    const xs = corners.map((p) => p.x);
    const ys = corners.map((p) => p.y);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    out.push({ x: minX, y: minY, w: Math.max(...xs) - minX, h: Math.max(...ys) - minY });
  }
  return out;
}

export function rotatedRect(box: Box, degrees: number, originX: number, originY: number): Pt[] {
  const spin = spinAbout(degrees, originX, originY);
  return [
    spin(box.x, box.y),
    spin(box.x + box.w, box.y),
    spin(box.x + box.w, box.y + box.h),
    spin(box.x, box.y + box.h),
  ];
}

function shoelaceArea(pts: ReadonlyArray<Pt>): number {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]!;
    const b = pts[(i + 1) % pts.length]!;
    s += a.x * b.y - b.x * a.y;
  }
  return Math.abs(s) / 2;
}

export function polyBoxOverlapFraction(poly: ReadonlyArray<Pt>, box: Box): number {
  const x0 = box.x,
    x1 = box.x + box.w,
    y0 = box.y,
    y1 = box.y + box.h;
  const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const edges: Array<{ inside: (p: Pt) => boolean; cut: (a: Pt, b: Pt) => Pt }> = [
    { inside: (p) => p.x >= x0, cut: (a, b) => lerp(a, b, (x0 - a.x) / (b.x - a.x)) },
    { inside: (p) => p.x <= x1, cut: (a, b) => lerp(a, b, (x1 - a.x) / (b.x - a.x)) },
    { inside: (p) => p.y >= y0, cut: (a, b) => lerp(a, b, (y0 - a.y) / (b.y - a.y)) },
    { inside: (p) => p.y <= y1, cut: (a, b) => lerp(a, b, (y1 - a.y) / (b.y - a.y)) },
  ];
  let pts: Pt[] = poly.map((p) => ({ x: p.x, y: p.y }));
  for (const e of edges) {
    if (pts.length === 0) break;
    const next: Pt[] = [];
    for (let i = 0; i < pts.length; i++) {
      const A = pts[i]!;
      const B = pts[(i + 1) % pts.length]!;
      const aIn = e.inside(A);
      const bIn = e.inside(B);
      if (aIn) next.push(A);
      if (aIn !== bIn) next.push(e.cut(A, B));
    }
    pts = next;
  }
  if (pts.length < 3) return 0;
  const inter = shoelaceArea(pts);
  return inter / Math.max(1e-9, Math.min(shoelaceArea(poly), box.w * box.h));
}
