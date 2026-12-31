# Plate read of Issue #1616, second sitting

Read at `5956fb85`. 21 stills, each re-shot from its page: all 21 identical to the delivered still, dot for dot.

## Look at first

- `stills/q6-arm-b-reprint-title.png`, `stills/q6-arm-b-reprint-key.png`: question 6, arm B. The town shows only because it is printed a second time on top of the panel.
- `stills/lost-name-chart45.png`, `stills/lost-name-chart16.png`: names today's map carries and the painted sheet does not.
- `stills/chart119-naimnaa-with-and-without-name.png`: the worst name on a mark.
- `stills/diff-half-colour-deep-x6.png`: full against half colour, the difference times six.

## Verdicts

| Still | Verdict |
|---|---|
| see-01 names | WRONG: "No name is lost by it" is false |
| 01a marks, map | Sound. The first sitting's control is laid by an older name rule and lacks The Waters of Lalo |
| 01b marks, close | Sound |
| 01c all marks | Sound |
| 01d Explorer size | Sound. The two "Sharp, deepest" parts are 1.5 still dots to a screen dot, so not dot for dot |
| 02 names on today's maps | MISLEADING: arm B drops names today's map carries, and does not say so |
| 03a today's maps | Sound, but A and B also wear the moving names of question 2, unsaid |
| 03b close up | Sound |
| 04a wait, map | Sound. The rough painting borrows the fine one's mountains, unsaid on the page |
| 04b wait, close | Sound |
| 05a arrival A, B | WRONG: flat stand-in colours carry no red tag except on one frame |
| 05b arrival C | Sound |
| 06a panels | WRONG: arm B is not what its title says |
| 06b panels, key | WRONG: the same |
| 07 depths | Sound |
| 08 castles | Sound |
| 09 trees | Sound |
| 10 fineness | Sound |
| 11 pressing | Sound |
| 12 half colour | Sound |
| 13 margin | Sound as drawn. Silent that the pale margin line reads 4.2 to 1 on a plain screen |

## Method and limits

- `data/phone.json`, `probe/phone.ts`: 390 by 844 at 3 dots, then the re-shoot at 1170.
- `probe/names.ts`, `data/names-120*.jsonl`: every word inside the map group, today's `renderMap` against the painted sheet's own SVG, charts 1 to 120, key on. `probe/verify.ts` greps each lost name out of both SVGs (`data/lost-names.txt`).
- `probe/panels.ts`: windows round every settlement at five depths, charts 1 to 24 (2,931). It places panels with the round's own `seatPanels` and counts overlap with the round's own mark boxes. Not windows between settlements, and no chart past 24.
- `probe/marks.ts`, `marks-read.mjs`: each sheet shot with and without its marks; a dot counts where the two reach 1.5 to 1.
- `probe/letters.ts`: the first read's measure. `data/letters` reads 1 to 2 units out from the letter, which lies inside the firm edge; `data/letters-far` reads 3 to 4 units out (2 dots at 806).
- Timings: Node on this Mac, five fresh runs, load about 3. A phone: UNVERIFIABLE.
- Run again, not independently tested: the designer's pairs probe, `checks.ts`, whole-sequence runs.
- Not checked: that each half-colour crop is where halving changes most; the share of close-ups on which a panel moves (32 in 100); the designer's light-parts figures (1.3 and 1.7), which I measured another way.
- Probes ran from `.claude/worktrees/design-1616/out/plates2/` (import paths are relative to there).

See `still-judge/summary.md`.

---

# Second read, 2026-12-31 (after the designer's fix round)

Same sha, `5956fb85`. 22 stills, each re-shot from its page: all 22 identical to the delivered still. Everything below is under `reread/`. Probes ran from `.claude/worktrees/design-1616/out/plates3/`, on a copy of the round's code whose output folder was redirected.

## Look at first

- `reread/stills/veiled-four.png`: four names that today's map shows clear and the painted key covers entirely (today, panels standing, panels moved).
- `reread/stills/overprint-chuanpec-today-standing-moved.png`: a realm name printed over a town's name, with panels moved or not.
- `reread/stills/overprint-taibaneikawa-today-standing-moved.png`, `reread/stills/overprint-tzanic-today-standing-moved.png`: two smaller cases.

## Verdicts

20 of 22 fit to rule from as they stand. `see-01` and `06c` each carry one count that is too kind.

| Still | Verdict |
|---|---|
| see-01 names | WRONG in one paragraph. Whole-map table holds. Close up, at least 9 names are wholly gone with panels standing, not 5; with panels moved, Chuanpec is drawn but cannot be read |
| 01a marks, map | Sound. "Both are harder to pick out than the first sitting's" is not so of the mill or the reeds |
| 01b marks, close | Sound, unchanged |
| 01c all marks | Sound, unchanged |
| 01d Explorer size | Sound. The village figures (4 and 6) hold only with panels moved, which the page does not say; with them standing the faintest is 0 |
| 02 names on today's maps | Sound now |
| 03a, 03b | Sound, only the new line |
| 04a, 04b | Sound, only the new line |
| 05a arrival | Sound now: every frame with flat colour is tagged |
| 05b arrival | Sound |
| 06a panels | Sound now: nothing is printed over the thinned panel |
| 06b panels, key | Sound now |
| 06c Kro | Picture sound. WRONG: "On 1,121 close-ups 5 go the same way, and 10 more are at least partly covered": at least 9 go the same way. The control has beasts and arms on |
| 07 to 12 | Sound, only the new line |
| 13 margin | Sound now |

## Ruling 6, my count beside the designer's

My counter reads every word off the sheet as the browser draws it, against the shipped renderer's keyed sheet. A name is lost when it is not drawn, or half or more of its letters lie under a panel while today's shows it.

| | Mine | Designer's |
|---|---|---|
| 120 whole maps, panels moved off | 0 | 0 |
| 120 whole maps, no key | 0 | 0 |
| 120 whole maps, panels standing | 1 (Kro, chart 46) | 1 |
| 1,121 close-ups, panels moved off | 0 by this test; 1 unreadable under a realm name (Chuanpec, chart 20 depth 1) | 0 |
| 1,121 close-ups, panels standing, wholly gone | 9 (5 not drawn, 4 wholly under the key) | 5 |

At a half-or-more threshold my figure is 16. That one depends on the threshold, and on my scale-bar box, which takes in its soft shadow. A further list, names with any letter point under a panel where today's is clear, has 21 for me and 10 for the designer; mine counts realm names, its counter cannot (it matches `realm` in lower case against upper-cased names) and its box differs.

The designer's close-up counter (`sweeps/close-words.ts`) counts a name as present when it is in the drawing, even under a panel; its whole-map counter does not. Its own `veiled` list names Soskin, Len, Gweiglade and Naxa, the four wholly hidden.

- Beasts: the account holds. Keyed, today's sheet prints the same short names on charts 32, 42, 52, 81, 98 and 104, and no beast on 90. Vlidod on 117 is longer with panels moved. Charts 72 and 115 now print in full.
- The four names lost at first read are printed. The Loralelae Downs (16) and The Svo Reka (33) at today's spot; River Matlua (45) 10 to 20 sheet units off; The Demargya Fangs (100) 14 units off with a key, on today's unkeyed spot without. The Vlidkrun Balka (33) is 64 units from today's spot, clear.
- Names over names, whole maps: painted 1, today 4. Close-ups with panels moved: 3 pairs that today's does not print over one another (above).
- Edge cuts: close-ups, painted 4 and today 4 at my threshold (the designer counts repeats at a finer one, 4 and 10). Whole maps also cut three realm names (charts 35 and 117), as today's does; the designer's counter leaves realm names out. The Tliapi Tepetl (31), which the designer counts as cut today, reads uncut on mine (0 of its sample points outside the frame); The Smoking Altar of Tziato (77) reads 19 in 100 outside.
- One close-up outside every page (chart 21 depth 5) has its moved scale bar on the compass.
- Names on a mark, painted, panels moved: 52 at 15 parts in 100 of the letters; the designer's 71 uses a finer threshold on a different box. None on charts 34, 47, 61. On today's maps in the new pictures the designer's 69, 481 and 480 are its figures alone: my counter found no marks on those sheets.
- Today's maps (ask-02): moving names lose 0 and gain 178; names that stay lose 39 on 32 charts and gain 36. As the page says.
- Panels: places half hidden, standing 9 on 7 whole maps (designer 9 on 7) and 432 on 334 close-ups (designer: 333 sheets); moved 0 (the most a moved panel grazes a mark is 24 parts in 100). Elaelas 62.

## Disputes

- Reeds: the designer is right. Shot with and without in the browser at 806: painterly 13.5, inked 18.0, first 10.4. A 1,612 shot shrunk by ImageMagick gives 13.4, 17.8, 10.6, so the resize filter is not the cause. My 18 for painterly was read off the unpressed paint without the lines and names over it.
- The invisible village: both are right. With panels standing, Tengkebalik (and Duugbalik, and Nairza on 61) show 0 dots because the key covers them; none is lost to the land. With panels moved, faintest painterly on 34, 47, 61 is 5, 6, 6 and inked 7, 8, 8 (designer 4, 7, 5 and 8, 6, 7).
- Through a thinned panel: Gor 20 in 100 (page 23), Tatgan 3 (3), Nairza 9 (6, on a handful of dots), Duugbalik 0 (0). No `layer-over-panels` remains.

## What changed since the first read

Only four thinned-panel sheets changed among sheets already shown (34-close-through, 34-through, 42-deepest-through, 61-through). `01b` and `01c` are identical row for row. All 42 pictures that moved down by a whole number of dots are identical; differences show only in pictures that moved by a fraction of a dot, so they are resampling. Beyond the "drawn with my answers" line, words also changed on `01a`, `01d`, `02`, `04a` (the sentence on borrowed mountains), `05a`, `06a`, `06b`, `13` and see-01.

## The "drawn with my answers" lines

Every line is true of the sheets on its page (marks, panel place, zoom pace and castles read from `data/charts/*.json`, name rule from `mock/charts.ts`; 04b's frames looked at). What no line says: pages other than see-01, 04b and 06 wear the panels where they stand, which hides Toatarautani on 01b, 01c and 09 and Nairza on 04a's small chart 61, as the designer's notes record. The 06c control has arms and beasts on; 46-home and 46-move redraw identically from the round's code.

## Phone, 22 pages

390 wide, scroll width 390, nothing over the column, no 4xx, no console errors, faces IM Fell English SC and EB Garamond. Tallest 7,648 dots (01d). Smallest page words 13 to 19 px. Words inside small whole-map pictures are about 1 px, as before.

## Not checked

- UNVERIFIABLE by an independent method: "moves on 23 of 1,121" (06c). The designer's own counter rerun gives 23, and 2 of 120. By a reader's test (today prints the name clear, the painted sheet hides the picture half or more) I get 49 close-ups, likely because today's thin panels can cover a dot and leave its name clear.
- 06a's "5 lines of the panels' own words" holds: re-measured on the new sheet at 1500, 5 under 4.5 to 1 (9 at 806).
- The close-up sweep of every settlement window (2,931) was not repeated.
- Still judge: not owed, nothing under the engine's drawing paths changed.
