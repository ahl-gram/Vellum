import { blockWriter, type Channel } from "./jpeg-block.ts";
import { COLOUR, LIGHT, ZIGZAG, divisorsAt, type JpegTables } from "./jpeg-tables.ts";
import { makeWriter } from "./jpeg-writer.ts";
import type { Painting } from "./paint.ts";

const word = (v: number): ReadonlyArray<number> => [v >> 8, v & 255];
const segment = (marker: number, body: ReadonlyArray<number>): ReadonlyArray<number> => [
  0xff,
  marker,
  ...word(body.length + 2),
  ...body,
];
const codeTable = (id: number, { counts, symbols }: JpegTables["dc"]): ReadonlyArray<number> => [
  id,
  ...counts,
  ...symbols,
];

const headOf = (w: number, h: number, light: JpegTables, colour: JpegTables): ReadonlyArray<number> => [
  0xff,
  0xd8,
  ...segment(0xe0, [0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0]),
  ...segment(
    0xdb,
    [light, colour].flatMap(({ divisors }, id) => [id, ...ZIGZAG.map((at) => divisors[at]!)]),
  ),
  ...segment(0xc0, [8, ...word(h), ...word(w), 3, 1, 0x11, 0, 2, 0x11, 1, 3, 0x11, 1]),
  ...segment(0xc4, [
    ...codeTable(0x00, light.dc),
    ...codeTable(0x10, light.ac),
    ...codeTable(0x01, colour.dc),
    ...codeTable(0x11, colour.ac),
  ]),
  ...segment(0xda, [3, 1, 0x00, 2, 0x11, 3, 0x11, 0, 63, 0]),
];

export const encodeJpeg = (picture: Painting, quality: number): Uint8Array => {
  const { w, h } = picture;
  const light = { ...LIGHT, divisors: divisorsAt(LIGHT.divisors, quality) };
  const colour = { ...COLOUR, divisors: divisorsAt(COLOUR.divisors, quality) };
  const channels: ReadonlyArray<Channel> = [
    { weights: [0.299, 0.587, 0.114], middle: 128, tables: light },
    { weights: [-0.168736, -0.331264, 0.5], middle: 0, tables: colour },
    { weights: [0.5, -0.418688, -0.081312], middle: 0, tables: colour },
  ];
  const out = makeWriter();
  out.bytes(headOf(w, h, light, colour));
  const writers = channels.map((channel) => blockWriter(picture, channel, out));
  for (let y0 = 0; y0 < h; y0 += 8) {
    for (let x0 = 0; x0 < w; x0 += 8) for (const write of writers) write(x0, y0);
  }
  return out.finish();
};
