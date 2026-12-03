import { readFileSync } from "node:fs";
import { resolveRoot } from "./agent-sandbox.ts";
import { commandSegments } from "./hooks/shell-text.ts";
import { catchUp, type GitRun, liveGit, sentence } from "./main-checkout.ts";

export type MergePayload = {
  readonly tool_name?: string;
  readonly agent_id?: string;
  readonly tool_input?: { readonly command?: string };
};

export type AfterMergeOutput = {
  readonly systemMessage: string;
  readonly hookSpecificOutput: { readonly hookEventName: "PostToolUse"; readonly additionalContext: string };
};

export const GH_PR_MERGE = /^gh pr merge\b/;

export const isMainSessionMerge = (payload: MergePayload): boolean =>
  payload.tool_name === "Bash" &&
  payload.agent_id === undefined &&
  commandSegments(payload.tool_input?.command ?? "").some((segment) => GH_PR_MERGE.test(segment));

export const afterMerge = (
  payload: MergePayload,
  projectDir: string | undefined,
  run: GitRun = liveGit,
): AfterMergeOutput | null => {
  if (!isMainSessionMerge(payload) || projectDir === undefined || projectDir === "") return null;
  let line: string;
  try {
    line = sentence(catchUp(resolveRoot(projectDir), run));
  } catch (error) {
    line = `main checkout not brought current: ${error instanceof Error ? error.message : String(error)}`;
  }
  return { systemMessage: line, hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: line } };
};

export const runAfterMerge = (): void => {
  try {
    const payload = JSON.parse(readFileSync(0, "utf8")) as MergePayload;
    const result = afterMerge(payload, process.env.CLAUDE_PROJECT_DIR);
    if (result) process.stdout.write(JSON.stringify(result));
  } catch {
    /* a payload that does not parse writes nothing */
  }
  process.exitCode = 0;
};

if (import.meta.main) runAfterMerge();
