export type PlateSubject =
  | { readonly kind: "settlement"; readonly index: number }
  | { readonly kind: "hamlet"; readonly ix: number; readonly iy: number };

export function subjectStream(s: PlateSubject): string {
  return s.kind === "settlement" ? String(s.index) : `hamlet:${s.ix},${s.iy}`;
}

export function subjectId(s: PlateSubject): string {
  return s.kind === "settlement" ? String(s.index) : `hamlet-${s.ix}-${s.iy}`;
}

export function subjectGrain(s: PlateSubject): number {
  return s.kind === "settlement" ? s.index * 7 : s.ix * 7 + s.iy * 13;
}

export function settlementIndexOf(s: PlateSubject, what: string): number {
  if (s.kind !== "settlement") throw new RangeError(`${what} is drawn for a settlement of the main chart`);
  return s.index;
}
