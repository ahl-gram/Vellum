import assert from "node:assert/strict";
import { test } from "node:test";
import { memoryTree } from "../../scripts/review/comment-judge/tree.ts";
import { functionsAt, functionsIn, UNREAD_FORMS } from "../../scripts/review/copy-hunt/functions.ts";
import { ALPHA, ALPHA_COPY, KINDS, OTHER, TINY } from "../../test-support/copy-hunt-fixtures.ts";

const OTHER_FORMS = [
  "class Box {",
  "  private size = 0;",
  "  constructor(size: number) {",
  "    this.size = size;",
  "  }",
  "  get area(): number {",
  "    return this.size * this.size;",
  "  }",
  "  set area(value: number) {",
  "    this.size = Math.sqrt(value);",
  "  }",
  "}",
  "let later: (n: number) => number;",
  "later = (n: number): number => n + 1;",
  "const holder: { p?: (n: number) => number } = {};",
  "holder.p = (n: number): number => n * 2;",
  "declare class Ghost { constructor(size: string); get shape(): number; }",
  "abstract class Shape { abstract get span(): number; }",
  "let g: (n: number) => number;",
  "g = function (n: number): number { return n; };",
  "let h: (() => number) | undefined;",
  "h ??= () => 1;",
  "let i: (() => number) | undefined;",
  "i ||= () => 2;",
  "let j: (() => number) | undefined;",
  "j &&= () => 3;",
  "let z: (() => number) | undefined;",
  "z = (() => 4);",
  "const a: { b?: () => number } = {};",
  "const c: { d?: () => number } = {};",
  "a.b = c.d = () => 6;",
  "",
].join("\n");
const SEVERAL = [
  "export const alphaOne = (n: number): number => n + 1,",
  "  betaOne = (n: number): number => n * 2;",
  "for (const step = (n: number): number => n - 1; ; ) break;",
  "",
].join("\n");

const WRAPPED = [
  "type Fn = (n: number) => number;",
  "const asDeclared = function (n: number): number { return n + 1; } as Fn;",
  "const satisfiesDeclared = function (n: number): number { return n + 2; } satisfies Fn;",
  "const bangDeclared = function (n: number): number { return n + 3; }!;",
  "const angleDeclared = <Fn>function (n: number): number { return n + 4; };",
  "const parenDeclared = ((n: number): number => n + 5);",
  "const stacked = ((n: number): number => n + 6) as unknown as Fn;",
  "const table = {",
  "  member: function (n: number): number { return n + 7; } as Fn,",
  "  parenMember: ((n: number): number => n + 8),",
  "};",
  "let assigned: Fn;",
  "assigned = function (n: number): number { return n + 9; } satisfies Fn;",
  "let maybe: Fn | undefined;",
  "maybe ??= function (n: number): number { return n + 10; }!;",
  "",
].join("\n");
const NAMED = [
  "type Fn = (n: number) => number;",
  "class Tray {",
  "  private size = 0;",
  "  grow = (n: number): number => n + this.size;",
  "  private shrink = function (n: number): number { return n - 1; };",
  "  static twice = function (n: number): number { return n * 2; } as Fn;",
  "}",
  "let inner: Fn;",
  "const outer = inner = (n: number): number => n + 11;",
  "",
].join("\n");
const DEFAULT_ARROW = "export default (n: number): number => n + 12;\n";
const DEFAULT_FUNCTION = "export default function (n: number): number {\n  return n + 13;\n}\n";
const rows = (path: string, text: string): [string, number, number, string][] =>
  functionsIn(path, text).map((f) => [f.name, f.line, f.end, f.norm]);

test("a function declaration, a const arrow or function expression, a method, getter, setter or constructor with a body, an object-literal member and an arrow or function assigned to an existing name are read at any depth, with the owner's name, the lines and the text with comments removed, and each declarator of a statement that declares several, or of a for loop, on its own", () => {
  const fns = functionsIn("src/k.ts", KINDS);
  assert.deepEqual(
    fns.map((f) => [f.name, f.line, f.end]),
    [
      ["declared", 1, 4],
      ["arrow", 5, 5],
      ["expression", 6, 8],
      ["Store.get", 10, 12],
      [".read", 15, 15],
      [".write", 16, 16],
      ["outer", 18, 21],
      ["inner", 19, 19],
    ],
  );
  assert.equal(
    fns[0]!.body,
    "export function declared(first: number, second: number): number {\n  return first + second;\n}",
  );
  assert.equal(fns[1]!.body, "const arrow = (value: number): number => value * 2;");
  assert.deepEqual(
    functionsIn("src/u.ts", OTHER_FORMS).map((f) => [f.name, f.line, f.end, f.norm]),
    [
      ["Box.constructor", 3, 5, "constructor(size: number) { this.size = size; }"],
      ["Box.get area", 6, 8, "get area(): number { return this.size * this.size; }"],
      ["Box.set area", 9, 11, "set area(value: number) { this.size = Math.sqrt(value); }"],
      ["later", 14, 14, "later = (n: number): number => n + 1;"],
      ["holder.p", 16, 16, "holder.p = (n: number): number => n * 2;"],
      ["g", 20, 20, "g = function (n: number): number { return n; };"],
      ["h", 22, 22, "h ??= () => 1;"],
      ["i", 24, 24, "i ||= () => 2;"],
      ["j", 26, 26, "j &&= () => 3;"],
      ["z", 28, 28, "z = (() => 4);"],
      ["a.b", 31, 31, "a.b = c.d = () => 6;"],
      ["c.d", 31, 31, "c.d = () => 6"],
    ],
  );
  const several = functionsIn("src/m.ts", SEVERAL);
  assert.deepEqual(
    several.map((f) => [f.name, f.line, f.end, f.norm]),
    [
      ["alphaOne", 1, 1, "alphaOne = (n: number): number => n + 1"],
      ["betaOne", 2, 2, "betaOne = (n: number): number => n * 2"],
      ["step", 3, 3, "step = (n: number): number => n - 1"],
    ],
  );
  assert.equal(new Set(several.map((f) => f.hash)).size, 3);
});

test("a function's names leave out the common words and one-letter names, its text collapses white space, and its hash is the first 16 hex digits of the text's sha256", () => {
  const a = functionsIn("src/a.ts", ALPHA)[0]!;
  assert.deepEqual(a.tokens, ["Item", "alpha", "item", "items", "left", "limit", "right", "sort", "weight"]);
  assert.deepEqual(functionsIn("src/e.ts", TINY)[0]!.tokens, ["tiny"]);
  assert.equal(
    a.norm,
    "export const alpha = (items: readonly Item[], limit: number): Item[] => items.filter((item) => item.weight <= limit).sort((left, right) => left.weight - right.weight);",
  );
  assert.equal(a.hash, "a070d6cdc7bcc32e");
  const copy = functionsIn("src/b.ts", ALPHA_COPY)[0]!;
  assert.equal(copy.hash, "a070d6cdc7bcc32e");
  assert.equal(copy.line, 2);
});

test("a tree's functions come root by root in path order, and a file that does not parse is listed as not read, never dropped", () => {
  const tree = memoryTree("t", {
    "src/b.ts": ALPHA_COPY,
    "src/a.ts": ALPHA,
    "e2e/z.ts": OTHER,
    "src/bad.ts": "export const = ;\n",
    "src/note.md": "x\n",
    "docs/c.ts": ALPHA,
    "src/types.d.ts": ALPHA,
  });
  const { fns, unread } = functionsAt(tree, ["e2e", "src"]);
  assert.deepEqual(
    fns.map((f) => f.file),
    ["e2e/z.ts", "src/a.ts", "src/b.ts"],
  );
  assert.equal(unread.length, 1);
  assert.equal(unread[0]!.file, "src/bad.ts");
  assert.ok(unread[0]!.reason.startsWith("src/bad.ts does not parse"), unread[0]!.reason);
});

test("a function wrapped in as, satisfies, !, an angle-bracket assertion or parentheses, once or several times, is read in a declaration, an object member or an assignment, with the whole statement or member as its text (Issue #1348)", () => {
  assert.deepEqual(rows("src/w.ts", WRAPPED), [
    ["asDeclared", 2, 2, "const asDeclared = function (n: number): number { return n + 1; } as Fn;"],
    [
      "satisfiesDeclared",
      3,
      3,
      "const satisfiesDeclared = function (n: number): number { return n + 2; } satisfies Fn;",
    ],
    ["bangDeclared", 4, 4, "const bangDeclared = function (n: number): number { return n + 3; }!;"],
    ["angleDeclared", 5, 5, "const angleDeclared = <Fn>function (n: number): number { return n + 4; };"],
    ["parenDeclared", 6, 6, "const parenDeclared = ((n: number): number => n + 5);"],
    ["stacked", 7, 7, "const stacked = ((n: number): number => n + 6) as unknown as Fn;"],
    [".member", 9, 9, "member: function (n: number): number { return n + 7; } as Fn"],
    [".parenMember", 10, 10, "parenMember: ((n: number): number => n + 8)"],
    ["assigned", 13, 13, "assigned = function (n: number): number { return n + 9; } satisfies Fn;"],
    ["maybe", 15, 15, "maybe ??= function (n: number): number { return n + 10; }!;"],
  ]);
});

test("a class field's arrow or function expression, wrapped or not, the outer name of a chained declaration beside its inner one, and an export default arrow or nameless function, named default, are read; a field that holds no function is not (Issue #1348)", () => {
  assert.deepEqual(
    {
      named: rows("src/n.ts", NAMED),
      arrow: rows("src/da.ts", DEFAULT_ARROW),
      nameless: rows("src/df.ts", DEFAULT_FUNCTION),
    },
    {
      named: [
        ["Tray.grow", 4, 4, "grow = (n: number): number => n + this.size;"],
        ["Tray.shrink", 5, 5, "private shrink = function (n: number): number { return n - 1; };"],
        ["Tray.twice", 6, 6, "static twice = function (n: number): number { return n * 2; } as Fn;"],
        ["outer", 9, 9, "const outer = inner = (n: number): number => n + 11;"],
        ["inner", 9, 9, "inner = (n: number): number => n + 11"],
      ],
      arrow: [["default", 1, 1, "export default (n: number): number => n + 12;"]],
      nameless: [["default", 1, 3, "export default function (n: number): number { return n + 13; }"]],
    },
  );
});

test("each form the reader declares unread, in every variant its text names, reads from each example only the functions the example lists, so the list cannot keep a form the reader has learned (Issue #1348)", () => {
  assert.notEqual(UNREAD_FORMS.length, 0);
  assert.deepEqual(
    UNREAD_FORMS.filter((u) => u.examples.length === 0).map((u) => u.form),
    [],
  );
  assert.deepEqual(
    UNREAD_FORMS.map((u) => [u.form, u.examples.map((e) => functionsIn("src/u.ts", e.text).map((f) => f.name))]),
    UNREAD_FORMS.map((u) => [u.form, u.examples.map((e) => e.read)]),
  );
});
