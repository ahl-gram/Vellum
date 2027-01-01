import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { encodeJpeg } from "../../../src/render/paint/jpeg.ts";
import { layPlanes } from "../../../src/render/paint/planes.ts";
import { READING_STEPS, readSheet, type RoundedPart } from "../../../src/render/paint/reading.ts";
import { seatStamps } from "../../../src/render/paint/seats.ts";
import { faultsOf, rowOf, shortHash, totalsOf, type MeasuredSheet } from "../../../test-support/paint-pins.ts";
import {
  CLOSE_UP,
  PAINTED,
  paintingOf,
  readingOf,
  sourceOf,
  viewOf,
  type SheetReading,
} from "../../../test-support/paint-sheets.ts";

const STAGE_ONE_PARTS = ["sheet", "land", "temperature", "growth", "rivers", "coast", "towns", "names", "reeds"];
const ROUNDED = Object.keys(READING_STEPS) as RoundedPart[];
const STAGE_ONE = [
  "1 91b0b433 f8c4a4c7 adc2e349 9f965079 756d4416 53f87f9f bd089313 baef263f c5099b48",
  "2 2ba84861 34f270a6 9eee7189 768588b4 65c8ad85 259e509e b66af978 130a1ef9 3502a6a2",
  "3 5988f265 56abf03e a8a317d7 61d6016c ef51f59e 5271b381 e8af69e9 55058c48 9ec1bd62",
  "4 2b954382 b097e8c8 62c5fb83 7469d5fc f46c922c 85c7d74e fb73a095 04d5a21d 22af4ff0",
  "5 4a5ab8e9 115e3346 88735292 5b8445b5 3ca66548 68364f14 8f710083 1ca98ef9 2626e9d1",
  "6 aca013dd d8fe8f6f d169989b 67860dbd ad45c098 3eaa5778 fc065048 10a88061 099df154",
  "7 a6d11949 0bd84a73 3b3d68fc 0e9c0c6d f753542f 21ee4552 c3a80a95 944a5cc8 d666f166",
  "8 cc4123ae 163261fb 2cbe961e 75e85da3 b2bd6523 517361de b746cf89 f2cabe14 e09eb6fc",
  "9 661a1a0f af5bbb3b d584c3fd ffdfd895 63bf9346 4e654a99 205070e3 cd5be304 3e0b4d0b",
  "10 a72cfc6b 49a1d8b2 0d5df2e0 3d41ed96 c9924f8f f42a0db7 c58221f3 3b8075c4 0584c917",
  "11 cf676fdb f3e34ce8 a190f825 7cc81244 f5b0674f 41bcd951 31a51953 6867d28d 162310b2",
  "12 6f536a41 04c96c91 f1fae90c 59f1ac87 ebb60c9e d9110163 239ecc06 29b5d660 80af92d2",
  "13 9cad09ca 2df6d87a 1800b0b7 68754e2f 005ab245 034b5f9b c2566dab ee40bc24 0b499a74",
  "14 0660c66d 387feccb cf90e584 97591083 0fdbcfe9 96f39685 311f0c7a 403e177f 24137a71",
  "15 69ea4115 af8a43dc a8e39d54 34326808 44926631 4d0961ca a897a9ef 4892956d 61d4ccac",
  "16 f6eb623e 83074034 9d6a93a3 563efbaf c1939bd6 1a995997 136931ca ba38c4b3 0d19b8f5",
  "17 12553940 affaead3 cbecb370 a11ae020 4312f5a8 6bc49bb2 4def6ea8 3d3197c9 f4e242e0",
  "18 13a56e80 070abe35 83aedd7a a4e76bb7 7022c973 9cf33e5f 8e63e93c 7c253e7a 446be404",
  "19 2f04fb81 9c506038 b5e4e9dc 518d7d1f e3718135 02160cb4 ea4b22c3 dfebf912 4d5d9f96",
  "20 05e870e5 a2295f03 3681a24a 2c37848f b8d7817a ce5ee9a7 af36b8f9 c09dfc9b b8a18c45",
  "21 04df1fa5 d4a9076b 5bc6f25d b78faf3d 9609bf86 98064ae2 ba8b5cb0 105679df debcc4b8",
  "22 d432c878 bc5d25ee a70eeff5 e38284b9 63418073 ac0069eb 2aee9630 060a863f f7b40f80",
  "23 a83d6dd0 8cd1b4a2 ee833c06 dce4b44a 52042e49 5f428f47 b450d736 0d7af668 e1383512",
  "24 e8078405 113c3c36 a3c9e785 2d08cd69 12c59b40 977859cd 893b05dd 3ada5841 62f4ac65",
  "25 567bb060 ac10c6bd eb303d98 0aaac283 067d286c 38fd861b 22d68a47 f07bb4dc 9aa6e8d8",
  "26 0e6c17fb b3b04c1d b9add485 021d371d 35b33f28 2340ce5f 3cf105a6 c7761343 2e64af97",
  "27 060f75f0 0e8533c3 36e2b7e4 cf9005c2 718490d4 bb183917 0f187b02 2a915049 c87175de",
  "28 a711c25e b7eefa96 1a42f9c1 7b5bc5df 6d52be87 68cb9d63 3bcde136 247dee04 1eac71e4",
  "29 c3ac57d3 d6676dc2 b245d2d1 624d4587 cd7e8039 0b10af2b ae65d98d e2506c88 1c011ad5",
  "30 a044561c 19737996 01493428 313d35ae ab429791 04cb65f6 b54548b2 edecf7a7 a4e38853",
  "31 02ddab3d da456391 439ba956 718b49fa bc5fba11 af154da4 3fd5e9f7 81d765e7 b88bf11f",
  "32 ebbd3675 315f0582 f85139bf de4cb06a 720f7bc7 109982f7 8a520b55 741017c7 693188c7",
  "33 afd08b9c 9a3d455c 7b1a86b6 0e73481f deb0d4d2 edcaa7da b43704a7 a18b4f88 a616b998",
  "34 a9cb45e0 4fba95d9 ac51a63d c70ee4be fa1dfcf5 57cc9e10 b20d2157 04311779 1632f5b1",
  "35 c113d624 532c7007 9e52afcc 032f0959 254fa45c 45c14341 57251ef6 5f124093 bcaf19e8",
  "36 d4d794ee 4730c084 e14a44f2 c7493088 14a464f1 70710df4 abf07b7a 8259297b 96064c51",
  "37 b6505538 331f6820 79c0e421 f84aa8a4 54d8e75d fc9f80a6 97fc2b23 7903bc65 4479c287",
  "38 6a0e9204 3e2fd2d3 71501039 f07422d2 3a2d83af bf9a75a6 33b4f25f ce991a42 d8b10e82",
  "39 d9866860 6abd2e3b 233b0304 951ebfa2 affba617 757f3ab1 a5b7f0cd 969e84fc deaa739b",
  "40 fc2f9e5e 8330927e 9d26b9a5 359759b3 686157af 3edd4d11 8cc310a0 78531d12 e8db9d57",
  "41 3d5218ea 386e8ea9 820fb534 04e8e2eb b326fddd 5529a2be 82c08b26 1e902ae2 8c0928ec",
  "42 a5b9156a 7b97a596 4ce3b253 30800e03 ac6b56a9 8e19d5cb 6230406d ac60944c bd2877c8",
  "43 7c3176fc c1571bde bff7e643 b8c0a6ac 60751b32 a3401592 92ccd708 34f1455b 52b605de",
  "44 f5fcfe0b 1dcb4ead 433918fc 60846b79 084dd597 eef458ac ec4250a4 6517ff92 780ace71",
  "45 78beb971 e781fee3 bf9bf51f 48b9d46f 6b4647b8 dad37a95 fc6a9969 8a0e725a d2cf6491",
  "46 1cb28648 8a2c546a 19613937 febad8c7 c10aac92 46743805 5318baaf bdf688b6 b77ac2ae",
  "47 63b629b5 677d5f19 5969d619 02922437 10b00bf5 154e0e45 5da14667 9a122546 300ce307",
  "48 cd535498 df50a85c f245ba2a fbc5fa60 bc372cc4 237dcea0 22d61adb db699141 f20c1903",
  "49 afe1fa19 08e8bc1c eefe59bc 1d4642e6 9de14b75 505a7a23 ff6c9037 18d82e5a bea214c6",
  "50 52e18333 45a8f456 2449fc8c 694317b8 2478f113 2b9cc003 a1c96006 b0838c82 5a07360c",
  "51 7986fc93 32533026 12448c19 fe5e519d f9086350 48e57e9f c0f2d7d8 843de37e 8ec32e94",
  "52 3380cc31 f56b1db9 ca191f43 eab708ad ade89e65 f79751b8 918a334a c98085ee 4d78a370",
  "53 ddfea0e2 6cb4fff8 c098eee4 c134cfa7 dd3f0099 dd17d9f7 fdca9931 3c70de68 36756f76",
  "54 2faf7dcd 0fe5eb6c afe12e53 eec18f47 d60b63db d3dd46c9 1d8f8788 247263f1 14c24936",
  "55 0f22eb79 c273f611 6ed34ee4 bfe1e8ff 779e83ff 71c76a2d 842f35bb 4858e97c 9b8736c3",
  "56 1c2f6591 3c02adcf 6911d36a 883183e5 c5d8a618 556f96e4 b9b6439a 667071c3 950c221b",
  "57 012a8da2 650a271c 582bf3cb b87d7e93 cd0dd387 f87ace03 a9aad05f e2073c91 f6656455",
  "58 3f79cf15 8fbb19c4 a3eab7ad ecc93a07 5604fc76 69e9c67a 7ac2462c 3f930ac1 dd2c5f7d",
  "59 4d3758e9 72ce35a3 e74d91ad fe29b3d4 bc89ab35 2fdd5ea6 7a60fde3 b5f0aa51 1fcbd1cf",
  "60 1459fb93 77d3da56 d2aacd6a fe7c5dfd 7014cd6d ecff8bbb f8ccbddc 411eedcd 877667b4",
  "61 5590de48 a1cccf41 abc0c8ff e208b25c a572c472 dec39dfc 62e57fc3 1ce0e357 518dabba",
  "close-up-34 a9cb45e0 b62f8dd8 a5b4f3f1 306b5565 8504aee3 7b2ddb41 8ce5ebb5 a8989e7a 1e7a47ad",
];

const readsOf = (name: string, part: unknown, { nearest }: SheetReading): string => {
  if (name === "towns" || name === "names") return JSON.stringify(part);
  const edge = nearest.find((n) => n.part === name);
  return edge === undefined
    ? totalsOf(part)
    : `${totalsOf(part)}; nearest an edge #${edge.index} at ${edge.value}, ${edge.distance} away`;
};

const machineLine = (read: ReadonlyArray<SheetReading>): string => {
  const hashes = ROUNDED.map((part) => {
    const hash = createHash("sha256");
    for (const { raw } of read) hash.update(Float64Array.from(raw[part]));
    return `${part} ${hash.digest("hex").slice(0, 8)}`;
  });
  const count = read.reduce((sum, { raw }) => sum + ROUNDED.reduce((n, part) => n + raw[part].length, 0), 0);
  return `${process.platform} ${process.arch}, Node ${process.version}: ${count} values read; before rounding, ${hashes.join(", ")}`;
};

const nearestLine = (sheets: ReadonlyArray<string>, read: ReadonlyArray<SheetReading>): string => {
  const found = ROUNDED.map((part) => {
    const [first] = read
      .flatMap(({ nearest }, i) => nearest.filter((n) => n.part === part).map((n) => ({ ...n, sheet: sheets[i] })))
      .toSorted((a, b) => a.distance - b.distance);
    return first === undefined
      ? `${part} read no value`
      : `${part} sheet ${first.sheet} #${first.index} at ${first.value}, ${first.distance} away`;
  });
  return `nearest an edge over all sheets: ${found.join("; ")}`;
};

test("stage one: the reading of sixty one worlds and a close-up is the same on every machine, part by part (Issue #1615)", (t) => {
  const sheets = [...Array.from({ length: 61 }, (_, i) => String(i + 1)), CLOSE_UP];
  assert.deepEqual(
    STAGE_ONE.map((row) => row.split(" ")[0]),
    sheets,
    "a sheet of stage one has no row, or a row has no sheet",
  );
  const read = sheets.map(readingOf);
  const measured = read.map((sheet, i): MeasuredSheet => {
    assert.deepEqual(Object.keys(sheet.reading), STAGE_ONE_PARTS, "the reading holds a part stage one does not pin");
    return {
      sheet: sheets[i]!,
      parts: Object.entries(sheet.reading).map(([name, part]) => ({
        name,
        hash: shortHash(part),
        reads: readsOf(name, part, sheet),
      })),
    };
  });
  const machine = machineLine(read);
  t.diagnostic(`stage one: ${machine}`);
  t.diagnostic(`stage one: ${nearestLine(sheets, read)}`);
  const faults = faultsOf("stage one", STAGE_ONE, measured);
  const failing = measured.filter(({ sheet }) => faults.some((f) => f.startsWith(`stage one, sheet ${sheet}:`)));
  assert.ok(
    faults.length === 0,
    [machine, ...faults, "The rows as read here, to paste only where the change is meant:", ...failing.map(rowOf)].join(
      "\n",
    ),
  );
});

test("every number the reading takes from a world passes through the one rounding (Issue #1615)", () => {
  const reading = readSheet(sourceOf("42"), () => 7);
  const rounded = Object.entries(reading).filter(([name]) => name !== "sheet" && name !== "growth");
  assert.ok(rounded.length > 0, "the reading holds no rounded part, so this reads nothing");
  for (const [name, part] of rounded) {
    const numbers: unknown[] = [];
    JSON.stringify(part, (_key, value: unknown) => {
      if (typeof value === "number") numbers.push(value);
      return value;
    });
    assert.ok(numbers.length > 0, `${name} holds no number, so this reads nothing`);
    assert.deepEqual([...new Set(numbers)], [7], `${name} holds a number that skipped the rounding`);
  }
});

const STAGE_TWO_PARTS = ["cover", "shore", "relief", "warmth", "growth", "woods", "sand", "rivers", "seats", "colours"];
const STAGE_TWO = [
  "42 0306f896 7bc57a7d 9502d2b7 dca7d51e b1f59050 ab78b646 798e8455 46082b5f 5fdc91ac e1fa7777",
  "61 83f6fcae 2369ce87 06de5f8a dc781e9b d9dbfa0b 773026c8 b914787a 9f73a3af 59ce7aff da9a5e35",
  "47 92d7cf2e 55512776 81ba2d15 592aeef4 3589c5e2 531809e6 c9bc123c 7bc88d0e de62a004 a50420ac",
  "34 cf1978d4 c7fc0fb7 964f4eb5 c6bc2f3a 683c87de 51d387e4 798e8455 98a1c984 a11d3a75 edfcaf0c",
  "close-up-34 3e1eeb04 cf1f89c2 dd132be3 f80b6fe4 5ef87ea2 a2a7778d 798e8455 b3df2f5d 00ac5a99 e789ec2d",
];

const seatsRead = (seats: ReturnType<typeof seatStamps>): string =>
  ["peak", "hill", "tree"].map((kind) => `${seats.filter((s) => s.kind === kind).length} ${kind}s`).join(", ");

test("stage two: five painted sheets are the same on every machine, plane by plane, seat by seat and colour by colour (Issue #1615)", () => {
  assert.deepEqual(
    STAGE_TWO.map((row) => row.split(" ")[0]),
    [...PAINTED],
    "a sheet of stage two has no row, or a row has no sheet",
  );
  const measured = PAINTED.map((sheet): MeasuredSheet => {
    const { reading } = readingOf(sheet);
    const view = viewOf(sheet);
    const planes = layPlanes(reading, view);
    const seats = seatStamps(reading, planes);
    const { rgb } = paintingOf(sheet);
    const made: Readonly<Record<string, unknown>> = { ...planes, seats, colours: rgb };
    return {
      sheet,
      parts: STAGE_TWO_PARTS.map((name) => ({
        name,
        hash: shortHash(made[name]),
        reads: name === "seats" ? seatsRead(seats) : totalsOf(made[name]),
      })),
    };
  });
  const faults = faultsOf("stage two", STAGE_TWO, measured);
  const failing = measured.filter(({ sheet }) => faults.some((f) => f.startsWith(`stage two, sheet ${sheet}:`)));
  const firsts = failing.map(({ sheet, parts }) => {
    const pins =
      STAGE_TWO.find((row) => row.startsWith(`${sheet} `))
        ?.split(" ")
        .slice(1) ?? [];
    return `sheet ${sheet}, first to differ: ${parts.find((p, i) => p.hash !== pins[i])?.name}`;
  });
  assert.ok(
    faults.length === 0,
    [
      `${process.platform} ${process.arch}, Node ${process.version}`,
      ...faults,
      ...firsts,
      "The rows as read here, to paste only where the change is meant:",
      ...failing.map(rowOf),
    ].join("\n"),
  );
});

const QUALITY = 80;
const STAGE_THREE = ["42 d0196844", "61 32c08ce8", "47 d0287213", "34 5202ed6d", "close-up-34 d534cb65"];

test("stage three: the pictures our encoder writes of the five painted sheets are the same on every machine (Issue #1615)", () => {
  assert.deepEqual(
    STAGE_THREE.map((row) => row.split(" ")[0]),
    [...PAINTED],
    "a sheet of stage three has no row, or a row has no sheet",
  );
  const measured = PAINTED.map((sheet): MeasuredSheet => {
    const jpeg = encodeJpeg(paintingOf(sheet), QUALITY);
    return { sheet, parts: [{ name: "jpeg", hash: shortHash(jpeg), reads: totalsOf(jpeg) }] };
  });
  const faults = faultsOf("stage three", STAGE_THREE, measured);
  assert.ok(
    faults.length === 0,
    [
      `${process.platform} ${process.arch}, Node ${process.version}`,
      ...faults,
      "The rows as read here, to paste only where the change is meant:",
      ...measured.map(rowOf),
    ].join("\n"),
  );
});
