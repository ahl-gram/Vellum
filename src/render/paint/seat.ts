export type Peak = {
  readonly kind: "peak";
  readonly x: number;
  readonly y: number;
  readonly hw: number;
  readonly hh: number;
  readonly seed: number;
  readonly snow: number;
  readonly lean: number;
};
export type Hill = {
  readonly kind: "hill";
  readonly x: number;
  readonly y: number;
  readonly hw: number;
  readonly hh: number;
  readonly seed: number;
};
export type Tree = {
  readonly kind: "tree";
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly form: "round" | "pine" | "palm";
  readonly tone: number;
  readonly seed: number;
};
export type Seat = Peak | Hill | Tree;
