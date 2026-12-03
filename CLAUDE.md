# Vellum: Project Instructions

Procedural fantasy-atlas generator (TypeScript, Node 24+ native type-stripping). Working context
lives in `RESUME-HERE.md` (start here) and `session-notes/SESSION-NOTES.md` (history), both
gitignored. **Auto-memory keeps only what `handbook/specs/conventions.md`'s list (Where a rule
lives) names, and no development-process rule**: the specs, the gates and the agents hold every
rule. Its Vellum files are `project_vellum.md` (the core), `project_vellum_site.md` (the delivery
layer), `project_vellum_livingchart.md` (everything the Explorer animates) and
`project_vellum_landfall.md` (the Landfall epic, #454): read the core plus whichever companion your
work touches. The live PLAN is the private GitHub Project "Vellum Roadmap"
(`gh project item-list 1 --owner ahl-gram`), and there is no local plan file.

**`handbook/specs/` holds the tracked, normative house specs, and unlike everything above they are public.**
None is summarized here; where this file and a spec disagree, the spec is right. Each is REQUIRED
READING before the work its row names.

| spec | what it holds | read it before |
|---|---|---|
| `handbook/specs/rulebook.md` | the sequencing rules and working agreements: product direction, the cost axis, the golden and committed-chart discipline, the re-roll set, scheduling, cross-epic coordination, the index of durable engineering constraints from shipped work, and what `src/` holds against `scripts/` | any change touching the renderer, a committed chart, the golden, a regen, a seed, or the order of work |
| `handbook/specs/ui-design.md` | the look and feel itself: the ground, the type case, the palette by role, the rooms, the voice, contrast, gesture, motion and print | any work whose deliverable is an appearance |
| `handbook/specs/chart-dress.md` | how a chart itself is dressed: a style as a palette over identical geometry, what is a style token and what is a layer literal, the mount, the hatching, the tint, the river names and the sea beasts | any change to a chart's dress, in the renderer or in how the site mounts a drawn sheet |
| `handbook/specs/cascade-traps.md` | how the cascade breaks here: the declaration that is present in the file and loses, and the two habits of looking that catch it | writing or moving CSS, and reading a rendered frame after a change |
| `handbook/specs/engine-invariants.md` | what the generator guarantees about a world, what breaks those guarantees silently, and what a surface quoting generated output may not assume | any change to world generation, any surface that quotes it, and any script that measures a world |
| `handbook/specs/explorer-doctrine.md` | the living chart over the baked sheet: the engine boundary and what a host page owes it, the camera and gesture contracts, counter-scale, the overlay lifecycle | any work on the Explorer or on a chart camera, gesture or overlay |
| `handbook/specs/region-and-voyage.md` | its other half: what a region sheet may do that a world sheet may not, how a finer view is built and what it guarantees, how the voyage splits worker from client | any work on a region sheet, a level of detail, or the voyage |
| `handbook/specs/site-architecture.md` | how the site is authored, bundled, discovered and shipped: the page model, the rosters a page joins, what the build does to authored markup, the two forms that fail silently | adding or restructuring a page, a stylesheet, a bundle or an inlined script |
| `handbook/specs/development-workflow.md` | the order of operations from a filed issue to a pull request, which subagent runs at which step, and the one place the work stops for Alex's ruling | starting a sub or an epic, since its early steps are the ones a session cannot go back and take later |
| `handbook/specs/orchestration.md` | how a session runs several lanes at once: briefing them, relaying their menus and Alex's rulings, watching them and CI, a stalled lane or a lost tree, merging what it is cleared to merge, and retiring a lane | dispatching a lane, and handing an issue from one lane to another |
| `handbook/specs/conventions.md` | how the house decides, and how it writes a rule down: how a design decision is made and built to, where a rule lives and what a new spec joins, how a spec and the rest of the house's prose are written, how code is cited, and how a comment sweep is run and proven | starting a design round or building to ruled stills; adding or moving a rule, adding a spec, editing a spec, or writing, citing or sweeping a comment |
| `handbook/specs/settle-doctrine.md` | how an e2e wait is written, what the harness environment it runs in actually does, where the Mac and the CI runner disagree, and when a browser check leaves the run, pulled out while it is flaky or too slow or deleted where its coverage is needless | any e2e wait, settle or CDP probe, any screenshot, focus state or narrow viewport read in the harness, any check red on CI and green on the Mac, and pulling a browser check out of the run, deleting one, or weighing what one costs against what it holds |
| `handbook/specs/check-placement.md` | which check holds which kind of rule: the type checker, the lint, the unit suite or the browser, and what a unit test may read | writing a test, a lint rule or a browser check, and moving a rule from one to another |

The ruled pixels those specs were decided from are archived under `design/`, one directory per design
round, beside directories that are not rounds: `design/kit/`, the assets rounds share and the one
copy of the house faces the site builds from, and `design/survey-of-unbuilt-coasts/`, an old
artifact kept for its ideas. The tooling rounds share is `scripts/design/`.

The rules below refine the workspace rules in `~/CodeProjects/CLAUDE.md` for this project.

## What is tracked, and who this file assumes

**This file is TRACKED in the repo.** `RESUME-HERE.md`, `session-notes/` and
`.claude/settings.local.json` stay gitignored: per-session state and personal settings, not
instructions. `.claude/agents/`, `.claude/rules/`, `.claude/skills/` and `.claude/settings.json` (the footgun hook, the after-merge hook and the subagent cache lifetime) are
tracked, and so are Codex's `.codex/` (its agents and its hook) and `.agents/` (its links to the skills, and the model policy). Because it is tracked, **editing it costs a branch and a PR** (main requires its CI checks
and enforces them for admins); budget for that before adding a rule mid-session.

**If you are not Alex, several things this file points at are not yours to read**: the auto-memory
files, the private roadmap Project, the claude-config backup, `~/CodeProjects/CLAUDE.md`, and the
gitignored `RESUME-HERE.md` and `session-notes/`. Skip those and use the repo plus the GitHub issues,
which are public and carry the ratified decisions. The rules below and the specs stand on their own.

## Codex

Codex reads this file through the `AGENTS.md` link, from the main checkout, from any folder in it
and from a worktree under `.claude/worktrees/`, each worktree reading its own copy. Of the files
that tell a session how to work here, it loads no other: `.claude/rules/claude-code.md`, the
workspace rules this file names and the auto-memory are Claude Code's. Where this file names
something only Claude Code has, a Codex session does this instead.

- **Start** in the main checkout or in a worktree with `codex -s danger-full-access -a on-request`
  (Issue #1393, ruling D2). Never pass `--dangerously-bypass-approvals-and-sandbox`,
  `--dangerously-bypass-hook-trust` or a `-c` override to make an operation work, never edit
  `~/.codex/` or any other user-level setting, and never trust a hook, a project or an agent for
  Alex: tell him what was blocked. The one `-c` allowed is `model_reasoning_effort`, which `npm run handoff` passes on each headless build it starts, set from `.agents/model-policy.json` (Alex, 2026-11-20, Issue #1409); no other caller and no other key.
- **The footgun hook** runs under Codex only once Alex has trusted it, so confirm `/hooks` shows it
  as Trusted before working, and stop if it does not. A headless build, which `npm run handoff` launches and which has no `/hooks`, makes the check its prompt names instead. Follow a refusal it raises; never work around
  one.
- **A skill** is read through `.agents/skills/<name>/SKILL.md`: read the named gate in full at the
  moment Process says it applies.
- **The scratchpad, your working folder, the patch tool and spawning a role** work for a session as
  the section Running under Codex at the end of `handbook/agents/adapters/codex-local.md` says they
  do for a role: read it before your first command.
- **A worktree** is built as `handbook/specs/development-workflow.md` step 7 says for a session with
  no worktree isolation.
- **A decision for Alex** is put to him as `handbook/specs/development-workflow.md` step 6 says for
  Codex, and your turn ends there.
- **The roles assigned to Claude Code** in `handbook/specs/development-workflow.md` (The agents)
  run there, whichever harness builds: hand off at each one as `handbook/specs/orchestration.md`
  (Lanes that cross harnesses) says, and dispatch none of them yourself.

## Session handoff: keep the roadmap Project current

The live roadmap is the private Project "Vellum Roadmap" (number 1 under `ahl-gram`), grouped by a
single-select "Roadmap" field. **Read the phase options from the board, never from here**. At every
handoff keep it current: newly filed issues added and phased, shipped issues closed. The global
`session-handoff` skill updates SESSION-NOTES (at `session-notes/SESSION-NOTES.md`, not the repo
root), RESUME-HERE and auto-memory but does NOT know about the Project, so this is the Vellum extra
step. **A rule change EDITS the spec that owns the rule** (the table above names each, and
`handbook/specs/conventions.md` says where a rule lives) in a branch and a PR, as readily for a corrected fact
as for a changed rule, and may leave a dated comment on the originating issue as the audit trail.
**A weekly comment sweep is due** when the newest `comment-sweep/*` tag is a week old or more; say so
at the handoff (`handbook/specs/conventions.md`, The comment sweep, says how to find it and what a
sweep reads).

`gh project` needs the `project` token scope (`gh auth refresh -s project`). The project, field and
phase-option ids are NOT written here (the board is private, this file is public); look them up once
per session, they are stable:

```
gh project item-list 1 --owner ahl-gram --limit 1000 --format json   # the plan, at session start
gh project view 1 --owner ahl-gram --format json           # .id -> the project id
gh project field-list 1 --owner ahl-gram --format json     # "Roadmap" .id, and .options[].id per phase
gh project item-add 1 --owner ahl-gram --url <issue-url> --format json   # -> the item id
gh project item-edit --id <item> --project-id <project-id> \
  --field-id <field-id> --single-select-option-id <phase-option-id>
```

**The listing returns one page, far shorter than the board, unless `--limit` says otherwise**, so a
read of the plan checks `.totalCount` against `.items | length` and raises `--limit` until they
agree before treating anything as absent. **A finished phase is renamed `<Name> (done)` in place,
never deleted**, and its open stragglers are offered a move, never moved unasked. **A phase option
is added or renamed only by resending EVERY existing option with its `id`** (GraphQL
`updateProjectV2Field` takes the whole option list, so an option left out is deleted and its items
lose their phase): snapshot every item's phase first, and diff the tally after.

## Bold delight is welcome: relax "touch only what you're asked"

The workspace non-negotiable "touch only what you're asked to touch" is **relaxed here when a change
adds fun or delight to the user experience**: the charts, the Explorer, the site, the generated
worlds. If you spot a chance to make the output more beautiful, more surprising or more polished,
take it: go **bold** rather than minimal. The one requirement: **flag it clearly for Alex** in your
reply and in the PR body, never buried. This relaxes scope-minimalism ONLY, never correctness,
determinism, the golden and re-roll discipline, the test-first requirement, or security. Delight that
breaks the byte-identity contract or skips tests is not delight.

## Dependencies are a normal choice, not a constraint

The **engine** tree Node runs directly has no runtime deps; the **site** takes them where they earn
their keep, bundled by Vite (`dependencies` in package.json is the live list, so read it rather than a
copy). Neither half is a design goal. Weigh a dependency on its merits in normal review (bundle size,
supply-chain surface, and the "Node runs the TypeScript directly, no build step" property it might
cost). Do NOT reject or contort a design to keep the count at zero, and do not present zero-dep as a
requirement it is not. If a dependency is the right tool, propose it plainly and let Alex decide.

## One language, one pipeline

New code is **TypeScript**, in `src/` when the product runs it and in `scripts/` when it runs around
the product (`handbook/specs/rulebook.md`, What `src/` holds, and what runs around it), covered by
`npm run check`, and reaches the browser only through the existing build (the Vite press bundles
`src/site/` + engine; Node runs the engine/CLI/scripts natively). **No JavaScript file is tracked
outside `design/`** (`.js`, `.mjs`, `.cjs`, `.jsx`), and `npm run lint` is what enforces it: the
blocks named for Issue #653's ruling D in `eslint.config.ts` refuse every such file the `.gitignore`
does not ignore, whatever inline directive it carries. `design/`, an archive whose round tools keep the JavaScript they ran as, is the single
exemption. The sheets are written under `src/styles/` and the committed charts, icons and preview card under `src/static/`; everything else the site serves is written by `npm run astro:generate` into `generated/`, which nothing tracks, its fonts copied in from `design/kit/fonts/` (`handbook/specs/site-architecture.md`).

## Measure before you assert

Numbers here are cheap to compute and easy to get wrong, and every wrong one so far was caught by a
prediction failing to match data, never by a test.

- **Sanity-check a number against a prediction before writing it down.** If every seed yields an
  identical count, if a ship sails over dry land, if two labels "overlap" without touching: the
  measurement is broken, not the world.
- **A script that measures a world reads `handbook/specs/engine-invariants.md` first**, for the traps that
  hand back a plausible wrong number instead of throwing.
- **The chart number IS the seed** (the `CHART №` line in `src/render/layers/cartouche.ts`), so any
  screenshot identifies its world exactly. Reproduce before theorising.

**Check rather than reason.** The same discipline governs claims about the repo and the tooling: a
claim that sounds like architecture ("that helper lives in `shared/`", "no test enforces this") is a
fact with a one-line command behind it.

- **Your own tool call is not evidence about the system.** A query that did not ask (the issue body
  endpoint, which carries no comments) settles nothing about what exists.
- **Auto-memory is a pointer, not a citation.** Before writing a path, `ls` it.
- **The tell is confidence with no command behind it.** Before asserting what a tool returns, where a
  file lives or what a test enforces, name the command whose output you read.
- **A claim about your own work is a claim like any other.** "Delivered", "one line", "that will be
  fast" are predictions. Name the command whose green output says so, and where you genuinely cannot
  run one, write UNVERIFIABLE, the word `vellum-spec-recon` uses. Do not coin a second one.

## Read the issue before you build

Epics and their subs carry their ratified decisions, architecture and gotchas **in the issue itself**,
not in this file and not in the roadmap. Read the epic, then the sub, before writing code.

**"The issue" means the body AND its comments, and the comments usually win.** A ratified decision doc
or a re-baseline is routinely posted as a COMMENT, with the body deliberately left as written so the
original intent survives, and **the body will typically not tell you that comment exists**. Read
both, every time, through the reader; where a comment and the body disagree the comment supersedes
unless it says otherwise.

```
npm run --silent issue -- N   # the body, then every comment and review; --json for the same as data
```

**Read an issue or a pull request only through the reader** (Issue #1417). The repository is public,
so anyone with a GitHub account can write in a thread: the reader prints what the owner, members and
collaborators wrote and withholds the rest, one line each naming the author and the link, and its
header counts the comments it shows and withholds. It reads every page, where a bare `gh api` read of
comments stops at 30. The footgun hook refuses a raw read of comments or reviews, and `gh issue view`
and `gh pr view` without `--json`; one field stays a `gh api ... --jq` read.

**The rulebook is not an issue at all**: it is `handbook/specs/rulebook.md`, and #193
is a pointer whose comments are history. **Remind Alex of any open decision and get his call before
implementing it**, and **run
`vellum-spec-recon` at the start of any sub or epic**: it verifies every cited path, symbol, test name
and count with a command and returns a CURRENT / STALE / UNVERIFIABLE ledger plus what awaits Alex.

## Process

**The gates, one skill: `vellum-footguns`** (`.claude/skills/vellum-footguns/SKILL.md`). Invoke it at
the moment you are about to write a test or guard, an e2e check or CDP probe, a CSS rule, anything
that joins a roster, anything that can move a chart or the golden, or a PR body. This file and the
specs are the narrative; the skill is the same doctrine as a checklist read at the moment it applies,
which is the difference that stopped the same defects reaching PR after PR. Its
`.claude/skills/vellum-footguns/hooks/footgun-gate.ts` (its code in `scripts/agent-infra/hooks/`), wired in `.claude/settings.json`, and its Codex launcher, wired in `.codex/hooks.json`, put the matching gate in front of you and
refuse the mechanical never-list items outright, the ones `.claude/skills/vellum-footguns/hooks/README.md` enumerates.

**The order of operations is `handbook/specs/development-workflow.md`**, and it names which subagent runs at
which step: `vellum-spec-recon` at the start, `vellum-guard-prover` on every new or strengthened guard before the PR,
`vellum-plate-reader` when the deliverable is an appearance or step 11 owes its still-judge comparison, and `vellum-pr-skeptic` COLD on every
pushed PR. A review agent never posts to GitHub: relay its report in your reply and **let Alex decide
what lands on the PR**. `vellum-planner` runs one issue through step 6 on the most capable model and
hands back a plan with no decision left open; `vellum-implementer` builds that plan in its own tree
on a cheaper model, and hands back rather than decides wherever the plan is wrong.
`vellum-designer` draws a design round's mockups for Alex's sitting and breaks an epic into its
subs, handing its menu to whoever dispatched it.
Every project agent's model and effort under each harness is in `.agents/model-policy.json`, generated into its definition (`handbook/specs/conventions.md`, Where a rule lives): Alex ruled the effort per agent on 2026-10-13, after a week of weekly-limit exhaustion, and the Process section of `.claude/rules/claude-code.md` says how to check the level an agent runs at.

- Feature -> branch -> PR. **Alex reviews and merges**; do not merge for him unless he asks, and a
  clearance to merge covers what it names (`handbook/specs/orchestration.md`).
- **Write the failing test first.** It must fail on the assertion you care about, not on a missing
  module.
- **Zero red from the prover is a hole, not a pass.** A guard proved unable to bite is deleted rather
  than shipped; a mutation not reached inside the budget is unproven, and is named as such.
- **A guard proves it can fail; a scanner proves which way it errs.** A guard that could pass
  vacuously names the witness that makes it bite, at the test (`test/terrain/heightfield-detail.test.ts`
  keeps the one seed that does). A scanner cannot enumerate its own blind spots, so it names them and
  argues the direction instead, and an unnamed blind spot with no direction argued is the bug.
- **A bound is derived, and where no principle gives the number, sweep first and set it above the
  worst case with the headroom named.** Where a principle does give it, the principle IS the bound and
  the sweep only confirms it holds (`BOUND = RDP_EPSILON + 0.5` in `test/render/voyage-route.test.ts`
  is half-cell geometry). Do not fix a sample size in advance: a bound fitted to the
  samples you happened to take breaks on the next one, and a handful of local runs is the shape that
  passes on a Mac and flakes on linux CI. The provenance is ONE dated line at the constant naming the
  range swept and the worst case (`test/prospect/input.test.ts` carries the form), which is the
  comment rule's "no test can practically pin it" carve-out rather than an exemption from it.
- **When asking Alex to make an open decision**, explain it in plain words, no jargon and no acronyms,
  in a menu put to him as `handbook/specs/development-workflow.md` step 6 says for your harness, and STOP there. A decision that is his is not one
  to default your way and mention afterwards. A dispatched `vellum-planner` cannot reach him, so
  it hands the menu to its dispatcher at the same STOP.
- **No em-dashes** in issue bodies, PR bodies, issue and PR comments, commit messages or published
  copy; a comment in code or a stylesheet may carry one (Issue #727). In an issue or PR body or
  comment, a commit message or the repo's markdown,
  one inside inline backticks or a fenced code block is code, not prose, and stands: that is how a
  pasted red line keeps its own (Issue #644). The footgun hook refuses one in a body's prose and reads what code
  is the way `.claude/skills/vellum-footguns/hooks/README.md` says.
- **Attribution is the house's own and replaces the default one the harness supplies.** A commit
  message ends with one trailer block of these three lines and no other attribution line, neither
  `Co-Authored-By:` nor `Claude-Session:`:

  ```
  Drafted-By: <agent> (<model id>)
  Agent-Harness: <claude-code or codex-cli> <version>
  Agent-Session: <session>
  ```

  `<agent>` is the name of the agent definition you run as (`vellum-planner`, `vellum-implementer`)
  or `main session`, and `<model id>` is the model you are, never one copied from a brief.
  `<version>` is the version number your own tool prints, read at each commit and never copied: the
  first word `claude --version` prints under Claude Code, the second word `codex --version` prints
  under Codex. `<session>` is the session link under Claude Code and `codex session <id>` under
  Codex. A pull request body ends with three stacked lines, written as a slip is
  (`handbook/specs/ui-design.md`, The voice), naming the tool and its version the same way:

  ```
  *Drafted by*
  **<Claude Code or Codex> <version>**
  *the pages above, and the session that set them down: <session>*
  ```

  The session is the dispatching session's, the one part a lane cannot read for itself, so the
  brief carries it and a lane without it stops and asks before its first commit. A squash merge
  closes with the merging session's own three lines alone (`handbook/specs/orchestration.md`).
- **Comments are the exception, not the rule.** A behavior a test pins needs no comment: the test is
  the record, delete the prose. A local invariant earns a test first; only where no test can
  practically pin it (cross-platform float drift, hand-measured browser quirks) does it keep a single
  line at the line that breaks. NO test enforces this (#384 built one and withdrew it; PR #385 holds
  the design and the measurements if it is ever worth another try) and `vellum-pr-skeptic` runs after
  the code is written, so the discipline at authoring time is yours. The house writes a comment as
  ONE long line: a wrapped block mid-file is the tell that the prose restates what a test pins.

## Worktrees

Worktrees live in `.claude/worktrees/`, which `.gitignore` ignores as a directory. Anywhere else is
NOT ignored, and `scripts/agent-infra/agent-sandbox.ts` assumes that location: it links `node_modules` three
levels up, which resolves only for a sandbox at `<root>/.claude/worktrees/<name>`. That script owns
the sandbox for both review agents that build one, so the depth lives in one place (#575).

How Claude Code makes a tree, and the fence its worktree isolation puts up, are the Worktrees section
of `.claude/rules/claude-code.md`; a session with no worktree isolation, which is every Codex session,
makes one as `handbook/specs/development-workflow.md` step 7 says.

- **`vellum-guard-prover` builds its own tree.** It must mutate the code under review, which
  is the DISPATCH tree's HEAD and not `origin/main`, so it builds its own detached worktree with
  `node scripts/agent-infra/agent-sandbox.ts create guard-<topic>-<round>`. Do not point it at harness isolation.
  `vellum-pr-skeptic` builds one for EVERY run (Alex, 2026-09-12): `npm test` deletes the generated
  assets under `generated/` and neither `git status` nor `git status --ignored` reports it, so no
  reviewer runs a suite in a tree it does not own. It passes the sha explicitly, which that script
  requires of a `skeptic-*` sandbox.
- **`vellum-planner` and `vellum-implementer` each get a tree of their own**, a separate one for
  each: Claude Code builds it at dispatch, and under Codex the dispatcher builds it as that step 7
  says and names it in the brief.
- **`vellum-designer` never gets its tree through isolation**: what it delivers is
  files under `out/`, which a harness tree does not keep, so a session standing in the main checkout builds a
  detached tree for it and dispatches it without isolation, as
  `handbook/specs/development-workflow.md` step 6 says.
- **A dispatched review agent may not move or restore the tree it was dispatched from**, normally your
  live worktree. Commit before you dispatch one: `git restore` and `git checkout -- <path>` discard
  without leaving a reflog entry, so there is nothing to recover from afterwards.
- **The main checkout falls behind `origin/main`**, since every pull request is built and merged
  from a worktree. A session standing in it brings it current at its start, before it reads code
  there, as `handbook/specs/orchestration.md` (Merging) says, which also names the other moments
  that owe it and the commands.
- **Never remove the worktree the session is standing in.** Name it for Alex and leave it; the shell
  recovers to the parent when a worktree vanishes underneath it, but the cwd is lost mid-task.
- **Other sessions hold their own worktrees here.** Leave them alone, and never `git stash` bare: the
  stash stack is shared across every worktree and a parallel session can pop yours. Set work aside
  with a WIP commit instead.
- **Let every local e2e run finish.** A killed run leaves its browser profile behind, and a starved
  machine then STALLS a lane you did not touch rather than failing it; the cause, the tell and the
  commands that clear it are `handbook/specs/settle-doctrine.md`'s environment section and Gate 2.

## Write visual samples to out/

Any chart, diagnostic overlay, before/after image or other visual artifact you write to the filesystem
goes in **`out/`** (the CLI's default output location; gitignored). That is where Alex looks, in the
MAIN checkout: name the files in your reply so they are easy to open, and do not scatter samples in
`/tmp`, the scratchpad or anywhere else he will not find. A delivery there is one folder with its own
notes and its own page, made the way `handbook/specs/development-workflow.md` step 6 says, and the
reply names that page too. A dispatched lane's own `out/` is inside
its worktree and he never opens it, so a lane reports absolute paths and whoever dispatched it copies
them across, per `handbook/specs/development-workflow.md` step 6, which also says why an agent whose
only output is `out/` never runs in a harness-isolated tree: that tree is deleted when the run ends
unless git sees a change in it, and `out/` is not one. **For a presentation sub, run `vellum-plate-reader` before the PR**:
structural tests cannot see layout, and Issue #219's page that scrolled sideways where it was meant
to fit is what got through when one was trusted to. It renders through CDP and returns MEASUREMENTS plus named files in `out/`, at both
full scale and 1:1 crop, since glance properties only exist at full scale.
