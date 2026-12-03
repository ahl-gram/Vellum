import { spawnSync } from "node:child_process";

// A cap on a hang (a network that stops answering), far above the 0.31 to 0.34 s three runs of `git ls-remote origin refs/heads/main` took on 2026-12-03 (Issue #1419).
export const GIT_TIMEOUT_MS = 60_000;

export type GitRun = (
  args: readonly string[],
  cwd: string,
) => { readonly status: number; readonly out: string; readonly err: string };

export type CatchUp =
  | {
      readonly kind: "moved";
      readonly from: string;
      readonly to: string;
      readonly count: number;
      readonly lockfile: boolean;
    }
  | { readonly kind: "current"; readonly at: string }
  | { readonly kind: "left"; readonly at: string; readonly behind: number | null; readonly why: string };

export const liveGit: GitRun = (args, cwd) => {
  const r = spawnSync("git", [...args], {
    cwd,
    encoding: "utf8",
    timeout: GIT_TIMEOUT_MS,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
  });
  return { status: r.status ?? -1, out: (r.stdout ?? "").trim(), err: (r.stderr ?? "").trim() };
};

export const catchUp = (_root: string, _run: GitRun = liveGit): CatchUp => ({ kind: "current", at: "" });

export const sentence = (_result: CatchUp): string => "";
