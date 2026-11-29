# Issue #796 plan, pull request `ratify`: the post-use sitting settles the engraved prospects as built

**Planned at:** origin/main `25824af8d2d3b34d5445e11906fbd8e1ec572d82` (fetched 2026-11-29). Issue #796 read at 9 comments shown, 0 withheld. One is a plan archive (7259973039, the sitting's plan); the newest is the sitting's record (7260510802). `git diff --stat f6a39696 origin/main` touches none of the three files this plan edits.

**Rulings:**
- Issue #796 comment https://github.com/ahl-gram/Vellum/issues/796#issuecomment-7260510802 (Alex, 2026-11-29, relayed): "The prospect links look good". Recorded as the sitting plan's menu item 1 (a): everything on the docket (`out/796/docket.md`, 49 rows) is ratified as built, among it Haireno among the harbour's ships and Kaipu's head on a wake line. Menu item 2 is filed as Issue #1521.
- The model, Issue #1258 comment https://github.com/ahl-gram/Vellum/issues/1258#issuecomment-7249297584 (M1, "Just drop 'provisional'"): a settled sentence loses its provisional clause and carries no "ratified at" note.

**Starts from:** the sitting plan's "After the sitting", bullet `ratify`, and its call C6 (Issue #796 comment 7259973039).

## Specs

- `handbook/specs/conventions.md`: How a design decision is made ("Do not state a provisional ruling in the same voice as a ratified one"); The fidelity rule ("The archive is never edited", "Record Alex's own wording"); How a spec, and the rest of the house's prose, is written ("Specs are prescriptive", "Write `Issue #N` or `PR #N`").
- `handbook/specs/check-placement.md`: The browser lanes and a plate read (a claim of dress alone is not written as a browser check), for call C1.
- `handbook/errata/README.md`: How a row leaves (Ruled).
- `handbook/specs/ui-design.md`: the Prospect's view switch paragraph (the one line naming Issue #796) and the plate face passage ("The prospect plate is lettered in neither").
- `handbook/specs/chart-dress.md`: "The prospect plate's antique is hand-coloured, its ink is plain."
- `handbook/specs/development-workflow.md`: step 8 (archive the plan), step 12 (the calls comment), step 13 (the closing reference).

## Recon

`vellum-spec-recon` over Issue #796 and the `ratify` scope, triage `6 claims, 0 asked, 0 answered, 0 skipped` at `d37b7b05`, read against origin/main `25824af8`; its claims file is `out/796-recon/claims.jsonl` in the planner's tree. Its ledger: 6 CURRENT, 2 STALE, 0 UNVERIFIABLE, and one search row (a pin deferred to this review in the epic's plans or Issue #796's comments) that found none. Folded:

- **STALE, and it changed the plan: Acceptance box 3** ("the dressing-level pins that waited one live-use cycle are added for what is ratified"). The clause that let dress pins lag one live-use cycle left `handbook/specs/conventions.md` on 2026-11-09 (`94db9f69`, Issue #1273, PR #1283), and no archived plan of the epic names a pin deferred to this sitting. Call C1.
- **STALE: the sitting plan's "only for an item the docket marks eye or checksums only"** rested on the same retired clause. Dropped with it.
- **CURRENT:** `ui-design.md` line 226 is the one spec line naming Issue #796; the plate face passage is lines 50 to 54; the antique passage is `chart-dress.md` lines 26 to 31; the two PR #797 rows are `handbook/errata/engine.md` lines 27 and 28, both in `## Open`. Every code citation in them resolves. Nothing under `src/`, `test/`, `e2e/`, `scripts/`, `.claude/`, `.codex/` or `.agents/` defers to Issue #796.
- **Raised as decisions, taken here as calls:** whether rows 27 and 28 are ruled or promoted to Issue #1521 (call C3, C5), and the form line 226 takes (call C2). **Rejected:** recon's reading that "rewritten to match" means adding the ruling citation and the sitting's ratification to the two passages, since M1 rules out the "ratified at" note (calls C6, C7).

## The design

The sitting ratified every provisional prospect ruling as built, and Issue #1521 holds the one ruled change still unbuilt. Three places in `handbook/` defer to Issue #796, and two passages state prospect rulings in the plain voice. This pull request:

- **E1.** Deletes line 226's provisional sentence. The paragraph then states the switch in the plain voice a settled rule takes (M1).
- **E2.** Completes the antique passage's list of washes with the two the plate has laid since PR #797 and the passage leaves out: the rider's horse (`horse`) and the ships' pennants (`vermilion`). This is the one rewrite either passage owes (calls C6, C7).
- **E3, E4.** Moves the two PR #797 rows in `handbook/errata/engine.md` from `## Open` to `## Ruled and left`, each quoting the ruling, by the README's Ruled exit.

No test is written: the issue owes none, and nothing reads these sentences.

**Rejected:**
- **A "Ratified at the post-use review (Issue #796)" note, or the ruling's link, in place of line 226's sentence.** M1 (Issue #1258 comment 7249297584).
- **Rewriting the plate face passage.** It is true of the build, and "the prospect plate" already covers both views, since line 226 says the Prospect "turns its plate" between them (call C6).
- **Promoting rows 27 and 28 to Issue #1521, or leaving them open.** The sitting accepted both as drawn (call C3, C5).
- **New pins for the docket's "eye" rows.** Call C1.
- **Editing `design/` or `handbook/plans/`** where they call a prospect item provisional or name Issue #796. The archive is never edited (call C8).

## Files

- **Edited:** `handbook/specs/ui-design.md` (E1), `handbook/specs/chart-dress.md` (E2), `handbook/errata/engine.md` (E3, E4).
- **Created:** `handbook/plans/700/796/796-ratify-plan.md`, this plan, copied unchanged.
- Nothing else.

Each edit is an Edit-tool replacement whose `old` text occurs exactly once in its file at `25824af8`, each checked by `grep -c -F` against `git show origin/main:<file>`. The text in each block is exact, line breaks included.

**E1, the Prospect's view switch (`handbook/specs/ui-design.md`, line 226).**

old:
```text
the room folio keeps its one control, the year. **Provisional until the post-use review (Issue #796):** the pair's seat, words and dress, and the bird's-eye's line in the chart folio.
```
new:
```text
the room folio keeps its one control, the year.
```

**E2, the hand-coloured antique (`handbook/specs/chart-dress.md`, lines 28 to 31, rewrapped).** Same words as today plus the insertion "the rider's horse, the ships' pennants" (checked by `796-ratify-wrap.ts` in the planner's scratchpad); lines 26 and 27 do not change.

old:
```text
far hills, the ground a bird's-eye looks down on, the people's skin and the cartouche, each a token in
the `limner` group on `MapStyle` in `src/render/style.ts`, and every other dress carries
`limner: null` and draws the plate in line. The people's clothes are the realm's tinctures, through the
same heraldic palette the arms use.
```
new:
```text
far hills, the ground a bird's-eye looks down on, the people's skin, the rider's horse, the ships'
pennants and the cartouche, each a token in the `limner` group on `MapStyle` in
`src/render/style.ts`, and every other dress carries `limner: null` and draws the plate in line. The
people's clothes are the realm's tinctures, through the same heraldic palette the arms use.
```

**E3, the two rows leave `## Open` (`handbook/errata/engine.md`, lines 26 to 28).** The `old` text starts at the tail of line 26 (the PR #491 row), which stays.

old:
```text
"legend row's max-width" (none)
- PR #797 (2026-10-06, low): on Wailua's prospect plate (seed 7, index 6) the sea beast's head meets a harbour ship's wake dashes (distance 0; that ship's hull 2.0 away, its rigging 2.75), measured by `vellum-plate-reader` at step 11; the beast's seat keeps clear of the people and of the near ship only. Left by the author: the wake dashes are the water's own line work and the beast swims in that water, and how far it keeps from the harbour's hulls is a layout call for the post-use re-review, Issue #796. Searched: this directory for "beast" (only PR #420's row on the beast tales) and for "wake": none.
- PR #797 (2026-10-06, low): on a harbour prospect plate a road town's far-town glyph stands among the harbour ships at the waterline, its houses touching a ship's rigging or under a pennant (Haireno on the capital, Poalo on Nailo, Noalaiwai on Wailua: distance 0 to the foreground group, measured by `vellum-plate-reader` at step 11 and again by this pull request at its final head, `out/754/plate-read-built/after/stills/754-zoom-glyphs.png`), as the ruled stills drew it; the names and numbers above keep clear. Left by the author: the glyph marks the town's bearing on the horizon, and stepping it off that bearing to clear the masts is a layout call for the post-use re-review, Issue #796. Searched: this directory for "glyph" and "horizon": none.
```
new:
```text
"legend row's max-width" (none)
```

**E4, the two rows join `## Ruled and left`, after the PR #499 row and before the PR #1024 row.** Each keeps its finding word for word; "Left by the author" and "Searched" give way to the ruling, the form of `c3ca12fb`.

old:
```text
- PR #1024 (2026-10-22, low): on a band-5 close-up
```
new:
```text
- PR #797 (2026-10-06, low): on Wailua's prospect plate (seed 7, index 6) the sea beast's head meets a harbour ship's wake dashes (distance 0; that ship's hull 2.0 away, its rigging 2.75), measured by `vellum-plate-reader` at step 11; the beast's seat keeps clear of the people and of the near ship only. Ruling: Alex, 2026-11-29, https://github.com/ahl-gram/Vellum/issues/796#issuecomment-7260510802: "The prospect links look good", at Issue #796's post-use sitting, whose links showed Wailua and which ratified its docket as built, Kaipu's head on a wake line among it.
- PR #797 (2026-10-06, low): on a harbour prospect plate a road town's far-town glyph stands among the harbour ships at the waterline, its houses touching a ship's rigging or under a pennant (Haireno on the capital, Poalo on Nailo, Noalaiwai on Wailua: distance 0 to the foreground group, measured by `vellum-plate-reader` at step 11 and again by this pull request at its final head, `out/754/plate-read-built/after/stills/754-zoom-glyphs.png`), as the ruled stills drew it; the names and numbers above keep clear. Ruling: Alex, 2026-11-29, https://github.com/ahl-gram/Vellum/issues/796#issuecomment-7260510802: "The prospect links look good", at Issue #796's post-use sitting, whose links showed the capital of seed 42 and which ratified its docket as built, Haireno among the harbour's ships among it, so the glyph keeps its town's bearing.
- PR #1024 (2026-10-22, low): on a band-5 close-up
```

## Tests

None:
- **The issue owes no guard of its own**, and call C1 settles Acceptance box 3 without one.
- **Nothing reads these sentences.** `test/repo/prose-paths.test.ts` checks only that a backticked path resolves, and walks neither `handbook/errata/` nor `handbook/plans/`; E1 to E4 write no new backticked path. `test/repo/retired.test.ts` looks only for retired names.

The guard prover and the plate reader are not owed. The cold skeptic is owed.

## Order of commits

**The one commit:**
- **Contents:** `handbook/plans/700/796/796-ratify-plan.md`, E1 and E2 in the two specs, E3 and E4 in `handbook/errata/engine.md`.
- **Subject:** `#796 The post-use sitting settles the engraved prospects as built`.
- **Body:** line 226 loses its provisional sentence; the antique's washes name the rider's horse and the ships' pennants; the two PR #797 rows move to Ruled and left on comment 7260510802; Acceptance box 3 owes no pin (call C1); Issue #1521 holds the one ruled change still unbuilt.
- **Trailer:** the house's own three lines (`CLAUDE.md`, Process), its `Agent-Session:` line the brief's `https://claude.ai/code/session_01DktzEv7Kj8HRFCw9fco5Yv`.

**Branch:** `chore/796-ratify`. Push at that commit.

## Rosters and doctrine

No roster is joined, and no rule is edited. The rules the change meets: "Do not state a provisional ruling in the same voice as a ratified one" and "Specs are prescriptive" in `handbook/specs/conventions.md`, and the Ruled exit in `handbook/errata/README.md`. The edits follow each.

## Evidence

**First, the counts**, each command on its own, at the branch base before E1 and again after E4; read each as a change, since another lane may have added a row of its own. At `25824af8` the base readings are the left-hand values.

```
grep -c "Provisional until the post-use review (Issue #796)" handbook/specs/ui-design.md   # 1 -> 0
grep -rl "Issue #796" handbook/specs/                                                       # prints handbook/specs/ui-design.md -> prints nothing
grep -c "post-use re-review, Issue #796" handbook/errata/engine.md                           # 2 -> 0
grep -c "issuecomment-7260510802" handbook/errata/engine.md                                  # 0 -> 2
awk '/^## Open/{s="open"} /^## Ruled and left/{s="ruled"} /^- PR/{c[s]++} END{print "open", c["open"], "ruled", c["ruled"]}' handbook/errata/engine.md   # open 38 ruled 13 -> open 36 ruled 15
grep -c "^- " handbook/errata/engine.md                                                      # 51 -> 51
grep -c "the rider's horse, the ships'" handbook/specs/chart-dress.md                        # 0 -> 1
grep -c "—" handbook/specs/ui-design.md handbook/specs/chart-dress.md handbook/errata/engine.md   # 0 in each, unchanged
```

**Then these, each on its own.** Not run by this planner: another lane's `node e2e/run.ts` was live at 13:41 local (`ps`).

```
git diff --stat origin/main      # the three files and the plan, nothing else
npm test -- test/repo/prose-paths.test.ts test/repo/retired.test.ts   # every test passes, none fails
npm run check
npm run lint
npm run format:check
```

**The other checks:**
- **e2e:** none run locally. Every changed file is under `handbook/` (`DOC_DIRS` in `scripts/ci/docs-only.ts`), so CI passes the browser lanes unbuilt.
- **`vellum-plate-reader`:** not owed, since nothing visible changes.
- **The step 12 comment:** on Issue #796, before the pull request opens. It carries Calls made below and points at comment 7260510802 for the ruling and at Issue #1258 comment 7249297584 for M1.
- **The Ruled comment:** on Issue #659 (the errata ledger's pointer), once the pull request is open, in the form of its comment 5971515095: "**Ruled and left, 2026-11-29 (Alex):** the two PR #797 rows in `handbook/errata/engine.md` (the sea beast's head on a harbour ship's wake at Wailua, and a road town's far-town glyph among the harbour ships) move to Ruled and left. Ruling: Issue #796 issuecomment-7260510802, "The prospect links look good", the post-use sitting that ratified its docket as built. The move is PR #<N>." It ends with the lane's own posted-by line (call C4).

**The pull request body:**
- **The closing-reference line:** `Closes #796`; read `gh pr view <N> --json closingIssuesReferences` after, which lists 796 alone.
- **The paragraph** names what each edit settles, says Acceptance box 3 owes no pin and why (call C1), and that Issue #1521 holds the one ruled change still unbuilt.
- **Its Rulings section:** comment 7260510802 for the sitting, Issue #1258 comment 7249297584 for the form, and the step 12 comment for the calls.
- **Its "Look for these when you use it":** "Nothing new: docs only. The one ruled change still unbuilt, the view from the rise drawn from the town's plan, is Issue #1521."

## Calls made

- **C1. Acceptance box 3 owes no pin, and the pull request closes Issue #796.** The rule that let a dressing-level pin wait one live-use cycle left `handbook/specs/conventions.md` on 2026-11-09 (`94db9f69`, Issue #1273); today dress is measured by `vellum-plate-reader` and checked by eye, and `handbook/specs/check-placement.md` (The browser lanes and a plate read) says a claim of dress alone is not written as a browser check. No archived plan of the epic (`handbook/plans/700/754/`, `755/`, `793/`) and no Issue #796 comment names a pin deferred to this sitting (recon's grep). What holds the ratified build: the plates are byte-pinned (`test/prospect/finished.test.ts`, `test/prospect/birdseye.test.ts`) and the town plans checksum-pinned (`test/prospect/town-plan.test.ts`); the room's dress and words (the docket's D2 to D5 and D7) and the small plate's container query (A10) are held by no test and are checked by eye, which is what the 2026-11-09 rule asks of dress. The box's first half is met too: nothing on the docket was amended or reversed, and the one ruled change still unbuilt is filed as Issue #1521. Rule: the newer ruling over the issue body's older acceptance text. Recon proposed this as a decision for Alex; it is the call most worth his look.
- **C2. Line 226 loses its provisional sentence and gains nothing.** Its paragraph keeps the rulings it already cites (Issue #755 comments 7203257230 and 7208662448). Recon proposed the form as a decision for Alex. Rule: M1, Issue #1258 comment 7249297584.
- **C3. Rows 27 and 28 leave by the Ruled exit.** The sitting accepted the form each row records: its record names "Haireno among the harbour's ships" and "Kaipu's head on a wake line" among what was ratified as built. Only Alex's sentence is quoted; the rest of each Ruling clause says where he said it. They stand in PR order, after PR #499. Recon proposed ruled, open or promoted to Issue #1521 as a decision for Alex. Rule: `handbook/errata/README.md`, How a row leaves; the fidelity rule's "Record Alex's own wording"; the form of `c3ca12fb`.
- **C4. The move is also a dated comment on Issue #659, posted by the implementer once the pull request is open.** Rule: the README's Ruled exit ("the ruling is a dated comment on the pointer issue"), which still says so though no move has posted one since Issue #659 comment 6397936589 (2026-10-25).
- **C5. Issue #1521 owns none of these edits.** Its body lists the skyline, the landmarks, the key and the far towns as what its planner weighs; no clause E1 to E4 edits states any of them as a provisional choice. Rows 27 and 28 describe the build Alex ratified; if Issue #1521's build moves a harbour ship or a far town's glyph, that pull request edits the row it changes, and a ruled row reopens only by a later dated ruling. Rule: the brief ("each is settled, except anything Issue #1521 changes"); `handbook/errata/README.md`.
- **C6. The plate face passage (`ui-design.md` lines 50 to 54) is not edited.** It carries no provisional clause and needs no "ratified at" note (M1), and it is true at `25824af8`: the face's tables are under `src/prospect/letter/`, the numero is `src/prospect/letter/numero.ts`, the bird's-eye letters through the same tables (`src/prospect/birdseye/names.ts`), IM Fell DW Pica is absent from `src/styles/shared/fonts.css` and from `design/kit/fonts/`, and `npm run plate-face` is in `package.json`. This departs from comment 7260510802's "rewritten to match" for this passage: there is nothing it no longer matches. Rule: M1; "Specs are prescriptive" (a spec states what the build does).
- **C7. The antique passage gains the two washes it leaves out, and nothing else.** `horse` (the rider's horse, `horse` in `src/prospect/dress/figures-parts.ts`) and `vermilion` (the masthead pennant, `src/prospect/dress/ship.ts`) are tokens of the `limner` group and on the plate since PR #797 (`git log -S` dates both to `5e644dd6`). The paragraph keeps "(Issue #754)", as Issue #1258's ratify kept its citations. Rule: the record's "rewritten to match"; "Specs are prescriptive".
- **C8. What stays as it is.**
  - `ui-design.md` lines 173 to 194: "the Prospect's two lines" in the zoom-follow paragraph's provisional list is the head cluster and its alias line on the Prospect, Issues #989 and #997's review, not the engraved plate.
  - `handbook/errata/site.md`, the PR #1042 row: "(Issue #796 names the plate's hand-drawn numero, not the folio's)" is its Searched clause, not a deferral.
  - Every other provisional line of the specs: each about another surface (recon's sweep).
  - `design/` and `handbook/plans/`, where `design/town-plans/README.md` and the epic's plans name the post-use review or Issue #796. Rule: the fidelity rule's "The archive is never edited"; workflow step 8's "never edited afterwards".
- **C9. Epic Issue #753's checklist is not this pull request's.** Rule: the sitting plan's Recon ("the epic's housekeeping, the dispatcher's at the hand-off").

## Open decisions

none

## Stop conditions

- **An `old` text of E1 to E4 is not found exactly once** in its file at the tree's origin/main. Another pull request changed it. Hand back, naming the edit and the commit this prints: `git log -1 --format=%h -S "<the first eight words of old>" origin/main -- <file>`.
- **A count under Evidence moves by other than the change given.** Hand back.
- **`git diff --stat origin/main` names a file beyond those under Files.** Hand back.
- **After E4, `grep -rn "Issue #796" handbook/specs/ handbook/errata/` prints a line other than the PR #1042 row in `handbook/errata/site.md` and the two new Ruled rows.** A new deferral to Issue #796 landed after this plan. Hand back.
- **A later `git merge origin/main` conflicts in `handbook/specs/ui-design.md`.** Line 226's paragraph is one line, so any edit another lane makes in it conflicts on the whole line. Do not resolve it by hand: take origin/main's version (`git checkout --theirs handbook/specs/ui-design.md` in the merge), apply E1 to it again with the Edit tool, and take the Evidence counts again. Hand back only if E1's `old` text no longer occurs exactly once.
