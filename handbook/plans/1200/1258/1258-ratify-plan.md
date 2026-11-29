# Issue #1258 plan, pull request I (`ratify`), revision 1: the post-use review settles the Primer's provisional dress as built

**Revision 1 of `1258-ratify-plan.md`** (archived in Issue #1258 comment 7249268817). It folds in Alex's ruling on M1, option (a): the settled sentences lose their provisional clause and carry no "ratified at" note, and the writing rules are not edited. Option (b)'s text and edit E9 are deleted. Everything else stands as `1258-ratify-plan.md` wrote it.

**Planned at:** origin/main `522cc59bf76842dfab9f3933dc53b5dcb99d22a3` (fetched again 2026-11-28, unmoved). Issue #1258 read at 29 comments shown, 0 withheld.
- Nine of them are plan archives: 7248830835, 7248855071, 7249067342, 7249150581, 7249226944, 7249246991, 7249268369, 7249268578 and 7249268817.
- Three rulings are newer than `1258-ratify-plan.md`: 7249235250 (pull request A), 7249269025 (pull request D) and 7249297584 (J1, and M1 here). Only 7249297584 bears on this pull request.

**Rulings:**
- Ruling 12, Issue #1258 comment https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249018551: "Everything else on the docket is ratified as built ... The behaviour rulings 1 to 11 change is new and provisional until used".
- Rulings 1 to 9, comment https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7248831022.
- Both parts of the sitting are also on Issue #1155 (comments 7248831160 and 7249018822), as the issue's Acceptance asks.
- M1, comment https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249297584: "Just drop 'provisional'". The settled sentences in `handbook/specs/ui-design.md` lose their provisional clause and carry no "ratified at" note, as the house's writing rules ask. Only what rulings 1 to 11 change keeps a short "provisional until used" note naming its ruling. The writing rules are not edited.

**Starts from:** `1258-r2-plan.md`, "I, `ratify`: its scope under ruling 12", and its row I (merges after nothing; goes first of the pull requests that edit `ui-design.md`).

**Lanes beside it:**
- D (`corner`) is ruled (comment 7249269025) and may merge before this one. It adds a sentence of its own to the paragraph of line 270, citing ruling 6 as comment 7248831022.
- J1, J2, K and E to H edit lines 270, 272 and 289 after this merges. Each writes its own provisional sentence for the behaviour it builds.

## Specs

- `handbook/specs/conventions.md`:
  - How a spec, and the rest of the house's prose, is written: "Specs are prescriptive", which this change follows, and "Write `Issue #N` or `PR #N`".
  - How a design decision is made: step 6, and "Do not state a provisional ruling in the same voice as a ratified one".
  - The fidelity rule: "The archive is never edited".
- `handbook/specs/ui-design.md`: the eight paragraphs this plan edits:
  - the inks;
  - the hairlines;
  - the head cluster's bullet;
  - the zoom-room follow;
  - the pointing hand;
  - the chart of lessons;
  - the document room's index;
  - the Primer's sheet.
- `handbook/specs/development-workflow.md`:
  - step 8: archive the plan;
  - step 12: the calls comment;
  - step 13: the closing-reference line.

## Recon

`vellum-spec-recon` ran over Issue #1258 and r2's scope for I, at `522cc59b`. Its scratch is `1258-ratify-recon-ui.md` and `1258-ratify-recon-issue.txt` in the scratchpad. It returned 21 CURRENT, 2 STALE and 0 UNVERIFIABLE. Folded:

- **STALE.** r2 has "the note in the room a road reaches" (ruling 1) and "Next in place" (ruling 5) staying provisional on line 270. Neither is in that paragraph's provisional list today, and neither is built. Not written here (call C3).
- **A judgment it raised.** The manicule's seat may sit in ruling 11's scope ("the hand points at the first"). It is split as call C2.
- **Raised as decisions for Alex.** Three of them are calls here:
  - the index fade covering Q & A and the Glossary (call C4);
  - line 250's alias line (call C5);
  - the provisional sentence's wording (call C6).
  The form of the settled sentences was M1, now ruled.
- **Confirmed.** No other spec, no `handbook/errata/` row and no code comment defers to Issue #1258 or to the Primer's review.
  - Outside `ui-design.md`, "1258" turns up only in `design/` (the archive) and in data files.
  - The docket's other items have no provisional line in any spec: home's fifth press and its station, the pictures' frame, the ninth nav item and its dots, the device marks, the closing's words and the Seed of the Day's note. This command finds none: `grep -n -i -E "start here|fifth|step aside|poalo|mooring|ninth|0\.3em|on a tablet|with motion on|turn the page|wipe the slate|lean on these" handbook/specs/ui-design.md handbook/specs/site-architecture.md handbook/specs/explorer-doctrine.md`.

## The design

Ruling 12 settles every provisional Primer item on the docket that rulings 1 to 11 do not change. Eight sentences in `handbook/specs/ui-design.md` mark such items provisional:
- six cite Issue #1258: the paragraphs at lines 84, 159, 184, 270, 272 and 289 at `522cc59b`;
- one is inline: line 91, "provisional with the note's dress";
- one names no issue: line 284, the index fade, which is Issue #1363's and was on the docket as D3.2.

This pull request rewrites exactly those eight sentences.

- **Wholly settled (lines 84, 91, 159, 184 and 284).** The provisional sentence or phrase goes, and nothing is added. The paragraph then states those items in the plain voice a settled rule takes (M1).
- **Part settled (lines 270, 272 and 289).** The settled items go the same way. The items rulings 1 to 11 change stay in a **Provisional until used (...):** sentence naming the comment and the ruling, which the pull request that builds each ruling rewrites when it lands:
  - line 270: rings per control (ruling 11, pull request K), and the done row (rulings 2 and 3, pull requests E and F);
  - line 272: the title and the key line (ruling 10, J1 and J2);
  - line 289: the Done line (ruling 2, E) and the end (ruling 4, F).

Each edit is keyed by its sentence's text, not by a line number, so a sentence another pull request adds beside it stands word for word.

**Rejected:**
- **A "Ratified at the post-use review (Issue #1258 comment 7249018551):" label in each place.** Alex ruled M1 (a) in comment 7249297584.
- **Writing the road note (ruling 1) and Next in place (ruling 5) into line 270 now.** That would describe behaviour that is not built, in a paragraph that does not name it yet (call C3).
- **Settling line 250's alias line from this sitting.** It belongs to Issue #736's review (call C5).
- **Editing the `design/` READMEs or the archived plans** that call items provisional until Issue #1258. The archive is never edited to match the site (call C8).

## Files

- **Edited:** `handbook/specs/ui-design.md`.
- **Created:** `handbook/plans/1200/1258/1258-ratify-r1-plan.md`, this plan, copied unchanged.
- Nothing else.

Each edit below is an Edit-tool replacement, and its `old` text occurs exactly once in the file. `⏎` marks a line break in the file itself, inside a string.

**E1, the inks (line 84).**
- old: `(Issue #1155 comment 7136681098, Q2 and Q3). **Provisional until the post-use review (Issue #1258):** the seal's red and its shine, and the chart's red marks and roads.`
- new: `(Issue #1155 comment 7136681098, Q2 and Q3).`

**E2, the hairlines (line 91).**
- old: ``The Primer's note under the trail wears a tan one its round left a stand-in, provisional with the note's dress (`.primer-slip` in `src/styles/shared/primer-hand.css`).``
- new: ``The Primer's note under the trail wears a tan one (`.primer-slip` in `src/styles/shared/primer-hand.css`).``

**E3, the head cluster's bullet (line 159).**
- old: `` `src/styles/shared/shell.css`). **Provisional until the post-use review (Issue #1258):** the press's seat, its words, its manicule and the Gallery's reserve under it. Fixed in a room,``
- new: `` `src/styles/shared/shell.css`). Fixed in a room,``

**E4, the tucked head (lines 184 and 185).**
- old: `**Provisional until the post-use review (Issue #1258):** the tucked head at rest, the shrunk band⏎and its ground following the head. The Seed of the Day,`
- new: `The Seed of the Day,`

**E5, the pointing hand (line 270).**
- old: `**Provisional until the post-use review (Issue #1258):** the ring, its halo and breath, the manicule's seat and outline, the note's dress, its width and seat, the Gallery's reserve under it, the dots, the done row and the ×.`
- new: `**Provisional until used (Issue #1258 comment 7249018551, ruling 11; comment 7248831022, rulings 2 and 3):** how many rings a step draws, what each encloses, how close each sits and which ring the manicule points at (ruling 11), and the done row (rulings 2 and 3).`

**E6, the chart of lessons (line 272).**
- old: `**Provisional until the post-use review (Issue #1258):** its seat under the step, the ring of steps and how it grows, the inked roads, the gold light and the hand, the pale places and their names, the washes and every size the drawing takes, the title and the key line.`
- new: `**Provisional until used (Issue #1258 comment 7249018551, ruling 10):** the title and the key line.`

**E7, the document room's index (lines 284 and 285).**
- old: `6834904585). **Provisional until the post-use review:** the fade, its depth and even ramp, its head,⏎the stop short of it, and the Primer listing the open room's lessons alone. Folding the index`
- new: `6834904585). Folding the index`

**E8, the Primer's sheet (line 289).**
- old: `**Provisional until the post-use review (Issue #1258):** one step at a time, the row's words and seat, the Done line, the end, and the step above the chart.`
- new: `**Provisional until used (Issue #1258 comment 7248831022, rulings 2 and 4):** the Done line (ruling 2) and the end (ruling 4).`

## Tests

None:
- **The issue owes "No guard of its own".**
- **Nothing reads these sentences.** `test/repo/prose-paths.test.ts` checks only that backticked paths resolve, and `test/repo/retired.test.ts` looks only for retired names.
- **No new backticked path is written.**

The guard prover and the plate reader are not owed. The cold skeptic is owed.

## Order of commits

**The one commit:**
- **Contents:** `handbook/plans/1200/1258/1258-ratify-r1-plan.md`, and E1 to E8 in `handbook/specs/ui-design.md`.
- **Subject:** `#1258 The post-use review settles the Primer's provisional dress as built`.
- **Body:** which items stay provisional, and for which ruling.
- **Trailer:** the house's own (`CLAUDE.md`, Process), its `Agent-Session:` line the brief's `https://claude.ai/code/session_01DktzEv7Kj8HRFCw9fco5Yv`.

**Branch:** `chore/1258-ratify`. Push at that commit.

## Rosters and doctrine

No roster is joined. The one rule the change meets is "Specs are prescriptive" in `handbook/specs/conventions.md`. The edits follow it, and it is not edited (M1).

## Evidence

**First, the counts.** Take each one on the branch base before the first edit, and again after the edits, each command on its own. A lane beside this one may have added a sentence of its own, so read each count as a change, not a total. At `522cc59b` the base counts are 6, 1, 1, 0, 0 and 0.

```
grep -c "Provisional until the post-use review (Issue #1258)" handbook/specs/ui-design.md   # falls by 6, to 0
grep -c "provisional with the note's dress" handbook/specs/ui-design.md                     # falls by 1, to 0
grep -c "Provisional until the post-use review:\*\* the fade" handbook/specs/ui-design.md    # falls by 1, to 0
grep -c "Provisional until used (Issue #1258" handbook/specs/ui-design.md                   # rises by exactly 3
grep -c "Ratified at the post-use review (Issue #1258" handbook/specs/ui-design.md          # unchanged
grep -c "—" handbook/specs/ui-design.md                                                      # unchanged
```

**Then these, each on its own.** At `0c65096a` the two test files passed 11 of 11; this planner ran them.

```
git diff --stat origin/main                                                                 # ui-design.md and the plan, nothing else
npm test -- test/repo/prose-paths.test.ts test/repo/retired.test.ts                         # every test passes, none fails
npm run check
npm run lint
npm run format:check
```

**The other checks:**
- **e2e:** none run locally. The change is docs only (`handbook/` is in `DOC_DIRS` in `scripts/ci/docs-only.ts`), so CI passes the browser lanes unbuilt.
- **`vellum-plate-reader`:** not owed, since nothing visible changes.
- **The step 12 comment:** on Issue #1258, before the pull request opens. It carries the calls below and points at comments 7249018551 (ruling 12) and 7249297584 (M1) for the rulings.

**The pull request body:**
- **The closing-reference line:** `Issue: #1258, stays open because the pull requests for its other rulings are still to land.`
- **Its Rulings section:** comments 7249018551 and 7249297584.
- **Its "Look for these when you use it":** "Nothing new: docs only. Still provisional, each with its own pull request: the rings per control, the done row, the chart's title and key line, the Done line and a room's end."

## Calls made

- **C1. The eight sentences are the whole of this review's spec text.** Rule: r2's check (grep `handbook/specs/` for "Provisional until the post-use review" and for "1258"), recon claim 3, and the docket-word grep under Recon.
- **C2. On line 270, the settled items and the provisional ones split on the two rulings' words.**
  - Settled: the ring's gold over its walnut line, its halo and breath, and the manicule's seat beside its ring and its outline.
  - Still provisional under ruling 11: how many rings a step draws, what each encloses, how close each sits, and which ring the manicule points at.
  - Rule: ruling 12 names "the hand's dress", and ruling 11 says "each gets its own snug ring" and "the hand points at the first". The split holds whichever way r2's R5 (snug read as the 6 px pad) is ruled.
- **C3. The road note (ruling 1) and Next in place (ruling 5) are not written into line 270.** Neither is in its provisional list, and neither is built, so H and G each write the behaviour and its provisional sentence. Rule: the brief's scope is the existing sentences, and recon found these two STALE.
- **C4. Line 284's fade is settled on all three pages that carry an index:** Q & A, the Glossary and the Primer. It is one rule, and the docket carried it (D3.2). Rule: ruling 12, "everything else on the docket".
- **C5. Line 250's "Still provisional: the alias line's wording and whether it earns its place" stays as it is.** `git log -S` dates it to `fadd9c80` on 2026-10-17, written for Issue #736's review and the Prospect's alias line. The Primer's alias line came later, in `e6d4bc25` on 2026-11-11. Rule: r2, "a non-Primer clause ... stays as it is".
- **C6. The still-provisional sentences use r2's form, "Provisional until used (Issue #1258 comment ..., ruling N):".** Line 565's form, "Provisional until Alex has used them live (Issue #N)", is not used. Rule: the lanes beside this one were told r2's form, and Alex's M1 ruling names it ("a short 'provisional until used' note naming its ruling").
- **C7. Line 91 drops "its round left a stand-in".** It is history once the outline is settled. Rule: `handbook/specs/conventions.md`, "Specs are prescriptive", which trims each line as it is touched.
- **C8. Nothing under `design/` or `handbook/plans/` is edited.** Rule: the fidelity rule's "The archive is never edited to match the site", and workflow step 8's "never edited afterwards".
- **C9. The pull request leaves Issue #1258 open.** Rule: the issue's What it owes, "each its own small pull request". J1, J2, K and E to H are still to land.

## Open decisions

none

## Stop conditions

- **An `old` string of E1 to E8 is not found exactly once** in `handbook/specs/ui-design.md` at the tree's origin/main. Another pull request changed that sentence. Hand back, naming the edit and the commit that this prints: `git log -1 --format=%h -S "<the first eight words of old>" origin/main -- handbook/specs/ui-design.md`.
- **A count under Evidence moves by other than the change given.** Hand back.
- **`git diff --stat origin/main` names a file beyond those under Files.** Hand back.
- **A later `git merge origin/main` conflicts in `handbook/specs/ui-design.md`.** The paragraphs of lines 270, 272 and 289 are one line each, so any edit another lane makes in them conflicts on the whole line. Do not resolve it by hand:
  1. take origin/main's version of the file (`git checkout --theirs handbook/specs/ui-design.md` in the merge);
  2. apply E1 to E8 to it again with the Edit tool;
  3. take the Evidence counts again, against origin/main's version.

  Hand back only if an `old` string no longer occurs exactly once.
