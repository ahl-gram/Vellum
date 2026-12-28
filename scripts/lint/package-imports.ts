import type { Rule } from "eslint";
import { readFileSync } from "node:fs";
import { isBuiltin } from "node:module";
import { resolve } from "node:path";
import { wholeString } from "./source-shape.ts";

type Manifest = { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
type Seat = { source?: Rule.Node | null; importKind?: string; exportKind?: string };

const MANIFEST = JSON.parse(readFileSync(resolve(import.meta.dirname, "..", "..", "package.json"), "utf8")) as Manifest;
const INSTALLED: ReadonlySet<string> = new Set(Object.keys(MANIFEST.dependencies ?? {}));
const DECLARED: ReadonlySet<string> = new Set([...INSTALLED, ...Object.keys(MANIFEST.devDependencies ?? {})]);

const packageName = (specifier: string): string | null => {
  if (/^[./#]/.test(specifier) || /^[a-z][a-z0-9+.-]*:/i.test(specifier) || isBuiltin(specifier)) return null;
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
};
const declared = (name: string, typeOnly: boolean): boolean =>
  DECLARED.has(name) || (typeOnly && DECLARED.has(`@types/${name}`));

const packagesJudged = (
  context: Rule.RuleContext,
  refused: (name: string, typeOnly: boolean) => boolean,
): Rule.RuleListener => {
  const judge = (source: Rule.Node | null | undefined, typeOnly: boolean): void => {
    const text = wholeString(source);
    const name = text === null ? null : packageName(text);
    if (source && name !== null && refused(name, typeOnly))
      context.report({ node: source, messageId: "found", data: { name } });
  };
  const seat = (node: Rule.Node): Seat => node as unknown as Seat;
  return {
    ImportDeclaration: (node) => judge(seat(node).source, seat(node).importKind === "type"),
    ExportNamedDeclaration: (node) => judge(seat(node).source, seat(node).exportKind === "type"),
    ExportAllDeclaration: (node) => judge(seat(node).source, seat(node).exportKind === "type"),
    ImportExpression: (node) => judge(seat(node).source, false),
    TSImportType: (node: Rule.Node) => judge(seat(node).source, true),
  };
};

const packageImportDeclared: Rule.RuleModule = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      found:
        "{{name}} is imported here, but package.json declares it in neither dependencies nor devDependencies (an import type may declare its @types twin instead): it resolves only while another package pulls it in, and breaks the day that package drops it (Issue #826)",
    },
  },
  create: (context) => packagesJudged(context, (name, typeOnly) => !declared(name, typeOnly)),
};

const srcPackageInstalled: Rule.RuleModule = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      found:
        "{{name}} runs here in the product, but package.json does not list it in dependencies: a package in devDependencies serves the tests, the build and the tooling alone, and src/ takes only its types, by an import type (handbook/specs/rulebook.md, What src/ holds, and what runs around it)",
    },
  },
  create: (context) => packagesJudged(context, (name, typeOnly) => !typeOnly && !INSTALLED.has(name)),
};

export default {
  rules: { "package-import-declared": packageImportDeclared, "src-package-installed": srcPackageInstalled },
};
