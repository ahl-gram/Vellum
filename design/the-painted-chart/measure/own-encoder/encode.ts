// Issue #1611, job three. A SPIKE, not the build: a baseline JPEG encoder written from ITU-T T.81 (its Annex K example tables, its Annex F coding), to price "write our own" against jpeg-js. Exact arithmetic only: + - * / on doubles, Math.floor and integer ops; the cosines are literals.

export type Pixels = { readonly rgb: Uint8Array | Uint8ClampedArray; readonly w: number; readonly h: number };

const ZIGZAG = [0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63];

// T.81 K.1 and K.2, in rows.
const LUMA_Q = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
const CHROMA_Q = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99, ...new Array<number>(32).fill(99)];

// T.81 K.3 to K.6: how many codes of each length, then the symbols.
const DC_LUMA = { counts: [0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], symbols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] };
const DC_CHROMA = { counts: [0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], symbols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] };
const hex = (s: string): number[] => s.match(/../g)!.map((b) => Number.parseInt(b, 16));
const AC_LUMA = { counts: [0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125], symbols: hex("01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9fa") };
const AC_CHROMA = { counts: [0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 119], symbols: hex("0001020311040521310612415107617113223281081442" + "91a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae2e3e4e5e6e7e8e9eaf2f3f4f5f6f7f8f9fa") };

type Table = { readonly counts: readonly number[]; readonly symbols: readonly number[] };
type Codes = { readonly code: Uint16Array; readonly size: Uint8Array };

function codesOf(t: Table): Codes {
  const code = new Uint16Array(256), size = new Uint8Array(256);
  let c = 0, k = 0;
  for (let len = 1; len <= 16; len++) {
    for (let i = 0; i < t.counts[len - 1]!; i++) {
      const s = t.symbols[k++]!;
      code[s] = c++;
      size[s] = len;
    }
    c <<= 1;
  }
  return { code, size };
}

const scaledQ = (base: readonly number[], quality: number): number[] => {
  const s = quality < 50 ? Math.floor(5000 / quality) : 200 - quality * 2;
  return base.map((v) => Math.min(255, Math.max(1, Math.floor((v * s + 50) / 100))));
};

// Half of cos(k pi / 16), k = 1 to 7, and half of 1/sqrt(2) for k = 4: literals, so no machine works them out.
const C1 = 0.4903926402016152, C2 = 0.46193976625564337, C3 = 0.4157348061512726, C4 = 0.3535533905932738, C5 = 0.2777851165098011, C6 = 0.19134171618254492, C7 = 0.09754516100806412;

function dct8(b: Float64Array, o: number, s: number): void {
  const a0 = b[o]!, a1 = b[o + s]!, a2 = b[o + 2 * s]!, a3 = b[o + 3 * s]!, a4 = b[o + 4 * s]!, a5 = b[o + 5 * s]!, a6 = b[o + 6 * s]!, a7 = b[o + 7 * s]!;
  const p0 = a0 + a7, p1 = a1 + a6, p2 = a2 + a5, p3 = a3 + a4, m0 = a0 - a7, m1 = a1 - a6, m2 = a2 - a5, m3 = a3 - a4;
  const e0 = p0 + p3, e1 = p1 + p2, e2 = p0 - p3, e3 = p1 - p2;
  b[o] = C4 * (e0 + e1);
  b[o + 4 * s] = C4 * (e0 - e1);
  b[o + 2 * s] = C2 * e2 + C6 * e3;
  b[o + 6 * s] = C6 * e2 - C2 * e3;
  b[o + s] = C1 * m0 + C3 * m1 + C5 * m2 + C7 * m3;
  b[o + 3 * s] = C3 * m0 - C7 * m1 - C1 * m2 - C5 * m3;
  b[o + 5 * s] = C5 * m0 - C1 * m1 + C7 * m2 + C3 * m3;
  b[o + 7 * s] = C7 * m0 - C5 * m1 + C3 * m2 - C1 * m3;
}

class Writer {
  bytes = new Uint8Array(1 << 20);
  n = 0;
  acc = 0;
  held = 0;
  byte(v: number): void {
    if (this.n === this.bytes.length) {
      const next = new Uint8Array(this.bytes.length * 2);
      next.set(this.bytes);
      this.bytes = next;
    }
    this.bytes[this.n++] = v;
  }
  word(v: number): void {
    this.byte(v >> 8);
    this.byte(v & 255);
  }
  bits(v: number, len: number): void {
    this.acc = (this.acc << len) | v;
    this.held += len;
    while (this.held >= 8) {
      const b = (this.acc >> (this.held - 8)) & 255;
      this.byte(b);
      if (b === 255) this.byte(0);
      this.held -= 8;
    }
    this.acc &= (1 << this.held) - 1;
  }
}

const sizeOf = (v: number): number => 32 - Math.clz32(v < 0 ? -v : v);

function block(w: Writer, b: Float64Array, q: readonly number[], prev: number, dc: Codes, ac: Codes, z: Int32Array): number {
  for (let i = 0; i < 64; i += 8) dct8(b, i, 1);
  for (let i = 0; i < 8; i++) dct8(b, i, 8);
  for (let i = 0; i < 64; i++) {
    const at = ZIGZAG[i]!, v = b[at]! / q[at]!;
    z[i] = v < 0 ? -Math.floor(0.5 - v) : Math.floor(v + 0.5);
  }
  const put = (v: number, len: number): void => w.bits(v < 0 ? v + (1 << len) - 1 : v, len);
  const d = z[0]! - prev, ds = sizeOf(d);
  w.bits(dc.code[ds]!, dc.size[ds]!);
  if (ds > 0) put(d, ds);
  let last = 63, run = 0;
  while (last > 0 && z[last] === 0) last--;
  for (let i = 1; i <= last; i++) {
    const v = z[i]!;
    if (v === 0) {
      run++;
      continue;
    }
    for (; run > 15; run -= 16) w.bits(ac.code[0xf0]!, ac.size[0xf0]!);
    const s = sizeOf(v), sym = (run << 4) | s;
    w.bits(ac.code[sym]!, ac.size[sym]!);
    put(v, s);
    run = 0;
  }
  if (last < 63) w.bits(ac.code[0]!, ac.size[0]!);
  return z[0]!;
}

function planes({ rgb, w, h }: Pixels): readonly [Float32Array, Float32Array, Float32Array] {
  const n = w * h, y = new Float32Array(n), u = new Float32Array(n), v = new Float32Array(n);
  for (let i = 0, p = 0; i < n; i++, p += 3) {
    const r = rgb[p]!, g = rgb[p + 1]!, b = rgb[p + 2]!;
    y[i] = 0.299 * r + 0.587 * g + 0.114 * b - 128;
    u[i] = -0.168736 * r - 0.331264 * g + 0.5 * b;
    v[i] = 0.5 * r - 0.418688 * g - 0.081312 * b;
  }
  return [y, u, v];
}

function head(o: Writer, p: Pixels, ql: number[], qc: number[], halved: boolean): void {
  o.word(0xffd8);
  for (const v of [0xffe0, 16, 0x4a46, 0x4946, 0x0001, 0x0100, 0x0001, 0x0001, 0x0000]) o.word(v);
  o.word(0xffdb);
  o.word(132);
  for (const [i, q] of [ql, qc].entries()) {
    o.byte(i);
    for (const at of ZIGZAG) o.byte(q[at]!);
  }
  o.word(0xffc0);
  o.word(17);
  o.byte(8);
  o.word(p.h);
  o.word(p.w);
  for (const v of [3, 1, halved ? 0x22 : 0x11, 0, 2, 0x11, 1, 3, 0x11, 1]) o.byte(v);
  o.word(0xffc4);
  o.word(2 + 4 * 17 + 12 + 12 + 162 + 162);
  for (const [id, t] of [[0x00, DC_LUMA], [0x10, AC_LUMA], [0x01, DC_CHROMA], [0x11, AC_CHROMA]] as const) {
    o.byte(id);
    for (const v of [...t.counts, ...t.symbols]) o.byte(v);
  }
  o.word(0xffda);
  o.word(12);
  for (const v of [3, 1, 0x00, 2, 0x11, 3, 0x11, 0, 63, 0]) o.byte(v);
}

export function encodeJpeg(p: Pixels, quality: number, halved = false): Uint8Array {
  const o = new Writer(), ql = scaledQ(LUMA_Q, quality), qc = scaledQ(CHROMA_Q, quality);
  head(o, p, ql, qc, halved);
  const [y, u, v] = planes(p), dcl = codesOf(DC_LUMA), acl = codesOf(AC_LUMA), dcc = codesOf(DC_CHROMA), acc = codesOf(AC_CHROMA);
  const b = new Float64Array(64), z = new Int32Array(64), { w, h } = p, prev = [0, 0, 0], side = halved ? 16 : 8;
  const full = (src: Float32Array, x0: number, y0: number): void => {
    for (let j = 0; j < 8; j++) {
      const row = Math.min(h - 1, y0 + j) * w;
      for (let i = 0; i < 8; i++) b[j * 8 + i] = src[row + Math.min(w - 1, x0 + i)]!;
    }
  };
  const half = (src: Float32Array, x0: number, y0: number): void => {
    for (let j = 0; j < 8; j++) {
      const r0 = Math.min(h - 1, y0 + 2 * j) * w, r1 = Math.min(h - 1, y0 + 2 * j + 1) * w;
      for (let i = 0; i < 8; i++) {
        const c0 = Math.min(w - 1, x0 + 2 * i), c1 = Math.min(w - 1, x0 + 2 * i + 1);
        b[j * 8 + i] = (src[r0 + c0]! + src[r0 + c1]! + src[r1 + c0]! + src[r1 + c1]!) / 4;
      }
    }
  };
  for (let y0 = 0; y0 < h; y0 += side)
    for (let x0 = 0; x0 < w; x0 += side) {
      for (let j = 0; j < side; j += 8)
        for (let i = 0; i < side; i += 8) {
          full(y, x0 + i, y0 + j);
          prev[0] = block(o, b, ql, prev[0]!, dcl, acl, z);
        }
      for (const [k, src] of [u, v].entries()) {
        (halved ? half : full)(src, x0, y0);
        prev[k + 1] = block(o, b, qc, prev[k + 1]!, dcc, acc, z);
      }
    }
  if (o.held > 0) o.bits((1 << (8 - o.held)) - 1, 8 - o.held);
  o.word(0xffd9);
  return o.bytes.slice(0, o.n);
}
