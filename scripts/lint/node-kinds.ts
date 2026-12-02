import type { Node } from "estree";

export const isFn = (n: Node): boolean =>
  n.type === "FunctionDeclaration" || n.type === "FunctionExpression" || n.type === "ArrowFunctionExpression";

export const isLoop = (n: Node): boolean =>
  n.type === "ForStatement" ||
  n.type === "ForOfStatement" ||
  n.type === "ForInStatement" ||
  n.type === "WhileStatement" ||
  n.type === "DoWhileStatement";
