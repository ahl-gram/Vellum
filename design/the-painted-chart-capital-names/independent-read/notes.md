# Independent read of `out/1611-capital-names/` (Issue #1611)

Read from the main checkout at `0596f67c`. `git diff --stat 5956fb85 0596f67c -- src` printed nothing (exit 0), so the engine is the designer's engine. Nothing in the delivery was written to; `probe/room.ts` was not run. Still judge: not asked.

## Faults (a claim my measurement contradicts)

1. **`notes.md`: "The inks of C were picked so that no realm's name reads under 4.5."** True on chart 42. On 12 more charts (1, 7, 12, 23, 40, 52, 61, 68, 77, 96, 104, 119) 6 of 44 antique realm names read under 4.5 under C, on charts 7, 12, 23, 61, 96 and 119, the faintest 4.26 (chart 12, The Ketaunu Atolls). Topographic, pen and ink and nautical had none. On antique chart 42 my measure reads 0.04 higher than the designer's, so it is not biased low.
2. **`notes.md`: "Only the lettering of a capital, a castle town and a realm differs from one way to the next. In D the names that lose room move with it."** Under D more than lettering differs: on chart 59 the realm's coat of arms moves with its name (shield top 376 to 428 sheet units), and the painted paint layer is a different image on charts 42 (deep, limned) and 59. No shield moves on chart 42. A, B and C hold the claim.

## Not said, and a ruling could trip on it

- **D moves realm names.** Painted: 60 realm names on 59 of 120 charts, 47 of them by more than 16.5 units, median 35, the most 145.5 (chart 29). Charts 42 (35 right) and 59 (moved below its capital) are among them. The D caption counts "11 other names move". On chart 29 the move makes a new confusing pair: the realm goes from 155 units away to 12.7 units straight under its capital (`stills/29-painted-now-vs-D.png`). Under D, 21 painted pairs are within chart 42's distance, against 24 now.
- **The chart 87 strip on `ask-02` flatters D.** Its caption says "The capital grows; the realm stays." By size that is true (16.5 on all 111). By place it is not on chart 87, pictured right above: the realm moves 15.4 units and the gap goes from 11.3 to 19.2. It is the one antique realm of the 120 charts that moves. On 94 of 111 antique pairs D brings the two names closer (median 0.7 units).
- "60 of 120 capitals are wider than their room now. Under A it is 3." is the serif maps; `data/room.txt` has 17 and 7 on the topographic.
- "chart 59's, the worst" is the nearest of the SAME SIZE pairs. By my boxes charts 68 (11.5) and 87 (12.5) stand nearer than 59 (12.8) on the painted map, each with the smaller realm.
- B takes the topographic's realm names from 6.5 to 4.1. The table says it, the ask page does not.

## What agrees

- Ask sheets at 390 wide, scale 3: `scrollWidth` 390 = `clientWidth` on all four; no broken image, console error or 4xx. A, B, C, D badges and headings each point at their own chart and cuts (`-small`, `-sans`, `-ink`, `-size`), and the control at `-as-ruled`.
- My phone shots are not pixel for pixel the stills on disk, which are shot 1170 wide with CSS zoom: ask-01 has 657,179 pixels over 16 levels (335,842 in whole maps, 208,354 in strips, 112,983 elsewhere), ask-02 494,981, and heights differ by 1 row at most. In the strips every mismatched pixel equals its cut dot one still pixel over, within 1 level (four strips on each ask sheet checked): the same unsmoothed 4:1 picture at a different sub-pixel phase.
- All 9 stills re-shot the designer's way differ by 0 pixels. All 56 cuts they use re-shot from the charts are identical. 20 charts redrawn from `mock/` are byte identical.
- Strips are the cuts at exactly four still dots to one; only the bottom 10 rows of the first strip differ, by 11 levels or less, under the next plate's shadow.
- The four wide sheets' elements reaching past 1732 are images clipped inside an 806 wide crop box; `scrollWidth` is 1732.
- Today's topographic, pen and ink and nautical controls are also the engine's own, byte for byte.
- Controls: painted is byte identical to `out/1616-second/charts/42-move.svg` (the archive under `design/` holds no SVG of it); antique is byte identical to a fresh CLI draw.
- A, B, C: everything but `<text>` is byte identical on every sheet compared, and only capital, seat and realm lettering changes.
- Figures read from the sheets: 19 bold 0.8; 16.5, 700, 4.0, 0.9 in four styles; chart 42 painted both 19 (realm spacing 5.7); A 22 and 16 (close-up 28 and 23, read from my own redraw of the first close-up, which the delivery holds no sheet of) spacing 0.3 and 0.2; C's seven inks; D 21 (close-up 26.5).

## Counts

Re-derived by my own comparison over my own drawings of the 120 charts (`probe-mine/all.ts`, `probe-mine/analyse.ts`, `data/analysis.json`). The painted drawings come from the designer's `mock/`, the only place that style exists, so the painted figures check the sweeps and not the drawing code. The antique control is the engine's own; its arms are `mock/today/`.

| claim | theirs | mine |
|---|---|---|
| name both / one realm | 111 / 9 | 111 / 9 |
| painted larger / same / smaller | 41 / 26 / 44 | 41 / 26 / 44 |
| today smaller | 111 | 111 |
| chart 42 gap painted / today | 26.5 / 36.2 | 26.2 / 35.9 |
| near pairs painted / today | 24 / 30 | 24 / 30 |
| chart 59 painted / 87 today | 13.2 / 11.7 | 12.8 / 11.3 |
| painted names | 5,045 | 5,045 |
| A, B, C lost, gained, moved | none | none (painted, antique, topographic) |
| D painted: quarter larger realm / capital, shrunk | 10 / 101, 57 | 10 / 101, 57 |
| D painted: other names moved, lost, gained | 11 on 8; chart 40; chart 12 | the same |
| D antique and topographic: lost, gained | 3 (68, 96), 2 (40) | the same |

Antique name total: mine is 4,748 (settlement and feature layers), theirs 4,867. I left out the compass, 120 letters on the antique, which covers all but one of the difference; the one is unexplained. D's antique "other names moved" is 4 in their table and 3 in mine, unexplained; neither ask page states it.

Not checked: ink and nautical name counts, the marks count (71 on 53), the touch counts (only the table's sums were read against the sentences, which agree), the room counts, the byte sizes of the plate font, and the plate column of the contrast table. Realm names under B were laid against the other level (not curved) names on painted, antique and topographic: no new overlap. The same check reports D's two antique realm overlaps at 3.9 units, so it can fire.

## Contrast, chart 42, my measure

| realm, faintest of three | now | A | B | C | D |
|---|---|---|---|---|---|
| deep | 11.9 | 11.9 | 10.5 | 8.0 | 11.9 |
| bright | 7.9 | 7.9 | 6.2 | 5.9 | 7.9 |
| limned | 13.9 | 13.9 | 14.2 | 6.9 | 13.5 |
| antique | 3.8 | 3.8 | 5.4 | 4.6 | 3.8 |
| topographic | 6.5 | 6.5 | 4.1 | 6.4 | 6.5 |
| pen and ink | 5.8 | 5.8 | 9.3 | 5.0 | 5.8 |
| nautical | 3.9 | 3.9 | 5.5 | 5.2 | 3.9 |

It agrees with theirs to 0.1 everywhere but the limned row, which is up to 0.5 lower and changes no reading.

## Files

- `stills/29-painted-now-vs-D.png`, `stills/phone-strip-vs-cut.png` (my phone strip above, its cut below)
- `stills/strips-59-87.png` (left, chart 59: now, A, B, C, D; right, chart 87 now and D, chart 42 antique now and D)
- `stills/` also holds my phone shots at scale 3 and the re-shoots (`as-designer-*`)
- `data/analysis.json`, `data/contrast-mine.json`, `data/diff.txt`, `data/sheets.json`
- `probe-mine/` my code; `mock/` a copy of theirs with its output folder pointed here; `charts/` what was redrawn
