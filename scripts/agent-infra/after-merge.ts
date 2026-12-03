import { readFileSync } from "node:fs";
import { type GitRun } from "./main-checkout.ts";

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

export const isMainSessionMerge = (_payload: MergePayload): boolean => true;

export const afterMerge = (
  _payload: MergePayload,
  _projectDir: string | undefined,
  _run?: GitRun,
): AfterMergeOutput | null => null;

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
