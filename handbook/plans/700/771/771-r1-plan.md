# Plan, revision 1: Issue #771, the place card's actions wear one face, the type case says which presses wear Display, and the three controls outside it are fixed

**Revision 1 of `handbook/plans/700/771/771-plan.md`** (sha256 4a7ce9e2b63b6c499440431e880a1147d4033c97619790a7030a1226def45716, archived in comment 7411790292, committed on the branch at 74b35ce6). The implementer handed back at the `cards` suite: P28 (`e2e/suites/cards/hold.ts`) failed on its slow-hand witness, `widest.gap > 3`, because the display face widened "View the prospect" from 116.58 to 127.06 px and the stretch its slow hand crosses on Dynbryk narrowed from 3.84 to 2.35 px. Against the plan it revises, this revision:

1. changes P28: its slow hand also stops in the middle of the stretch between the town's box and its card, and its witness asks only that the stretch is there (`s.gapPx > 0`); the check keeps catching a card that closes the moment the pointer leaves its town, and gives up catching a wait cut to 30 ms, which two unit tests already catch (D5, ruled a by Alex in comment 7413646739);
2. narrows C1: no test is written for the faces, but P28 changes, so the guard prover is owed on it;
3. adds a second errata row, in `handbook/errata/guards.md`, for the grace's stale measured bound;
4. merges `origin/main` (PR #1589, Issue #1296) into the branch before the revision's commit;
5. replaces the plan's Tests, Order of commits, Evidence, Open decisions and Stop conditions, adds to its Specs, Design, Files, Rosters and doctrine and Calls made, and leaves every other section standing as written there.

**Planned at**: `origin/main` 046ca969697b0f6dad413802f4fe16f69a869b8c; Issue #771 read with 8 comments shown, 0 withheld (the four the plan read, then 7411787269, the orchestrator's line-count correction, which rules nothing; 7411790292, the plan archive; 7411946711, the implementer's calls comment; 7413646739, Alex's ruling on D5). The revision builds on the branch head 74b35ce60efef1db5109dfdc4b62b3e4b84af53f (`fix/771-card-actions-one-face`, commits 1 to 4 of the plan, no pull request yet).

**Rulings**: https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7402989630 (Alex, 2026-12-04, standing): "No new issues: fold fixes in or write errata rows." https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7410978557 (Alex, 2026-12-04): D1 a, D2 b, D3 b. https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7411766117 (Alex, 2026-12-04): D4 a; C12 accepted. https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7413646739 (Alex, 2026-12-04): D5 a, "pause mid-strip. Pointer pauses in the strip; check only asks a strip exists"; P28 gives up catching a wait cut to 30 ms, which H1 and PC4 catch; C1 as narrowed and C16 to C24 stand.

**Open decisions**: none.

One pull request. Branch `fix/771-card-actions-one-face`.

## What stands from the plan it revises

These sections of `handbook/plans/700/771/771-plan.md` stand word for word, and the implementer reads them there: What recon and the dry runs found; The sweep; The design, points 1 to 6 and Rejected; Files, every entry (commits 1 to 4 built them; the errata row for `handbook/errata/site.md` is still owed); Rosters and doctrine, the type case and the `handbook/errata/site.md` row; Calls made C2 to C15. Its Tests section's list of existing checks and its "Measured consequences the plate reader's step 11 read must confirm" stand as the step 11 read's targets. Everything else below replaces or adds to it.

## What the hand-back and the dry runs found

- Recon at 74b35ce6 (`vellum-spec-recon`): 5 STALE, 40 or more CURRENT, 4 UNVERIFIABLE. The three blocking STALE claims are the plan's "the links' centre pressed in `e2e/suites/cards/hold.ts`" staying green (it reds by the plan's own design), its "Open decisions: none", and its "No TypeScript, test, e2e or script file changes" with C1's "the guard prover is therefore not owed". The two cosmetic ones are the comment count (4, now 7) and the plan's base (2c6a9db7, which lacks PR #1589: `git diff --stat 2c6a9db7 046ca969` lists 14 files, none a file either plan edits).
- `widest.gap > 3` was #750's: a 3 px stretch at 0.1 px/ms is 30 ms, so the floor made a grace cut to a fifth (30 ms) red P28 (`handbook/plans/700/750/750-plan.md`, the P28 mutation "a 30ms grace (the slow witness)"). It has never changed (`git log -S'widest.gap > 3'` gives `de469193` alone).
- Every reading below was taken in the planner's tree with the harness's `start` (`e2e/harness.ts`), on two builds served as they are (`out/771-dry-run/r771-builds.txt`): `out/771-dry-run/r771-dist-main`, `npm run build` at 046ca969 (`out/771-dry-run/r771-build-main.log`), and `out/771-dry-run/r771-dist-branch`, `npm run build` at 74b35ce6 (`out/771-dry-run/r771-build-branch.log`). The dispatcher copies `out/771-dry-run/` to the main checkout's `out/771-dry-run/`, beside the first plan's files of the same folder.
- Today's P28 on the branch, probe `out/771-dry-run/r771-p28-probe.ts` (its P28 code is `e2e/suites/cards/hold.ts` at 74b35ce6, with an init script that runs the overlay's 150 ms grace timer at another length): `node out/771-dry-run/r771-p28-probe.ts branch grace 5 > out/771-dry-run/r771-p28-branch-grace.log` reads the stretch at 2.35 px (main 3.84, `r771-p28-main-grace.log`), the slow hand landing exactly one move in it on 5 of 5 runs, its largest step 2.0 to 2.3 px, so on a slower machine it can cross with no move in the stretch at all.
- Every town's stretch, `node out/771-dry-run/r771-p28-probe.ts <main|branch> sweep`, seeds 4294967295, 42 and 2026 at 1024x768 and 1280x800, every one of 26 towns each (`r771-p28-main-sweep.log`, `r771-p28-branch-sweep.log`):

  | seed, window | widest on main | widest with this change | widest the slow hand may take (no town crossed outside the card), main / this change |
  |---|---|---|---|
  | 4294967295, 1024 | Drok 6.85 | Drok 5.21 | Dynbryk 3.84 / 2.35 |
  | 4294967295, 1280 | Dynbryk 9.62 | Dynbryk 7.79 | Dynbryk 9.62 / 7.79 |
  | 42, 1024 | Rauhelunui 6.80 | Waun 5.43 | Waun 6.65 / 5.43 |
  | 42, 1280 | Rauhelunui 9.62 | Rauhelunui 7.79 | 9.62 / 7.79 |
  | 2026, 1024 | Acia 13.15 (131 ms at 0.1 px/ms) | Acia 11.05 (111 ms) | Chinpec 9.60 / 7.77 |
  | 2026, 1280 | Acia 13.14 | Acia 11.05 | Chinpec 9.60 / 7.77 |

  The wider face narrows every stretch. The dated line at `HOLD_GRACE_MS` (9.1 px, 91 ms) is already exceeded on main (C19).
- The grace's length is pinned by unit tests that stay red under a 30 ms grace: with `HOLD_GRACE_MS` set to 30 in `src/site/shared/living-chart/place-card-hold.ts`, `npm test -- test/site/place-card-hold.test.ts test/site/living-chart-no-bar-card.test.ts` (`out/771-dry-run/r771-unit-grace30.log`) reds H1, "AssertionError [ERR_ASSERTION]: the ruled 0.15s (Issue #750 ruling 5), which outlasts the widest measured gap crossed at 0.1 px/ms (91ms)", `30 !== 150`, and PC4, "AssertionError [ERR_ASSERTION]: still up at 91ms, the measured worst gap crossed at 0.1 px/ms". PC3 also reds, on a `TypeError` from a negative tick before any assertion, so it is no holder of this claim.
- With `HOLD_GRACE_MS` set to 100, the same two files (`out/771-dry-run/r771-unit-grace100.log`) red H1 alone and PC4 passes: PC4 holds no length past its 91 ms tick, and H1's pin of 150 is what holds the length.
- The grace run at 0 (`src/site/shared/living-chart/place-overlay.ts` line 256, `timer = setTimeout(expire, HOLD_GRACE_MS)` with `0`): the whole unit suite, `npm test` (`out/771-dry-run/r771-unit-full-grace0.log`), fails 2 of 4454, PC3 ("the first grace, had it survived the dismissal, would have fired here and cut the second one short") and PC4, both in `test/site/living-chart-no-bar-card.test.ts`.

## Specs

On top of the plan's list, the implementer reads:

- `handbook/specs/settle-doctrine.md`: clause 1 ("The defect is the statistic, not the threshold"); in When a check leaves the run, the bullets "What a step holds", "What a step costs", "Who finds a slow step" and "Every deletion is Alex's ruling" (narrowing a check is ruled as a deletion is, and what the narrowed check keeps is proven to bite as a new guard is); the environment section (the harness serves the built site, so build before the suite run).
- `handbook/specs/check-placement.md`: the bullet opening "A browser check is written, and kept, for what it holds against what it costs" (the ledger line); the bullet opening "A claim goes to a unit test wherever one can hold it alone"; the paragraph on a witness ("A witness that the fixture reaches its case asserts that relation too ... carries one dated line"); the bullet opening "A ruled number may stay a literal" (the runner's reading comes from GitHub's machines).
- `handbook/specs/development-workflow.md`: step 11 (the guard prover, the CI proof runner and its rows named exactly) and step 15 (one round each).
- `CLAUDE.md`, Process, the bullet opening "Comments are the exception".

## The design

Points 1 to 6 of the plan stand. Added:

7. **P28's slow hand stops in the middle of the stretch it crosses, and its witness asks only that the stretch is there** (D5 a, Alex, comment 7413646739). `gapOf` in `e2e/suites/cards/hold.ts` returns, beside the stretch's length, the middle of the stretch along the path from the town's centre to its card's prospect link. `reach` travels from the town to that middle and on to the link at the same pace, where there is a stretch, and straight to the link where there is none; it hands back the stretch it crossed, read from the card at rest before the travel. P28's witness becomes `s.gapPx > 0` (the slow hand's own stretch) in place of `widest.gap > 3`. The search, the crossing path, the pace (0.1 px/ms), the label and the payload's keys stay; the payload's `gapPx` reports the slow hand's own stretch.

   The stop in the middle is what makes the witness enough: the travel ends exactly at the point it is given, so at least one move lands in the stretch on any machine, however coarse its steps (the harness's steps here are 1.7 to 2.3 px at 0.1 px/ms against a 2.35 px stretch). Without it, `gapPx > 0` could pass with the hand never outside both, and a grace run at 0 would pass with it.

   What P28 then holds on the page: a pointer crossing other towns to its card's button, hovered and pinned, opens that town; and a slow hand across the stretch keeps the card until it arrives, so a card that closes as soon as the pointer leaves its town reds it. What it no longer holds: a grace cut short but still longer than the hand's time in the stretch (about 33 ms here), a 30 ms grace among them; H1 and PC4 hold that, red under a 30 ms grace as quoted above.

**Rejected**

- Lowering the floor to `widest.gap > 2`: a number fitted to the one stretch this change happens to leave, which the next change of the card's dress breaks the same way (settle-doctrine clause 1), and at 2 px (20 ms) it no longer reds a 30 ms grace either, so it holds nothing `> 0` does not.
- Measuring the stretch to a point the face does not move, such as the link's left edge: the hand would aim off the centre a reader aims at and press, so the witness would read a stretch the press's path does not cross, and it keeps a pixel floor that a later dress change can break again.
- Moving the slow witness to another window or seed where the stretch is wider (seed 4294967295 at 1280x800 reads 7.79 px): a second load of the Explorer in a step whose other four checks share one load, a window the check would have to read on both sides of the edge where the stretch falls under 3 px, and still a floor that one change of the card's dress moves.
- Counting the slow hand's moves in the stretch as the witness (`inGap > 0`): with the stop in the middle it holds by construction whenever the stretch is there, so it reads the same as `gapPx > 0` and needs `travel` to hand back every point it moved to.
- A slow hand at half the pace (0.05 px/ms) whose witness asks its time in the stretch to outlast 30 ms, D5 (b), ruled out in comment 7413646739: it kept the 30 ms bite (a 30 ms grace failed it 5 of 5, `out/771-dry-run/r771-p28-branch-thirty-pace005.log`) at about 1.6 s more per run (travel 3.15 s against 1.58 s, `r771-p28-branch-grace-pace005.log`), failed falsely under a stretch of 1.5 px or over one of 7.5 px, and modelled a hand slower than the one the wait was ruled for.

## Files

The plan's Files stand (commits 1 to 4 built them). Added:

- **`e2e/suites/cards/hold.ts`** (edit; 284 lines at 74b35ce6, 292 after both of its commits). Four edits in commit 6 and one line in commit 8.

  In `reach` (line 89 at 74b35ce6), the return type and the body from the `link` guard down:

  ```ts
  ): Promise<{ took: string | null; arrived: string | null; gapPx: number }> {
    await k.reset();
    await k.move(m);
    if (pinned) await k.press(m);
    const c0 = await k.atRest(`P28 the card for ${m.name}`);
    if (!c0.link) throw new Error(`P28 ${m.name}'s card has no prospect link`);
    const gap = gapOf(m, c0.link, c0);
    // The harness sends a move about every 17 ms, 1.7 to 2.3 px at 0.1 px/ms (measured 2026-12-04 on the Mac harness browser), so the hand also stops in the middle of the gap, or a gap narrower than one step is crossed with no move in it.
    if (gap.mid) await k.travel(m, gap.mid, pace);
    await k.travel(gap.mid ?? m, c0.link, pace);
    const arrived = (await k.card()).name;
    await k.evaluate(CATCH);
    await k.press(c0.link);
    return { took: await k.evaluate(CAUGHT), arrived, gapPx: gap.px };
  }
  ```

  `gapOf` (line 116 at 74b35ce6) becomes:

  ```ts
  const gapOf = (m: Point, link: Point, c: Box): { px: number; mid: Point | null } => {
    let px = 0,
      first: Point | null = null,
      last: Point | null = null;
    const len = Math.hypot(link.x - m.x, link.y - m.y);
    for (let i = 0; i < 200; i++) {
      const x = m.x + ((link.x - m.x) * (i + 0.5)) / 200,
        y = m.y + ((link.y - m.y) * (i + 0.5)) / 200;
      const inBox = Math.abs(x - m.x) < 13 && Math.abs(y - m.y) < 13,
        inCard = x >= c.left && x <= c.right && y >= c.top && y <= c.bottom;
      if (inBox || inCard) continue;
      px += len / 200;
      first ??= { x, y };
      last = { x, y };
    }
    return { px, mid: first && last ? { x: (first.x + last.x) / 2, y: (first.y + last.y) / 2 } : null };
  };
  ```

  In `p28Travel`, `gap = gapOf(m, link, c);` becomes `gap = gapOf(m, link, c).px;`. The comment line `// The slow hand (0.1 px/ms) on the widest gap, on a path that crosses no town outside the card, is what a grace shorter than the measured bound fails.` is deleted (C18). From `const s = await reach(k, widest.m, false, 0.1);` to the end of the function reads:

  ```ts
    const s = await reach(k, widest.m, false, 0.1);
    if (s.took !== String(widest.m.idx))
      rows.push(
        `${widest.m.name} at 0.1 px/ms over a ${s.gapPx.toFixed(1)}px gap: arrived on ${s.arrived}, press took ${s.took}`,
      );
    k.check(
      "P28 a reader's pointer travels from a town to its card's button across other towns, hovered or pinned, and the button opens that town (#750)",
      crossing === 1 && s.gapPx > 0 && rows.length === 0,
      JSON.stringify({
        crossingPathsTried: crossing,
        slowWitness: widest.m.name,
        gapPx: +s.gapPx.toFixed(1),
        failures: rows,
      }),
    );
  }
  ```

  The planner's dry run wrote exactly these commit 6 edits into its tree and read them clean: `npx tsc --noEmit` (`out/771-dry-run/r771-staged-tsc.log`), `npx prettier --check e2e/suites/cards/hold.ts` and `npx eslint --flag unstable_native_nodejs_ts_config --max-warnings 0 e2e/suites/cards/hold.ts` printed nothing wrong; the diff is `out/771-dry-run/r771-p28-staged.diff`, and the file was restored afterwards.

  Commit 8 adds one line directly above `k.check(` in `p28Travel`, `<R>` the `gapPx` P28's line prints on the pull request's first CI run and `<run>` that run's id (C24):

  ```ts
    // Dynbryk's stretch, the slow witness on seed 4294967295 at 1024x768, reads 2.35 px on the Mac harness browser and <R> px on GitHub's runner in CI run <run>, each layout's margin over the witness's 0 (measured 2026-12-04).
  ```

- **`handbook/errata/guards.md`** (edit): one row appended at the end of `## Open`, text under Rosters and doctrine.
- **`handbook/plans/700/771/771-r1-plan.md`** (create): this revision, copied unchanged from the scratchpad.

No `src/` file changes. `HOLD_GRACE_MS`, its dated line, H1 and PC4 stay as they are (C19).

## Tests

No test is added. The faces stay C1's: the plate reader measures them at step 11. One browser check changes, P28, written in commit 6. Its red already exists: P28 fails at 74b35ce6 on its witness, `widest.gap > 3`, with the stretch at 2.3 px (the implementer's `cards` run, payload `{"crossingPathsTried":1,"slowWitness":"Dynbryk","gapPx":2.3,"failures":[]}`), not on a missing module.

**P28**, `e2e/suites/cards/hold.ts`, label unchanged. Assertion: `crossing === 1 && s.gapPx > 0 && rows.length === 0`.

| | reading | where |
|---|---|---|
| fixture, the branch's build, the grace as built | pass, 3 of 3: one crossing path (Mad, hovered and pinned, each press took Mad); the slow witness Dynbryk over a 2.35 px stretch, 2 moves in it, the card held, the press took Dynbryk. Nearest to failing: all three runs alike, the witness 2.35 px over its 0 and the hand's time in the stretch 32 to 33 ms against the 150 ms grace | `node out/771-dry-run/r771-p28-via-probe.ts branch grace 3 > out/771-dry-run/r771-via2-branch-grace.log` |
| the same, through the real runner with the commit 6 edits written in | `PASS  P28 ... — {"crossingPathsTried":1,"slowWitness":"Dynbryk","gapPx":2.3,"failures":[]}`, `ALL PASS  (46/46)` | `VELLUM_SITE_DIR=out/771-dry-run/r771-dist-branch VELLUM_E2E_SUITES=cards node e2e/run.ts > out/771-dry-run/r771-cards-staged-branch.log` |
| mutation: the overlay's 150 ms grace timer run at 0 (an init script on `setTimeout`, aimed at the timer whose callback feeds `expire`; 12 such timers replaced) | fail, 3 of 3: "Dynbryk at 0.1 px/ms over a 2.3px gap: arrived on null, press took null", 2 or 3 moves in the stretch | `node out/771-dry-run/r771-p28-via-probe.ts branch zero 3 > out/771-dry-run/r771-via2-branch-zero.log` |
| the witness's own red: the slow hand on the eligible town with no stretch (Mad, 0 px) | the witness false on every run, in every arm (the `no-gap` lines) | the same three logs |
| control: main's build, the grace as built | pass, 3 of 3, Dynbryk over 3.84 px, 3 or 4 moves in it | `node out/771-dry-run/r771-p28-via-probe.ts main grace 3 > out/771-dry-run/r771-via2-main-grace.log` |
| what D5 (a) gives up: a 30 ms grace | pass, 3 of 3 (and 5 of 5 in `r771-via-branch-thirty.log`), held by H1 and PC4 as quoted above | `node out/771-dry-run/r771-p28-via-probe.ts branch thirty 3 > out/771-dry-run/r771-via2-branch-thirty.log` |

Probe: `out/771-dry-run/r771-p28-via-probe.ts`, run from the tree's root; its P28 is this plan's code, the check's `k.check` replaced by a log line carrying its condition. Every build named is in `out/771-dry-run/r771-builds.txt`.

**Its mutation for the prover** (step 11): in `src/site/shared/living-chart/place-overlay.ts`, line 256, `if (hold.waiting && !timer) timer = setTimeout(expire, HOLD_GRACE_MS);` becomes `if (hold.waiting && !timer) timer = setTimeout(expire, 0);`; suite `cards`; reds to name: P28, and `test/site/living-chart-no-bar-card.test.ts` (PC3 and PC4, the only unit reds in the whole suite, `out/771-dry-run/r771-unit-full-grace0.log`). It is `handbook/plans/1200/1273/1273-pr4-plan.md`'s P28 row, unchanged. The crossing half's row there stands unproved again (C23).

**Its ledger line**, for the pull request body: P28 serves the Explorer, a reader taking a town's card to its prospect, a journey Alex ruled critical. No unit test can hold its claims: the crossing claim turns on the overlay's boxes and the card's laid-out rectangle under a real pointer, which `test-support/element-shim.ts` cannot lay out (H3, H4, PC1 and PC8 hold its rules on stated rectangles); the slow-hand claim turns on the stretch the laid-out page leaves between a town's box and its card, 2.35 px on this fixture, which no unit test can measure (H1 and PC4 hold the grace's length, PC3 that a dismissal clears it). It reads one page, the Explorer on seed 4294967295 at 1024x768. Past the first path, the crossing path's pinned run alone reads a pinned card ignoring the towns it crosses, and the slow path alone reads the grace holding a card across the stretch, about 1.6 s of travel (1583 to 1585 ms over 96 moves, `r771-via2-branch-grace.log`, against 1578 to 1582 ms over 95 today, `r771-p28-branch-grace.log`): the stop in the middle adds one move and about 3 ms.

**The step it runs in**, "P28 to P33" in `e2e/suites/cards.ts`, counted as "What a step holds" says. Its checks are P29, P28, P31, P32 and P33, on one page. Claims held nowhere else:

- P29's press at the centre of each town another town's box covers, with and without a move first. N1 holds the nearest-centre rule on stated boxes, and P30 reads a tablet's tap on the first town that reaches its case, Mad, which no box covers: on the staged run P29 lists the covered towns as Nykrask, Kol, Drinitsa, Kalkulin and Vadelgrad (`out/771-dry-run/r771-cards-staged-branch.log` line 42) and P30 tried Mad alone (line 48).
- P31's Tab from a pinned town onto its card's own prospect link. PC5 holds the card's place right after its town, not which of its presses comes first.
- P33's drag that starts on another town. `git grep -n -i drag -- test/site/place-card-hold.test.ts test/site/living-chart-no-bar-card.test.ts` prints nothing.

P28's two claims and P32's are held in their rules by unit tests (above; H9 and PC10 for P32). Three claims are held nowhere else, so the step is not thin: one reading of its seconds from this pull request's CI run is owed (Evidence). Main reads 13.12 s (lane A, job 145054021563 of run 47336766569: P24's result line at 12:47:29.018 to P33's at 12:47:42.135).

Every other existing check the plan lists still holds as the plan says; a red in any of them is a stop condition.

## Order of commits

Commits 1 to 4 are on the branch (74b35ce6). Each message ends with the trailer block `CLAUDE.md` gives (Process, Attribution), its session line the dispatching session's: https://claude.ai/code/session_01DktzEuAo3ahpfvhVGK3xsP.

5. `git merge origin/main`, the merge commit's message `#771 Merge origin/main (PR #1589) into the branch` with the trailer block (C21).
6. `#771 P28's slow hand stops in the middle of the stretch it crosses, and its witness asks only that there is one`: `handbook/plans/700/771/771-r1-plan.md` and `e2e/suites/cards/hold.ts` (commit 6's edits). Push at once.
7. After `gh pr create` prints the number: `#771 Errata rows for the gold road press written three times and the grace's stale bound`: `handbook/errata/site.md` (the plan's row) and `handbook/errata/guards.md` (this revision's row), each carrying `PR #<that number>` and the day's date.
8. After the pull request's first CI run: `#771 P28's witness carries its two readings`: the dated line in `e2e/suites/cards/hold.ts`. Push 7 and 8 together, then dispatch the guard prover and, after it, the cold skeptic.

## Rosters and doctrine

The plan's type case wording and its `handbook/errata/site.md` row stand. Added:

**The errata row, `handbook/errata/guards.md`, `## Open`, appended** after its last row as one physical line, `<P>` this pull request's number and `<D>` the day it is written:

```
- PR #<P> (<D>, medium): the dated line at `HOLD_GRACE_MS` in `src/site/shared/living-chart/place-card-hold.ts`, H1's message in `test/site/place-card-hold.test.ts` and PC4's 91 ms tick in `test/site/living-chart-no-bar-card.test.ts` give 9.1 px (91 ms at 0.1 px/ms) as the widest stretch between a town's box and its card, but the straight path from every town's centre to its card's "View the prospect" link, all 26 towns on each of seeds 4294967295, 42 and 2026 at 1024x768 and 1280x800 (156 paths, a wider set than Issue #750's 138, which left out the towns whose centre then opened a neighbour), reads up to 13.15 px (131 ms, Acia on seed 2026 at 1024) on main at `046ca969` and 11.05 px (111 ms) with this pull request; 150 ms still outlasts both and H1 pins it, but PC4 holds no length past its 91 ms tick: with `HOLD_GRACE_MS` at 100 the two files red H1 alone. Searched: `handbook/errata/` for "P28", "slow hand", "HOLD_GRACE", "9.1" and "91 ms", and the open issues' bodies for the same: only PR #770's row in `handbook/errata/site.md`, a slow hand crossing another town, a different finding, and PR #867's row in this file, which matched "9.1" inside "P-BR9.1".
```

**No roster moves.** P28 keeps its label, its suite and its step; `MEASURED_SECONDS` and the lane tables are untouched, since the check grows by about 3 ms.

**Lanes beside this one**: PR #1589 (Issue #1296) has merged, so the plan's note on it is history, and commit 5 brings it in. The Issue #1142 lane is building beside this one: it edits `src/site/explorer/place-renames.ts`, `src/site/explorer/place-picker.ts` and `e2e/suites/broadside/shape.ts` (BR20), and appends rows at the end of `handbook/errata/site.md`'s `## Open` and of `handbook/errata/engine.md`'s `## Ruled and left`. The one file both lanes append to is the end of `handbook/errata/site.md`'s `## Open`. Where Issue #1142's pull request has merged before commit 7, run `git merge origin/main` before writing commit 7, and this lane's row goes after its row. Where it merges after this pull request is open, whichever of the two merges second runs `git merge origin/main`, keeps both rows, the first-merged pull request's row first, and pushes before its merge. `handbook/errata/guards.md` is this lane's alone.

## Evidence

- After commit 6: `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, then `npm run astro:generate`.
- `npm run build`, then `VELLUM_E2E_SUITES=cards npm run test:e2e`, alone: `ALL PASS`, and P28's line reading `{"crossingPathsTried":1,"slowWitness":"Dynbryk","gapPx":2.3,"failures":[]}`, quoted in the pull request body. The other suites the plan's Evidence lists passed locally at 74b35ce6 in the implementer's own runs; they are not run again locally (C21).
- The print-room run's PR37 detail from the implementer's run at 74b35ce6, as the plan's Evidence asks (the Mac's Press row, predicted 152.90625 px).
- From the pull request's first CI run:
  - PR37's Press row, predicted 147.90625 px (C13);
  - P28's line on lane A, which must pass, its `slowWitness` and `gapPx` going into commit 8's line;
  - step "P28 to P33"'s seconds: the timestamp on P24's result line to the one on P33's, one run, recorded in the pull request body beside main's 13.12 s.
- The sweep again on the branch's build, and its face table in a pull request comment, as the plan's Evidence says.
- `vellum-plate-reader` at step 11, as the plan's Evidence says: the card, the journal, the itinerary, the Portfolio's rows and the Print Room's head, against the plan's numbers. Its record goes in the pull request as a comment before the body claims it.
- `vellum-guard-prover` at step 11 on P28, with the row under Tests, after commits 7 and 8 are pushed. The suite is a browser suite, so the row runs on the CI proof runner: `npm run proof -- send <list>` from the pushed tree, then `npm run proof -- read <run>`. The ledger must read BITES, P28 and `test/site/living-chart-no-bar-card.test.ts` both red. Quote the red lines in the pull request body's guard table.
- `vellum-pr-skeptic`, cold, at step 14.

**Reviews this revision owes**: the guard prover on P28 (new: the plan owed none); the plate reader at step 11 and the cold skeptic at step 14, as the plan owed them; and the two CI readings above, PR37's Press row and the step's seconds.

## Calls made

C2 to C15 stand as the plan wrote them. C1 is narrowed, and C16 to C24 are new. The implementer's step 12 comment for this revision is a new comment carrying C1 as narrowed and C16 to C24.

- **C1, narrowed. No test is written for the faces; P28 changes because the dress moved what it reads.** Rule: as the plan gives it for the faces; for P28, a check whose fixture no longer reaches its case is fixed in the pull request that moved it (`handbook/specs/development-workflow.md` step 15, a finding about the pull request's own work), and the guard prover is then owed (step 11).
- **C16. The slow hand also stops in the middle of the stretch.** Rule: a guard proves it can fail (`CLAUDE.md`, Process); without the stop, a slower machine's steps can cross a 2.35 px stretch with no move in it and the grace run at 0 would pass (the harness's steps measured 1.7 to 2.3 px here).
- **C17. The witness reads the slow hand's own stretch (`s.gapPx`) rather than the search's `widest.gap`.** They read the same card: `SEEN`'s focus read equals a hover at rest to 0.002 px (the dated line at `SEEN`), and both read 2.35 px for Dynbryk here. The payload then reports what the hand crossed. Rule: a witness asserts the relation the run reads (`handbook/specs/check-placement.md`).
- **C18. The comment at the slow hand is deleted, not rewritten.** It states the 30 ms bite the check no longer holds, and the code says what is left. The one line added explains the stop in the middle, a harness measurement no test can pin. Rule: `CLAUDE.md`, Process, the bullet opening "Comments are the exception".
- **C19. The grace's stale bound goes to an errata row in `handbook/errata/guards.md`, not folded.** This pull request did not cause it (main reads 13.15 px) and narrows it (11.05 px). Re-measuring #750's population and re-dating `HOLD_GRACE_MS`'s line, H1's message and PC4's tick would change the evidence behind a ruled number (#750 ruling 5), outside this issue. Rule: the standing ruling (comment 7402989630); `vellum-footguns` Gate 5 item 7.
- **C20. PR #770's errata row (`handbook/errata/site.md`, a slow hand crossing another town for longer than 150 ms, Kol on seed 4294967295) is left as it is.** This revision changes neither the pace nor the grace, and the slow witness takes a path that crosses no town outside the card. That row's 1 of 78 is not re-measured on the branch (UNVERIFIABLE). Rule: the standing ruling, rows leave only when fixed (`handbook/errata/README.md`).
- **C21. The branch merges `origin/main` before the revision's commit, and only `cards` is run again locally.** Then the local run, the plate read and CI read the tree that will merge. PR #1589's code is proven by main's own CI, and this pull request's CI runs every lane on the merged tree. The other suites' local passes at 74b35ce6 stand for this pull request's own change. Rule: the dispatcher's brief (no full local e2e run; the cards suite alone is fine); the plan's lanes note (the later to merge brings itself current with `git merge origin/main`).
- **C22. Step "P28 to P33" is counted not thin, so one CI reading of its seconds is owed and no 10-second line applies.** Rule: `handbook/specs/settle-doctrine.md`, "What a step holds" and "Who finds a slow step"; the count is under Tests.
- **C23. The prover's row is the grace at 0 alone.** On this fixture the crossing half takes no stop in the middle (its town, Mad, has no stretch: `"via":false` on every crossing line of `r771-via2-*.log`), so its path is unchanged and `handbook/plans/1200/1273/1273-pr4-plan.md`'s account of it stands. Rule: `handbook/specs/development-workflow.md` step 11, the prover on the guard the change strengthens or changes.
- **C24. The witness carries one dated line with its stretch on both layouts.** The Mac's 2.35 px is taken here; the runner's comes from the pull request's first CI run, so it lands in commit 8. Rule: `handbook/specs/check-placement.md`, the witness paragraph (a reading held against a line carries each layout's reading and its margin) and the bullet opening "A ruled number may stay a literal" (the runner's reading comes from GitHub's machines).

## Open decisions

None. D1 to D4 are ruled as the plan records. D5, what P28's slow hand must still catch, is ruled in comment 7413646739 (Alex, 2026-12-04): (a), "pause mid-strip. Pointer pauses in the strip; check only asks a strip exists". That is Design point 7 as written: no time added; P28 still catches a card that closes the moment the pointer leaves its town; P28 gives up catching a wait cut to 30 ms, which H1 (the wait must be exactly 150 ms) and PC4 (the card still up at 91 ms) catch. Narrowing what a check catches is Alex's to rule (`handbook/specs/settle-doctrine.md`, "Every deletion is Alex's ruling"), and this ruling is that narrowing, so the pull request body names the 30 ms bite as given up and cites the comment.

## Stop conditions

Hand back, with the command and what it printed, when:

- `git rev-parse origin/fix/771-card-actions-one-face` prints anything but 74b35ce60efef1db5109dfdc4b62b3e4b84af53f before commit 5.
- `git diff --stat 046ca969697b0f6dad413802f4fe16f69a869b8c origin/main -- e2e/suites/cards/hold.ts e2e/suites/cards.ts src/site/shared/living-chart/ handbook/errata/guards.md src/styles/ handbook/specs/ui-design.md` prints a change, or `git merge origin/main` stops on a conflict.
- `e2e/suites/cards/hold.ts` after the merge does not read as this plan quotes it: `reach`'s body from the link guard, `gapOf`, the comment at the slow hand, or the check's condition `crossing === 1 && widest.gap > 3 && rows.length === 0`.
- Line 256 of `src/site/shared/living-chart/place-overlay.ts` does not read `if (hold.waiting && !timer) timer = setTimeout(expire, HOLD_GRACE_MS);`.
- `npm run check`, `npm run lint`, `npm run format:check` or `npm test` reds after commit 6.
- The local `cards` run reds on any check, or P28's payload reads anything but one crossing path, the slow witness Dynbryk, a `gapPx` of 2.3 and no failures.
- On CI, P28 reds, or its `slowWitness` is not Dynbryk.
- The proof runner's ledger gives the grace-at-0 row anything but BITES (HOLE, IMPRECISE, NEEDS READ, INCONCLUSIVE, NOT APPLIED, UNPROVEN).
- The implementer or the cold skeptic counts step "P28 to P33" thin, two claims or fewer held nowhere else. A reading of 10 s or more would then be too slow, and main reads 13.12 s, a rework this plan does not make.
- The pull request's CI run reads PR37's Press row at anything but 147.90625 px, or the local print-room reading at 74b35ce6 was anything but 152.90625 px (C13).
- The branch's sweep, or the step 11 plate read, finds what the plan's own stop conditions name (a face, a line count, a height, a scroll or a contrast other than the plan gives).
- `npm run --silent issue -- 771` shows a comment newer than this revision's recorded count (8 shown, the newest 7413646739) other than a `Plan archive, not a ruling:` comment.
