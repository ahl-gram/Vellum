// The witness the rule harness must red on: a libm read, the clock and a library power.
export const witness = (x: number): number => Math.sin(x) + Date.now() + x ** 2;
