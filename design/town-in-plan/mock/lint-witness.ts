// Issue #1492 round: the witness that the lint run can fail: three calls the prospect rule must refuse.
export const witness = (a: number): number => Math.sin(a) + a ** 2 + Date.now();
