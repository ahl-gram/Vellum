type Step = { readonly base: number; readonly extra: number };

const WINDOW = 32768;
const CHAIN = 64;
const SHORTEST = 3;
const LONGEST = 258;
const KEYS = 1 << 15;
const END = 256;
const ADLER = 65521;

const stepsFrom = (first: number, extras: ReadonlyArray<number>): Step[] => {
  let next = first;
  return extras.map((extra) => {
    const base = next;
    next += 1 << extra;
    return { base, extra };
  });
};
const doubling = (count: number, each: number): number[] =>
  Array.from({ length: count }, (_, i) => Math.max(0, Math.floor(i / each) - 1));

const LENGTHS = [...stepsFrom(SHORTEST, doubling(28, 4)), { base: LONGEST, extra: 0 }];
const DISTANCES = stepsFrom(1, doubling(30, 2));

const lastAtMost = (steps: ReadonlyArray<Step>, value: number): number => steps.findLastIndex((s) => s.base <= value);

const mirrored = (code: number, bits: number): number => {
  let out = 0;
  for (let i = 0; i < bits; i++) out = (out << 1) | ((code >> i) & 1);
  return out;
};

const makeStream = () => {
  const out: number[] = [];
  let waiting = 0;
  let held = 0;
  const bits = (value: number, count: number): void => {
    waiting |= value << held;
    held += count;
    while (held >= 8) {
      out.push(waiting & 255);
      waiting >>>= 8;
      held -= 8;
    }
  };
  const code = (value: number, count: number): void => bits(mirrored(value, count), count);
  return {
    bits,
    code,
    symbol(s: number): void {
      if (s < 144) code(48 + s, 8);
      else if (s < 256) code(256 + s, 9);
      else if (s < 280) code(s - 256, 7);
      else code(s - 88, 8);
    },
    finish(): number[] {
      if (held > 0) out.push(waiting & 255);
      return out;
    },
  };
};

type Match = { readonly length: number; readonly back: number };

const makeMatcher = (data: Uint8Array) => {
  const newest = new Int32Array(KEYS).fill(-1);
  const older = new Int32Array(data.length).fill(-1);
  const keyAt = (i: number): number => ((data[i]! << 10) ^ (data[i + 1]! << 5) ^ data[i + 2]!) & (KEYS - 1);
  const agreeing = (i: number, j: number, most: number): number => {
    let n = 0;
    while (n < most && data[j + n] === data[i + n]) n++;
    return n;
  };
  return {
    enter(i: number): void {
      if (i + SHORTEST > data.length) return;
      const key = keyAt(i);
      older[i] = newest[key]!;
      newest[key] = i;
    },
    longest(i: number): Match {
      let best: Match = { length: 0, back: 0 };
      const most = Math.min(LONGEST, data.length - i);
      if (most < SHORTEST) return best;
      let j = newest[keyAt(i)]!;
      for (let left = CHAIN; left > 0 && j >= 0 && i - j <= WINDOW && best.length < most; left--) {
        const length = agreeing(i, j, most);
        if (length > best.length) best = { length, back: i - j };
        j = older[j]!;
      }
      return best;
    },
  };
};

const adlerOf = (data: Uint8Array): readonly [number, number] => {
  let a = 1;
  let b = 0;
  for (const v of data) {
    a = (a + v) % ADLER;
    b = (b + a) % ADLER;
  }
  return [b, a];
};

/** RFC 1950 round one RFC 1951 block in its fixed codes: no table of our own is sent, which costs a fifth in weight and spares building one. */
export const zlibOf = (data: Uint8Array): Uint8Array => {
  const stream = makeStream();
  const matcher = makeMatcher(data);
  stream.bits(0b011, 3);
  for (let i = 0; i < data.length;) {
    const { length, back } = matcher.longest(i);
    const taken = length < SHORTEST ? 1 : length;
    if (taken === 1) stream.symbol(data[i]!);
    else {
      const l = lastAtMost(LENGTHS, length);
      const d = lastAtMost(DISTANCES, back);
      stream.symbol(END + 1 + l);
      stream.bits(length - LENGTHS[l]!.base, LENGTHS[l]!.extra);
      stream.code(d, 5);
      stream.bits(back - DISTANCES[d]!.base, DISTANCES[d]!.extra);
    }
    for (let n = 0; n < taken; n++) matcher.enter(i + n);
    i += taken;
  }
  stream.symbol(END);
  const sums = adlerOf(data).flatMap((v) => [v >> 8, v & 255]);
  return Uint8Array.from([0x78, 0x01, ...stream.finish(), ...sums]);
};
