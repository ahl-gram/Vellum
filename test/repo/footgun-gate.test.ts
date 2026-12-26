import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { BOUND_MS, SELFTEST } from "../../test-support/footgun-gate-selftest.ts";

const TEMPLATE = resolve(import.meta.dirname, "..", "..", ".github", "PULL_REQUEST_TEMPLATE.md");

test("the footgun hook's fixture table passes, including the deployed settings.json command", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  assert.doesNotMatch(out, /^FAIL/m, out);
  assert.match(out, /^ok +deployed: symlinked project dir denies stash pop/m, out);
  assert.match(out, /^ok +the launch checkout's gate text wins over the edited checkout's: /m, out);
});

// The table's only other assertion is "no FAIL", which an EMPTY roster satisfies: a headingRows() that returned [] would leave npm test green with the whole PR-section guard gone (Issue #140's deletable-guard shape). The required row per section is derived from the template rather than listed here, so this cannot drift from it either.
test("every section of the PR template has its own denial row in the table", () => {
  const sections = readFileSync(TEMPLATE, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("## "));
  assert.ok(sections.length >= 2, `the template carries ${sections.length} sections, so this guard cannot bite`);
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  for (const section of sections)
    assert.ok(out.includes(`ok   pr body missing ${section} denied`), `no passing row for ${section}\n${out}`);
});

// Names, needles and limit written out on purpose: this file only spawns the selftest, and a deleted size check, an emptied probe or needle list, a loosened needle test or a raised limit all print no FAIL.
test("every gate-size probe passes at the 9,000-character limit", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const probes: [string, string][] = [
    ["a test file", "## Gate 1"],
    ["a test that reads the repo, once gate 1 is spent", "## Gate 7"],
    ["a browser-harness unit test that clicks and escapes", "## Gate 1, for wiring only, double the backslash"],
    ["a new e2e suite that clicks and escapes", "## Gate 4, ## Gate 2, for wiring only, double the backslash"],
    [
      "a new unit test under a suite-shaped path that clicks and escapes",
      "## Gate 1, for wiring only, double the backslash",
    ],
    ["a new stylesheet", "## Gate 4, ## Gate 3"],
    ["a new page", "## Gate 4, ## Gate 3"],
    ["a new site module", "## Gate 4"],
    ["the renderer", "## Gate 6"],
    ["a push", "## Gate 5"],
    ["a PR body from an unreadable file", "## Gate 5, could not read"],
    [
      "a shell line that writes a script, kills a browser, pushes and opens a PR",
      "## Gate 5, could not read, double the backslash, browser profile",
    ],
  ];
  const named =
    /^ok {3}the size probes' 12 quoted paths sit under a root of 100 characters, naming test files of (\d+) and suites of (\d+) characters$/m.exec(
      out,
    );
  const longest = (dir: string, suffix: string, recursive: boolean): number =>
    Math.max(
      ...readdirSync(resolve(import.meta.dirname, "..", "..", dir), { recursive, encoding: "utf8" })
        .map((p) => p.split("/").pop() ?? "")
        .filter((n) => n.endsWith(suffix))
        .map((n) => n.length),
    );
  assert.deepEqual(
    [Number(named?.[1]), Number(named?.[2])],
    [longest("test", ".test.ts", true), longest("e2e/suites", ".ts", false)],
    `the size probes do not name the longest real test file and suite\n${out}`,
  );
  for (const [name, carries] of probes) {
    const row = out.split("\n").find((l) => l.startsWith(`ok   ${name}: the pasted note carries ${carries} in `));
    const size = /in (\d+) of 9000 characters$/.exec(row ?? "");
    assert.ok(
      size && Number(size[1]) <= 9000,
      `no passing size row carrying ${carries} within 9000 for ${name}\n${out}`,
    );
  }
});

// Written out for the same reason as the size probes: several of these rows are the only guard of their roster arm, and deleting one prints no FAIL.
test("every row on whether a new unit test, suite, site module or sheet joins a roster passes (Issue #768)", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const gate1Not4 = 'want context with "## Gate 1" and without "## Gate 4", got context';
  const rows: [string, string][] = [
    ["a new unit test under test/e2e/suites gets gate 1 and no gate 4", gate1Not4],
    ["a new unit test under test/src/site gets gate 1 and no gate 4", gate1Not4],
    ["a new unit test under test/src/pages gets gate 1 and no gate 4", gate1Not4],
    ["a new unit test on the absolute path a real call passes gets gate 1 and no gate 4", gate1Not4],
    [
      "a new unit test beside a suite gets gate 2 and no gate 4",
      'want context with "## Gate 2" and without "## Gate 4", got context',
    ],
    [
      "a new part in a suite's folder gets gate 2 and no gate 4",
      'want context with "## Gate 2" and without "## Gate 4", got context',
    ],
    ["a new unit test beside a site module gets no gate at all", 'want null with "", got null'],
    ["a new unit test beside a page gets no gate at all", 'want null with "", got null'],
    ["a new suite whose name ends in test still gets gate 4", 'want context with "## Gate 4", got context'],
    ["a new site module whose name ends in test still gets gate 4", 'want context with "## Gate 4", got context'],
    ["a new shared sheet gets gate 4", 'want context with "## Gate 4", got context'],
    ["a new sheet at the top of src/styles gets gate 4", 'want context with "## Gate 4", got context'],
    ["a new sheet in a page's folder gets gate 4", 'want context with "## Gate 4", got context'],
    [
      "a Write over a sheet that exists gets gate 3 and no gate 4",
      'want context with "## Gate 3" and without "## Gate 4", got context',
    ],
  ];
  for (const [row, wants] of rows)
    assert.ok(out.split("\n").includes(`ok   ${row}: ${wants}`), `no passing row "${row}: ${wants}"\n${out}`);
});

test("the notes of one call keep the order its checks met them in (Issue #1395)", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const lines = out.split("\n");
  for (const row of [
    "the notes of a new e2e suite that clicks and escapes keep their order: double the backslash, for wiring only, ## Gate 4, ## Gate 2",
    "the notes of a shell line that writes a script, kills a browser, pushes and opens a PR keep their order: could not read, double the backslash, ## Gate 5, browser profile",
  ])
    assert.ok(lines.includes(`ok   ${row}`), `no passing row "${row}"\n${out}`);
});

// Written out for the same reason as the size probes: a Codex pass that ran no row prints no FAIL, so each table it reads is named here.
test("the table's shell rows and its cd rows pass through the Codex adapter too (Issue #1396)", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const lines = out.split("\n");
  for (const row of [
    'codex: bare stash denied: want deny with "shared", got deny',
    'codex: git push gets gate 5 once: want context with "## Gate 5", got context',
    'codex: an em-dash in prose beside a span denied: want deny with "em-dash outside code", got deny',
    'codex: gh api issue body overwrite denied: want deny with "bare issue or pull-request endpoint", got deny',
    'codex: relative body-file resolved against cwd: want deny with "em-dash", got deny',
    'codex: heredoc into e2e denied: want deny with "backtick", got deny',
    'codex: a cd: a bare cd into another directory inside the project denied: want null with "", got null',
    'codex: a cd: the same recipe denied in the main session: want null with "", got null',
    'codex: a cd: a cd the reader cannot place leaves the stash refusal standing: want deny with "refs/stash", got deny',
    'codex: a cd: an escape script after a cd keeps its own refusal: want deny with "inside a backtick string", got deny',
  ])
    assert.ok(lines.includes(`ok   ${row}`), `no passing row "${row}"\n${out}`);
});

// Written out for the same reason: a patch pass that ran no row prints no FAIL, so each edit table it reads is named here, and the size row with the limit it is held to.
test("the table's edit rows pass through the Codex adapter as patches too, and one patch's note stays whole (Issue #1397)", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const lines = out.split("\n");
  for (const row of [
    'codex: patch: e2e single-escaped class denied: want deny with "backtick", got deny',
    'codex: patch: multiedit edits[] denied: want deny with "backtick", got deny',
    'a multiedit\'s second edit is read on its own after a first that leaves a template open: want deny with "backtick", got deny',
    'codex: patch: a multiedit\'s second edit is read on its own after a first that leaves a template open: want deny with "backtick", got deny',
    'codex: patch: String.raw is the remedy and is allowed: want context with "## Gate 2", got context',
    'codex: patch: a single escape in a non-e2e scripts .ts denied: want deny with "backtick", got deny',
    'codex: patch: unit test file gets gate 1: want context with "## Gate 1", got context',
    'codex: patch: stylesheet gets gate 3: want context with "## Gate 3", got context',
    'codex: patch: new page gets gate 4: want context with "## Gate 4", got context',
    'codex: patch: a Write over a sheet that exists gets gate 3 and no gate 4: want context with "## Gate 3" and without "## Gate 4", got context',
    'codex: patch: gate 6 on the ABSOLUTE path a real tool call passes: want context with "## Gate 6", got context',
    'codex: patch: a non-e2e scripts .ts gets no gate 2: want null with "", got null',
  ])
    assert.ok(lines.includes(`ok   ${row}`), `no passing row "${row}"\n${out}`);
  const size =
    /^ok {3}codex: patch: a patch owing every gate an edit can owe: the pasted note carries ## Gate 1, ## Gate 7, ## Gate 4, ## Gate 2, ## Gate 3, ## Gate 6, for wiring only, double the backslash in (\d+) of 58980 characters$/m.exec(
      out,
    );
  assert.ok(
    size && Number(size[1]) <= 58_980,
    `no passing size row for a patch owing every gate an edit can owe\n${out}`,
  );
});

const GATE1_NOT_7 = 'want context with "## Gate 1" and without "## Gate 7", got context';
const GATE7_NOT_1 = 'want context with "## Gate 7" and without "## Gate 1", got context';
const NOTHING = 'want null with "", got null';
const GATE7_ROWS: ReadonlyArray<readonly [string, string]> = [
  ["a first edit to a test under test/repo gets gate 1 and not gate 7", GATE1_NOT_7],
  ["a second edit to a test under test/repo gets gate 7 and not gate 1", GATE7_NOT_1],
  ["a second edit to a test under test/site gets gate 7 and not gate 1", GATE7_NOT_1],
  ["a second edit to a test-support helper gets gate 7 and not gate 1", GATE7_NOT_1],
  ["a second edit on the absolute path a real call passes gets gate 7", GATE7_NOT_1],
  ["an edit under test/site after gate 1 was shown for test/render gets gate 7 at once", GATE7_NOT_1],
  ["a third edit to a test under test/repo gets nothing", NOTHING],
  ["a second edit to a test under test/render gets nothing", NOTHING],
  ["a second edit to a test under test/src/site gets nothing", NOTHING],
  ["a second edit to a unit test under test/e2e gets nothing, not gate 2", NOTHING],
  ["a helper one folder down in test-support gets no gate, as ruled", NOTHING],
  ["a file in test-support that only begins like a helper gets no gate", NOTHING],
  ["a second edit to a test under a folder that only ends in test gets nothing", NOTHING],
  ["a folder that only ends in test-support gets no gate", NOTHING],
  [
    "a new site module in a folder that only ends in test-support still gets gate 4",
    'want context with "## Gate 4", got context',
  ],
  [
    "a helper in a test-support folder under e2e still gets gate 2",
    'want context with "## Gate 2" and without "## Gate 1", got context',
  ],
  [
    "a helper in a test-support folder under the renderer still gets gate 6",
    'want context with "## Gate 6" and without "## Gate 1", got context',
  ],
  [
    "a new helper in a test-support folder under src/site gets gate 1 and no gate 4",
    'want context with "## Gate 1" and without "## Gate 4", got context',
  ],
];

// Written out for the same reason as the roster rows: each is the only guard of its arm of Gate 7's route (Issue #782), and deleting one from the fixture table, weakening its needle or absent text, or dropping Gate 7 from the gate-text loop prints no FAIL.
test("every row on which edits owe Gate 7 passes, with the decision it was written for", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const lines = out.split("\n");
  assert.ok(lines.includes("ok   Gate 7 text found in SKILL.md"), `no passing gate-text row for Gate 7\n${out}`);
  for (const [row, wants] of GATE7_ROWS)
    assert.ok(lines.includes(`ok   ${row}: ${wants}`), `no passing row "${row}: ${wants}"\n${out}`);
});

const CODE_ROWS: ReadonlyArray<readonly [string, "deny" | "null" | "context"]> = [
  ["an em-dash inside an inline span in a pr comment allowed", "null"],
  ["an em-dash inside a span in a whole pr body allowed", "context"],
  ["an em-dash after a single backtick inside a double-backtick span allowed", "null"],
  ["an em-dash inside a closed backtick fence allowed", "null"],
  ["an em-dash inside a closed tilde fence allowed", "null"],
  ["an em-dash inside a fence indented two spaces allowed", "null"],
  ["an em-dash inside a fence closed by a longer run allowed", "null"],
  ["an em-dash in a table cell's span with its pipe escaped allowed", "null"],
  ["an em-dash inside a span in an issue body allowed", "null"],
  ["an em-dash inside a tilde fence whose info string holds a backtick allowed", "null"],
  ["an em-dash inside a fence indented three spaces allowed", "null"],
  ["an em-dash inside an inline body's span allowed", "null"],
  ["an em-dash inside a fence of a crlf body allowed", "null"],
  ["an em-dash in a span after a doubled backslash allowed", "null"],
  ["an em-dash in a fence after an html block that a blank line ended allowed", "null"],
  ["an em-dash in prose beside a span denied", "deny"],
  ["an em-dash after an unclosed backtick denied", "deny"],
  ["an em-dash in a span opened on one line and closed on the next denied", "deny"],
  ["an em-dash after a backslash-escaped backtick denied", "deny"],
  ["an em-dash after a span closed by a backslash-preceded backtick denied", "deny"],
  ["an em-dash after an unclosed fence denied", "deny"],
  ["an em-dash inside a fence closed by the other character denied", "deny"],
  ["an em-dash inside a fence closed by a shorter run denied", "deny"],
  ["an em-dash after a backtick line whose info string holds a backtick denied", "deny"],
  ["an em-dash inside a fence indented four spaces denied", "deny"],
  ["an em-dash in an indented block with no fence denied", "deny"],
  ["an em-dash in a table cell whose bare pipe splits the span denied", "deny"],
  ["an em-dash in a cell of a table whose rows start with no pipe denied", "deny"],
  ["an em-dash in the body after a fence the command opened denied", "deny"],
  ["an em-dash in the title outside code denied", "deny"],
  ["an em-dash in a body after a backtick the title left open denied", "deny"],
  ["an em-dash in a second call's body after a backtick the first left open denied", "deny"],
  ["an em-dash on the line after a closing fence denied", "deny"],
  ["an em-dash glued after a span denied", "deny"],
  ["an em-dash glued before a span denied", "deny"],
  ["an em-dash after an opener indented four spaces denied", "deny"],
  ["an em-dash before a closer indented four spaces denied", "deny"],
  ["an em-dash in a span whose only closer is a longer run denied", "deny"],
  ["an em-dash before a fence line that carries an info string denied", "deny"],
  ["an em-dash in a second body file after a fence the first opened denied", "deny"],
  ["an em-dash after a list item's fence that its item ended denied", "deny"],
  ["an em-dash on a line that leaves the fence of a list item with a lazy line denied", "deny"],
  ["an em-dash on a line that leaves a list item's fence denied", "deny"],
  ["an em-dash inside a list item's fence allowed", "null"],
  ["an em-dash between html tags whose attributes hold backticks denied", "deny"],
  ["an em-dash in an autolink whose address holds backticks denied", "deny"],
  ["an em-dash in a fence inside an html block denied", "deny"],
  ["an em-dash between two spans that each hold a tag denied", "deny"],
  ["a long prose line is quoted at its em-dash", "deny"],
];

test("every row on reading an em-dash inside code passes, with the decision it was written for", () => {
  const out = execFileSync(process.execPath, [SELFTEST], { encoding: "utf8", timeout: BOUND_MS });
  const lines = out.split("\n");
  for (const [row, want] of CODE_ROWS)
    assert.ok(
      lines.some((l) => l.startsWith(`ok   ${row}: want ${want} with `)),
      `no passing row "${row}" wanting ${want}\n${out}`,
    );
});

// This guard lives here, not beside the readDeployed tests, because it has to survive the defect it guards: footgun-deployed-run.test.ts imports the selftest statically, so an entry guard that stops working exits that whole file at import time and the runner reports it green with every assertion silently absent (measured: 7 gone, "pass 2 fail 0"). This file only ever spawns the selftest, so it still runs.
test("a bare import of the fixture table runs nothing and mints nothing", () => {
  const own = mkdtempSync(join(tmpdir(), "footgun-import-probe-"));
  try {
    const out = execFileSync(process.execPath, ["-e", `import(${JSON.stringify(pathToFileURL(SELFTEST).href)})`], {
      encoding: "utf8",
      env: { ...process.env, TMPDIR: own },
    });
    assert.equal(out, "", `run() executed on import and printed ${out.length} bytes`);
    assert.deepEqual(readdirSync(own), []);
  } finally {
    rmSync(own, { recursive: true, force: true });
  }
});

const spawnIn = (own: string, file: string, args: string[], env: NodeJS.ProcessEnv = {}) =>
  spawnSync(file, args, { encoding: "utf8", timeout: BOUND_MS, env: { ...process.env, TMPDIR: own, ...env } });
const inRootlessHook = (does: string): NodeJS.ProcessEnv => ({
  NODE_OPTIONS: `--import=data:text/javascript,${encodeURIComponent(`if (process.argv[1]?.includes("/rootless/")) { ${does} }`)}`,
});

test("a run that gets a killed run's process id passes over the folder that run left, and leaves nothing (Issue #1407)", () => {
  const own = mkdtempSync(join(tmpdir(), "footgun-killed-run-"));
  try {
    const kill = 'const run = process.ppid; process.once("exit", () => process.kill(run, "SIGKILL"));';
    const killed = spawnIn(own, process.execPath, [SELFTEST], inRootlessHook(kill));
    assert.equal(killed.signal, "SIGKILL", killed.stderr);
    const folder = readdirSync(own).find((name) => /^footgun-selftest-\d+$/.test(name));
    assert.ok(folder, "the killed run left no scratch folder, so the next run meets nothing");
    const underItsId = 'mv "$2" "$TMPDIR/footgun-selftest-$$" && exec "$0" "$1"';
    const reused = spawnIn(own, "sh", ["-c", underItsId, process.execPath, SELFTEST, join(own, folder)]);
    assert.equal(reused.status, 0, `${reused.stderr}\n${reused.stdout}`);
    assert.deepEqual(readdirSync(own), []);
  } finally {
    rmSync(own, { recursive: true, force: true });
  }
});

test("a hook that crashes on a row stops the run and leaves nothing in the temp folder (Issue #1407)", () => {
  const own = mkdtempSync(join(tmpdir(), "footgun-crashed-run-"));
  try {
    const crashed = spawnIn(own, process.execPath, [SELFTEST], inRootlessHook('throw new Error("crashed on a row");'));
    assert.match(crashed.stderr, /crashed on a row/);
    assert.match(crashed.stdout, /^ok +git push gets gate 5 once: /m, "the run stopped before it reached its table");
    assert.deepEqual(readdirSync(own), []);
  } finally {
    rmSync(own, { recursive: true, force: true });
  }
});

// Both guards below read the TEMPLATE, so neither can red when a PR body ships with no closing reference: the hook that reads a body off disk checks the sections and denies a negated keyword but never requires one, and a body written by hand rather than seeded from this file carries whatever its author typed, so Issue #597's own defect, a merged PR leaving its issue open, is not guardable from a test here and the template line is a prompt rather than a mechanism. The number scan errs toward a false positive, since a number deliberately written as an example would red it, and never toward a miss.
test("the PR template prompts for a closing reference above its first section, with a note beside it", () => {
  const lines = readFileSync(TEMPLATE, "utf8").split("\n");
  const firstSection = lines.findIndex((l) => l.trim().startsWith("## "));
  assert.notEqual(firstSection, -1, "the template carries no `## ` section, so this guard cannot bite");
  const closing = lines.findIndex((l) => l.trim().startsWith("Closes #"));
  assert.notEqual(
    closing,
    -1,
    "the template carries no `Closes #` line, so nothing prompts the author for the closing reference",
  );
  assert.ok(
    closing < firstSection,
    `the closing line is at ${closing}, at or past the first \`## \` section at ${firstSection}, where the hook would enforce whatever heading precedes it`,
  );
  const note = lines
    .slice(closing + 1, firstSection)
    .filter((l) => l.trim().startsWith("<!--"))
    .join("\n");
  assert.notEqual(note, "", "the closing line carries no note between it and the first section");
  assert.match(
    note,
    /No issue:/,
    "the note beside the closing line does not say what a PR with no issue writes in its place, which is the half of the prompt an author without an issue needs",
  );
  assert.match(
    note,
    /stays open/,
    "the note beside the closing line does not say what a PR that HAS an issue and deliberately leaves it open writes in its place, which is the third form: the first of a pair of PRs on one issue has an issue number to name and no closing keyword to name it with",
  );
  // Presence only: a note keeping every phrase below and adding guidance that contradicts them stays green, which costs a miss on self-contradiction and never a false red on a rewording, the direction a prompt the hook does not enforce should err in.
  assert.match(
    note,
    /no closing keyword/,
    "the third form does not say to keep every closing keyword away from the number, which is the whole of it: GitHub reads a keyword beside a number as closing it however the sentence is worded",
  );
  assert.match(
    note,
    /closingIssuesReferences` is then empty by intent/,
    "the third form does not say how to tell a deliberately open issue from a dropped closing line, which is the only check that distinguishes them",
  );
  assert.match(
    note,
    /Issue: #N/,
    "the third form names no worked shape, so an author following it can write `Closes #N, stays open because ...`, which reads as the rule and closes the issue on merge",
  );
});

test("the PR template names no literal issue number", () => {
  const hits = readFileSync(TEMPLATE, "utf8").match(/#\d+|issues\/\d+/g);
  assert.equal(
    hits,
    null,
    `the template names ${hits?.join(", ")}, and a body opened from it carries that text: a number beside a negated close keyword is denied by the hook, and any reference at all cross-references that issue from every PR opened from the template afterwards`,
  );
});
