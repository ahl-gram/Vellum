# The Vellum development workflow

**This is the order of operations for taking a filed issue to a pull request.** It is the sequence
itself: what happens, in what order, and which step may not be skipped. It exists because the steps
were spread across `CLAUDE.md`, four agent files and a skill, and no one place said what came after
what, so sessions improvised the order and improvised it differently each time.

Other places carry what this one deliberately does not:

- **`handbook/specs/rulebook.md`** holds the durable rules, invariants and working agreements. Where that
  file and this one disagree about a rule, it wins. This file sequences; it does not legislate.
- **`handbook/specs/orchestration.md`** holds how a session runs several lanes at once, each of which
  runs this sequence: the briefs, the relay of menus and rulings, merging, and a lane that stalls or
  loses its tree.
- **`handbook/specs/conventions.md`** holds how a design decision is made, and how a rule is written down
  once made: where it lives, the voice, the citation form, the comment sweep.
- **`.claude/skills/vellum-footguns/SKILL.md`** holds the gates, which are keyed to the moment of
  typing rather than to a step here. They are not a phase of this workflow and cannot be turned into
  one; see "The gates are not a step" below.
- **`CLAUDE.md`** holds process at the keyboard and the local conventions each step assumes.

## The agents, and why each one runs something

**Reading the code misses what running it catches.** A review that reads source text, page structure
or issue prose passes a test that cannot fail, a layout that only breaks when rendered, and an issue
whose citations went stale, however many readers it has. So each review agent below RUNS something
a reader cannot, and its report rests on what that run printed. Dispatch each at its step; its method is
its definition under `.claude/agents/`.

| agent | step | what it runs | the failure it catches |
|---|---|---|---|
| `vellum-spec-recon` | 2 | every path, symbol, test name and count the issue cites, checked by command against the tree in the order `npm run recon-triage` ranks them, and the open decisions still awaiting Alex | an issue or a plan built on claims the repo no longer bears out, or on a decision nobody asked him |
| `vellum-plate-reader` | 6, 11 | the built page or chart, rendered in a real browser at real viewports, and measured, with `npm run still-judge -- compare` beside the measurements wherever the work changes how a world sheet is drawn | a layout, overlap, contrast or motion defect that no test reading the DOM can see, and, as a hypothesis its measurements check, a sheet that reads worse at a glance than today's |
| `vellum-guard-prover` | 11, 15 | the behaviour each new or strengthened guard claims to hold, deleted or inverted one at a time in its own tree | a test that stays green when the thing it guards is broken |
| `vellum-pr-skeptic` | 14 | the pull request, read cold through the lenses its diff calls for, in its own sandbox with commands of its own, `npm run copy-hunt` among them, to a merge verdict | what the implementing session believed and never checked, against the issue and the house contracts, and a function the diff writes a second time |

`vellum-planner` and `vellum-implementer` are not reviewers: between them they take one issue through
this sequence, and together they are a lane. The planner runs steps 1 to 6 on the most capable model,
takes every design decision or puts it to Alex, and folds his rulings into a plan with no decision
left open. The implementer runs a less capable model, builds that plan from step 7 in its own tree up
to an open pull request with CI green, and hands back rather than decides wherever the plan is wrong
or silent. Both leave merging and the hand-off to whoever dispatched them, an orchestrating session
(`handbook/specs/orchestration.md`) or Alex directly, and each calls the review agents above at its
steps.

`vellum-designer` is not a reviewer either. It draws a design round's mockups from real engine output
for Alex's sitting (`handbook/specs/conventions.md`, How a design decision is made), and breaks an
epic into its subs from the epic and its `vellum-spec-recon` ledger, handing its menu to whoever
dispatched it as a planner does at step 6. What it delivers is files under `out/`, so it is
dispatched the way step 6 says such an agent is.

**The planner, the designer and every review agent run from a Claude Code session, whichever
harness builds the issue** (Alex, 2026-11-19, Issue #1400): recon, the designer's rounds and
breakdowns, the plan, the guard prover, the plate reader and the cold skeptic. The definitions of
those roles that `npm run agents:generate` writes under `.codex/agents/` do not stand in for them.
How a Codex session that builds an issue hands off to each is `handbook/specs/orchestration.md`'s
(Lanes that cross harnesses).

## The sequence

**1. Read the issue: the body AND its comments**, through the reader `CLAUDE.md` gives
under "Read the issue before you build" (`npm run --silent issue -- N`). The comments usually win, and the body will typically not
tell you a superseding comment exists. The reader's header counts the comments it shows and those it
withholds as written outside the house, so an empty thread reads as a count of 0, never as silence.

**2. Run `vellum-spec-recon` at the start of any sub or epic**, as `CLAUDE.md` requires. It returns a
CURRENT / STALE / UNVERIFIABLE ledger and the open decisions awaiting Alex, and it exists because
#132 (six of seven subs stale) and #190 (seventy three stale claims) each cost a twelve to thirteen
agent audit built from scratch. Neither this file nor `CLAUDE.md` carves out an exception: a session that departs from it is departing from a rule, and says so in its reply.

**3. Write the plan. No code.** The plan names the design, the files, the tests with the mutation
that reds each one, the evidence that will say it works, and the rosters and doctrine the change
drags with it. The required reading is due before the plan, not after it: `handbook/specs/rulebook.md` before
any change that touches the renderer, a committed chart, the golden, a regen, a seed or the order of
work, `handbook/specs/ui-design.md` before any work whose deliverable is an appearance, `handbook/specs/chart-dress.md`
before any change to a chart's dress, in the renderer or in how the site mounts a sheet,
`handbook/specs/cascade-traps.md` before writing or moving CSS or reading a rendered frame after a change,
`handbook/specs/engine-invariants.md` before any change to world generation or to a surface that quotes
generated output, and before any script that measures a world, since the traps that make such a
script return a plausible wrong number are there, `handbook/specs/explorer-doctrine.md` before any work on the
Explorer or on a chart camera, gesture or overlay, `handbook/specs/region-and-voyage.md` before any work on a
region sheet, level of detail,
or the voyage, `handbook/specs/site-architecture.md` before adding or restructuring a page, a stylesheet, a
bundle or an inlined script, `handbook/specs/conventions.md` before starting a design round or building to
ruled stills, and before adding or moving a rule, editing a spec, or writing, citing or sweeping a
comment,
`handbook/specs/settle-doctrine.md` before any work that writes an e2e wait, settle, or CDP probe, or that
reads a screenshot, a focus state or a narrow viewport in the harness,
`handbook/specs/check-placement.md` before writing a test, a lint rule or a browser check, or moving a rule
from one to another, and `handbook/specs/orchestration.md` before dispatching a lane, or handing
an issue from one lane to another.

**4. Retired.** The plan no longer gets a cold read of its own (Alex, 2026-10-26, Issue #1087; `handbook/specs/rulebook.md`, Retired rules). The number stays so the steps after it keep theirs.

**5. Fold in what recon surfaced.** A finding you reject is rejected in writing, with the reason.

**6. Put the open decisions to Alex as a menu, and STOP.** Every option in plain words with its
consequence, no jargon, no acronyms, the recommended one first and marked, through the harness's
question tool rather than in prose: `AskUserQuestion` in Claude Code, and in Codex, which has no such
tool, the options written out as a numbered list, after which the turn ends. His answer is the
option he picks or a clear ruling in his own words, recorded in his words
(`handbook/specs/conventions.md`, The fidelity rule); ask again when it is ambiguous or leaves a
decision open, never take silence as his approval, and never pick an option for him. **A decision that is
his is not one to default your way and mention afterwards**, and **a ruling that rested on a wrong
premise goes back to him and is re-taken**, never patched underneath. This step is load bearing
and it is the one most often skipped: on #534 the issue offered three options and ruled none, and
Alex's ruling (both of them, in one go) roughly tripled the work from what the session would have
defaulted to.
Do not begin step 8 until he has answered.

**A menu is measured before it goes to him.** A consequence an option states (what moves, what
stays, what a change costs) is measured first, and a premise about what a tool reads or does is
checked by running it; a ruling taken on an unmeasured consequence is re-taken when it fails. An
option about code he cannot picture carries a real before and after from the repo, the file and the
edit, rather than a description of them.

**When the session running this sequence is a dispatched `vellum-planner`, the menu goes to the
dispatching session instead**, as the last part of its step 6 report, and the dispatcher puts it to
Alex as this step says and relays his rulings back to the planner, which folds them into the plan.
The STOP is the same; only who holds the menu changes, because a subagent's question does not reach
Alex. The dispatcher posts his answer on the issue as he gives it, and the implementer's step 12
record points at that post; how the dispatcher relays a menu and its rulings is
`handbook/specs/orchestration.md`'s.

**The plan that leaves step 6 is finished**, to the bar `.claude/agents/vellum-planner.md` sets, and
it STOPs here even when its menu is empty, so Alex sees the planner's own calls before the build. The
implementer builds it as written. A plan proved wrong after step 6, by a builder's measurement or by
a step 14 finding about the design, goes back to the planner and, where it opens a decision, back to
Alex here; the builder does not adapt it.

**When the ruling is an appearance, the menu carries stills.** A direction described in prose asks
Alex to picture it and then holds him to what he pictured, which is how a ruling gets made on
something nobody measured. Render the candidates instead, through `vellum-plate-reader`, whose own
definition carries the zooms, at the viewports and on the seeds the defect was measured at, or on the
ones the decision turns on where nothing measured it. `handbook/specs/conventions.md` "How a design decision
is made" governs the sitting itself, how many directions are drawn and what becomes of the stills
afterwards. **Where the decision changes an appearance that already ships, today's behavior is
rendered beside the candidates as a control**, because a candidate with nothing beside it reads as
better than it is; a decision about a surface that does not exist yet has nothing to control against
and renders its candidates alone. The stills go in `out/` and each option in the menu names the file
that shows it.

**The candidate build is a throwaway spike, and it is not step 8.** Rendering a direction takes code
and step 3 has already said the plan carries none, so the carve-out is drawn narrow: the spike's only
output is the stills, and the ruled direction is built test-first from step 8 like anything else. A
candidate kept because it already works is an implementation that skipped its failing test. **The
spike is never committed**, which keeps step 9's push-at-the-first-commit default off a throwaway and
leaves nothing to force push away. It is the one dispatch that does not take step 14's commit first:
that rule guards against an agent moving the tree under you, and `vellum-plate-reader` may not move
one and reads the WORKING tree anyway, since its plumbing builds and serves `dist/`.

**Arms that coexist in one spike are cheaper to read.** `vellum-plate-reader` writes only into `out/`
and never edits source, so it cannot switch the tree itself: a spike that exposes every arm at once,
behind a flag, a query parameter or separate mock pages, is read by a single run. Where the arms
cannot coexist, whoever dispatches it re-renders between them and says so in the menu. Where the arms
change how a world sheet is drawn, the dispatch names, for each arm, the command that writes its
sheet once `--seed`, `--legend`, `--theme` and `--out` are added, or the sheet files themselves, so
the plate reader can set each arm beside today's sheet through the still judge
(`.claude/agents/vellum-plate-reader.md`, Two versions of one sheet, asked of Jev).

**`out/` inside a worktree is not where Alex looks.** Any session standing in one copies the stills
to the MAIN checkout's `out/` before putting the menu; a dispatched lane cannot reach outside its own
tree, so it reports absolute paths and its dispatcher copies them, the same way it holds the menu
itself. Copy before the spike goes, because `out/` is gitignored and nothing else holds them.

**A delivery to Alex is one folder with a page.** Whatever goes to him in `out/` (stills, plates,
candidate pages, measured tables) lands in one folder directly inside `out/`, named for its issue:
`out/<issue>/`, or `out/<issue>-<what>/` where one issue delivers more than once. Whoever fills the
folder writes `out/<issue>/notes.md` beside its files, opening with a `#` heading line that titles
the page, then saying what to look at first and which menu option each file shows; a file name
written there links to that file on the page. The delivery ends
with `npm run delivery -- out/<issue>`, which writes `out/<issue>/index.html` presenting every file in
the folder and rebuilds `out/index.html`, the list of deliveries, newest first. The reply names both
pages by absolute path beside the files themselves, and nothing opens a browser. A dispatcher copying
a lane's folder across copies it with its files' times kept (`cp -Rp`, since the page dates a
delivery by its newest file) and runs the command again in the main checkout, which is what puts the
folder in the list Alex opens.

**A harness-isolated agent's tree goes when its run ends, `out/` included, unless git sees a change
in it.** The harness removes an `isolation: worktree` agent's tree at the end of its run when
`git status --porcelain --untracked-files=normal` prints nothing and no commit is ahead of where the
tree was made, and the gitignored `out/` never prints there. So an agent that would run in its own
harness tree but whose only deliverable is files under `out/`, such as `vellum-designer` running a
design round, or a measurement, is dispatched WITHOUT isolation, by a session standing in the main
checkout:
- The dispatcher runs `git -C <main checkout> fetch origin`, then builds its tree with `git -C <main checkout> worktree add --detach <main checkout>/.claude/worktrees/<name> origin/main` and links `node_modules` into it by path, with no `cd`, as `scripts/agent-infra/agent-sandbox.ts` does.
- The agent writes straight to the main checkout's `out/<issue>/`, names the sha it ran at, and gives the folder its page by running `node scripts/agent-infra/delivery/main.ts` from its own tree with the folder's absolute path.
- The dispatcher removes the tree once the stills have been ruled, or the report it was built for is in.

A dispatcher fenced inside a worktree, a planner, an implementer or an EnterWorktree session, hands such an
agent to the orchestrating session instead. This does not touch the agents that run in their
dispatcher's own tree: `vellum-plate-reader` still reads an uncommitted spike there and writes that
tree's `out/`. A `vellum-planner` keeps its harness tree through the STOP by the untracked plan copy
its definition makes; a `vellum-implementer` gets a fresh tree of its own and keeps it by its
commits.

**7. Worktree, then rename the branch**, before the first commit, or the PR carries the harness's
name instead of yours. In Claude Code, why the branch needs renaming at all is the Worktrees section
of `.claude/rules/claude-code.md`, and a `vellum-implementer` lane already stands in a harness
worktree when it starts, its definition carrying the rename. A session with no worktree isolation,
which is every interactive Codex session, builds its tree the way a dispatcher builds a non-isolated agent's
(step 6): `git -C <main checkout> fetch origin`, then use that step's worktree-add command,
then `[ -e <tree>/node_modules ] || ln -s ../../../node_modules <tree>/node_modules`, then
`git -C <tree> switch -c <branch>`, each a command of its own, and every later command runs with
that tree as its working folder. Never run `npm ci` or `npm install` through the link. `npm run handoff` fetches and makes a headless Codex build its own clone of the repository, detached at `origin/main` with `node_modules` linked, before it starts, and the build switches to its own branch (`handbook/specs/orchestration.md`, Lanes that cross harnesses). The rest of
the worktree conduct is `CLAUDE.md`'s Worktrees section.

**8. Implement.** Five things the word hides, the first a record and the rest each with its own
scar:

- **Archive the finalized plan before the first commit.** Copy the plan exactly as step 6 left it,
  Alex's folded rulings included, to `handbook/plans/<bucket>/<N>/<N>-plan.md` at the repo root, `N` the issue's number and `<bucket>` that number rounded down to a multiple of 100 (`handbook/plans/1000/1012/1012-plan.md`, `handbook/plans/500/594/594-plan.md`), and commit it with the
  implementation. Every plan for an issue lives in that issue's own directory. An issue that ships
  as several pull requests archives one plan per pull request: the first is
  `handbook/plans/<bucket>/<N>/<N>-plan.md` and stays frozen as that pull request left it, and each later pull
  request archives its own reviewed design beside it as `handbook/plans/<bucket>/<N>/<N>-<label>-plan.md`, `<label>`
  naming the row or pull request (`row8a`, `pr2`), copied as it stood after Alex's rulings
  were folded in and committed with that pull request's first commit. Each is a record
  of what was planned and is never edited afterwards. **The archive holds every plan a build was made
  to**, so a revision is committed beside the plan it revises, never over it. A revision is a plan
  finished again by a fresh `vellum-planner` after the plan came back to it (a builder's hand-back, or
  a finding about the plan's design at step 14 or 15). Its planner names it in the scratchpad by this
  rule, and the dispatcher's archive and the builder's copy keep that name: it is archived as
  `handbook/plans/<bucket>/<N>/<N>-r<k>-plan.md`, or `handbook/plans/<bucket>/<N>/<N>-<label>-r<k>-plan.md` for a later
  pull request, `k` one more than the highest revision of that pull request's plan on its pushed
  branch, on main or in the issue's plan archive (`handbook/specs/orchestration.md`), the plan the
  pull request first committed counting as 0, so no number is used twice
  (`handbook/plans/1000/1048/1048-r1-plan.md` stands beside `handbook/plans/1000/1048/1048-plan.md`); a revision
  copied in after its pull request merged keeps the number its own text gives it. It is copied
  unchanged as it stood after its rulings were folded in, and committed with the first commit its
  builder makes; only the plan file is archived, never a file it names as standing beside it, and `handbook/plans/700/779/779-part2h-support/` is the one folder inside an issue's directory. A
  revision finished before the pull request's pushed branch carries any plan of its own is the plan
  that build first commits, under the name of the plan it supersedes, which stays where the dispatcher
  archived it (`handbook/specs/orchestration.md`). A change at review that no planner revised is
  named in the PR body with the difference, not a rewritten file.
  `handbook/plans/` is an archive on `design/`'s pattern, content only, and sits outside the roots
  `test/repo/prose-paths.test.ts` walks on purpose, so a plan may name the paths it is about to
  change and a later refactor does not red the history. A change with no issue has no plan step
  and writes nothing here.
- **The failing test first**, red on the assertion you care about and not on a missing module. Stub
  the feature with the right shape and the wrong behavior, watch the assertion fail, then implement.
  A "cannot find module" red proves nothing.
- **Commit before you mutate.** Any loop that breaks a file and restores it restores to the last
  COMMIT: a mutation run, a bisect, an experiment ending in `git checkout --`. It destroys
  uncommitted work silently and with no diff to recover from.
- **Doctrine and rosters move with the code.** A new file joins lists it does not know about, and a
  behavior change that contradicts a ratified line has to edit that line in the same PR. Nothing in
  this repo sweeps a claim in markdown (`test/repo/prose-paths.test.ts` checks only that a backticked path resolves), so a doctrine file left stale stays stale silently.
- **Bold delight is welcome**, per `CLAUDE.md`, but flagged in the reply and in the PR body, never
  buried.

**9. Push at the first commit**, per the ruled default in `vellum-footguns` ("Defaults this repo has
already ruled"), where eight local commits unpushed was called the wrong default on #520 part 2. A headless Codex build pushes nothing: the Claude Code session that launched it pushes each of its runs when the run ends, from a review tree the wrapper makes in the main repository (`handbook/specs/orchestration.md`, Lanes that cross harnesses).
**Read Gate 5 here, in full, even though half of it is not due yet.** The hook shows a gate's text at
most once a session and keys the push and the PR write to the same gate, so this is the only time it
will be put in front of you; its body checks are yours to remember at step 13. That is the cost of
pushing early, and it is not a reason to defer the read.

**The hook reads its gate text from the LAUNCH checkout, not from your worktree.** Its command in
`.claude/settings.json` resolves under `${CLAUDE_PROJECT_DIR}`, and the PR template it checks a body
against comes from the same place. So a session standing in a worktree is shown main's gates and
main's template, not its branch's: a branch that EDITS a gate or the template is not the version
being enforced while you work on it.

**10. Verify locally, and name the command for every claim.** The unit suite, the type check, the
lint, the format check, the e2e suites the change touches, and the evidence run that demonstrates
the acceptance. "Delivered", "one line" and "that will be fast" are predictions until a command's
output says otherwise. Where a
claim genuinely cannot be run down, mark it UNVERIFIABLE, the word `vellum-spec-recon` already uses,
and do not coin a second one. **A measured table that exists only in `out/` is copied into a PR
comment with the harness that produced it**, because `out/` is gitignored and nothing else holds
them; a still is the exception, and goes with the session (`handbook/specs/conventions.md`).

**A comparison's baseline is the control, the arm that ships today**, of which step 6's rendered
control is the case for stills. Name it before comparing and check how it is actually built; report
the control, the predecessor and yours wherever they differ; and never promote a comparison measured
on one fixture into an unconditional invariant.

**Name which checks ran.** CI is the full-suite gate and runs everything on the pull request
regardless, the browser lanes excepted on a pull request that changes only the docs
(`handbook/specs/site-architecture.md`), so the local run is the targeted one this step already
describes. Say so plainly in the report and in the body, because "tests pass" is otherwise read as
"the whole suite passed locally", and the gap between those two is exactly where a reviewer's trust
is spent. The time this saves does not transfer to skipping step 11.

**A clean mergeable verdict is about text.** When main moves under a branch whose tests pin measured
values, no file needs to overlap for the merged state to behave differently, and the branch's own
green CI ran against the old main. Merge main locally, run the suite, abort the merge so the branch
stays clean for review, and put the combined-state result in the body, because a reviewer reading
only the branch's CI cannot see it.

**Bring a branch current with `git merge origin/main`, never a rebase.** A rebase that stops on a
conflict re-commits through the editor, whose cleanup drops every line that starts with `#`, and
every commit subject here does, so the subject silently becomes the body's first line. Gate 5 item 9
rules the one case that wants a rebase, a child of a squash-merged base.

**An output file is not evidence that the run you just made wrote it.** Before quoting a figure,
compare the file's modification time with the run's start and read the command's real exit status,
never through a pipe that swallows it (or with `pipefail`); confirm one expensive run succeeded
before starting the next; and a measuring script with any failed row exits non-zero and writes
nothing, so a stale file cannot pass for a fresh one.

**A subagent's claim is a claim like any other**, a lane's, a skeptic's or a prover's included.
Relay it with the command behind it, or relay it as the agent's claim; a ledger from a prover
stopped part way is not evidence until its reds and greens are re-run.

**11. Run the companion agents the work owes.** `vellum-guard-prover` on every new or strengthened
guard, and step 8's commits have to exist first: it mutates in its own detached worktree at the DISPATCH
tree's HEAD (built by `scripts/agent-infra/agent-sandbox.ts`, #575), so anything uncommitted is simply not in
the tree it proves, and its ledger names the sha it proved. `vellum-plate-reader` when the
deliverable is an appearance, and again here when step 6's menu was ruled from stills, since those
measured a spike and this run measures what was built. Wherever the diff in step 1 of that agent's
section Two versions of one sheet, asked of Jev (`.claude/agents/vellum-plate-reader.md`) prints a
change, it is owed here for the still judge's comparison that section runs, whether or not the
deliverable is an appearance, and a dispatch owed for nothing else asks for the comparison alone.
Zero red from the prover is a hole, not a pass, and a guard proved unable to bite is deleted rather
than shipped.

**A mutation proof may run on the CI proof runner instead of locally**
(`.github/workflows/proof-runner.yml`); a local proof stays valid, and the runner only runs many at
once on GitHub's runners. The orchestrator and a lane send a list with `npm run proof -- send
<list>` from a tree whose commit is pushed, and read the ledger back with `npm run proof -- read
<run>`, which deletes the throwaway `proof/` branch by default (a second read of a run whose branch is gone still returns the ledger's verdict; `--keep` leaves the branch for a second reader); a review agent hands its list to whoever
dispatched it, since its definition does not let it create a branch. Each entry is one patch, or
the find-and-replace or by-line edits `send` compiles into one against the commit, with the unit
files, lint files and suite selection it must turn red, each named exactly: a red that was not named
is IMPRECISE, and the row is sent again with it named. Each patch runs alone on a clean checkout
beside an unmutated control per selection, and the ledger gives each row BITES, HOLE, IMPRECISE,
NEEDS READ, INCONCLUSIVE, NOT APPLIED or UNPROVEN. **NEEDS READ is any stop**, a step that never
reached its assertion or a suite that stopped early; it counts as the check failing only when the
stderr stanza the ledger carries shows the claim's OWN read threw (Issue #779 comment 6090198881),
and that is a person's read, never the runner's. INCONCLUSIVE is a control that was not clean or a
run that could not be judged, and proves nothing either way. A ledger row with its run id is
evidence the way a pasted red line is. Runs queue one at a time, and the workflow's `max-parallel`
leaves one set of CI checks and the deploy build their room inside the account's job limit; a
second set running at the same moment (two pull requests, or main's own just after a merge beside
a pull request's) waits behind a running proof. A proof that cannot wait behind a long run is run
locally.
`send` refuses a selection that leaves out a `NEEDS_PREDECESSOR` suite or puts an `OPENS_ON_HOME`
suite straight after `home` (`e2e/support/suites.ts`, read at the commit), and a list sent by hand
with `send --raw` is not checked for either.

**Arm a deadline when you dispatch an agent with a budget, and at the deadline nudge it with a
message, never a stop.** Its only durable output is its final report, so a stopped agent hands back
a fragment and the round's findings are lost; a message asking it to tear down and report what it
has keeps them.

**12. Record every call the issue did not rule on, as a dated comment on the issue, before the PR
is opened.** Not before the push: with step 9 the first push comes early, so the deadline that
matters is the review, which is what `vellum-footguns` Gate 5 says too. The cold skeptic at step 14
diffs against the newest ratified statement, so reasoning that lives only in your head reaches it as
a finding. The old comment is never edited; a correction is a new comment
that says what it supersedes.

**A ruling of Alex's is recorded here too, and by you.** He rules in the session, which leaves no
trace on the issue, and the next reader (or the cold skeptic) sees an issue whose options are still
marked unruled. That happened on #534. In an orchestrated run the dispatcher posts his rulings on
the issue in his words as he gives them (`handbook/specs/orchestration.md`), and the lane's comment
points at that post rather than restating it.

**Not every change has an issue.** A docs or tooling change often opens straight to a PR, which is
the house norm rather than an omission. The record still has to exist: with no issue, the PR body
carries the calls and a PR comment carries any ruling of Alex's. "It was decided in chat" is not a
record, because the cold skeptic at step 14 cannot read chat, and neither can the next session.
Before opening one, search the open issues for one it would close or whose ruling it would
override, and read that issue's comments
(`gh api -X GET search/issues -f q='repo:ahl-gram/Vellum is:open <keywords>'`): a change made as
issue-less can be exactly the open issue, ruled on a shape the change contradicts.

**13. Open the PR.** `.github/PULL_REQUEST_TEMPLATE.md` is the shape, and the footgun hook refuses a
body that skips one of its sections. Every line is a claim the skeptic will check. **The body carries
that template's closing-reference line too**, which nothing enforces: the hook checks the sections and
denies a negated keyword, but never requires one, so `gh pr view <N> --json closingIssuesReferences`
is read before the PR is handed over. The grammar that read depends on, and every form the line
takes, including the one for a PR that has an issue and deliberately leaves it open, are
`vellum-footguns` Gate 5 item 5 and the template's own note; neither is restated here.

**14. Run `vellum-pr-skeptic`, dispatched COLD.** The prompt is the PR number or branch name and
NOTHING else: no summary, no claims about tests, no rationale, and none of the dispatching session's conversation either, so it is dispatched fresh by its name, never as a copy of the session; for an issue Codex builds, a Claude Code session dispatches it (The agents, above). Make no edits while it runs. Every round it also runs `npm run copy-hunt -- diff` over the pull request in its sandbox (Alex, 2026-11-10, Issue #1319), and a copy it confirms is a BLOCKING finding (`.claude/agents/vellum-pr-skeptic.md`, the bullet opening "Copies."), which clears only as step 15 says.

**Commit anything in progress before you dispatch it**, and before any dispatched review agent, with
the single exception of a step 6 spike under `vellum-plate-reader`, which reads the working tree by
building it and may not move it. It runs
in the directory you launched it from, which is your worktree, and on 2026-09-11 this one checked a PR
head out in two live ones (#573). No dispatched review agent may move or restore the tree it was
dispatched from. `vellum-pr-skeptic` goes further and runs NOTHING in it, suites included, because a
suite run there deletes the generated assets under `generated/` (Alex, 2026-09-12); both it and
`vellum-guard-prover` build their sandbox with `scripts/agent-infra/agent-sandbox.ts` rather than a recipe of
their own (#575). The other three keep their documented work in the dispatch tree, `vellum-plate-reader`'s
`out/` samples included, because its own boundary writes only into `out/` and the other two hold no
write tool at all. That is where Alex looks when the dispatch tree is the main checkout; when it is a
lane's worktree, whoever dispatched the lane copies the samples across and gives them their page, as step 6 says.

**A review run by any agent outside the house's set, a Workflow script's subagent included, gets a
read-only toolset.** An agent holding Edit has mutation-tested real source and left its mutants in
place, and a full suite then passed over them. After any agent that could write has run,
`grep -rn MUTATION src/ test/`, `git diff` and a fresh test run come before the next commit.

**An agent whose own DEFINITION this pull request changes cannot be trusted to review the change.**
On PR #576 the cold skeptic reported that its loaded instructions were the pre-PR version while its
dispatch worktree stood at that branch's head. **WHY is UNVERIFIABLE**: that pull request's own body
says the question was never run down, and nothing since has measured where a dispatched agent's
definition is read from or when. So do not read that agent's report as evidence the new definition
works. **A pull request that changes an agent definition, through its role body or an adapter under
`handbook/agents/`, its model in `.agents/model-policy.json`, or what `npm run agents:generate`
writes from them, says in its body which version of the definition wrote the change and which
reviewed it**, which is the part that does not depend on the cause. Proving the new definition
takes effect is not asked for here: no session can be asked which definition it loaded, so the
check would be unfalsifiable the moment it was written down.

**15. Fix, one round each.** The cold skeptic, the prover and the plate reader each get ONE round
per pull request (Alex, 2026-10-03, down from three); a step 6 sitting over a spike is not that
round. **A finding about this pull request's own work is fixed after that round**, an accessibility
failure like any other, and the fix goes back to none of them, with one exception: when the prover
never ran because the pull request had no guard until a finding asked for one, the prover's unused
round proves it. Any other guard the fix changes or adds is one the prover has not seen, so you prove
it bites yourself, by breaking the behavior it guards and watching it go red, committed first as
"Commit before you mutate" says, and the PR body names it as proven by the implementing session
only. A presentation fix made after the plate reader's round is measured by you the same way and
named the same way. **A NIT is the exception to fixing every own-work finding** (Alex, 2026-10-26, Issue #1089): it is listed once in the Records line and fixed only where cheap, and one left needs no issue or errata row. **In a lane, a finding about the plan's design rather than its build goes back to
the planner**, and through it to Alex, as step 6 says, before anything is fixed or filed. A fix that would add a browser check the plan does not name is such a finding, since the check owes its ledger line (`handbook/specs/check-placement.md`) and the two readings the plan's Tests line carries. **Other than a NIT, a finding
about this pull request's own work leaves unfixed only when fixing it needs a decision of Alex's**: it is then an issue or a `handbook/errata/` row, and the PR body names
which and why. **A copy the cold skeptic confirms is the exception, and it blocks the merge until it clears** (Alex, 2026-12-03, Issue #1580). A copy is a function the pull request adds or changes that computes the same thing as another function under the lint's roots, the other on main or new in the same pull request. A function the pull request only moves into another file, its text word for word what the base held in the file it left, is one it neither adds nor changes, so a pair of it and a function the pull request did not add or change is not the pull request's copy: it is a finding it found but did not cause, below. A copy clears in one of two ways: folded into one function in this pull request, or kept by Alex's own ruling on that pair, which this pull request records as an entry in `ACCEPTED_COPIES` in `scripts/review/copy-hunt/accepted-copies.ts`, its `ruling` the link to the comment that records it. It never leaves as an issue or a `handbook/errata/` row, and nothing else keeps it: not a reason the code or the pull request gives, not his ruling on another pair, and not a standing reason for keeping a copy between the product and its tests or tools. An entry matches only the text it was ruled on (`acceptedFor` in `scripts/review/copy-hunt/accepted.ts`), so an entry the pull request adds, or one whose `name` or `hash` it changes on either side, needs its `ruling` to link a comment recording Alex keeping that pair as the pull request leaves it, and a pull request that changes the text of either function in a listed pair has a new copy to fold or put to him; an entry whose `file` alone changes, because the pull request only moved a listed function, its name and text unchanged, keeps the ruling it had. **A finding it found but did not cause**, a sibling defect in code or text it did not
write, goes to an issue or a row, as `vellum-footguns` Gate 5 item 7 says. **An issue is searched for
before it is filed**, the open issues and `handbook/errata/` both, and a near duplicate is folded into
the older issue rather than filed beside it. **An issue an agent files carries the whole fix as far as the agent can write it** (Alex, 2026-10-22): the files and lines to change, the test whose red proves it or a plain statement that a text edit has no test, the mutation that must bite, and the command that proves it done, so the next lane builds it from the issue without working the fix out again. Whatever the filer cannot write is named in the body as the open decision, so no reader mistakes a half-fix for a whole one. Where the fix changes a script, a config line or a constant, the filer greps the repo for the old text and names every test that pins it, since a pin it did not look for stops the next builder outside the issue's named files (Issue #606). Text a pull request only
moves, unchanged, keeps its old owner: a defect in moved-verbatim text is the sibling kind, and the pull request fixes it only if it chooses to edit
that text, which keeps a pure move a pure move. Either way the row lands in the same diff, with the
reason; a finding left as prose in the body alone is itself a finding. The shape of a row and how
one leaves are `handbook/errata/README.md`, and an integration pull request is the exception that
follows.

**An integration pull request takes no review commits.** When a long-lived epic branch finally
merges to main, every commit on it has already run this whole sequence on its own sub, and new
commits at integration time re-open reviewed work and muddy what the merge represents. Dispatch the
cold skeptic as usual, then treat its report as documentation rather than a fix queue: list every
finding in a comment with its disposition, which is one of already recorded on a sub, parked on a
ratified future sub, or new and worth its own issue.

**16. Leave the PR open. Alex reviews and merges.** Never merge for him unless he asks you to. After
a merge, the main checkout is brought current, by the hook or by hand
(`handbook/specs/orchestration.md`, Merging).

**17. Hand off.** The roadmap Project first, since the global `session-handoff` skill does not know
it exists: newly filed issues added and phased, shipped issues closed. Then the session ritual.

## Sweeps the per-sub recon does not reach

Step 2 catches staleness one sub at a time, at the moment that sub is built. Some situations go stale
wholesale instead, and those are owed a sweep rather than a reading.

**After a big epic lands, re-recon every open epic and sub written before it.** Issues written
against the old shape do not decay one at a time; they decay together, and the ones that hurt are the
instructions that would now introduce the defect they were written to prevent. Dispatch
`vellum-spec-recon` once per issue, in parallel, each prompt naming the epic that just closed and
what it changed. Post each result as a dated re-baseline COMMENT, leaving the body as written, then
put the open decisions to Alex as a set, because the sequencing between them is usually the real
question. His rulings go on each sub as a dated comment, and once more as one ledger on the epic,
so the set can be read in one place. Anything the sweep itself makes stale is fixed before the comments go up: a pull request
merging mid-sweep will otherwise leave drafts saying a spec is not on main.

**A review sitting's own ledger owes a recon too.** The items a sitting must rule on are scattered
across every issue and pull request that deferred something to it, so a docket built from one
issue's comments is a sample rather than the population. Build it by grepping the epic's subs and
pull requests for the deferral words ("provisional", "re-judge", "post-use", the review's own
number), and once the ledger is posted, run the recon against the LEDGER and put whatever it
surfaces to Alex in the same sitting. A completeness claim in a ledger's preamble is exactly the
confidence with no command behind it that this file exists to refuse.

**The weekly sitting that runs the comment sweep runs the copy hunt over the same merges** (Alex, 2026-11-11, Issue #1319): `npm run copy-hunt -- diff <the last comment-sweep tag> origin/main --out out/copy-sweep-<date>`, the tag found as `handbook/specs/conventions.md` (The comment sweep) finds it, before the sitting tags the commit it read. Step 14 hunts each pull request on its own, and this catches what those hunts let through: a skipped call, a copy kept with no ruling. Each family of copies it reports that `scripts/review/copy-hunt/accepted-copies.ts` does not list is filed as one issue, searched for first as step 15 says.

**An epic filed from 2026-10-04 on nests its subs as native sub-issues** (Alex, 2026-10-04), so the
roadmap board shows each sub under its epic. File a sub with `gh issue create --parent <epic>`, or
link an existing one with `gh issue edit <sub> --parent <epic>`. The older markers stay beside the
nesting:
- the epic and every sub carry one `epic:<name>` label;
- the epic's body keeps a checklist of its subs;
- each sub's body names its epic in prose.

An issue has one parent, so a sub that serves two epics nests under the one that builds it, and the
other names it in prose. `gh issue edit --parent` and `--add-sub-issue` replace an existing parent
without asking, so read `gh api repos/ahl-gram/Vellum/issues/<sub> --jq .parent_issue_url` before
linking. When a later decision changes what an epic subsumes, that same `--parent` moves the link,
and a dated comment goes on both ends.

**An epic filed before that date nests its subs unless one of its subs is already linked in prose.**
An old epic with no sub, or with native subs only, files every sub with `--parent` exactly as above,
so the roadmap board shows each one under it, and a dated comment on the epic names the nesting when
its first sub is filed.

**An epic filed before that date that already has a prose-linked sub stays linked in prose and is not
back-filled.** A new sub of one is linked in prose like its siblings, not nested, so no old epic is
left half nested. For those epics, trust the prose over the flat board. Find the prose-linked subs
with `gh issue list --repo ahl-gram/Vellum --state all --label epic:<name>`, the epic's checklist
and its comments: `gh api repos/ahl-gram/Vellum/issues/<epic> --jq .sub_issues_summary.total` counts
native sub-issues only, and an old epic may carry no label or checklist at all.

## The gates are not a step

`vellum-footguns` is keyed to the moment you are about to type a particular kind of line: a test, an
e2e check or CDP probe, a CSS rule, a new member of a roster, anything that can move a chart or the
golden, a push or a PR body. Reading them all at step 3 does not discharge them, and a session that
files them under one step of this sequence has reproduced the exact failure the skill was built to
end. Its own ledger is the argument: the doctrine already existed, in `CLAUDE.md`, in the rulebook
and in the agents, and it kept failing because it was read at session start and applied hours later
at the push.

## What this sequence is not

- **Not a licence to skip a step that looks unnecessary today.** Each one is here because its
  absence cost a session, and every skip is a choice to be stated in the reply rather than made
  quietly.
- **Not a substitute for judgment about scope.** The rulebook governs what may be built and in what
  order. This file governs how a thing already scheduled gets built.
- **Not proof of correctness.** A workflow followed to the letter still ships a defect. What it
  buys is that the defect is found by a prover, a skeptic or a named command rather than by Alex
  using the site.
