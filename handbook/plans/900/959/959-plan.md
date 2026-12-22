# Issue #959: the prompt audit, re-run for Opus 5.6

**Look at first:** the table "What is wrong today", then `proposed.diff`, which holds every change it proposes. Nothing has been changed in the repo.

**Result:** no text written for an older model was found. Twelve places are wrong or out of date about the project itself, and four matters need your ruling.

The three that matter most:

1. `handbook/specs/region-and-voyage.md` still says fords are Issue #966's to draw. You dropped fords on 2026-10-27.
2. `handbook/specs/rulebook.md` still gives instructions for three epics that are closed (Issue #395, Issue #401, Issue #844).
3. The guard prover has two different budgets in two files, and recent briefs follow neither.

## What was read, and what was assumed

- Read at `2b6ea836`, level with `origin/main`: `CLAUDE.md`, `.claude/rules/claude-code.md`, both skills with the hook README, all thirteen specs, the seven role bodies, both adapters, `.agents/model-policy.json` and the pull request template. `scars.md` and `held-lines.md` were read as well.
- `flake-record.md` was read at its head only. It is a closed record of past failures, not instructions.
- `.claude/agents/` and `.codex/agents/` are generated from the role bodies, so the role bodies are what was judged.
- Target models: Opus 5.6 for the main session, and the newest Opus or Sonnet for each agent as its policy line says. The Codex roles run GPT models from the same role bodies; nothing here proposes changing that.
- .env files, credential files, private keys, and a coding agent's settings and MCP files are outside this audit, so a prompt or model ID kept in one may not have been checked.
- This audit did not run your code or prompts, so it has not measured what any change does on your project. Test each change before you rely on it.

Anthropic's own guide for Opus 5.6 says to keep prompts that work on Opus 5.5 and change them only where you see a problem it describes. That is why the list is short.

## What is wrong today

All twelve are the same kind: instructions the project has outgrown (the guide's "brittle config files" group). High and medium confidence only; each row is one hunk in `proposed.diff`, so any can be dropped alone.

| # | Where | What it says | Why it is wrong | Confidence | Action |
|---|---|---|---|---|---|
| 1 | `handbook/specs/region-and-voyage.md` lines 126-127 | "Fords are not drawn here: they are Issue #966's." | Issue #966 closed on your ruling "drop fords" (comment 6452075723). A session reads this as work still coming. | high | rewrite |
| 2 | `handbook/specs/settle-doctrine.md` line 267 | cites `squeezes` in `test/e2e/corners.test.ts` | PR #1280 removed it; `git grep -w squeezes` finds only this line. `nearest`, in the same file, is the same kind of example. | high | rewrite |
| 3 | `handbook/specs/settle-doctrine.md` line 734 | cites `legendRoom` in `e2e/suites/broadside.ts` | It is now `LEGEND_ROOM`. The rest of the sentence still holds. | high | rewrite |
| 4 | `handbook/specs/development-workflow.md` lines 389-391 | "The other three ... the other two hold no write tool at all" | There are two, not three, since the plan skeptic retired, and `vellum-spec-recon` has had a write tool since PR #1323. | high | rewrite |
| 5 | `handbook/specs/orchestration.md` line 145 | one phrase about git's command runners appears twice, the second inside the first | An editing slip from PR #1416. | high | rewrite |
| 6 | `handbook/specs/site-architecture.md` lines 17-19 | the rulebook wins "with ONE known exception", which Issue #590 will scope | Issue #590 scoped that rulebook line on 2026-09-14, so there is no exception left. | high | remove |
| 7 | `handbook/specs/site-architecture.md` lines 81-82 | the page, bundle, cleaning and lane lists are "silent when missed" | There is no cleaning list any more (line 408 of the same file says so), and `test/e2e/lanes.test.ts` fails when a suite is in no lane. | high | rewrite |
| 8 | `handbook/specs/chart-dress.md` line 148 | cites `sheet-room.ts` with no folder | The house rule asks for the full path. | high | rewrite |
| 9, 10 | `handbook/specs/orchestration.md` lines 8-9 and `handbook/specs/development-workflow.md` lines 40-41 | a lane ends at "an open pull request with CI green" | The implementer's own definition runs steps 7 to 15, dispatches the cold review itself, and stops while CI is still running. A session reading these two lines could dispatch a second review. | medium | rewrite |
| 11 | `handbook/specs/ui-design.md` lines 12-13 | a value "may be re-ratified on #324" | Issue #324 is closed, so it is the wrong place to send a new ruling. | medium | rewrite |
| 12 | `handbook/specs/rulebook.md` lines 270-297 | three epics "HAVE THEIR SLOT", with instructions for their first spikes | All three are closed. `handbook/specs/conventions.md` keeps issue status out of the specs. The rules that still bind are kept: band 5 is the deepest, a deeper one needs your ruling, only the bridge cut is ratified, and the typed place request belongs to version 2 of the founding. | medium | rewrite |

Counts by group: older-model prompt text 0, outgrown config text 12, tool descriptions 0, request settings 0 (the repo sends none).

## Rulings (Alex, 2026-12-21, in session)

Put to him one at a time, the recommended option first; he picked the recommended option each time.

1. **Rows 1 to 11**: "All 11". They go into one pull request.
2. **Row 12**: "Cut to the live rules". The three finished epics' entries are cut to the rules that still bind.
3. **Item A, the guard prover's budget**: "The brief sets it". Gate 1 item 9 drops its numbers and says the brief gives the budget, with the definition's 20 minutes and 8 mutations as the fallback. The definition already says so and does not change.
4. **Item B, the effort levels**: "Keep them for now". One changes only if a run disappoints or the weekly limit bites.

Items C and D were not put to him as questions: C changes no file, and D recommends no change.

## Build

- One branch, `959-prompt-audit`, one pull request that closes Issue #959.
- Apply `proposed.diff` (12 hunks over eight specs), then the Gate 1 item 9 edit in `.claude/skills/vellum-footguns/SKILL.md`.
- No role body, adapter or model policy line changes, so `npm run agents:generate` is not owed.
- Tests: none new, since every edit is prose. `npm test` over the tests that read this markdown, `npm run lint`, `npm run format:check`, and the citation script again.
- One cold `vellum-pr-skeptic`. No guard prover and no plate reader are owed.

## What was put to him

These were not in the diff as proposed, because each would change a limit or a choice you made.

**A. The guard prover's budget is written twice and differently.** Gate 1 item 9 says 10 minutes and unit tests only. The prover's definition says 20 minutes and 8 mutations unless the brief says otherwise, with two or three browser rounds allowed. Recent briefs set their own (Issue #1318: 40 minutes and 26 mutations; Issue #1399: 20 minutes and 37), and PR #1590's prover ran browser rounds. Sonnet 5.6 can also stop early when a prompt gives it a time limit. Recommended: Gate 1 drops its numbers and says the brief sets the budget, with the definition's as the default.

**B. The agents' effort levels.** You set them on 2026-10-13 for the older models. Anthropic says the levels do not carry over to 5.6, and its default for both new models is medium. The planner and designer are at extra high, the skeptic and implementer at high. Recommended: leave them and change one only if a run disappoints or the weekly limit bites, since nothing has been measured.

**C. Which model the agents run on.** The agents ask for "opus" and "sonnet", and version 2.1.353 of Claude Code, which is installed, turns those into the 5.5 models. Version 2.1.354 turns them into 5.6. No file changes; updating Claude Code is what moves them.

**D. The reviews every pull request must have.** The newer models check their own work more, and Anthropic's guide treats blanket review steps as a cost worth questioning. These are named checks with recorded catches behind them. Recommended: keep.

## Seen and left alone (low confidence)

- "The most capable model" for the planner (`CLAUDE.md` line 215, `handbook/specs/development-workflow.md` line 38). It runs the newest Opus, and Fable 5.2 is described as more capable. No behaviour hangs on the phrase.
- "Three suites pin its exact string" in `handbook/agents/roles/vellum-spec-recon.md` line 45. True today, but it is a count that can go stale.
- `handbook/specs/engine-invariants.md` line 412 gives one seed's measurement in a file that says it holds none. Re-measured on 2026-12-21: still true at all three widths.
- Two leftovers from PR #579 that you kept then: the no-narration default and the `test-support/` precedent sentence, both in the footguns skill.
- Older history sentences and bare issue numbers across the specs. `handbook/specs/conventions.md` says these are trimmed as each line is touched, not swept.

## Checks behind this

- Every "symbol in path" citation was checked by script: 610 citations, 3 wrong (rows 2, 3 and 8).
- Every npm script, lint rule name and gate number the instructions name exists.
- No pinned model name, no "think step by step", no scratchpad tags, no double-check rituals. Three all-capitals orders, each with its reason.
- `proposed.diff` applies cleanly to `2b6ea836`. No test suite was run.
