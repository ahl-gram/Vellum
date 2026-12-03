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
  const r: { status: number | null; stdout: string | undefined; stderr: string | undefined } = spawnSync(
    "git",
    [...args],
    {
      cwd,
      encoding: "utf8",
      timeout: GIT_TIMEOUT_MS,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    },
  );
  return { status: r.status ?? -1, out: (r.stdout ?? "").trimEnd(), err: (r.stderr ?? "").trimEnd() };
};

const firstLine = (text: string): string => text.split("\n")[0] ?? "";

export const catchUp = (root: string, run: GitRun = liveGit): CatchUp => {
  const head = run(["rev-parse", "HEAD"], root);
  if (head.status !== 0) return { kind: "left", at: "", behind: null, why: "it is not a git checkout" };
  const from = head.out;
  const left = (behind: number | null, why: string): CatchUp => ({ kind: "left", at: from, behind, why });

  const fetch = run(["fetch", "origin"], root);
  if (fetch.status !== 0) return left(null, `the fetch failed: ${firstLine(fetch.err)}`);

  const count = run(["rev-list", "--count", "HEAD..origin/main"], root);
  if (count.status !== 0) return left(null, `origin/main cannot be counted: ${firstLine(count.err)}`);
  const behind = Number(count.out);

  const branch = run(["branch", "--show-current"], root).out;
  if (branch !== "main") {
    return left(behind, branch === "" ? "it is on a detached HEAD, not main" : `it is on ${branch}, not main`);
  }

  const dirty = run(["status", "--porcelain", "--untracked-files=no"], root);
  if (dirty.status !== 0) return left(behind, `the status check failed: ${firstLine(dirty.err)}`);
  const status = dirty.out;
  if (status !== "") {
    const paths = status.split("\n").map((line) => line.slice(3));
    return left(behind, `tracked changes in ${paths.join(", ")}`);
  }

  if (behind === 0) return { kind: "current", at: from };

  const merge = run(["merge", "--ff-only", "origin/main"], root);
  if (merge.status !== 0) return left(behind, `the fast-forward refused: ${firstLine(merge.err)}`);

  const to = run(["rev-parse", "HEAD"], root).out;
  const lockfile = run(["diff", "--quiet", from, to, "--", "package-lock.json"], root).status === 1;
  return { kind: "moved", from, to, count: behind, lockfile };
};

const short = (sha: string): string => sha.slice(0, 8);

export const sentence = (result: CatchUp): string => {
  if (result.kind === "current") return `main checkout already at origin/main, ${short(result.at)}`;
  if (result.kind === "left") {
    return `main checkout left at ${result.at === "" ? "?" : short(result.at)}, ${result.behind ?? "?"} behind origin/main: ${result.why}`;
  }
  const lock = result.lockfile
    ? "; package-lock.json changed, so it owes npm ci once no lane or sandbox is running a suite"
    : "";
  return `main checkout moved ${result.count} ${result.count === 1 ? "commit" : "commits"}, ${short(result.from)} to ${short(result.to)}${lock}`;
};
