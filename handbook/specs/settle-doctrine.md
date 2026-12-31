# The settle doctrine for e2e

**A settle is the wait until the thing a check is about to measure has come to rest**, so the
reading is of its final state and not of a frame in flight. It is a poll, never a sleep:
`makeSettle` in `e2e/support/settle.ts` reads a value repeatedly and hands each read to a
predicate beside the previous one, the check proceeds only when consecutive reads agree the thing
has arrived, and a poll that runs out of tries throws with its last read rather than handing back a
value still in flight. A fixed sleep measures the runner, not the page, and is the flake this file
exists to end. The word is the product's own: the Surveyor's Glass redrafts when the camera settles
(`onSettle` in `src/site/explorer/lod-controller.ts`), and the harness waits for the same rest
before it reads.

The clauses below say how a settle is written. "The environment" says what the harness and the
headless browser actually do, so a green run can be believed.

1. **The defect is the statistic, not the threshold.** A bound that fits one machine breaks on the
   next. Before widening a number, ask what the check is measuring; RS30 measured wall-clock
   quantization and read 2.76 to 4.31 on unchanged code against a fixed 3.
2. **Read the engine's own clock.** A pace is a rate over the engine's ticks, never a wall window.
3. **A blind sleep becomes a poll to rest.** Poll a geometry or a counter until it stops moving, with
   `makeStable` in `e2e/support/settle.ts` (Issue #785). It polls through the `makeSettle` it is
   handed, so a tolerant settle makes a tolerant wait, and hands back the first read that equals the
   one before it, by JSON or by the comparator it is handed. Each call names what shows the change it
   waits for, in one of clause 5's three forms: a departure, an animation the action starts, or one
   of the two reasons clause 5 allows in place of a departure. An animation is named by the selector of the element that CARRIES it,
   and the wait asks for that element's animations to be listed and every one finished (the
   environment bullet on a sleep past an animation's duration); a motion that is a transition alone
   leaves the list when it ends, and a class retired on `animationend` empties it, so a wait on either
   times out and is written on its departure instead. Like
   `makeSettle` it never settles on a read of 0, `false` or an empty string, so a count is read inside
   an object, and it refuses a read written as an `async` function, whose promise arrives as `{}`;
   a read that returns a promise in any other form arrives as `{}` unrefused, so a wait never reads
   a promise.
   Build it in the module or kit that calls it, from that module's own settle:
   `vellum/e2e-throw-inside-step` follows a wait built there and asks for its step, and does not
   follow a member a hand-written type declares. The stillness predicates written by hand before it
   stay as they are.
   A `sleep` anywhere under `e2e/` stands inside a `for` loop that leaves on what it reads,
   or names itself at the call with its reason as a string literal: `sleep(ms, "pace: why")` for a
   gap the harness keeps between the input events of one gesture or between two of its own
   attempts, and `sleep(ms, "window: why")` for a window a check reads an absence over or a timed
   sample. `vellum/e2e-sleep-inside-poll` (`scripts/lint/e2e-sleep.ts`) refuses any other, in every
   form but the blind spots its test declares, each with its direction, in
   `test/repo/e2e-sleep.test.ts`.
4. **A readiness wait THROWS on timeout; a measurement poll judges its LAST read; a `step` catches
   the throw.** The two are different jobs and the house already writes both. A wait a check DEPENDS
   on returns nothing useful when it gives up, so returning its last read hands the check a stale
   snapshot that passes: it throws. A poll that is GATHERING a measurement keeps reading until the
   value settles and asserts on the last sample, never on the first, because the first sample that is
   merely non-null is whatever was still in flight. `makeSettle` in `e2e/support/settle.ts`
   is both at once, and is the shape to copy: it hands the previous sample to the predicate as
   `settled(d, last)`, and it throws with that last read as the payload. A wait being written whose
   read can throw before the page answers, across a navigation, a boot or a hop, passes
   `tolerant: true` to `makeSettle`, and neither hand-writes a loop round a `catch` that swallows nor wraps its
   `evaluate` in one: a read that throws then counts as no read and forgets the previous one, so a
   stillness predicate never pairs reads from two documents, and the timeout names the error the
   last read threw beside its label and last read. **Judging the last sample is
   not the same as RETURNING it**: a poll that runs out of tries and falls through to its last read
   hands back an unsettled value with nothing marking it as such, which reintroduces the flake
   silently, and one mutation run proved it. The last sample is what the throw CARRIES, so the
   failure names the value it gave up on. A predicate that RETURNS false instead of throwing is a
   readiness wait in the wrong shape, so its caller asserts on the answer; a discarded false burns
   the whole budget and passes having tested nothing. What #534 changed is where the throw lands.
   Wrap the gestures, waits and checks that make up one numbered check in
   `step("DN5", async () => ...)` (`makeStep` in `e2e/support/step.ts`), and a timeout
   fails THAT check by its own code, with the wait's label and last read as the payload, while the
   groups after it still run. A throw outside every step is contained one level up by `runSelected`,
   which records it as that suite's own red and runs the rest of the lane. Only a browser that has
   gone away still reaches `HARNESS ERROR` and exit 2, which is what keeps that string meaning
   infrastructure. **Since #560 every throwing wait in every suite is inside a step**, held by
   `vellum/e2e-throw-inside-step` (`scripts/lint/e2e-steps.ts`), which follows each call in a suite's
   own run through the type checker into the file that defines it, a support module included, so a
   new wait outside a step, and outside a `try` whose `catch` swallows it, reds the lint in every
   form but the blind spots its test declares, each
   with its direction, in `test/repo/e2e-steps.test.ts`. A suite that skips a group is no longer certified by N1/N2 either:
   it ran to its end having exercised fewer interactions, which is not the clean bill health gives.
5. **The predicate requires the geometry to have LEFT where it began.** Stillness at the start is
   indistinguishable from stillness at the end. Record the starting rect and demand a departure
   before demanding rest. `makeStable` (clause 3) takes the departure as a predicate, and in two
   cases takes something else in its place. An animation the action itself starts, on an element
   that carried none before it (an element the action shows, a class it adds, a fresh document),
   departs when its list goes from empty to finished; an element that already holds a finished
   animation, which a `both` fill keeps, is finished at the start as well, so a wait on it names its
   departure too. And a wait may ask for stillness alone, giving a reason in place of a departure,
   only where two things hold (Alex, Issue #785, 2026-10-25). The wait cannot itself tell that
   anything moved: two equal reads show only that the page has stopped changing, so it guards
   against reading mid-change and nothing more. That is enough only where the action has finished
   before the wait starts (`carry`'s moves land before their dispatch returns; the desk notice's page
   has loaded, or switched its media, before its read), and where the check asserts, straight after
   the wait, the very fields that would show the change (the ghost, the drag flag and the receiving
   band; the notice's size and text), so that a change that never arrived fails the check instead of
   passing it, and a check that asserts an absence leans on the wait before it, `open`'s, which
   throws if the page never loads; clause 6 is why the wait cannot depart on those fields itself.
   Those two waits are the only ones the exception covers: their reasons are the two in
   `STILL_ONLY` in `e2e/support/settle.ts`, the type takes no reason written anywhere else, and a
   unit test pins the list to those two names, so a third reason is a visible change to that test
   and a ruling to cite; a third wait that reuses one of the two reasons passes the type and the
   test alike, and review holds it, each reason naming the wait it belongs to. A departure that
   already holds before the action is one in name only, and
   neither the type nor the throw that refuse a missing departure can see it, so each predicate is
   read against the state its action starts from.
6. **The predicate never carries the check's own claim.** A settle that waits for "the drawer is
   open" cannot then be the evidence the drawer opened.
7. **Pin the transition duration.** A settle with a generous budget can wait out a 10x regression
   and pass; a second assertion on elapsed time against the pinned duration catches it.
8. **`waitSettled` proves the draw, not ambient stillness.** Wait on the draft counter or the
   commit the gesture requested, and let stale in-flight commits pass by. **What it keys on**: an
   empty `#status`, `#verso-turn` not disabled, and an `#map svg` present (`waitSettled` in
   `e2e/harness.ts`, whose comment at the line says why that control carries the draw
   lifecycle). `#status` is the Explorer's notice line as well as its draft line: laying a survey on
   the table writes one that stands about eight seconds (measured 2026-11-09, Issue #1250), so a wait
   after a press that drafts nothing keys on `#verso-turn` and never on the status line, as
   `PRIMER_ROOMS` in `e2e/support/primer-rooms.ts` does. And a camera the glass moves to reaches the
   Explorer's address only at the camera's settle, `settleMs` after the glide's last frame
   (`onCameraSettle` in `src/site/explorer/glass.ts`), so two equal reads in that gap hand over an
   address with no camera;
   `window.__vellumCameraSettling` says whether a settle is pending. The two ways a new draw path
   breaks it are opposite. A path that never disables the
   control does not hang: it resolves at once on the draw before, which is a silent pass. A path
   that fails to re-enable it on BOTH the resolve and the catch hangs every suite that waits on it.
   **The predicate is satisfied by any settled draw**, the page's own boot draw included, so a check
   that clicks draw and then waits can be measuring the boot world. It also resolves MID-turn,
   because a turn clears the status line at once; `waitTurned` is the companion that waits for the
   leaf to land. On a page with no `#verso-turn` the unguarded read throws rather than timing out,
   which is a different red from the one the label suggests.
9. **Same-URL `Page.navigate` returns on the stale document.** Navigate to a different URL first,
   or wait on a token the new document sets. **A hash-to-hash navigation on one path is quieter and
   worse**: it is a same-document navigation, so the page never re-boots and nothing throws, it just
   serves the state it already had. No page here installs a `hashchange` listener, so every room
   reads its address once at boot and this is every page, not a subset. **One consequence of that
   has an exception since #634**: going BACK to a page no longer serves state nothing re-reads. The
   Explorer and the Prospect page re-seat the Chart Table from the device on a cached restore, through
   `pageshow` with `persisted`, so a check that drives Back and reads the drawer is reading the
   device's table and not the address's. `handbook/specs/explorer-doctrine.md` carries the rule; a suite that
   wants a bare arrival clears `vellum.table.v1` before it navigates, which is what
   `e2e/suites/chart-drawer/kit.ts` does in its own `go`. Reach a new address by
   re-bootstrapping through `about:blank` and then the target, which `bounce` and
   `leaveBlank` in `e2e/support/nav.ts` do for every e2e file (`vellum/e2e-cdp-through-helper`
   refuses the address anywhere else), then poll for the boot committing, as `goto` in
   `e2e/support/room.ts` does; a fixed sleep in its place is the flake.
10. **Region-job settles scale with the runner.** 20s on CI where 6s passes locally; derive the
    factor from a measured worst case and date it at the constant.
11. **A filed flake issue pulls the flaky check out of the run (Alex, 2026-10-13, Issue #872).** It covers
    every open flake issue, those filed before this rule included. Whoever files the issue pulls the check
    out in the change they are making, with no ruling asked; a lane whose plan does not name
    `e2e/support/skips.ts` never edits it and hands the skip to the session that dispatched it. Pulling it
    out is one entry in `E2E_SKIPS` (`e2e/support/skips.ts`) naming the suite, the step and the issue, and a
    check that runs outside every step is first wrapped in one: the step stays in its suite and does not
    run, the run's outcome line names it and counts each check its step names as skipped on purpose,
    neither a pass nor a fail, a mutation row whose only expected red is that check reads HOLE until it
    returns (a row that expects it beside another reads IMPRECISE), and CI fails while any entry names an
    issue that is not open. A skipped body leaves nothing behind, so before the entry lands,
    every state the body sets or waits for that a later check in the suite reads is set or awaited by that
    later check itself (Issue #873: a pace check read the pace the press before it restored, and RR40 the window
    the check before it waited back). The issue stays open as the restore, and fixing the flake deletes the entry, as
    deleting the check does where "When a check leaves the run" below allows it. The issue names each
    claim the check held and each proof row that named it, and those claims count as unprotected
    until the check returns, or, where it is deleted instead, until each is moved or listed as that
    section says; no earlier deletion is undone. The list is the one roster of skipped checks. A step
    too slow for what it holds is pulled out by the same entry, under an issue of its own, as
    "When a check leaves the run" below says.
12. **A check shown to flake once leaves the run, under an issue filed under Flakes (Alex,
    2026-11-24, Issue #1456).** A red on GitHub's machines, in a run of the CI workflow or in an
    unmutated control of the proof runner, is shown to be a flake when its one re-run, alone, passes
    (`vellum-footguns` Gate 2 item 10), on the same sha or in the lane's next push where that push
    changes nothing the check reads; a push that changes anything the check reads proves nothing,
    and the red waits for a re-run on its own sha (Alex, 2026-11-24, Issue #1456). Whoever sees
    that re-run pass files an issue for the step that runs the check, the unit of the skip list,
    and skips the step as item 11 says, with no offer first and no count of earlier reds. A lane
    never touches the roadmap board: it hands the issue's phase, with the skip, to its dispatcher,
    who puts the issue on the board under the Flakes phase. An explained red (item 15) and a red the Mac run reproduces are never
    shown to flake: each takes the route item 15 and `handbook/specs/orchestration.md` give it. A
    flake leaves a trail and is never silently re-run away (Issue #546's CD7b): its issue, and a PR
    comment on the pull request it reddened, hold the payload verbatim, the run and job ids, the sha
    and branch, the re-run that passed, and what to capture next. A unit test, which no skip list
    reaches, gets its issue the same way and stays in the run until the issue is fixed, a further
    red of it adding its payload to the open issue as a comment. A launch hiccup is a lane, not a
    step: shown once, it gets one launch issue about the harness under Flakes, with nothing to skip,
    or a comment on that issue while one is open. A local run shows no flake: its red is re-run
    alone there, leaves its trail in the report or the PR comment that names it, and files nothing.
13. **A stillness assertion in a fixture that crosses the ambient idle delay needs a tolerance sized
    to the drift, not an epsilon.** The home stage starts drifting on its own once it has been idle
    (`IDLE_DELAY_MS` and the drift constants in `src/site/home/drift.ts`), so a long fixture reads
    ambient motion rather than a regression, by an amount small enough to look like float noise and
    large enough to fail an exact comparison. Size the tolerance from the drift, and cite the
    constant by name rather than copying its value here. The class is found by suites LENGTHENING: a
    check that was safe when it was written starts crossing the delay without anyone editing it.
14. **A suite leaves the browser in a known state for the next one.** The next suite in the lane
    starts on whatever page is current, so the last navigation waits for readiness instead of
    returning mid-boot, or a suite that reads the page it expects without navigating of its own goes
    red in lane order and green alone. The VIEWPORT and the EMULATED MEDIA are the runner's to
    rescue: after a suite that stopped early, and after one whose step never reached its assertion,
    `onSuiteNotWhole` in `e2e/support/runner.ts` resets the device metrics and the touch emulation
    with `clearMobile` in `e2e/harness.ts`, leaving no override, as at the start of a lane, and then
    clears the emulated media and every emulated feature with `NO_EMULATED_MEDIA`
    (`e2e/support/reduced-motion.ts`), because `makeStep` catches a throw that skipped a trailing
    reset and the suite then ends without `onSuiteError` firing. Each reset is raced against a
    timeout, and the race is bounded precisely because a browser that dies after the liveness probe
    would leave that send pending forever, which is the one path where the next suite does inherit
    a viewport, touch or media override the suite set. A later step of the suite whose step threw still runs under what that step
    set, so a condition its own later steps must not inherit is restored in a `finally`, as
    `withReducedMotion` in `e2e/support/reduced-motion.ts` does. Depend on the suite, not on the
    rescue. **Attribute a lane-order red by BISECTING the order, never by reasoning about what the
    last suite left behind**: the guess made that way on PR #482 blamed a cleared viewport override,
    was wrong, and had to be retracted; the un-awaited navigation was the cause. The selector is `E2E_SUITES_VAR` in
    `e2e/support/suites.ts`, and it carries two traps. The lane runner REFUSES to start when it is
    set, because the lanes are themselves the selection (`ambientSelectionRefusal` in
    `e2e/support/lanes.ts`), so a bisect runs the serial script. And `resolveSuiteSelection` reorders
    any selection into the canonical order and auto-adds the suite that consumes the boot draw, so
    an arbitrary order cannot be reproduced by asking for it.
15. **A red on CI that the list of Mac and runner differences explains, or one on a check already
    rewritten once for such a red, is never re-run.** A red on CI is explained where an entry of
    "Where the Mac and the CI runner disagree" below names the difference and the numbers are the
    ones its home gives, a staged run that reds as CI did included; a wait or a budget that ran out,
    and a red with no failing check (a launch failure, a job's time cap, a hang), never are, since
    the runner's speed differs from run to run. An explained red is not a flake: it files no issue
    under Flakes and is fixed instead, as `handbook/specs/orchestration.md`, "While lanes run", says
    (Alex, 2026-10-24). A red not explained, on a check already rewritten once for an explained one,
    by this pull request or any earlier one, where the Mac run does not red too and the cause is not
    in the code, is never re-run: an e2e check is pulled out of the run as item 11 says, under a new
    issue filed under Flakes holding both readings and what was tried, and a unit test, which no
    skip list reaches, gets such an issue and is planned again (Alex, 2026-10-25).

## A flake, from red to restore

The order a flaky check goes through. Each step is stated once, in the home it names; this section
holds only the order.

1. **A red is yours until proven a flake.** Its payload goes in a PR comment before the one
   re-run, which is alone; a second red is a defect (`vellum-footguns` Gate 2 item 10).
   A red on CI that item 15 names is never re-run, and takes the route that item gives.
2. **The first re-run that passes shows the flake.** Its issue is filed under the roadmap board's
   Flakes phase and its step skipped at once, with no offer first and no count of earlier reds,
   and the issue carries the trail (item 12).
3. **A filed issue pulls the check out of the run**, by whoever files it, with no ruling asked (item 11).
4. **The issue names the gap**: each claim the check held and each proof row that named it, unprotected
   until the check returns, or until each is moved or listed where the check is deleted instead
   (item 11).
5. **Fixing the flake puts the check back** (item 11), unless the check is deleted
   instead (When a check leaves the run).

## When a check leaves the run

**Keep a test only while it gives reliable coverage worth its time (Alex, 2026-10-25,
Issue #1063).** A browser check leaves the run one of two ways. One that is flaky or too slow is
fixed, or pulled out of the run, at least for now, under an open issue that is its restore as
item 11 says: one entry in `E2E_SKIPS` (`e2e/support/skips.ts`) naming its suite, its step and the
issue, whether it is flaky or slow. One whose coverage is needless is deleted, with no entry and no
restore (Alex, 2026-11-08, Issue #1273). The bullets say, for each kind, what comes first. The unit
suite has no skip list, and this section sets no rule for deleting a unit test.

- **Flaky is items 11 and 12, in the order the section above gives.** A flaky step is pulled out
  the first time it is shown to flake, and its fix is tried while it is out.
- **Too slow is what a step holds against what it costs, never its seconds alone (Alex,
  2026-10-25, Issue #1063 comment 6395758072).** A step is too slow when at most two of its claims
  are held nowhere else, those claims are read on at most two pages or rooms, and it costs 10
  seconds or more (Issue #1063 comment 6397480702). A step, the unit of the skip list, is counted
  with every check it prints; a check outside every step is counted alone, as the step item 11
  wraps it in before it can be skipped; and a step or check whose result or page state a later
  check reads is counted together with those readers, since item 11 has each reader set up for
  itself what the pulled one left.
- **What a step holds** is its claims, each a rule it can fail on alone, read from its checks'
  sentences and confirmed in its code; the pages, rooms and windows it reads them in; and, for
  each claim, whether another browser check or a unit test also fails when the claim breaks.
  Find a holder with `git grep` for the selector, symbol or constant the claim turns on, then
  read it: a mention is not a hold, and a unit test of the arithmetic behind a claim, or of the
  helper that measures it (`nearest` in `test/e2e/corners.test.ts`), does not hold the claim on
  the page. A holder a plan names as the reason a claim is not lost, or a check not needed, is
  confirmed by running the claim's mutation and seeing the holder red, and the plan quotes that red
  line.
- **What a step costs** is its seconds on GitHub's machines, the median of three lane runs, read
  from the timestamp the log puts on every line
  (`gh api --allow-escape-sequences repos/ahl-gram/Vellum/actions/jobs/<job>/logs`): the time
  from the last result line before the unit counted above to the unit's own last. A suite's first
  step is timed from its suite's start instead, since the result line before it is the previous
  suite's, whose closing steps print nothing; no line prints that start, which is the time on the
  lane's `fingerprint:` line plus the `per-suite wall clock` the lane prints for each suite its
  `tier:` line names before it. The harness prints no step's own seconds, so the reading errs
  high, the direction that pulls a step: it also carries any set-up the suite runs before the step
  that the unit above does not count with it, a step with no check of its own or code outside
  every step that navigates, waits or sleeps, which pulling the step does not save. A step a list
  finds with such set-up before it is judged on each reading less that set-up, timed before its
  one honest fix: that fix's pull request first pushes the unit's entry in `E2E_SKIPS`, naming
  every step of the unit, and reads the set-up in that run and two more runs of the lane's job
  started by hand, from the earlier result line to the skip line the log prints where the unit's
  first step would have begun. Where main's reading less the set-up's median is under 10 seconds,
  the step is not too slow, and that pull request closes unmerged with its issue, both readings
  recorded; else its next commit takes the entry out again with the fix.
- **A cut saves wall clock only where it shortens the slowest lane.** A run waits on its longest
  job, so seconds cut from another lane save nothing until the lanes are re-shared (Issue #1007),
  and a cut from the slowest lane saves only down to the next one. A step's cost counts whatever
  its lane: the slowest lane changes from run to run, and a cut there pays only as far as the next
  lane's time, so cuts across the lanes together reach the wall clock where one lane's alone stop
  short. The pull request that pulls a step moves suites only where `test/e2e/lane-timings.test.ts`
  reds.
- **One honest fix** for a slow step is one change aimed at its own seconds, planned, and read as
  above before and after: before, from main's three latest runs; after, from the pull request's
  own run and two more runs of that lane's job started by hand. Such a change makes a fixed sleep
  a wait on the state it needs (clause 3), leaves unloaded a page the step loads only to pass
  over, shares a set-up its checks repeat, or moves a claim to the cheapest check that can see it
  (`handbook/specs/check-placement.md`). A step still too slow after that change is pulled out by
  a pull request that names its issue with no closing keyword, so the issue stays open as the
  restore (`vellum-footguns` Gate 5 item 5), and comes back in the pull request that leaves it no
  longer too slow, read from that pull request's own run and two more runs of the lane's job
  started by hand: that pull request deletes its entry and closes the issue, as fixing a flake
  does (item 11). Slow steps may share one plan and one pull request, and moving suites between
  lanes is not a fix of a step.
- **Who finds a slow step.** Whoever reads the lane logs for a list of slow steps files an issue
  for each step the rule finds and takes it through the bullet above, with no ruling asked, as a
  flake is. A pull request that adds a browser check or makes one longer, a new suite's first step
  included, counts in its plan what the step holds and reads the step's seconds from its own CI
  run as above, one run for a step that is not thin (Issue #1063 comments 6397480702 and
  6398396394). Of a step the plan counts thin, at most two claims held nowhere else on at most two
  pages or rooms, one reading under 4 seconds passes, one over 20 seconds is too slow, and one
  from 4 to 20 seconds, the spread one run on GitHub's machines read a 10-second step at on
  2026-10-25 (`handbook/plans/1000/1063/1063-r2-plan.md`, call C22), is near the line: two more runs of
  the lane's job started by hand give the median. A step the rule finds too slow is reworked
  before the pull request merges.
- **A check's coverage is needless on one of two grounds (Alex, 2026-11-08, Issue #1273).** It
  covers no critical journey and is easy to verify by hand, as on a simple page, in the masthead
  every page wears (its head cluster, its corner and its nav), or in a claim of dress alone
  (`handbook/specs/check-placement.md`, The browser lanes and a plate read). Or it is coverage a
  critical journey does not need: one rule read in every room that takes it from one shared module (as
  `SHARED_BINDINGS` in `scripts/lint/shared-bindings.ts` holds the zoom rooms to `bindZoomRoom`),
  one layout read across many windows, one claim reached by several paths where one would do, or a
  claim whose logic a unit test holds and whose path another check that stays reads, so that the
  check alone reads only the page's wiring of the two. Which journeys are critical is Alex's to
  rule: the Explorer and the Primer are, and a simple page such as the FAQ or the Glossary is not.
  Being red, flaky or slow is never a ground by itself: a red goes the way items 11 and 15 send it,
  and a flaky or too slow step the way the bullets above send it unless Alex rules it deleted on a
  ground here. A check already pulled out under item 11 is deleted on the same grounds as any other.
- **Every deletion is Alex's ruling.** A plan that would delete a check names it, the claims it
  holds, counted as "What a step holds" above says, and the ground it meets, and puts the list to
  Alex at its stop (`handbook/specs/development-workflow.md` step 6); no lane deletes a check its
  plan does not name. Narrowing a check to fewer rooms, windows or paths deletes the reads it stops
  making and is ruled the same way, and what the narrowed check keeps is proven to bite as a new
  guard is (`handbook/specs/development-workflow.md` step 11). A deleted or narrowed step leaves
  behind what item 11 has a skipped one leave: before it goes, every state it set or waited for that
  a later check in the suite reads is set or awaited by that later check itself.
- **Each claim a deleted check held is moved or listed.** It moves to a unit test wherever one can
  hold it alone, written before the check goes, as `handbook/specs/check-placement.md` says (The
  browser lanes and a plate read). A claim that moves nowhere is listed as lost coverage, with the
  reason no unit test can hold it, on the issue that ruled the deletion and in the body of the pull
  request that deletes the check.
- **The pull request that deletes a check takes with it every line that names it.** It runs
  `git grep -n -w <id>` for each check it deletes and `git grep -n -F <path>` for each file it
  deletes or empties, and in the same pull request edits each hit that states a rule or depends on
  the check, a spec, gate or agent line, a code or stylesheet comment, a roster or a test: a line
  naming the check as a rule's holder names what holds the rule now, or drops the holder where
  nothing does. An open row in `handbook/errata/` is live work, not a record: a row there that a
  grep hits is edited to say what still stands once the check or the file is gone, or deleted
  where nothing does, and any gap the row recorded that the edit takes out is listed with the
  check's lost coverage, where the bullet above lists it, naming the row's file and the pull
  request that left it. A closed or archived record stays as written: an archived plan under
  `handbook/plans/`, a row in an errata file's Ruled and left section, or a row in
  `.claude/skills/vellum-footguns/references/scars.md`, save that the check's rows in
  `.claude/skills/vellum-footguns/references/flake-record.md` take the disposition *deleted*. The
  check's entry in `E2E_SKIPS` goes with it, and a step that keeps another check is renamed to what
  it keeps, entry and all; the issue an entry named is closed by that pull request's closing
  reference once no entry names it, since CI fails while an entry names an issue that is not open
  (`scripts/ci/e2e-skips-open.ts`). A suite left with no check leaves every roster it joined, found
  the way `vellum-footguns` Gate 4 finds them.

## The environment

The clauses above say how a wait is written. This section says what the harness and the headless
browser actually do, so a green run can be believed. Each item is a fact about the environment; where
an imperative for it already exists at the moment of typing, that is a `vellum-footguns` gate and this
section points there rather than restating it.

- **Focus is emulated for the whole run, best-effort.** The harness asks for focus emulation once at
  start up (`Emulation.setFocusEmulationEnabled` in `e2e/harness.ts`), inside a `try`/`catch`
  because a browser build may not support it. Without it `element.focus()` fires no real events and
  `:focus-visible` never applies, and nothing throws: the focus path silently does nothing. A suite
  needs no call of its own unless it turned the emulation off, and a build that ignores the request
  degrades to exactly that silent no-op.
- **A popup opened at page load is refused whatever the origin, and the refusal leaves a blank tab
  that reads as success.** A probe opens one through `Runtime.evaluate` with `userGesture: true` or
  a real dispatched input event, then reads what the opened tab actually holds; anything else the
  browser gates on user activation is measured under a gesture the same way before its result is
  trusted.
- **The harness serves the BUILT site.** The runner (`runE2e` in `e2e/support/runner.ts`) serves
  `dist/`, with `VELLUM_SITE_DIR` as the override, and `dist/` does not exist in a fresh checkout. A change under
  `src/styles/`, `src/static/` or `generated/` is invisible to every suite until the build runs again. Two causes put a run on a stale
  build and this file ranks neither: that one, and an orphaned browser still holding the debug port,
  whose conflict message in `e2e/support/ports.ts` says in its own words that the run would report
  results from that browser's stale build instead of this one.
- **Every page the harness opens runs on one fixed day.** `openSession` in `e2e/harness.ts`
  registers the clock `fixTheDay` writes (`e2e/support/fixed-day.ts`) before its first navigation,
  so in every document of the run, every frame included, `Date` reads `FIXED_DAY` plus the time
  since that document was created, and a bare visit to a chart room, which draws the day's seed
  (`seedForDate` in `src/world/seed-of-the-day.ts`), draws `FIXED_SEED`'s world on every date. The
  sweep and the design shooter start the same harness, so their shots share the day. A browser
  check never reads the real date: a check that asserts what a day produces takes the day from
  `FIXED_SEED` or from the page's own clock, never from the Node process's, which runs on the real
  date; and a suite that tests date logic on a day of its own wraps itself in `onDay`, whose clock
  wins over the harness's whichever of the two the browser runs first, as the hunt suite does with
  each day its checks need. The clock does not reach a Web Worker, another browser target, or a read
  of the time that bypasses the global `Date` (`Intl.DateTimeFormat`'s `format()` with no date); no
  page reads the date in any of them, and each errs toward a check that depends on the date again
  without the run saying so. So does a Node read of the date used only to build an address, while
  one a check compares against the page reds on its first run on any day but the fixed one.
- **No run reaches the visit counter.** `spawnBrowser` in `e2e/harness.ts` launches every browser
  the harness starts, the design shooter's included, with `--host-resolver-rules` mapping
  `COUNTER_HOST` (`src/layouts/visit-counter.ts`) to `~NOTFOUND`, so each page's counter script
  fails to load at once, adds nothing to the 4xx tally and leaves only a "Failed to load resource"
  line, which the console collector drops; a page served from 127.0.0.1 would count nothing anyway.
  Keep the rule on the launch, never in `Network.setBlockedURLs`, which suites set and clear for
  fixtures of their own (`e2e/support/network-state.ts`). A live count is read on the deployed
  site, never in a run. `test/e2e/launch-harness.test.ts` holds the flag.
- **A browserless run's meaning is decided by policy, not by luck.** `browserlessAction` in
  `e2e/support/browser-policy.ts` fixes the precedence: `VELLUM_REQUIRE_BROWSER` forces a FAIL and is
  read first, so a contradictory pair resolves to fail; `VELLUM_ALLOW_NO_BROWSER` is the
  deliberate-skip hatch; `CI` fails; and with none of them set an interactive session SKIPS while an
  unattended one FAILS, which is what stops a cron, a piped run or a dispatched agent reporting a
  green e2e having exercised nothing. An empty string counts as unset. The other hatch the runner's
  failure message names is `VELLUM_BROWSER`, a path to the binary for when `findBrowser`
  (`src/cli/raster.ts`) cannot find one.
- **Ports are overridable and the debug port is preflighted.** `resolveE2ePorts` in
  `e2e/support/ports.ts` reads `VELLUM_E2E_PORT` and `VELLUM_E2E_DPORT`, which is what lets every local
  lane run at once, and a bad value THROWS rather than falling back, because a silent fallback puts
  both lanes back on one port. The run does not bind the debug port, it CONNECTS to it, so
  `assertDebugPortFree` in `e2e/harness.ts` preflights it once ABOVE the launch retry loop:
  a killed attempt does not release its port synchronously, so a per-attempt preflight would report
  this run's own dying browser as the stray. **The preflight is not a lock**: it catches a browser
  already holding the port, a stray or a lane still running, but two lanes started at the same
  moment on the same debug port can both pass it before either browser binds, so distinct port
  variables are what keep two local lanes apart.
- **A launch retry is a retry only when the new attempt watches its own browser and starts after
  the last one is gone.** A browser's `exit` event arrives asynchronously after `SIGKILL`, so a
  retry that reads one shared exit record takes the killed browser's death for the new one's and
  gives up after a single poll, reporting a `SIGKILL` that was its own kill of the attempt before.
  `launchWithRetry` in `e2e/support/launch.ts` keeps each attempt's exit, spawn error and output on
  that attempt's own browser, kills a browser only after its whole wait, and waits, capped, for it
  to be gone before it removes the profile, pauses and starts the next. On the GitHub runners a
  cold browser can take 20 seconds or more to bind its debug port, and why is not established:
  every launch prints its attempt and its time to a page target, each retry line names that
  attempt's own reason, its pid and its kill-to-gone time, and a rescued lane passes, so read the
  logs of passing runs before asserting a cause or moving the wait:
  `gh api --allow-escape-sequences repos/ahl-gram/Vellum/actions/jobs/<job>/logs`, grepped for
  `browser up on attempt` and `exposed no devtools target`. **A lane's first browser is its
  build's.** The Primer's picture press (`launchPress` in `scripts/build/primer-pictures/press.ts`)
  launches through the same `launchWithRetry` with `LAUNCH_TUNING` and prints the same two lines in
  the build step, so a job's cold start is the first `browser up on attempt` line in its log, and
  the lane's own launch, after it, starts warm. The same read of the failing lanes'
  logs is what showed the broken retry, every attempt after the first ending one 125ms poll after
  it began; the probe that reproduces it against a real browser is in
  `handbook/plans/600/621/621-plan.md`.
- **A visual claim in a suite is carried by a control taken in the same run.** A claim about PAINT
  goes through the one-row pixel strip, because no hit test and no computed style can see paint
  (`sampleRow` and `luminance` in `e2e/support/pixel.ts`). A claim about an EMULATED condition
  carries a read of the other condition taken in the same run, which is what the print checks in
  `e2e/suites/specimen/print.ts` call the same-run control. A byte comparison of renders from two
  environments is never the check. No suite compares one screenshot against another, save
  `zl3LensRegisters` in `e2e/suites/zoom/loupe.ts`, which correlates the lens's paint with the
  camera's at the same depth, both taken in the same run (`registration` in `e2e/support/pixel.ts`),
  and never compares bytes; the one tool that compares builds is the sweep in the next bullet, which
  carries a control of its own. The imperative is Gate 2's "run the probe's control in the same
  run".
- **Two builds are compared by the sweep, row by row, against two runs of the unchanged build.**
  `node scripts/design/oracle.ts <dist> <out> [label]` shoots every page of a built site at 1280x800
  and at 1024x768, the narrowest the site is laid out for: a page that runs a live chart app as its head box, the Specimen Book
  as one screen, every other page whole down to 16000px, and home and the atlas once more as one
  screen at each width under names of their own (`planSweep` in `scripts/design/oracle.ts`), with
  motion reduced unless `--motion` is passed; below that cap only the page height the probe
  records is compared. Shoot the
  unchanged build twice and the branch once, then run
  `node scripts/design/compare.ts <control-a> <control-b> <branch>`. A row
  whose two control shots differ is UNTRUSTED and is not compared, because a page can disagree with
  itself between two runs of the same build, with motion reduced as well as on; trust only 0
  against nonzero on every other row, and read `magick compare -metric AE` as a float, because it
  prints a difference under one pixel as a fraction and exits 0 on it. Locate a change with
  `-fuzz 1%` and the bounding box of a trimmed diff. Reduced motion is the control
  `handbook/specs/ui-design.md` names for the compositor's text antialiasing, and it does not settle
  every page, which is why trust is per row; with it on, the first-visit arrival is never
  photographed. Two shots of different sizes, or whose probes recorded different layouts, are a
  difference whatever AE says, since ImageMagick scores the extra rows against the smaller image's
  edge. A full-page capture (`captureBeyondViewport`)
  is for a scrolling page alone, for these reasons: it drops a chart room's bottom-left fixed
  furniture; it lays the page out at its document height, not at the viewport a visitor sees; and
  it CHANGES the page it photographs, so it is taken once per page and a page is never polled that
  way; and on home, at both widths, it varies between runs where a viewport capture of the same
  page does not, so home's whole-page rows are often untrusted and its one-screen rows are the
  ones the compare can trust (measured 2026-12-02, cause unverified);
  and on a freshly loaded page whose items use `content-visibility: auto` it paints the first few
  items and then empty ground (measured 2026-10-08: a 1280 by 6691 image of a page 5935 px tall,
  three of eight figures drawn), so such a page is stitched from viewport shots instead.
- **A sleep past an animation's nominal duration still lands mid-animation.** The place card's
  unfurl is `paperUnfurl` in `src/styles/shared/motion.css`, a `rotateX` roll that the `.pc-inner` rules in
  `src/styles/shared/living-chart.css` grade `--unfurl-quick` (400ms) on a shown card and `--unfurl` (650ms)
  on a pinned one, and `showPlaceCard` in `src/site/shared/living-chart/place-overlay.ts` restarts it on
  every show, which a hover onto another town, keyboard focus on another town and a press that pins
  each trigger (a re-entry on the town already shown does not), so a gesture sequence starts the
  roll more than once and a clock started at the first show is not started at the last restart;
  and on a throttled runner the wait before the class change that starts a roll even commits is
  main-thread bound (the CD7b rows in `.claude/skills/vellum-footguns/references/flake-record.md`),
  so a sleep sized to the animation is a bet on the runner besides. A rect or a frame read mid-roll
  is foreshortened, and every number taken from it is plausible and wrong. Wait on the animation's
  own state, never on the clock: poll `getAnimations()` on the element that CARRIES the animation,
  `.pc-inner` and not `#place-card`, until the list is NON-EMPTY and every entry's `playState` is
  `"finished"`, the shape `atRest` in `e2e/support/slide.ts` carries, because `[].every()` is true
  and an element with no animation at all reports finished; a parent box reports none while its
  child rolls, so a bare poll there resolves at once and a guarded one never does, and
  `{ subtree: true }` from the box is the other way to reach the child. Take the rect only once
  that poll has resolved. Under `prefers-reduced-motion` (the media block in `src/styles/shared/motion.css`)
  every animation collapses to near zero, and near zero is not zero: a read taken at +0 after the
  class change that starts one finds the animation pending at its `from` keyframe with the class
  still set, and rest arrives with the next rendered frame, so the reduced-motion arm waits on a
  rest signal too, never on the clock or the +0 read, which is what keeps that arm the control
  `handbook/specs/ui-design.md` makes it. Which signal depends on who retires the animation: where the page
  removes the class on `animationend` (the Chart Table's landing, `settle` in
  `src/site/explorer/chart-drawer-bind.ts`) the removal CANCELS the animation and empties
  `getAnimations()`, so the guarded poll above can never see `finished` there, and the rest
  signal is the class's absence AFTER it was seen present, since the same page also removes that
  class on a shut and on an off-screen list, and an absence with no witness reads a settle that
  never played as rest; `restSeeing` in `e2e/suites/chart-drawer/kit.ts` is the shape, the
  poll counting the class or the running animation on the way to `atRest`. A property that
  interpolates, a colour, a length or a transform, reaches the value a change gives it under
  reduced motion through a transition of the same near zero wherever `transition-property` is
  left at `all` (`handbook/specs/cascade-traps.md`, the bullet opening "Under reduced motion a
  change of style is a transition"); a property that does not interpolate, a `clip-path` going to
  `none`, changes at once. The element lists that transition in `getAnimations()`, pending at its
  start value with no start time until the browser starts it, which can be after its
  `transitionrun` and `transitionstart` have fired, and drops it once it ends, so two equal reads
  of the property can both be its old value, and its own events are no rest signal either; a
  check that reads such a property waits, after a departure that shows the change was made,
  until the element carrying it lists no animation, as `reducedSwitch` in
  `e2e/suites/ribbon/ink.ts` does for `#map`'s ground. A focus is such a change, and so is a style
  the check itself injects. A read that takes several elements after one waits until the page lists
  no `CSSTransition`, as `restyled` in `e2e/suites/stage/restyled.ts` does, and never until
  `document.getAnimations()` is empty: the Explorer's drawing animations stay in that list as
  finished. A page at rest lists no transition either, so that wait names its departure as well: the
  focused mark matching `:focus-visible`, or the injected style standing in the page. And this
  harness is Chromium only (it drives the browser over the debug port, `e2e/harness.ts`), whose
  computed style spells the blanket's `0.01ms` as `1e-05s`, so a check reads the duration as a
  number (CD46) and never compares the string. Gate 2 item 6 carries the typing-moment half.
- **A fold's slide starts on the frame after its press and pends at the box it starts from.** The
  room lays a fold out at its press and starts the sheet's slide on the next animation frame
  (`createSheetSlide` in `src/site/shared/sheet-slide.ts`). So for one frame `#sheet` stands at its
  new fit with no animation listed. After that it stands at the slide's first keyframe, the box it
  stood in, and stays there, listed in `getAnimations()` as running and pending at current time 0.
  Beside it the slip's, the Glass's and the Press row's transitions pend too, until that frame's
  raster lands. A taller window pends longer, main's slip alone included, and the harness's CPU
  throttle slows the main thread and not the raster, so a throttled run does not lengthen the stall.
  A wait that departs on something the press changes at once and takes two equal reads can
  therefore resolve on the old box: the slip's class, the stage's reserve, or a rect read in that
  first frame. Z13c's wait did. A wait for the sheet's rest after a fold or an unfold keeps its
  departure and also asks that `#sheet` list no animation, comparing that count in its equal reads.
  One whose caller then counts out stillness on other pieces also departs on the slip having moved,
  so the frame before the slide cannot pass for rest. `z13dFoldAndNoHash` in
  `e2e/suites/zoom/resets.ts`, `foldLanded` in `e2e/suites/slide-away/kit.ts` and `toState` in
  `e2e/suites/specimen/kit.ts` are the shape, and the readings are in
  `handbook/plans/1200/1261/1261-r1-plan.md`.
- **A room's own layout lands after a window's change, and a camera's glide stands still while no
  frame runs.** After `Emulation.setDeviceMetricsOverride`, `innerWidth`, `innerHeight` and every
  box the stylesheet places read the new window at once, the sheet's place among them, while
  everything the room's layout writes (the slip's inline `top` and `max-height`, the stage's
  reserves, the sheet's inline size, the Explorer's `--bill-*` spacings) stands at the old window
  until the room's `resize` listener or its chrome's `ResizeObserver` runs (`bindRoom` in
  `src/site/shared/room.ts`): on the Mac by the next poll, on the runner after two polls or more. A
  camera's glide steps only when `requestAnimationFrame` runs, since d3's timer rides it, and the
  runner has recorded one to three frames over a glide of a third of a second, and four to eight over
  a chart room's 300 ms Glass glide, 100 to 250 ms apart
  (`handbook/plans/1300/1365/1365-plan.md`). So a wait that takes
  two equal reads for rest can hand over a page that has not moved yet: after a window change, when
  it departs on the window's size or on a box the stylesheet places; after a press, when it departs
  on the camera having left where it began. A wait for a room laid out at a new window departs on
  something the room's layout writes for that window, such as the slip's floor standing at that
  window's floor (`onSlipFloor` in `e2e/suites/broadside/kit.ts`, as `narrowTaps` in
  `e2e/suites/broadside.ts` and `laidOut` in `e2e/suites/broadside/grow.ts` ask). A wait for a
  camera to land counts the camera's writes to its target and asks for a frame between its two reads
  (`landed` in `e2e/suites/broadside/grow.ts`, and `framed` and `landedWith` in
  `e2e/support/camera-landed.ts`, which `toState`, `glided`, `lensRest`, `kLeft`, `cardAtDepth` and
  `cameraAtRest` take); `framed` finds the target itself, the gesture box's `#map` or the Reading
  Room's frame chart, and refuses a page with no gesture box and a box that holds neither. A wait for a camera that is meant never
  to move asks for the same read and no write across two drawn frames, since a glide d3 starts writes
  by its second (`STILL_FRAMES` in `e2e/support/camera-landed.ts`, which `kStill` in
  `e2e/suites/zoom-gestures/touch.ts` and `restSeeing` in `e2e/suites/chart-drawer/kit.ts` take;
  `handbook/plans/1400/1446/1446-plan.md`, `handbook/plans/700/716/716-plan.md`). The readings are in `handbook/plans/1200/1260/1260-r5-plan.md`.
- **`document.fonts.status` lays nothing out, so read alone it can say `loaded` while text the
  page wrote since its last frame waits on a face nothing has asked for yet.** The browser fetches
  a face when a layout first needs it, and a read that measures a box is such a layout, so the
  evaluate that measures reads the same status as `loading`; a read that shows text, as P19's
  sweep shows each place card, asks for its faces inside itself. RH33 read the status in one
  evaluate and measured in the next, and on GitHub's runner a room's status line, the first text
  the room set in its italic, fell between the two (Issue #1447). A wait for the faces reads the
  status in the evaluate that measures, after the measurement, and waits for that read to say
  `loaded`: `withFonts` in `e2e/support/fonts.ts` builds that read, and the six waits Issue #1447
  rewrote take it. A wait that takes two equal reads of a measuring read carrying the status, as
  the broadside's waits and `still` in `e2e/suites/corners/floor.ts` do, stands as it is, since a
  face the first read asks for shows in the second, as `loading` or as boxes that moved; a
  readiness read that measures nothing has nothing to put the status after. The readings are in
  `handbook/plans/1400/1447/1447-plan.md`.
- **A clip with a negative `x` is neither clamped nor refused: `Page.captureScreenshot` hands back a
  frame of the clip's SIZE taken from the viewport's top-left corner, the requested `y` lost with
  it.** On an unscrolled page that corner is the page header, which is the frame a card at the left
  edge yields once a probe pads its rect (a pad subtracted from a `left` of 0). A negative `y` is
  honoured as an offset, with the rows above the document white, so the two axes do not fail alike
  and a symmetric expectation is what keeps the `x` case silent. Nothing in the harness guards it:
  `shoot` in `e2e/harness.ts` passes its clip straight through, and `sampleRow` in
  `e2e/support/pixel.ts` adds the scroll and clamps nothing. Clamp a computed origin at
  zero before the call, and read a frame that shows the header or the nav as this before reading it
  as the thing you meant. A card at `left: 0` is the clamp working (`axisNudge` in
  `src/render/place-card.ts` never pushes a card's near edge past its box), so a negative origin is
  the probe's own arithmetic on the rect and not the DOM's. Gate 2 item 13 points here.
- **A device-metrics override may not be undone when its clear returns.** The size the override set can
  still read after `Emulation.clearDeviceMetricsOverride` resolves (measured 2026-10-10 on the local
  harness browser), until the next resize lands, so a check
  that clears one and then reads, presses or wheels at the window's own size waits for the window to
  leave the override's size first, as `clearMetrics` in `e2e/suites/print-room/kit.ts` does; a gesture
  aimed in between lands at the stale size's coordinates.
- **Enter presses a focused button only when the key event carries its character.** An
  `Input.dispatchKeyEvent` `keyDown` for Enter with no `text` fires no activation (measured
  2026-10-10: without it the press filed nothing on the CI proof runner, and with it the same press
  filed there and on the local harness browser), so a check that a key press
  files nothing passes whatever the page would have done. Send Enter with `text: "\r"`, the `text`
  option of `sendKey` in `e2e/support/input.ts`, as `p31Keyboard` in `e2e/suites/cards/hold.ts` and
  `midTurn` in `e2e/suites/chart-drawer/gestures.ts` do, and read that the press holds the focus
  before trusting the key's lack of effect. Space is the same: it scrolls the page only when its
  `keyDown` carries `text: " "`, while the navigation keys scroll from their codes alone (`pressNav`
  in `e2e/suites/landfall/kit.ts`).
- **An element's `textContent` holds only its last write.** A check that something was written
  exactly once counts the writes with a `MutationObserver`, since a burst that ends on the right text
  reads the same as a single write.
- **A transform reads to six significant digits, through `getComputedStyle` and the inline `style`
  alike, so two reads of a camera still easing in can read the same.** At home's station depth that
  is 0.01 px, and the station flight's last printed step can land after two equal reads 50 ms apart
  (measured 2026-10-30 on the local harness browser: a wait on the printed matrix handed over before
  it in 2 of 36 flights, Issue #1124). A wait for a tween to land counts the page's writes, as the
  bullet above counts them, and asks for a frame between its two reads, as `landed` in
  `e2e/suites/broadside/grow.ts` does.
- **A helper that scrolls before it reads cannot see a scrolled page.** `buttonPoint` in
  `e2e/support/home.ts` scrolls the stage into view before it reads a point, un-scrolling the page as
  it does, so a check about anything at its scrolled position reads raw viewport rects instead, as
  `centerOf` in `e2e/suites/landfall/kit.ts` does. The scroll `vellum-footguns` Gate 2 item 2 asks
  for belongs to a reachability read, never to a check of the scrolled state.
- **The headless window has a minimum width clamp.** A window asked for narrower than the clamp lays
  out at the clamp and the capture is cropped, which reads as an overflow bug that is not there. The
  route to a true narrow viewport is device-metric emulation, and the harness wraps it two ways in
  `e2e/harness.ts`, which are not interchangeable. `setNarrowViewport` is a desktop window that narrow
  (what browser zoom gives), with touch: it ignores the site's fixed `width=1024` viewport, so it is
  how a check reads a page's 1024 layout in a narrower window (Issue #762). `setMobileViewport` is a phone (`mobile: true`, with touch): it
  obeys that viewport, so the page lays out 1024 wide and is shrunk to fit, and a real touch on it is
  aimed in layout CSS pixels from the visual viewport's origin, unscaled. `clearMobile` resets both.
  The clamp's figure is not written down here because no command in this repo demonstrates it. Gate 3
  already carries the typing-moment half, that a window size does not set the layout viewport.
- **CI's browser does not move the page under the harness's synthesized gestures.** On the CI
  runner (linux headless Google Chrome) `Input.synthesizePinchGesture` reaches the page with both
  fingers and drives a chart camera that listens, but never zooms the page (PR #893's proof run
  38494617110, PR #896's CI run 38696092886), and under `setMobileViewport`, in a chart room on
  the desk frame, `Input.synthesizeScrollGesture` with a touch source never scrolls it, on the
  chart's sheet or off it (CI run 38725278400); the local harness browser zooms and scrolls the
  page under both. In that run and in the same probe on the local harness browser, a one-finger
  drag through the harness's `touch` scrolled the page by 138 to 191 layout pixels for a drag of
  128 to 148, a mouse wheel on the ground off the sheet scrolled it to the frame's foot, and
  neither moved a root held at `overflow-y: hidden`. A check that needs the page zoomed or scrolled
  on CI reaches that state another way and says why at the check (`vellum-footguns` Gate 2 item
  14).
- **CI's browser lays a chart room's furniture out a few pixels off the local harness browser's, and
  every number a check reads off the room's fit moves with it**: the sheet `bindRoom` in
  `src/site/shared/room.ts` fits, the seat `placeLegendRow` in `src/site/shared/room-seats.ts` gives
  the Press row, and with them a room's fill depth, the press that fills and the ground under a slid
  line. How a check takes such a number is `handbook/specs/check-placement.md`'s (The browser lanes
  and a plate read). The runner's layout is read locally before CI by running a
  suite with `VELLUM_E2E_RUNNER_LAYOUT=1` (`runnerLayoutRequested` in `e2e/support/runner-layout.ts`),
  which stages what the runner was measured to lay out differently (`RUNNER_SELECTS` and
  `RUNNER_NUMERO_FAMILY` there) in a style sheet the document adopts when it is created, before any
  of its scripts run. Such a run prints the line `applyRunnerLayout` resolves to once the sheet is
  registered, before its first suite, and its fingerprint line (`environmentFingerprint` in
  `e2e/support/fingerprint.ts`) carries `runner layout staged (VELLUM_E2E_RUNNER_LAYOUT=1)`, its title
  width and select height then read off the staged layout; a log without the first line read this
  machine's layout, whatever its fingerprint says. A staged run is not a CI run: it stages only the
  differences measured, at the values their constants date, so a difference nobody measured is not
  staged, a new runner image or a change to a staged piece's own dress leaves its staged value
  behind, and on a machine without Times New Roman, which the staged "№" is drawn from, the selects
  are staged and the "№" is not. So a staged run's fingerprint is read against the latest CI run's:
  a select height that differs, or a title width further apart than the gap the dated line at
  `RUNNER_NUMERO_FAMILY` gives, means the runner has moved and the constants are re-measured; and
  where a staged run and CI disagree on a check, the sizes its PR37, PR38 and RB12 details print (the
  title's line, the Press row, the stage's reserves) are read against the CI run's the same way.
  What differs, and the run that showed it, is in
  `.claude/skills/vellum-footguns/references/scars.md`.
- **A `select` restyled after its first layout measures differently from the same `select`
  laid out that way from the start, so a probe stages a select's dress before the page's first
  layout.** Measured 2026-11-04 in the harness browser on the Print Room's head, two dropdowns
  dressed `appearance: none`: each read 30.375 px tall with 16px set from the start and 28.375
  with 16px set on one first laid out at 13.76px (27.375 and 25.375 the other way); one load of
  another world read 25.375 and 28.375 with the size set from the start; and the road dropdown
  kept the 183.391 px of its first layout after the page rewrote its widest option to a longer
  one, until a full-page capture re-measured it at 298.391 (cause unverified;
  `handbook/plans/400/433/433-pr2-r1-plan.md`). So a probe stages a select's dress in a style
  sheet the document adopts when it is created, as `applyRunnerLayout` in
  `e2e/support/runner-layout.ts` stages the runner's, never in a style injected into a page
  already laid out; a select's height is read on more than one load before it is quoted; and a
  reading of a select whose words the page rewrites after load says whether anything
  re-measured it.
- **Fail a frame's document through `Fetch.failRequest`; a blocked-URL list does not stop it.** With
  `Network.setBlockedURLs` set, a page's frames still requested their documents (measured
  2026-10-08: ten Documents requested), while failing the request through `Fetch.failRequest` on a
  second CDP socket did stop them (three requested, one blocked). A probe that needs a frame's load
  to fail does it there and counts the Documents requested, never trusting the list.
- **Read a page's failed loads from a second CDP socket; the harness cannot.** The `consoleErrors`
  collector in `e2e/harness.ts` drops every "Failed to load resource" entry and the harness never
  reads `Network.loadingFailed`, so a `file://` page's failed loads reach it as nothing. A second
  websocket on the same page target is a passive tap that receives what the first one drops, and
  changes nothing on the page.
- **A page is kept out of the back/forward cache by evicting it with a channel message, never by an
  `unload` listener.** The browser may refuse an `unload` listener under its permissions policy, log
  the refusal as a console error and cache the page anyway, so a Back meant to rebuild the document
  restores it. The page that must come back rebuilt opens a `BroadcastChannel` with a listener
  before it is left, and the page it went to posts one message on that channel before the Back
  (`armColdBack` and `evictColdBack` in `e2e/support/cold-back.ts`); a check that rides it asserts
  its premise, that the document was re-created, as PB18 and CD38 do. What else was tried, and why
  each fails, is in `handbook/plans/1400/1424/1424-plan.md`.
- **Do not count on `loading="lazy"` deferring a frame loaded from disk.** In headless Brave all
  seven frames of a generated page were in the frame tree five seconds after load, the deepest about
  592000 px down the page (measured 2026-10-08, cause unverified, and another browser may differ),
  so a probe that assumes the frames below the fold have not loaded is measuring a different page.
- **A run deletes its own browser profile only if it is allowed to finish.** Each local run mints a
  throwaway profile under `tmpdir()` (`mkdtemp` in `e2e/harness.ts`) and `cleanup()` removes
  it with `rmSync` rather than the promise `rm`, which is not a style choice: `cleanup()` is
  synchronous, so the profile is gone when it returns however the process ends after it, where an
  unawaited promise `rm` is cut off by an exit. An ad-hoc script driving the harness ends the same
  way the runner does: `cleanup()`, then `process.exitCode` set and the script returned, never
  `process.exit`, which drops what is still queued for a slow reader of its output
  (`vellum/no-process-exit` in `scripts/lint/entry-guard.ts` refuses it in the lint's TypeScript roots, which `design/` is not); async
  teardown added to one is awaited before it returns. A killed run leaves its profile and often its
  browser, and that debt is not paid by a failure: it starves the machine, and the symptom is a lane
  that STALLS rather than fails, its log going quiet with the process alive and no red check to read.
  CI never sees this, since the runner is thrown away each time, so it accrues locally across a long
  session. Gate 2 item 11 carries the typing-moment half, the two commands that count the strays
  before a quiet run is reported as still running, and the Never list refuses `pkill` on a run you
  intend to repeat. Sweep what earlier runs left with
  `find /var/folders/*/*/T -maxdepth 1 -name 'vellum-e2e-*' -type d -mmin +30 -print0 | xargs -0 rm -rf`,
  whose age filter is what keeps it from deleting the profile of the run you are watching.
- **The harness ASKS for a window far taller than a screen**, `--window-size=1280,2400` in
  `e2e/harness.ts`. What it lays out at is a different question, for the reason the width
  bullet above gives, and no CHECK in this repo asserts the answer: the nearest instrument is the
  `innerHeight` carried in `LEGEND_ROOM` in `e2e/suites/broadside.ts`, which is captured and
  printed on failure but never asserted. `e2e/suites/reading-room.ts` does reason from
  the requested figure in a comment at its own override, which is a suite explaining its choice and
  not a measurement of the effective height. So the height is stated here as the REQUEST and no
  effective figure is claimed. What the suites do establish is the consequence: a page that would
  need scrolling on a laptop can sit whole inside that window, and then a check whose fixture IS the
  scroll never reaches its own fixture, because the late section it meant to bring up to the reading
  line was on screen the whole time, so it passes having exercised nothing. A suite that depends on
  scrolling sizes its OWN viewport with `Emulation.setDeviceMetricsOverride`, at whatever its
  fixture needs and with the reason at the line; `e2e/suites/reading-room.ts` does,
  at the size its fixture needs, which is why the rule is size
  your own fixture and not any one figure. It is the raw call rather than `setMobileViewport`
  because that wrapper sets `mobile: true`, which changes layout semantics as well as size. **This
  is not the case clause 14 governs**: there the runner rescues the VIEWPORT because its reset after
  a suite that did not run whole decides what the NEXT suite inherits, while here a suite sizes its
  own fixture inside its own run, and leaving that to the runner is what loses the fixture.

### Where the Mac and the CI runner disagree

Each case below is one that a record in the repo says comes out differently on a Mac and on the CI
runner, with the home that holds it: the rule where one exists and otherwise the record, which also
carries the reading that showed it. Nothing here restates a home. A difference found later joins
this list, in the change that records it, as one more line; a behaviour recorded on one side only,
with nothing said of the other, joins the last paragraph instead.

**The CI runner** is GitHub's `ubuntu-latest`, which every job in `.github/workflows/ci.yml` and
`.github/workflows/proof-runner.yml` runs on, under the Node release its `node-version:` names, and
whose e2e lanes drive the image's own Google Chrome (`VELLUM_BROWSER` in both files). Neither the
image nor its Chrome is pinned, so both move when GitHub updates the image. A CI job's log says what
it ran on: its "Set up job" step names the image and its version and links that image's Readme,
which lists its Chrome, and in the e2e lanes of `.github/workflows/ci.yml` the step
"Runner shape and dist/ hash" prints the runner's cores and memory. **A run on a Mac** drives the
first browser `findBrowser` in `src/cli/raster.ts` finds, Brave before Google Chrome, unless
`VELLUM_BROWSER` names another.

- **Layout: a chart room's furniture sits a few pixels off on the runner, and every number read off
  the room's fit moves with it.** Home: `handbook/specs/check-placement.md`, The browser lanes and a
  plate read, for how a check takes such a number; the bullet above opening
  "CI's browser lays a chart room's furniture out", whose causes, the "№" drawn from another face
  and a row holding a `select` dressed `appearance: none` laid out shorter, are the PR #1042 entry
  in `.claude/skills/vellum-footguns/references/scars.md`; the two PR #1042 rows in
  `handbook/errata/site.md` are the "№" and the Press row seat it moves, and the PR #1054 row there
  is a folio `select`'s height on each side. Each e2e run's `fingerprint: ` line
  (`environmentFingerprint` in `e2e/support/fingerprint.ts`) reads the title's width, the face that
  drew its "№" and a folio `select`'s height in the fallback faces, on the side it ran on.
- **Paint: a read taken off paint differs**: a thin line's darkest pixel paints lighter on the
  runner, and a die's bare contrast reads lower there. Home: the bullet above opening
  "A visual claim in a suite is carried by a control taken in the same run";
  `grounds` in `e2e/suites/stage/stage.ts`, which reads computed ink against the painted ground for
  that reason; NS1's rows of 2026-10-06 in
  `.claude/skills/vellum-footguns/references/flake-record.md`; and, in `handbook/errata/guards.md`,
  the PR #777 row on `EA4`'s witnesses and the PR #307 row on screenshot goldens.
- **Masks: the soft edge a CSS mask paints over the Ribbon's plate reads about a tenth wider on the
  runner**, on a plate laid out the same size on both, where a plain element's mask ramp reads the
  same on both. Home: `BAND_FLOOR` in `e2e/suites/ribbon/ink.ts`, a floor neither side's reading
  comes near, and the readings in `handbook/plans/1200/1229/1229-r1-plan.md`.
- **Gestures: CI's browser neither zooms the page under a synthesized pinch nor scrolls a chart
  room under a synthesized touch scroll**, where the Mac's does both. Home: the bullet above
  opening "CI's browser does not move the page", and `vellum-footguns` Gate 2 item 14.
- **Taps: CI's headless Chrome delivers a CDP tap as browser-adjusted mouse events alone**, with no
  touch or pointer event, so near an element's edge the tap lands on its neighbour, where the Mac's
  browser also sends the `pointerdown` that says where the finger came down. Home: `p30Tablet` in
  `e2e/suites/cards/hold-tablet.ts`, and the PR #770 row in `handbook/errata/guards.md`.
- **Media queries: with no pointing device, CI's browser reports `hover: none` together with
  `pointer: none`**, so a bare `(hover: none)` matches there and not on a Mac. Home:
  `handbook/specs/cascade-traps.md`, the bullet opening "An affordance gate is".
- **Speed: the runner is slower**, so a wait sized on a Mac runs out there. Home: clause 10 and
  `vellum-footguns` Gate 2 item 8 for a budget, with a dated factor at `REDRAFT_TRIES` in
  `e2e/suites/zoom/kit.ts`; clause 15 never counts it as explaining a wait or a budget that ran out.
- **Transitions: under reduced motion a style change's transition is held at its start value
  longer on the runner**, through two of a wait's polls there where on a Mac it has ended by the
  next one, so a wait that takes two equal reads of the style for rest passes on a Mac and fails
  on CI. Home: the bullet above opening "A sleep past an animation's nominal duration", and the
  readings in `handbook/plans/400/432/432-r2-plan.md`.
- **Layouts and glides: on the runner a room's layout after a window change, and a camera's glide,
  can stand still through two of a wait's polls, where on a Mac the next poll finds them moved.**
  Home: the bullet above opening "A room's own layout lands after a window's change".
- **Settles: a wait that takes a frame between its two equal reads hands over inside the Explorer's
  250 ms camera settle on a Mac, about 120 ms before it ends, and after it on the runner**, so the
  Primer check's read of `window.__vellumCameraSettling` is proven on a fast machine only: without
  it four of its steps lose their camera on a Mac every run and keep it on the runner (proof run
  42781038629), and frames withheld 300 ms apart reproduce the runner's side. Home: clause 8's
  sentence on `window.__vellumCameraSettling`, the line at `EXPLORER_REST` in
  `e2e/support/primer-rooms.ts`, and the readings in `handbook/plans/1200/1250/1250-r3-plan.md`.
- **Strays: a killed local run leaves its browser and profile behind, and they accrue across a
  session until a lane stalls**, while the runner is thrown away after each job. Home: the bullet
  above opening "A run deletes its own browser profile", and `vellum-footguns` Gate 2 item 11.
- **Floats: trigonometry is not correctly rounded, so a rendered SVG's coordinates differ between
  macOS and Linux and between Node versions**, and a byte comparison passes on a Mac and fails on
  CI. Home: `handbook/specs/rulebook.md`, the bullet opening "NEVER byte-compare SVGs", with
  `vellum-footguns` Gate 6 item 5 at the moment of typing; and a bound fitted to a Mac's runs alone
  flakes on CI (`CLAUDE.md`, Process, the bullet opening "A bound is derived").
- **File names: a name or a pattern can find a file on a Mac that it does not find on CI.** macOS
  folds case and Linux does not, so a path whose case is wrong resolves on a Mac and fails on CI; a
  file git does not track, such as a draft or a module a rename left in the build-output folder, is
  on the Mac's disk and not in CI's fresh checkout; and Node's test runner matches a wildcard
  segment of its pattern without regard to case on macOS and not on Linux. Home: the comments at
  `COLLECTED` and `inTestDir` in `test/repo/test-collection.test.ts`, the misses at the head of
  `test/repo/prose-paths.test.ts`, the PR #630 row in `handbook/errata/guards.md`, the Issue #562
  entry in `.claude/skills/vellum-footguns/references/scars.md`, and, for the build-output folder,
  the bullet opening "Clean before regenerate" in `handbook/specs/site-architecture.md`.
- **Skips: one unit test runs on a Mac and skips under CI**: `rasterizeSvg produces a real PNG` in
  `test/cli/raster.test.ts`, so CI never runs `rasterizeSvg` in `src/cli/raster.ts`, the command
  line's rasteriser. The Print Room's PNG checks run the page's own, `rasterizeSvg` in
  `src/site/shared/rasterize.ts`, on both. Home: the test.

Hidden from both: macOS draws overlay scrollbars and the harness launches with `--hide-scrollbars`
(`e2e/harness.ts`) on both sides, so no check, local or on CI, sees a classic, space-taking
scrollbar (the PR #795 scrollbar row in `handbook/errata/guards.md`). Recorded on one side only,
with nothing said of the other: a child that drains a large `input` wedges `spawnSync` on darwin
(`vellum-footguns` Gate 1 item 10, and `BOUND_MS` in `test/repo/footgun-deployed-run.test.ts`); on
macOS `tmpdir()` sits under /var, a symlink to /private/var (`withRepo` in
`test-support/sandbox-repo.ts`); a real CDP Escape key wedged headless Brave (`RESET` in
`e2e/suites/cards/hold.ts`); headless Brave loaded every frame of a page opened from disk,
`loading="lazy"` or not (the bullet above opening "Do not count on"); and a cold browser on
GitHub's runners can take long to bind its debug port (the bullet above opening
"A launch retry is a retry only").
