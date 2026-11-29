import type { Rule } from "eslint";
import { repoPath } from "./source-shape.ts";

export const ARGV_PATH_READS: Readonly<Record<string, number>> = { "test-support/source-read-guard.ts": 1 };
export const PROCESS_EXITS: Readonly<Record<string, number>> = { "scripts/shared/jev/cli.ts": 1 };

type Shape = {
  readonly type: string;
  readonly computed?: boolean;
  readonly name?: string;
  readonly value?: unknown;
  readonly object?: Shape;
  readonly property?: Shape;
  readonly callee?: Shape;
  readonly arguments?: readonly Shape[];
};

const isNamed = (node: Shape | undefined, name: string): boolean => node?.type === "Identifier" && node.name === name;

const isProcessArgv = (node: Shape | undefined): boolean =>
  node?.type === "MemberExpression" &&
  node.computed !== true &&
  isNamed(node.object, "process") &&
  isNamed(node.property, "argv");

const isOne = (node: Shape | undefined): boolean => node?.type === "Literal" && node.value === 1;

const readsTypedEntry = (node: Shape): boolean =>
  (node.type === "MemberExpression" && node.computed === true && isOne(node.property) && isProcessArgv(node.object)) ||
  (node.type === "CallExpression" &&
    node.callee?.type === "MemberExpression" &&
    node.callee.computed !== true &&
    isNamed(node.callee.property, "at") &&
    isProcessArgv(node.callee.object) &&
    isOne(node.arguments?.[0]));

const isExitLiteral = (node: Shape | undefined): boolean => node?.type === "Literal" && node.value === "exit";

const readsProcessExit = (node: Shape): boolean =>
  isNamed(node.object, "process") &&
  (node.computed === true ? isExitLiteral(node.property) : isNamed(node.property, "exit"));

const PROCESS_MODULES: ReadonlySet<string> = new Set(["node:process", "process"]);

type Count = { readonly judge: (node: Rule.Node) => void; readonly stale: () => void };

const countFor = (context: Rule.RuleContext, counts: Readonly<Record<string, number>>, messageId: string): Count => {
  const file = repoPath(context.filename);
  const tolerated = counts[file] ?? 0;
  let seen = 0;
  return {
    judge: (node) => {
      seen += 1;
      if (seen > tolerated) context.report({ node, messageId });
    },
    stale: () => {
      if (seen < tolerated)
        context.report({
          node: context.sourceCode.ast,
          messageId: "stale",
          data: { file, tolerated: String(tolerated), seen: String(seen) },
        });
    },
  };
};

const noArgvEntryPath: Rule.RuleModule = {
  meta: {
    type: "problem",
    messages: {
      typed:
        "process.argv[1] is the path the entry was started by, as typed, so started through a symlink it differs from the module's own path and an entry check built on it skips and exits 0 (Issue #1180): a module asks import.meta.main whether it is the entry, and a read that is no entry check is counted for its file in ARGV_PATH_READS in scripts/lint/entry-guard.ts",
      stale:
        "{{file}} is counted {{tolerated}} reads of process.argv[1] in ARGV_PATH_READS in scripts/lint/entry-guard.ts and makes {{seen}}, so the count leaves room for a read nobody ruled: lower it, or delete the entry",
    },
  },
  create(context) {
    const count = countFor(context, ARGV_PATH_READS, "typed");
    const judge = (node: Rule.Node): void => {
      if (readsTypedEntry(node)) count.judge(node);
    };
    return { MemberExpression: judge, CallExpression: judge, "Program:exit": count.stale };
  },
};

const noProcessExit: Rule.RuleModule = {
  meta: {
    type: "problem",
    messages: {
      exit: "process.exit ends the process at once and drops what is still queued for stdout or stderr on a pipe, which cut the footgun selftest's output short on CI (Issue #1513): set process.exitCode and return, closing whatever would keep the process open; an exit the run needs is counted for its file in PROCESS_EXITS in scripts/lint/entry-guard.ts",
      stale:
        "{{file}} is counted {{tolerated}} exits in PROCESS_EXITS in scripts/lint/entry-guard.ts and makes {{seen}}, so the count leaves room for an exit nobody ruled: lower it, or delete the entry",
    },
  },
  create(context) {
    const count = countFor(context, PROCESS_EXITS, "exit");
    return {
      MemberExpression(node) {
        if (readsProcessExit(node)) count.judge(node);
      },
      ImportSpecifier(node) {
        const from = node.parent.type === "ImportDeclaration" ? node.parent.source.value : undefined;
        if (
          typeof from === "string" &&
          PROCESS_MODULES.has(from) &&
          (isNamed(node.imported, "exit") || isExitLiteral(node.imported))
        )
          count.judge(node);
      },
      "Program:exit": count.stale,
    };
  },
};

export default { rules: { "no-argv-entry-path": noArgvEntryPath, "no-process-exit": noProcessExit } };
