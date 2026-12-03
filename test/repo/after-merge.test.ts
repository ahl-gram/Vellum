import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterMerge, type MergePayload } from "../../scripts/agent-infra/after-merge.ts";
import { BOUND_MS, git, withOrigin } from "../../test-support/sandbox-repo.ts";

const ROOT = resolve(import.meta.dirname, "..", "..");
const DEPLOYED = [
  {
    matcher: "Bash",
    hooks: [
      {
        type: "command",
        if: "Bash(gh pr merge *)",
        command:
          'F="${CLAUDE_PROJECT_DIR}/scripts/agent-infra/after-merge.ts"; if [ -f "$F" ]; then exec node "$F"; fi; exit 0',
        timeout: 90,
      },
    ],
  },
];
type Settings = { hooks: { PostToolUse?: { hooks: { command?: string }[] }[] } };
const deployed = (): Settings["hooks"]["PostToolUse"] =>
  (JSON.parse(readFileSync(join(ROOT, ".claude", "settings.json"), "utf8")) as Settings).hooks.PostToolUse;
const wired = (payload: MergePayload, projectDir: string): { status: number | null; stdout: string } => {
  const command = deployed()?.[0]?.hooks[0]?.command;
  assert.ok(command, ".claude/settings.json carries no PostToolUse command");
  const r = spawnSync("sh", ["-c", command], {
    input: JSON.stringify(payload),
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir },
    encoding: "utf8",
    timeout: BOUND_MS,
  });
  return { status: r.status, stdout: r.stdout };
};

const MERGE: MergePayload = {
  tool_name: "Bash",
  tool_input: { command: "gh pr merge 5 --squash --match-head-commit abc" },
};

test("a main session's gh pr merge brings the project's main checkout current and says so in both fields", () => {
  withOrigin((main, push) => {
    const pushed = push({ "a.txt": "two\n" });
    const result = afterMerge(MERGE, main);
    assert.ok(result, "the hook said nothing");
    assert.equal(result.hookSpecificOutput.hookEventName, "PostToolUse");
    assert.equal(result.systemMessage, result.hookSpecificOutput.additionalContext);
    assert.match(result.systemMessage, /moved 1 commit/);
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
  });
});

test("a gh pr merge after a cd in the same command acts", () => {
  withOrigin((main, push) => {
    const pushed = push({ "a.txt": "two\n" });
    const result = afterMerge({ ...MERGE, tool_input: { command: "cd sub && gh pr merge 5 --squash" } }, main);
    assert.match(result?.systemMessage ?? "", /moved 1 commit/);
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
  });
});

test("run with a linked worktree as the project folder, it moves the main checkout and not the tree", () => {
  withOrigin((main, push) => {
    const linked = join(main, "linked");
    git(["worktree", "add", "-q", "--detach", linked, "HEAD"], main);
    const treeBefore = git(["rev-parse", "HEAD"], linked);
    const pushed = push({ "a.txt": "two\n" });
    afterMerge(MERGE, linked);
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
    assert.equal(git(["rev-parse", "HEAD"], linked), treeBefore);
  });
});

test("a helper agent's gh pr merge does nothing", () => {
  withOrigin((main, push) => {
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    assert.equal(afterMerge({ ...MERGE, agent_id: "agent-x" }, main), null);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a command with no gh pr merge segment does nothing", () => {
  withOrigin((main, push) => {
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    for (const command of ["gh pr view 5", 'echo "gh pr merge 5"']) {
      assert.equal(afterMerge({ ...MERGE, tool_input: { command } }, main), null, command);
    }
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a tool other than Bash carrying a gh pr merge command does nothing", () => {
  withOrigin((main, push) => {
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    assert.equal(afterMerge({ ...MERGE, tool_name: "Write" }, main), null);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a merge with no project folder does nothing", () => {
  withOrigin((main, push) => {
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    assert.equal(afterMerge(MERGE, undefined), null);
    assert.equal(afterMerge(MERGE, ""), null);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a failure inside the hook is reported, not swallowed", () => {
  const made = mkdtempSync(join(tmpdir(), "after-merge-missing-"));
  try {
    const result = afterMerge(MERGE, join(made, "missing"));
    assert.match(result?.systemMessage ?? "", /^main checkout not brought current:/);
  } finally {
    rmSync(made, { recursive: true, force: true });
  }
});

test("the settings file wires the PostToolUse block the plan gives, whole", () => {
  assert.deepEqual(deployed(), DEPLOYED);
});

test("the deployed PostToolUse command brings a scratch checkout current for a main session's merge", () => {
  withOrigin((main, push) => {
    symlinkSync(join(ROOT, "scripts"), join(main, "scripts"));
    const pushed = push({ "a.txt": "two\n" });
    const r = wired(MERGE, main);
    assert.equal(r.status, 0);
    const out = JSON.parse(r.stdout) as { systemMessage: string };
    assert.match(out.systemMessage, /moved 1 commit/);
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
  });
});

test("the deployed PostToolUse command does nothing for a helper, and nothing where the script is absent", () => {
  withOrigin((main, push) => {
    symlinkSync(join(ROOT, "scripts"), join(main, "scripts"));
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    assert.deepEqual(wired({ ...MERGE, agent_id: "agent-x" }, main), { status: 0, stdout: "" });
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
  const bare = mkdtempSync(join(tmpdir(), "after-merge-bare-"));
  try {
    assert.deepEqual(wired(MERGE, bare), { status: 0, stdout: "" });
  } finally {
    rmSync(bare, { recursive: true, force: true });
  }
});
