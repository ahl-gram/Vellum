import { createHash } from "node:crypto";
import ts from "typescript";
import { isTsUnderRoots } from "../../../test-support/ts-under-roots.ts";
import { parseTs, withoutComments } from "../comment-judge/parse.ts";
import type { Tree } from "../comment-judge/tree.ts";

// 2026-11-10, Issue #1319: the scan's population; at f8f9c967, 1,986 of 7,722 functions have fewer than six names and 5 pass 6,000 characters.
export const MIN_TOKENS = 6;
export const MAX_CHARS = 6000;
export type Fn = {
  readonly file: string;
  readonly line: number;
  readonly end: number;
  readonly name: string;
  readonly body: string;
  readonly norm: string;
  readonly tokens: readonly string[];
  readonly hash: string;
};
export type Unread = { readonly file: string; readonly reason: string };

const COMMON = new Set(
  "const let var function return if else for of in while do new await async true false null undefined typeof instanceof this break continue throw try catch finally switch case default import export from as type interface readonly void number string boolean test it assert equal deepEqual strictEqual deepStrictEqual ok match throws length map filter some every forEach push slice join Math".split(
    " ",
  ),
);
export const tokensOf = (body: string): string[] =>
  [...new Set((body.match(/[A-Za-z_$][\w$]*/g) ?? []).filter((t) => t.length > 1 && !COMMON.has(t)))].sort();

export const hashOf = (norm: string): string => createHash("sha256").update(norm).digest("hex").slice(0, 16);

export type UnreadExample = { readonly text: string; readonly read: readonly string[] };
export type UnreadForm = { readonly form: string; readonly examples: readonly UnreadExample[] };
export const UNREAD_FORMS: readonly UnreadForm[] = [
  {
    form: "an argument, to a call or to new, the body of a test(...) call included",
    examples: [
      { text: "weigh((n: number): number => n + 1);\n", read: [] },
      { text: "new Box((n: number): number => n + 1);\n", read: [] },
      { text: 'test("weighs", (): void => {});\n', read: [] },
    ],
  },
  {
    form: "a branch of a ternary or a side of ??, || or &&",
    examples: [
      { text: "const pick = ready ? (n: number): number => n : (n: number): number => -n;\n", read: [] },
      { text: "const pick = ((n: number): number => n) ?? ((n: number): number => -n);\n", read: [] },
      { text: "const pick = ((n: number): number => n) || ((n: number): number => -n);\n", read: [] },
      { text: "const pick = ((n: number): number => n) && ((n: number): number => -n);\n", read: [] },
    ],
  },
  {
    form: "the last operand of a comma, as in (0, fn)",
    examples: [{ text: "const viaComma = (0, (n: number): number => n);\n", read: [] }],
  },
  {
    form: "a default value, a parameter's or a destructured name's",
    examples: [
      { text: "function g(step = (n: number): number => n): number {\n  return step(1);\n}\n", read: ["g"] },
      { text: "const { step = (n: number): number => n } = options;\n", read: [] },
      { text: "const [first = (n: number): number => n] = steps;\n", read: [] },
    ],
  },
  { form: "an array element", examples: [{ text: "const steps = [(n: number): number => n];\n", read: [] }] },
];
export const READER_BLIND_SPOTS = `a function no declaration, assignment, object or class member or default export holds directly or through a wrapper or another assignment (among them ${UNREAD_FORMS.map((u) => u.form).join("; ")})`;

const declaredBy = (node: ts.VariableDeclaration): ts.Node =>
  ts.isVariableDeclarationList(node.parent) &&
  node.parent.declarations.length === 1 &&
  ts.isVariableStatement(node.parent.parent)
    ? node.parent.parent
    : node;

const ASSIGNING = new Set([
  ts.SyntaxKind.EqualsToken,
  ts.SyntaxKind.QuestionQuestionEqualsToken,
  ts.SyntaxKind.BarBarEqualsToken,
  ts.SyntaxKind.AmpersandAmpersandEqualsToken,
]);

const peeled = (node: ts.Expression): ts.Expression =>
  ts.isParenthesizedExpression(node) ||
  ts.isAsExpression(node) ||
  ts.isSatisfiesExpression(node) ||
  ts.isNonNullExpression(node) ||
  ts.isTypeAssertionExpression(node)
    ? peeled(node.expression)
    : node;

const holdsFunction = (node: ts.Expression): boolean => {
  const inner = peeled(node);
  return (
    ts.isArrowFunction(inner) ||
    ts.isFunctionExpression(inner) ||
    (ts.isBinaryExpression(inner) && ASSIGNING.has(inner.operatorToken.kind) && holdsFunction(inner.right))
  );
};

export const functionsIn = (path: string, text: string): Fn[] => {
  const comments = parseTs(path, text).comments;
  const sf = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const out: Fn[] = [];
  const push = (name: string, node: ts.Node): void => {
    const start = node.getStart(sf);
    const body = withoutComments(text, start, node.getEnd(), comments).replace(/\n\s*\n/g, "\n");
    const norm = body.replace(/\s+/g, " ").trim();
    out.push({
      file: path,
      line: sf.getLineAndCharacterOfPosition(start).line + 1,
      end: sf.getLineAndCharacterOfPosition(node.getEnd()).line + 1,
      name,
      body,
      norm,
      tokens: tokensOf(body),
      hash: hashOf(norm),
    });
  };
  const visit = (node: ts.Node, owner: string): void => {
    if (ts.isFunctionDeclaration(node) && node.body) push(node.name?.text ?? "default", node);
    else if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer !== undefined &&
      holdsFunction(node.initializer)
    )
      push(node.name.text, declaredBy(node));
    else if (ts.isMethodDeclaration(node) && node.body) push(`${owner}.${node.name.getText(sf)}`, node);
    else if (
      (ts.isPropertyAssignment(node) || ts.isPropertyDeclaration(node)) &&
      node.initializer !== undefined &&
      holdsFunction(node.initializer)
    )
      push(`${owner}.${node.name.getText(sf)}`, node);
    else if ((ts.isGetAccessorDeclaration(node) || ts.isSetAccessorDeclaration(node)) && node.body)
      push(`${owner}.${ts.isGetAccessorDeclaration(node) ? "get" : "set"} ${node.name.getText(sf)}`, node);
    else if (ts.isConstructorDeclaration(node) && node.body) push(`${owner}.constructor`, node);
    else if (ts.isExportAssignment(node) && holdsFunction(node.expression)) push("default", node);
    else if (ts.isBinaryExpression(node) && ASSIGNING.has(node.operatorToken.kind) && holdsFunction(node.right))
      push(node.left.getText(sf), ts.isExpressionStatement(node.parent) ? node.parent : node);
    const next = ts.isClassDeclaration(node) && node.name ? node.name.text : owner;
    ts.forEachChild(node, (child) => visit(child, next));
  };
  visit(sf, "");
  return out;
};

export const functionsAt = (
  tree: Tree,
  roots: readonly string[],
): { readonly fns: readonly Fn[]; readonly unread: readonly Unread[] } => {
  const fns: Fn[] = [];
  const unread: Unread[] = [];
  for (const root of roots)
    for (const file of tree.list(root)) {
      if (!isTsUnderRoots(roots, file)) continue;
      try {
        fns.push(...functionsIn(file, tree.read(file)));
      } catch (error) {
        unread.push({ file, reason: error instanceof Error ? error.message : String(error) });
      }
    }
  return { fns, unread };
};
