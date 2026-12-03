import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterMerge, type MergePayload } from "../../scripts/agent-infra/after-merge.ts";
import { git, withOrigin } from "../../test-support/sandbox-repo.ts";

const MERGE: MergePayload = {
  tool_name: "Bash",
  tool_input: { command: "gh pr merge 5 --squash --match-head-commit abc" },
};

test("a main session's gh pr merge brings the project's main checkout current and says so in both fields", () => {
  withOrigin((main, push) => {
    const pushed = push({ "a.txt": "two\n" });
    const result = afterMerge(MERGE, main);
    assert.notEqual(result, null);
    assert.equal(result?.hookSpecificOutput.hookEventName, "PostToolUse");
    assert.equal(result?.systemMessage, result?.hookSpecificOutput.additionalContext);
    assert.match(result?.systemMessage ?? "", /moved 1 commit/);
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

test("a failure inside the hook is reported, not swallowed", () => {
  const made = mkdtempSync(join(tmpdir(), "after-merge-missing-"));
  try {
    const result = afterMerge(MERGE, join(made, "missing"));
    assert.match(result?.systemMessage ?? "", /^main checkout not brought current:/);
  } finally {
    rmSync(made, { recursive: true, force: true });
  }
});
