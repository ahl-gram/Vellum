export type JpegWriter = {
  bytes(values: ReadonlyArray<number>): void;
  bits(value: number, length: number): void;
  finish(): Uint8Array;
};

export const makeWriter = (): JpegWriter => {
  let kept = new Uint8Array(1 << 20);
  let count = 0;
  let waiting = 0;
  let held = 0;
  const put = (byte: number): void => {
    if (count === kept.length) {
      const grown = new Uint8Array(count * 2);
      grown.set(kept);
      kept = grown;
    }
    kept[count++] = byte;
  };
  const bits = (value: number, length: number): void => {
    waiting = (waiting << length) | value;
    held += length;
    while (held >= 8) {
      held -= 8;
      const byte = (waiting >> held) & 255;
      put(byte);
      if (byte === 255) put(0);
    }
    waiting &= (1 << held) - 1;
  };
  return {
    bytes: (values) => values.forEach(put),
    bits,
    finish() {
      if (held > 0) bits((1 << (8 - held)) - 1, 8 - held);
      put(0xff);
      put(0xd9);
      return kept.slice(0, count);
    },
  };
};
