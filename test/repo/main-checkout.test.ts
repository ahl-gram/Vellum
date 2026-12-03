import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catchUp, liveGit, sentence } from "../../scripts/agent-infra/main-checkout.ts";
import { git, withOrigin } from "../../test-support/sandbox-repo.ts";

test("a clean main checkout behind origin moves to origin's head and counts the commits", () => {
  withOrigin((main, push) => {
    const pushed = push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "moved");
    assert.equal(result.count, 1);
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
  });
});

test("a checkout with a changed tracked file is left where it stands and names the file", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "b.txt"), "local\n");
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "left");
    assert.match(result.why, /b\.txt/);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a checkout with a staged change is left where it stands and names the file", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "b.txt"), "staged\n");
    git(["add", "b.txt"], main);
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "left");
    assert.match(result.why, /b\.txt/);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a status check that fails leaves the checkout where it stands", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "b.txt"), "local\n");
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    const result = catchUp(main, (args, cwd) =>
      args[0] === "status" ? { status: -1, out: "", err: "" } : liveGit(args, cwd),
    );
    assert.equal(result.kind, "left");
    assert.match(result.why, /^the status check failed:/);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a checkout on another branch is left where it stands", () => {
  withOrigin((main, push) => {
    git(["switch", "-q", "-c", "topic"], main);
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "left");
    assert.match(result.why, /topic/);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("an untracked file in a checkout behind origin does not stop the fast-forward", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "untracked.txt"), "mine\n");
    const pushed = push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "moved");
    assert.equal(git(["rev-parse", "HEAD"], main), pushed);
  });
});

test("the fetch runs even when the checkout is left", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "b.txt"), "local\n");
    const pushed = push({ "a.txt": "two\n" });
    catchUp(main);
    assert.equal(git(["rev-parse", "origin/main"], main), pushed);
  });
});

test("a checkout already at origin's head reads as current", () => {
  withOrigin((main) => {
    const result = catchUp(main);
    assert.equal(result.kind, "current");
    assert.equal(result.at, git(["rev-parse", "HEAD"], main));
  });
});

test("a merge that brings a changed package-lock.json says so, and one that does not does not", () => {
  withOrigin((main, push) => {
    push({ "package-lock.json": "{}\n" });
    const first = catchUp(main);
    push({ "b.txt": "two\n" });
    const second = catchUp(main);
    assert.equal(first.kind, "moved");
    assert.equal(second.kind, "moved");
    assert.equal(first.lockfile, true);
    assert.equal(second.lockfile, false);
  });
});

test("a fast-forward git refuses is left, with git's reason", () => {
  withOrigin((main, push) => {
    writeFileSync(join(main, "c.txt"), "mine\n");
    git(["add", "-A"], main);
    git(["commit", "-qm", "local"], main);
    const before = git(["rev-parse", "HEAD"], main);
    push({ "a.txt": "two\n" });
    const result = catchUp(main);
    assert.equal(result.kind, "left");
    assert.match(result.why, /^the fast-forward refused:/);
    assert.equal(git(["rev-parse", "HEAD"], main), before);
  });
});

test("a folder that is not a checkout is left with an empty sha", () => {
  const made = mkdtempSync(join(tmpdir(), "main-checkout-missing-"));
  try {
    const result = catchUp(join(made, "missing"));
    assert.equal(result.kind, "left");
    assert.equal(result.at, "");
    assert.equal(result.why, "it is not a git checkout");
  } finally {
    rmSync(made, { recursive: true, force: true });
  }
});

test("each result reads as one line", () => {
  const from = "1111111111aaaa";
  const to = "2222222222bbbb";
  assert.equal(
    sentence({ kind: "moved", from, to, count: 3, lockfile: true }),
    "main checkout moved 3 commits, 11111111 to 22222222; package-lock.json changed, so it owes npm ci once no lane or sandbox is running a suite",
  );
  assert.equal(
    sentence({ kind: "moved", from, to, count: 1, lockfile: false }),
    "main checkout moved 1 commit, 11111111 to 22222222",
  );
  assert.equal(sentence({ kind: "current", at: "3333333333cccc" }), "main checkout already at origin/main, 33333333");
  assert.equal(
    sentence({ kind: "left", at: "4444444444dddd", behind: 2, why: "it is on topic, not main" }),
    "main checkout left at 44444444, 2 behind origin/main: it is on topic, not main",
  );
  assert.equal(
    sentence({ kind: "left", at: "", behind: null, why: "it is not a git checkout" }),
    "main checkout left at ?, ? behind origin/main: it is not a git checkout",
  );
});
