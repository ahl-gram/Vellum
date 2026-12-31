# Plate read of Issue #1616, second round, first sitting

Read at `5956fb85`, the main checkout served as the root. Nothing was written outside `out/1616-plates/`. The full report went back to whoever dispatched this read; the tables behind it are here.

## Look at first

- `stills/phone/ask-*-first-screen.png` and `-whole.png`: the eleven decision pages on a 390 by 844 phone at 3 dots per CSS pixel.
- `stills/full/*.1500.png` and `*.806.png`: sheets at full size and at the Explorer's size on a plain screen.
- `stills/crops/`: the lowest-reading names at 1:1 and five times, the compass N, the panel over Gor.
- `stills/marks-strip-806.png`, `-1500`, `-1612`: the marks in device dots, enlarged without smoothing. Rows: painted world (capital, seat, town, village, ruin), painted deepest close-up (town, hamlet, mill, farmstead), antique world, antique deepest, the painted key (capital, seat, town, village, hamlet, ruin, farmstead, mill).

## Tables

- `data/names.txt`: faint names per sheet at 1500, 1612 and 806 (round-one mask / each letter once / letter as drawn) and the lowest name.
- `data/panel-words.txt`: the words on panels, key and margin.
- `data/letters-on-marks.txt`, `data/panels.txt`: letters on town marks, and marks under a panel.
- `data/marks.txt`: mark sizes, capital and seat with their flags; the key rows are cut from `42-bright-key.svg` and `42-deepest-bright-key.svg`. The last column of its pairs table (share of pixels that differ) reads high for every pair and is no verdict.
- `data/themes.txt`: paint under a theme. Read the last two blocks (the key against the field, then one table over every land cell). The first block gates on pixels already on a swatch, so its `aside` row is circular.
- `data/ask-check.txt`, `data/no-ring.txt`: the ask pages counts and pixel comparison, and every name left uncounted.
- `data/crops.txt`, `data/captions.txt`, `data/pages.json`: what each page shows, says and lays out.
- `rerun/names.log`: the designer's own sweep over charts 1 to 120 run again from a copy of its code; identical to `out/1616/data/names.txt`. Reproduced, not independently tested.

## Method

`probe/letters.ts` is round one's measure (`design/the-painted-chart/plate-read/probe/`) with its arithmetic unchanged. On round one's four sheets it gives back all twelve published counts. Two masks were added beside round one's: each letter drawn once, and the letter as drawn (with any stroke of its own ink). The ring at full size, 1 to 2 units, lies inside the firm edge's 1.9 units outside the letter, so a passing count there is the letter read against its own edge.

On today's antique the mask is not black (the parchment grain shows through it), so a few names and key labels get no ring and are not counted (`data/no-ring.txt`: among them Ditlaikhot and Lutyei on chart 34, Nyr on 47, Gor on the 34 close-up). Antique counts may be one or two low on those sheets. No painted sheet has one.

## Still judge

See `still-judge/summary.md`: not owed, nothing sent.
