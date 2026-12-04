# Plan: Issue #771, the place card's actions wear one face, the type case says which presses wear Display, and the three controls outside it are fixed

**Planned at**: `origin/main` 2c6a9db789d61abbe88df4d88b5ae988177c77bf; Issue #771 read with 4 comments shown, 0 withheld (2026-10-20 path re-baseline; 2026-12-04 standing ruling "No new issues: fold fixes in or write errata rows", comment 7402989630; 2026-12-04 rulings on D1 to D3, comment 7410978557; 2026-12-04 rulings on D4 and C12, comment 7411766117).

**Rulings**: https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7410978557 (Alex, 2026-12-04): D1 a, all four road presses take the display face; D2 b, the type rule follows the site; D3 b, the three controls outside the rule are fixed in this change, after a second sitting with stills of each. https://github.com/ahl-gram/Vellum/issues/771#issuecomment-7411766117 (Alex, 2026-12-04): D4 a, all three fixes built as the second sitting shows them, the road page's head taking its second line sooner on windows 1240 to 1299 wide; C12 accepted, `src/styles/print-room/index.css` left unsplit at 498 lines.

**Open decisions**: none.

One pull request. Branch `fix/771-card-actions-one-face`.

## What recon and the dry runs found

- The card carries THREE actions, not the two the issue names: "View the prospect" (`.pc-prospect`, a link), "Take the road" (`.pc-ribbon`, a link, added by Issue #428 / PR #1193 on 2026-11-02, after the ruling) and "Lay the prospect on the table" (`.pc-lay`, a button), built by `cardActs` in `src/site/shared/living-chart/place-overlay-card.ts`. The two links share one rule in `src/styles/shared/living-chart.css` that sets no `font-family`, so both inherit EB Garamond; the press sets `font-family: var(--font-display)`.
- Size and spacing already match: all three resolve to 13.12px, letter spacing 0.3936px (0.82rem, 0.03em), weight 400, no `text-transform`, `font-variant-caps: normal` (`out/771-dry-run/771-probe-card.log`, 156 place readings per arm). The only difference is the face.
- Only the Explorer gives the card its actions (`prospectHref`, `ribbonHref`, `layProspect` are passed by `src/site/explorer/app.ts` alone; the Reading Room's card carries none: 0 `.pc-*` elements in its DOM, sweep log state `reading-room`).
- The body's other paths are re-baselined by recon: `public/atelier.css` is `src/styles/shared/atelier.css`, `public/explorer/chart-drawer.css` is `src/styles/explorer/chart-drawer.css` (the display-face tab is `.chart-drawer-tab`), `public/reading-frame.css` is `src/styles/shared/reading-frame.css`. The start gate has cleared (PR #770 merged 2026-10-04; Issue #762 closed 2026-10-06).
- The issue's "Pin the resolved styles of both" predates Alex's Issue #1273 ruling (2026-11-09) in `handbook/specs/check-placement.md` (The browser lanes and a plate read): a claim of dress alone is not written as a browser check; `vellum-plate-reader` measures it. See Calls made, C1.
- The Print Room's two dropdowns compute `font-family: "IM Fell English"` and `font-style: normal`: `src/styles/shared/house.css` gives a `select` `font-family: inherit` and not its style, and `src/styles/shared/fonts.css` declares only the italic face of IM Fell English, so they draw the flourish's italic glyphs.
- The CI runner's layout staged locally (`RUNNER_SELECTS` in `e2e/support/runner-layout.ts`) carries `.legend-head select` at 25.375px, measured on the dropdowns' present dress (settle-doctrine, the environment section: "a change to a staged piece's own dress leaves its staged value behind"). On the Mac harness browser the dropdowns read 30.375px tall in both arms, on two loads each (`out/771-dry-run/771-fix-today-printroom.log`, `out/771-dry-run/771-fix-fix-printroom.log`), so no change to the constant is planned and the CI run is read against it (C13).

Every reading below was taken in the planner's tree at 2c6a9db7 with the harness's `start` (`e2e/harness.ts`). The dispatcher copies `out/771-dry-run/` to the main checkout's `out/771-dry-run/`.

- The first dry run, on the site `npm run build` made with the first spike (`out/771-dry-run/771-build.log`), probe `out/771-dry-run/771-probe.ts`:
  - `node out/771-dry-run/771-probe.ts sweep > out/771-dry-run/771-probe-sweep.log`: every control on every page, summarised in `out/771-dry-run/771-sweep-summary.txt`.
  - `node out/771-dry-run/771-probe.ts card 42,7,1003 > out/771-dry-run/771-probe-card.log`: the card's actions, every place on seeds 42, 7 and 1003, at 1280x800 and 1024x768, today and with the two links staged in the display face.
  - `node out/771-dry-run/771-probe.ts rows 42,7,1003 > out/771-dry-run/771-probe-rows.log`: the journal's and the itinerary's road presses, same seeds and widths, today and staged.
- The first sitting: `vellum-plate-reader` over that spike, delivered in `out/771/`.
- The second dry run, for D3 b, on two builds served as they are, so each arm's dress is laid out from the first load (settle-doctrine, the bullet opening "A `select` restyled after its first layout"): `out/771-dry-run/dist-today`, built from 2c6a9db7 with no spike (`out/771-dry-run/771-build-today.log`), and `out/771-dry-run/dist-fix`, built with the three fixes of this plan's **Files** written into `src/styles/explorer/portfolio/index.css` and `src/styles/print-room/index.css` (`out/771-dry-run/771-build-fix.log`). Probe `out/771-dry-run/771-fix-probe.ts`, run from `out/771-dry-run/` as `node 771-fix-probe.ts <today|fix> <portfolio|printroom|refit|stage> > 771-fix-<arm>-<part>.log 2> 771-fix-<arm>-<part>.err`.
- The second sitting: `vellum-plate-reader` over those two builds, delivered in `out/771-fix/`.
- With every stylesheet change this plan makes written into the tree at once (the card, the two row roads and the three fixes), `npx eslint --flag unstable_native_nodejs_ts_config --max-warnings 0` over the five sheets printed nothing (`out/771-dry-run/771-d1-lint.log`, `out/771-dry-run/771-fix-lint.log`), `npx prettier --check` passed them, and `npm test` passed 4454 of 4454 (`out/771-dry-run/771-unit.log`).

## The sweep: every control and the face it wears today

Read as computed style in the built site (fields and presses in every room at 1280x800; the Explorer at rest, with a card shown, with a prospect laid and the Drawer open, and with the Primer's hand; the Print Room before and after binding; home with a station's card open; the chart of the atelier open). Three presses were read while hidden, their computed face being the cascade's either way: the Seed of the Day's "Draft dispatch" and "Share your find" (shown only after a find), the desk notice's "Continue anyway" (shown only on a page a phone shrinks) and the Primer's "Turn the page to ..." (a two-line road).

**Display today, presses with words**

| piece | where | selector |
|---|---|---|
| the room folio's one primary press: Draw, Draw it, Read, Pull a proof, Engrave, Turn about, At rest | Explorer, home, Reading Room, Print Room, Prospect, Ribbon, Specimen Book | `.folio-controls .primary` (`src/styles/shared/atelier.css`), home's `#seed-form .primary` |
| the tabs: a slip's bookmark, the Drawer's tab, the chart of the atelier's press | every room | `.slip-tab`, `.chart-drawer-tab`, `summary.atelier-press` |
| the presses that switch what the sheet shows: from the rise, from above, in plan; Play; 1x, 2x, 4x | Prospect, Reading Room | `#pp-view button`, `.rf-play`, `.rf-pace button` |
| the lay presses | Explorer card, Prospect page | `.pc-lay`, `.pp-lay` |
| the Primer's presses: Try it, Skip this step, Wipe the slate; the hand's note: Back to The Primer, Back a step, Next step | Primer, every room the hand stands in | `.primer a` (Try it), `.walk-skip`, `.wipe`, `.primer-slip-back`, `.primer-slip-prev`, `.primer-slip-next` |
| home's station card: Enter the room | home | `.lf-card-enter` |

**Garamond today, presses with words**

| piece | where | selector | dress |
|---|---|---|---|
| View the prospect, Take the road | Explorer card | `.pc-prospect`, `.pc-ribbon` | gold, 0.82rem |
| Take this road | Reading Room journal | `.rf-log-strip li.prologue .cr-road` | gold, 0.82rem |
| prospect (spoken as "See <town> in The Prospect") | Ribbon itinerary | `.itinerary .row-prospect` | gold, 0.74rem |
| Bind the atlas, Print | Print Room slip | `#pr-bind`, `#pr-print` | dark primary |
| Download, Hide | Print Room slip | `#pr-download`, `#pr-hide` | cream standard |
| Found | Writing Room slip, its form | `#wr-form button.primary` | dark primary |
| Empty the pill | Specimen Book slip | `#sb-report` | dark primary |
| Draft dispatch, Share your find | Seed of the Day slip | `#dispatch`, `#share` | cream standard |
| Continue anyway | the desk notice, every page | `.dn-go` | cream standard |
| the engraving (SVG) | Portfolio slip, each row | `.row-download` | no ground, an underlined line, Garamond with `font-variant-caps: small-caps` |

**Fields**: every field, select and text area wears Garamond (`input.control`, `#seed`, `#place`, `#pp-year`, `#band`, `#style`, `#theme`, `#type`, `#pr-style`, `#rb-from`, `#rb-to`, `#sb-state`, `#wr-line`), save two in the Print Room's legend row head, "What the presses pull" (`#pr-pressing`) and "Pressed as" (`#pr-format`), which inherit IM Fell English and draw its italic. Field labels wear Garamond on the Broadside and the flourish on the Ribbon ("setting out from", "bound for") and the Prospect ("viewed in the year").

**Presses that keep a face of their own, under any line**

- A press whose only face is a glyph: the Glass's presses (Garamond; the hold and the chart-in-hand presses on the plain serif stack, as the manicule rule in The case says), the dice, a slip's fold mark, the Drawer's take-off mark on each sheet's row (`.cuttings .off`, a × whose words are only its spoken label), home's card close mark, the Primer note's set-aside mark.
- A press in two lines (The voice): every legend row road (`.legend-btn`, the verb line in the flourish and the place line in Display), home's legend presses and its map stations, the Primer's "Turn the page to ...", and the Print Room's poster presses, whose figure line ("1500 px") is Garamond in small capitals (`.legend-btn .verb.dim` in `src/styles/print-room/index.css`).
- An entry in a list a reader picks from: the Print Room's contents (`.thumb`, `.turn`), the Ribbon's itinerary rows (`.lean`), a Portfolio row's title (`.row-title`), an index's find mark (`.index .terms a.hit`).

**After this change** every press and field stands where the ruled type case puts it: the card's three actions, the journal's and the itinerary's road presses and the Portfolio row's download press in Display; the Print Room's two dropdowns in Garamond upright; every other row of the tables above as it is.

## Specs

The implementer reads these first, on top of what `CLAUDE.md`'s table owes:

- `handbook/specs/ui-design.md`: The case (the type case and the Fell traps: no bold cut, pin the weight; the small caps are the face's own; diacritics avoided), The voice (a road out of a room is two lines; a road out of a row or a card is one line), the bullet opening "A control a reader types into, a field or a select, does not go below a 16px font", Colour, contrast and legibility (the 4.5:1 floor), The room and its furniture (the kit is lifted at second use).
- `handbook/specs/cascade-traps.md`: the arms of a selector list rank independently; the house sheets dress every button and select (`src/styles/shared/house.css` linked before every page sheet, its `font-family: inherit` on `button` and `select`).
- `handbook/specs/explorer-doctrine.md`: The engine boundary and the host contract (engine dressing is edited in `src/styles/shared/living-chart.css`, never in a host's sheet).
- `handbook/specs/check-placement.md`: The browser lanes and a plate read (a claim of dress alone is measured by `vellum-plate-reader`, not written as a check); The unit suite (a unit test does not read a stylesheet's text).
- `handbook/specs/settle-doctrine.md`: The environment (the harness serves the BUILT site, so build before each suite run; the runner's layout staged by `VELLUM_E2E_RUNNER_LAYOUT=1`; a select restyled after its first layout).
- `handbook/specs/conventions.md`: How a spec is written (prescriptive, no provenance, `Issue #N`, backticked paths resolve).
- `handbook/errata/README.md`: the shape of a row.

## The design

1. **The card's three actions wear one dress, written once.** In `src/styles/shared/living-chart.css` the shared declarations of the two links' rule and the press's rule move into one rule whose selector lists all three classes, and that rule sets the display face and pins weight 400. The links keep a rule of their own for what only a link carries (inline-block, its baseline pin, no underline, the tip's transition); the press keeps its own for `text-align: left`. Every declaration stays at specificity (0,1,0), as today, so nothing else in the cascade moves.
2. **The two row roads the voice names beside the card's road take the display face too** (D1 a): the journal's "Take this road" (`.rf-log-strip li.prologue .cr-road` in `src/styles/shared/reading-frame.css`) and the itinerary's "prospect" (`.itinerary .row-prospect` in `src/styles/ribbon/index.css`), each in its own rule, weight pinned at 400.
3. **The Portfolio row's download press takes the display face** (D3 b): `.contents .row .row-download` in `src/styles/explorer/portfolio/index.css` sets `font-family: var(--font-display)` and `font-weight: 400` in place of `font-variant-caps: small-caps`, since the display face's small capitals are its own (C10). Its size, tracking, ink, underline and bare ground stay.
4. **The Print Room's two dropdowns take Garamond upright** (D3 b): `.legend-head select` in `src/styles/print-room/index.css` sets `font-family: var(--font-body, ...)` and `font-style: normal` (C11). Their 16px size stays, at the floor the type case sets for a field in the legend row's head. Garamond upright sets them 6.45 and 11.00 px wider, so the road page's head takes its second line about 20 px of window sooner, which D4 a accepts.
5. **The type case in `handbook/specs/ui-design.md` draws the line the site draws** (D2 b): every field, select and text area with the words in it, and a plain button, cream or dark, in a slip or the desk notice that is none of Display's named kinds, wear Garamond; every other press whose face is words wears Display, but for three kinds of press that keep the faces they have (C14). Wording under Rosters and doctrine.
6. **A sibling defect found and not caused**: the gold one-line road press is written as three copies of one dress, `.pc-prospect, .pc-ribbon` in `src/styles/shared/living-chart.css`, `.rf-log-strip li.prologue .cr-road` in `src/styles/shared/reading-frame.css` and `.itinerary .row-prospect` in `src/styles/ribbon/index.css`, never lifted into the kit as "The kit is lifted at second use" asks. It is an errata row (the standing ruling, comment 7402989630: no new issues), not folded, since lifting it moves markup in three rooms and is a design change of its own (C7).

**Rejected**

- Adding `font-family` to the links' rule alone: it leaves two copies of the card's dress side by side, which is how the faces parted in the first place, and no check may pin the match (C1), so the structure has to hold it.
- One selector `.pc-acts > *` for the shared dress: it would dress whatever a later change puts in the row, wanted or not, and hides which pieces wear it; the three classes are listed by name.
- Lifting the gold road press into a kit class now: see design point 6.
- Giving the Portfolio row's download press the gold road press's box: the rulings move its face, and its rule records the bare underlined line as chosen; a box is a design change no ruling asked for (C10).
- Setting the dropdowns' face on `.legend-head` in `src/styles/shared/atelier.css`: the head's own words ("pressed as") keep the flourish, so only the dropdowns change, in the page sheet that already dresses them (C11).
- A browser check, a unit test or a lint rule for the faces: see C1.

## Files

- **`src/styles/shared/living-chart.css`** (edit; 343 lines today, 340 after, as the dry run's staged copy counted). Replace the block from the comment line `/* The card's roads out, to the prospect page and to the Ribbon; pointer-events restored because the card box is pointer-events: none. */` through the `.pc-lay { ... }` rule's closing brace (the hover rule and the press's comment between them stay word for word) with:

  ```css
  /* The card's actions; pointer-events restored because the card box is pointer-events: none. */
  .pc-prospect,
  .pc-ribbon,
  .pc-lay {
    padding: 0.16rem 0.55rem;
    pointer-events: auto;
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 0.82rem;
    letter-spacing: 0.03em;
    color: var(--ink-dark);
    background: var(--control-gold);
    border: 1px solid var(--line-tan);
    border-radius: 4px;
  }
  .pc-prospect,
  .pc-ribbon {
    display: inline-block;
    vertical-align: top;
    margin-top: 0;
    text-decoration: none;
    transition:
      transform 160ms ease,
      border-color 160ms ease;
  }
  .pc-prospect:hover,
  .pc-prospect:focus-visible,
  .pc-ribbon:hover,
  .pc-ribbon:focus-visible {
    border-color: var(--ink-brown);
    transform: translateY(var(--raise)) rotate(-0.6deg);
  }
  /* The filing press acts on the sheet and goes nowhere, so it wears the button dress (motion.css's lift), not the navigation tip's rotate. */
  .pc-lay {
    text-align: left;
  }
  ```

  The rules after it (`#place-card .pc-lay:hover, ...`, `#place-card .pc-lay.dim:hover, ...`, `.pc-lay.dim`) are untouched. The hover rule's selector text must stay exactly `.pc-prospect:hover, .pc-prospect:focus-visible, .pc-ribbon:hover, .pc-ribbon:focus-visible`, which `TIPPING_LINKS` in `scripts/lint/sheet-motion.ts` quotes.
- **`src/styles/shared/reading-frame.css`** (edit; 283 lines, 285 after). In the rule `.rf-log-strip li.prologue .cr-road`, directly after `font-style: normal;`, add `font-family: var(--font-display, "Iowan Old Style", "Palatino", Georgia, serif);` and `font-weight: 400;`. No other line changes; the hover rule `.rf-log-strip li.prologue .cr-road:is(:hover, :focus-visible)` that `TIPPING_LINKS` quotes is untouched.
- **`src/styles/ribbon/index.css`** (edit; 185 lines, 186 after). In the rule `.itinerary .row-prospect`, change `font-family: var(--font-body, "Iowan Old Style", "Palatino", Georgia, serif);` to `font-family: var(--font-display, "Iowan Old Style", "Palatino", Georgia, serif);` and add `font-weight: 400;` directly after it.
- **`src/styles/explorer/portfolio/index.css`** (edit; 252 lines, 253 after). In the rule `.contents .row .row-download`, replace the line `font-variant-caps: small-caps;` with the two lines `font-family: var(--font-display);` and `font-weight: 400;`, in that place, between `box-shadow: none;` and `letter-spacing: 0.06em;`. The comment above the rule and its `:hover`/`:focus-visible` and `:disabled` rules are untouched.
- **`src/styles/print-room/index.css`** (edit; 496 lines, 498 after, not split: C12, accepted by Alex). In the rule `.legend-head select`, directly after `cursor: pointer;`, add `font-family: var(--font-body, "Iowan Old Style", "Palatino", Georgia, serif);` and `font-style: normal;`. No other line changes.
- **`handbook/specs/ui-design.md`** (edit): the type case, wording under Rosters and doctrine.
- **`handbook/errata/site.md`** (edit): one row appended at the end of `## Open`, text under Rosters and doctrine.
- **`handbook/plans/700/771/771-plan.md`** (create): this plan, copied unchanged from the scratchpad.

No TypeScript, test, e2e or script file changes; `RUNNER_SELECTS` in `e2e/support/runner-layout.ts` and its pin in `test/e2e/runner-layout.test.ts` stay as they are (C13).

## Tests

**No test is written** (C1). The claim is dress alone (which face, size, tracking and weight seven presses and two dropdowns resolve to), so `handbook/specs/check-placement.md` gives it to `vellum-plate-reader`, measured at step 11 and checked by eye; a unit test may not read the sheet's text; and no lint rule can tell from syntax which element is a press. The guard prover is therefore not owed. No browser check is added or made longer, so no ledger line and no readings are owed.

What the existing checks hold that the change could disturb, each read off the run rather than a stored number, so each should stay green:

- the links' centre pressed in `e2e/suites/cards/hold.ts`; each action's hit and reachability in `CARD` in `e2e/suites/chart-drawer/reads.ts`; `ribbonWidth` and `prospectWidth` above 0 in `e2e/suites/prospect/way-in.ts`; the action row's presence in `e2e/suites/zoom/inset-cards.ts`; the card's height to its box (`P19` in `e2e/suites/cards/cap.ts`), whose row height the dry run reads unchanged;
- the Primer's rings and words round the card's actions, walked by `primer-explorer`, `primer-prospect` and `primer-ribbon` from `src/site/shared/primer/explorer-sheet.ts`, `src/site/shared/primer/prospect.ts` and `src/site/shared/primer/ribbon.ts`; the journal road's press in `e2e/suites/room-voyage-route/road-press.ts` and the `primer-reading-room` walk (`src/site/shared/primer/reading-room.ts`); the itinerary road in the `primer-ribbon` walk;
- the Portfolio's enabled downloads counted in `CD32` (`e2e/suites/chart-drawer/prospect.ts`) and the `primer-portfolio` walk;
- the Print Room: `PR37` (the legend row clear of the folio's lines, `e2e/suites/print-room/proof.ts`), `PR50` (at 1240x800 the road page's head on two lines and the climate page's on one, each leaving the sheet 14px above the row, `e2e/suites/print-room/road.ts`), `PR40` (the staged runner layout reaches the dropdowns, sentinel values only), and the `primer-print-room` walk's words in `#pr-format` and `#pr-pressing` (`src/site/shared/primer/print-room.ts`);
- the stage: `EA2`, `EA3` and `EL1` in `e2e/suites/stage/desk.ts`, which read whether the Print Room's sheet floors and its Press rises at each window.

A red in any of them is a stop condition.

Measured consequences the plate reader's step 11 read must confirm:

- Card (`out/771-dry-run/771-probe-card.log`, `out/771/notes.md`): every action one line on all 78 places per arm per width (seeds 42, 7, 1003, longest name Drergkryahold on 1003), the actions row's height unchanged on all 156 place pairs, no card scrolls; on Laukuwelua (seed 42) "View the prospect" goes from 116.58 to 127.06 px and "Take the road" from 92.36 to 104.27 px, the widest action, "Lay the prospect on the table", 198.58 px, leaving 31.4 px to the card's content edge.
- Journal road (`out/771-dry-run/771-probe-rows.log`, `out/771/notes.md`): one line on every row (16 or 17 per seed, seeds 42, 7 and 1003, both widths), the widest going from 153.69 to 173.09 px, and no day cell or prose line gains a line; on seed 42's first row 95.09 to 107.20 px, row height 121.89 in both arms. The strip's rows summed grow by 0.48 to 0.70 px in five of the six seed and width readings; on seed 1003 at 1024x768 they read 35.24 px lower in the display arm, each row lower by an amount that grows with its place in the strip (0.23 px on the first, 5.65 px on the last), with every row's line counts the same in both arms. A wider one-line press cannot shorten a row, so that reading is the strip's own state differing between the two reads, not the face; the step 11 read takes that case twice in each arm.
- Itinerary road: one line on every row, 58.19 to 62.81 px, row height 32.81 both arms, flush to the row's right edge in both.
- Portfolio download press (`out/771-dry-run/771-fix-*-portfolio.log`; three rows, a survey and two prospects, at 1280x800 and 1024x768, two loads each): 12.16px, tracking 0.7296px, weight 400 in both arms; IM Fell English SC with `font-variant-caps: normal` against EB Garamond with `small-caps`; 120.36 to 119.22 px wide, 16 to 15 px tall, one line, 58.03 px left to the row's edge; each row the same height or up to 1.0 px shorter (76.156, 76.156, 75.156 to 75.859, 75.156, 74.156); no title or band line wraps; no page scrolls sideways.
- Print Room dropdowns (`out/771-dry-run/771-fix-*-printroom.log`, `771-fix-*-refit.log`, `771-fix-*-stage.log`): 16px, weight 400, 30.375 px tall in both arms on two loads each; "What the presses pull" 114.97 to 121.42 px wide on "A poster plate" and 183.38 to 192.25 px on "The road from the capital", "Pressed as" 205.39 to 216.39 px; the head one line, 30.375 px, at 1280x800 and 1024x768 in both arms, the Press row 152.906 px tall and the sheet 14 px above it in both. At PR50's 1240x800 on the bound atlas, in both arms on two loads each: the road page's head two lines (68.75 px), the climate page's one (30.375 px), each clear 14; the climate page's one-line head has 52.83 px to spare (70.28 today). Through the stage suite's windows (1280x800, 1280x720, 1024x768, 1024x600, 960x800, 901x800, 1024x474) on `/print-room/` and `/print-room/#seed=20261006`, every reading's floored and risen state and sheet size is the same in both arms.
- The road page's head (`out/771-dry-run/771-fix-*-roadwidths.log`, `771-fix-*-roadwidths-unbound.log`, two loads each; `out/771-fix/notes.md`): its words need 449.13 px on one line today and 469.00 px fixed. On the bound atlas's road page it takes one line from 1280 wide up today (by a fraction of a pixel at 1280) and from 1300 up fixed (0.0 px to spare at 1300, 20.0 at 1320); at 1280 the fixed head takes two lines, 68.75 px, and the sheet stands 494.89 x 345.5 against 549.88 x 383.88. With the road chosen on an unbound sheet the head takes one line from 1240 up today (8.9 px to spare) and from 1280 up fixed (29.0 px to spare); at 1240 the fixed head takes two lines and the sheet stands 494.89 x 345.5 against 549.88 x 383.88. Every reading keeps the sheet 14 px above the row, and below 1240 the head takes two lines in both arms.
- Contrast: no colour declaration changes, so every control keeps the contrast it has; the card's actions read 8.72:1 in every arm (`out/771/notes.md`), the Portfolio's press 5.62:1 in both arms, and the dropdowns 12.22:1 today and 12.16:1 fixed, their translucent fill composited over the room's ground (`out/771-fix/notes.md`).

## Order of commits

1. `#771 The place card's three actions wear the display face from one rule`: `handbook/plans/700/771/771-plan.md` and `src/styles/shared/living-chart.css`. Push at once (workflow step 9). There is no failing test to lead with (C1).
2. `#771 The journal's and the itinerary's road presses wear the display face`: `src/styles/shared/reading-frame.css`, `src/styles/ribbon/index.css`.
3. `#771 The Portfolio's download press wears Display and the Print Room's dropdowns Garamond`: `src/styles/explorer/portfolio/index.css`, `src/styles/print-room/index.css`.
4. `#771 The type case says which presses wear Display and which wear Garamond`: `handbook/specs/ui-design.md`.
5. After `gh pr create` prints the number: `#771 An errata row for the gold road press written three times`: `handbook/errata/site.md`, the row carrying `PR #<that number>` and the day's date. Push before dispatching the cold skeptic.

## Rosters and doctrine

**The type case, `handbook/specs/ui-design.md`, The case.** Replace the three role bullets (from `- **Display: IM Fell English SC.**` through `- **Body: EB Garamond.** Prose, controls, tables, everything that is read at length.`) with:

```
- **Display: IM Fell English SC.** The wordmark, room names, section heads, the nav, the footer,
  and every press whose face is words but the plain buttons the Body line names: a room's primary
  press, a tab, a press that switches what the sheet shows, the actions a card, a row or the
  Primer's note offers, and the presses that walk the Primer's steps, wherever each stands.
- **Flourish: IM Fell English italic.** Taglines, intros, captions, asides. The voice that speaks
  around the work rather than in it.
- **Body: EB Garamond.** Prose, tables, everything that is read at length, every control a reader
  types into or picks from, a field, a select or a text area, with the words in it, and a plain
  button, cream or dark, in a slip or the desk notice, that is none of the kinds the Display line
  names.

**Three kinds of press keep the faces they have.** A press whose only face is a glyph keeps the face
its glyph needs (below, for a manicule or an ornament). A press in two lines, a road out of a room or
a press in its dress, keeps the two faces its lines wear (The voice). An entry in a list a reader
picks from, a contents line, an itinerary row or a sheet's title, is the list's own text and wears
the list's face.
```

**The errata row, `handbook/errata/site.md`, `## Open`, appended** as one physical line, `<P>` this pull request's number and `<D>` the day it is written:

```
- PR #<P> (<D>, medium): the gold one-line road press is written three times, `.pc-prospect, .pc-ribbon` in `src/styles/shared/living-chart.css`, `.rf-log-strip li.prologue .cr-road` in `src/styles/shared/reading-frame.css` and `.itinerary .row-prospect` in `src/styles/ribbon/index.css`, and was never lifted into the kit as "The kit is lifted at second use" in `handbook/specs/ui-design.md` asks; Issue #771 set the face in each copy. Searched: errata and open issues for "row-prospect", "cr-road" and "second use": none.
```

**Other rosters**: `TIPPING_LINKS` and `INLINE_BLOCKS_OUTSIDE_MARKER_LISTS` in `scripts/lint/sheet-motion.ts` key on selector text the design leaves unchanged; the sheet owners guard (`test/repo/sheet-owners.test.ts`) lets a page sheet dress `.legend-head select`, and passed with the spike in place; no stylesheet is added, so no page or bundle roster moves. `RUNNER_SELECTS` stays (C13). The voice section and the 16px bullet in `handbook/specs/ui-design.md` name no face for these controls and stay as they are.

**Lanes beside this one**: this plan edits `src/styles/shared/living-chart.css`, `src/styles/shared/reading-frame.css`, `src/styles/ribbon/index.css`, `src/styles/explorer/portfolio/index.css`, `src/styles/print-room/index.css`, `handbook/specs/ui-design.md` (The case, the three role bullets only) and `handbook/errata/site.md` (one row appended at the end of `## Open`). It edits neither `src/site/explorer/chart-drawer.ts` nor `src/site/explorer/portfolio/how-plate.ts` (Issue #1296), nor the place list, `src/world/outline-place-names.json`, `design/kit/outlines/state.json` or `test/site/place-match.test.ts` (Issue #1142). The one file a sibling lane may also append to is `handbook/errata/site.md`; two appended rows meet only at the end of `## Open`, and the later to merge brings itself current with `git merge origin/main`.

## Evidence

- `npm run check`, `npm run lint`, `npm run format:check` (`npm run format` writes the CSS layout Prettier wants), `npm test` then `npm run astro:generate`.
- `npm run build`, then one at a time, each alone and never the full lanes: `VELLUM_E2E_SUITES=cards npm run test:e2e`, `VELLUM_E2E_SUITES=chart-drawer npm run test:e2e`, `VELLUM_E2E_SUITES=prospect npm run test:e2e`, `VELLUM_E2E_SUITES=zoom npm run test:e2e`, `VELLUM_E2E_SUITES=primer-explorer npm run test:e2e`, `VELLUM_E2E_SUITES=primer-prospect npm run test:e2e`, `VELLUM_E2E_SUITES=primer-ribbon npm run test:e2e`, `VELLUM_E2E_SUITES=room-voyage-route npm run test:e2e`, `VELLUM_E2E_SUITES=primer-reading-room npm run test:e2e`, `VELLUM_E2E_SUITES=ribbon npm run test:e2e`, `VELLUM_E2E_SUITES=reading-room npm run test:e2e`, `VELLUM_E2E_SUITES=primer-portfolio npm run test:e2e`, `VELLUM_E2E_SUITES=hunt,print-room npm run test:e2e` (the print-room suite needs the hunt before it, `NEEDS_PREDECESSOR` in `e2e/support/suites.ts`), `VELLUM_E2E_SUITES=primer-print-room npm run test:e2e`, `VELLUM_E2E_SUITES=stage npm run test:e2e`. Quote the print-room run's PR37 detail (its `legend` `t` and `b`): the Mac's Press row, predicted 152.90625 px.
- After the push, from the pull request's CI run: the print-room lane's PR37 detail, the runner's Press row predicted 147.90625 px as CI run 41782115623 read it before this change (the dated line at `RUNNER_SELECTS`' `.legend-head select` entry), which says the runner's dropdowns kept their 25.375 px (C13).
- The sweep again on the branch's build: copy `out/771-dry-run/771-probe.ts` from the main checkout into the branch tree's `out/771-dry-run/`, then `node out/771-dry-run/771-probe.ts sweep > out/771-dry-run/771-probe-sweep.log` and `node out/771-dry-run/771-probe.ts card 42,7,1003 > out/771-dry-run/771-probe-card.log`; the face table (every press with words and every field, with its face) goes into a pull request comment with the probe's command, as workflow step 10 owes for a table that lives only in `out/`. It must show `.pc-prospect`, `.pc-ribbon`, `.pc-lay`, `.cr-road`, `.row-prospect` and `.row-download` as IM Fell English SC, `#pr-pressing` and `#pr-format` as EB Garamond with `font-style: normal`, and every other press and field exactly as this plan's sweep tables list it.
- `vellum-plate-reader` is owed at step 11 (a presentation change ruled from stills): the card on seeds 42, 7 and 1003 at 1280x800 and 1024x768 (the card is a fixed 16rem wide, and `src/styles/shared/living-chart.css` holds no width query), every action's resolved face, size, tracking, weight, `text-transform` and `font-variant-caps`, line counts, the actions row's and the card's height, contrast; the journal and the itinerary the same way, the journal on seed 1003 at 1024x768 read twice in each arm; the Portfolio's rows and the Print Room's head as the second sitting read them (`out/771-fix/notes.md`), at the same windows and states, its dropdowns read on two loads, and the road page's head on the bound atlas at 1280x800 and 1320x800 and with the road chosen unbound at 1240x800 and 1280x800, its lines and the sheet's box against this plan's numbers. Its record goes in the pull request as a comment before the body claims it.

## Calls made

- **C1. No new test of any kind; the plate reader measures the faces.** Rule: `handbook/specs/check-placement.md`, The browser lanes and a plate read ("A claim of dress alone ... is not written as a browser check", Alex, 2026-11-09, Issue #1273), and The unit suite (a unit test does not read a stylesheet's text). This overrides the issue body's "Pin the resolved styles of both" (written 2026-10-04, before that ruling) and leaves the change with no failing test first, which the workspace rule otherwise asks for. The three fixes D3 b adds are dress alone too, so the call covers them.
- **C2. One rule carries the card's three actions' shared dress, face and weight included.** Rule: the issue asks the actions match "in size and spacing, not only in face", and with no check allowed to pin that (C1), a single declaration is what keeps them matched; `vellum-footguns` Gate 3 item 2 (fix by restructuring, so the next member inherits the default).
- **C3. Weight pinned at 400 on every press that takes the display face here, the Portfolio's download press included.** Rule: `handbook/specs/ui-design.md`, The case ("Fell has no bold cut ... Pin the weight you mean explicitly"). Today every one already resolves to 400, so nothing moves. The dropdowns take Garamond, which has real 600 and 700 cuts, and already resolve to 400, so no pin is added there.
- **C4. Size and spacing stay as they are**, for the card's actions, the row roads and the three fixed controls. The dropdowns keep 16px, the floor the type case sets for a field in the legend row's head.
- **C5. Field labels are left out of the type case's line.** The site sets them in Garamond (the Broadside) and in the flourish (the Ribbon, the Prospect), the line is between presses and fields, and a label is neither.
- **C6. The Explorer is the only host measured for the card.** Only `src/site/explorer/app.ts` passes the card its actions; the Reading Room's card has none.
- **C7. The gold road press's three copies go to an errata row, not a lift into the kit** (design point 6). Rule: the standing ruling (comment 7402989630: fold in or errata), and a lift is a design change across three rooms. D3 b does not reach it: it is no control outside the type rule but one dress written three times.
- **C8. The Prospect page's own lay press (`.pp-lay`, 0.86rem, 0.05em) is left as it is.** It already wears Display; the issue asks the card's actions to match each other, not the page's press.
- **C9. No control that changes face here shows a place name or an accented letter**, so the Fell trap on diacritics ("Diacritics are avoided outright") does not bite: the card shows "View the prospect", "Take the road" and "Lay the prospect on the table", the journal shows "Take this road" (its "Not reached yet" note is clipped to 1px, `.rf-log-strip .cr-road-note`), the itinerary shows "prospect", the town's name living only in its `aria-label` (`prospectLink` in `src/site/ribbon/seats.ts`), the Portfolio's press shows "the engraving (SVG)", and the dropdowns' options are fixed English (`src/pages/print-room/index.astro` and the road option's words).
- **C10. The Portfolio's download press changes its face alone.** Its `font-variant-caps: small-caps` goes, because the display face's small capitals are its own (`handbook/specs/ui-design.md`, The case: "The small caps are the face's own"), and its 0.76rem size, 0.06em tracking, brown ink, underline and bare ground stay, as the comment at its rule records the bare line as chosen. Rule: D3 b fixes what sits outside the type rule, and the type rule names the face.
- **C11. The dropdowns take Garamond with `font-style: normal`, in `.legend-head select`.** The house gives a select `font-family: inherit` and not its style, and IM Fell English declares only its italic, so the family alone would leave the style to chance; the head's own words ("pressed as") keep the flourish. Rule: D2 b (a dropdown wears the book letter).
- **C12. `src/styles/print-room/index.css` is not split, though it stands at 498 lines after the change.** The 400-line limit is the lint's `max-lines`, which `eslint.config.ts` applies to `TS_ROOTS` alone; stylesheets run longer on main (`src/styles/shared/atelier.css` is 867 lines); and splitting a page sheet adds a stylesheet to the page's rosters (`handbook/specs/site-architecture.md`), a change of its own. Rule: house precedent, Issue #433's revision (`handbook/plans/400/433/433-pr2-r1-plan.md`), which took this same sheet from 480 to 483 lines unsplit; the planner's 400-line bar read as the lint's. Ruled: Alex accepted it, comment 7411766117 ("Accept, don't split. Leave the sheet at 498 lines in this PR, as it was already over.").
- **C13. `RUNNER_SELECTS`' `.legend-head select` stays at 25.375 px, checked on CI rather than re-measured.** The Mac harness browser reads the dropdowns 30.375 px tall in both arms on two loads each, so the face does not move their height there; the runner's height cannot be read locally (UNVERIFIABLE), so the implementer reads it off the pull request's CI run through PR37's Press row, as Issue #433's revision did (`handbook/plans/400/433/433-pr2-r1-plan.md`, commit 9). Rule: `handbook/specs/settle-doctrine.md`, the environment section ("a change to a staged piece's own dress leaves its staged value behind").
- **C14. The type case's wording.** Display is the default for a press whose face is words, and its named kinds hold wherever they stand; Body takes a plain button, cream or dark, in a slip or the desk notice that is none of those kinds. Read word for word against every row of the sweep's two press tables, each press falls where the site sets it after this change: the Prospect's view presses, dark buttons in its slip, are a press that switches what the sheet shows (Display); the Primer note's cream presses and the card's dim lay press are the actions a note or a card offers (Display); the Primer page's cream "Skip this step" and dark "Wipe the slate" walk its steps (Display); the Prospect page's gold lay press is no plain button (Display); the Print Room's four slip buttons, the Writing Room's "Found", the Specimen Book's "Empty the pill", the Seed of the Day's two and the desk notice's "Continue anyway" are plain cream or dark buttons in a slip or the notice and none of Display's kinds (Body); the Portfolio's download press is a row's action (Display, once fixed). The two-line clause names no faces, because the Print Room's poster presses carry their figure line in Garamond small capitals; and the sentence sending a departing press to the errata leaves, since after D3 b none departs. Rule: D2 b (the rule follows the site).
- **C15. The second sitting serves two builds as they are**, not a class toggled on the page, because a dropdown restyled after its first layout measures differently (`handbook/specs/settle-doctrine.md`, the bullet opening "A `select` restyled after its first layout").

## Open decisions

None. D1 to D3 are ruled in comment 7410978557, and D4 in comment 7411766117: all three fixes are built as the second sitting's stills show them (`out/771-fix/`), the road page's head taking its second line below about 1300 wide on the bound atlas and 1260 unbound, about 20 px of window sooner than today.

## Stop conditions

Hand back, with the command and what it printed, when:

- `git diff --stat 2c6a9db789d61abbe88df4d88b5ae988177c77bf origin/main -- src/styles/shared/living-chart.css src/styles/shared/reading-frame.css src/styles/ribbon/index.css src/styles/explorer/portfolio/index.css src/styles/print-room/index.css handbook/specs/ui-design.md` prints a change before the first commit.
- The block to replace in `src/styles/shared/living-chart.css` does not read as quoted above (the links' rule, the hover rule, the press's comment and `.pc-lay`), or `.rf-log-strip li.prologue .cr-road`, `.itinerary .row-prospect`, `.contents .row .row-download` or `.legend-head select` does not carry the declarations named.
- `npm run lint` reds on any rule this plan writes (`vellum/css-tip-goes-somewhere`, `vellum/css-inline-block-bullet`, a citation or comment rule), or `test/repo/sheet-owners.test.ts` reds.
- Any e2e suite named under Evidence reds on a check that reads the card's actions, the journal's road, the itinerary's road, the Portfolio's rows, the Print Room's head or the stage's floors.
- The local print-room run's PR37 reads a Press row other than 152.90625 px at 1280x800, or the pull request's CI run reads one other than 147.90625 px: the runner's dropdown height moved and `RUNNER_SELECTS` is re-measured, a step this plan does not take.
- The branch's sweep shows any press or field other than those this plan changes with a face different from this plan's tables, or any of the changed controls resolving to a face, style, weight, `text-transform` or `font-variant-caps` other than this plan names.
- The step 11 plate read measures any action, road press or download press on two lines, a row that grows a line, the Print Room's head on more lines than this plan's numbers give at a window they name, a card that scrolls where it did not, a page that scrolls sideways, or a contrast under 4.5:1.
- `npm run --silent issue -- 771` shows a comment newer than this plan's recorded count, other than a `Plan archive, not a ruling:` comment.
