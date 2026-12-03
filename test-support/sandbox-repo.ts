import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export const BOUND_MS = 30_000;
export const SCRIPT = resolve(import.meta.dirname, "..", "scripts", "agent-infra", "agent-sandbox.ts");

export const git = (args: string[], cwd: string): string =>
  execFileSync("git", args, { cwd, encoding: "utf8", timeout: BOUND_MS }).trim();

export const withRepo = (body: (main: string, linked: string) => void): void => {
  const made = mkdtempSync(join(tmpdir(), "agent-sandbox-"));
  const dir = realpathSync(made); // git reports realpaths, and on macOS tmpdir() is /var, a symlink to /private/var, so an unresolved fixture path never equals what resolveRoot returns

  try {
    git(["init", "-q", "-b", "main", "."], dir);
    git(["config", "user.email", "t@t"], dir);
    git(["config", "user.name", "t"], dir);
    writeFileSync(join(dir, "f.txt"), "one\n");
    git(["add", "-A"], dir);
    git(["commit", "-qm", "c1"], dir);
    const linked = join(dir, "linked");
    git(["worktree", "add", "-q", "--detach", linked, "HEAD"], dir);
    writeFileSync(join(linked, "f.txt"), "two\n");
    git(["add", "-A"], linked);
    git(["commit", "-qm", "c2"], linked);
    body(dir, linked);
  } finally {
    rmSync(made, { recursive: true, force: true });
  }
};

export const withOrigin = (
  body: (main: string, push: (files: Readonly<Record<string, string>>) => string) => void,
): void => {
  const made = mkdtempSync(join(tmpdir(), "main-checkout-"));
  const dir = realpathSync(made); // as withRepo: git reports realpaths

  try {
    const main = join(dir, "main");
    const origin = join(dir, "origin.git");
    const pusher = join(dir, "pusher");
    git(["init", "-q", "-b", "main", "main"], dir);
    git(["config", "user.email", "t@t"], main);
    git(["config", "user.name", "t"], main);
    writeFileSync(join(main, "a.txt"), "one\n");
    writeFileSync(join(main, "b.txt"), "one\n");
    git(["add", "-A"], main);
    git(["commit", "-qm", "c1"], main);
    git(["init", "-q", "--bare", "-b", "main", "origin.git"], dir);
    git(["remote", "add", "origin", origin], main);
    git(["push", "-q", "-u", "origin", "main"], main);
    git(["clone", "-q", origin, "pusher"], dir);
    git(["config", "user.email", "t@t"], pusher);
    git(["config", "user.name", "t"], pusher);
    const push = (files: Readonly<Record<string, string>>): string => {
      for (const [name, text] of Object.entries(files)) writeFileSync(join(pusher, name), text);
      git(["add", "-A"], pusher);
      git(["commit", "-qm", Object.keys(files).join(" ")], pusher);
      git(["push", "-q", "origin", "main"], pusher);
      return git(["rev-parse", "HEAD"], pusher);
    };
    body(main, push);
  } finally {
    rmSync(made, { recursive: true, force: true });
  }
};

export const cli = (args: string[], cwd: string): { status: number; out: string; err: string } => {
  const r: { status: number | null; stdout: string | undefined; stderr: string | undefined } = spawnSync(
    process.execPath,
    [SCRIPT, ...args],
    { cwd, encoding: "utf8", timeout: BOUND_MS },
  );
  return { status: r.status ?? -1, out: r.stdout ?? "", err: r.stderr ?? "" };
};
