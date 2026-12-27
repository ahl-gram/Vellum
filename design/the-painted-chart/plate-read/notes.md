# Independent measurement of the Painted Chart round (Epic #1611)

Cold readings of the mock pages in `out/1611/`, taken at sha `bcded751` (the rooms from the designer's `room-site`, tree at `51485fbe`). Nothing here ships. The figures are in the report this folder was delivered with; this page lists the files.

- `stills/glance-sizes-rows-today-bright-deep-limned-storybook.png`: rows today, bright, deep, limned, storybook; each at 734, 435, 363 and 120 wide.
- `stills/sheet-<chart>-1x1.png` and `stills/sheet-<chart>-explorer806.png`: each sheet at 1:1 and at the width the Explorer shows it in a 1440 by 900 window.
- `stills/1x1-34-sea-name.png`, `stills/1x1-34-southwest.png`, `stills/1x1-42-bright-capital-overlap.png`: the placement faults. `stills/1x1-today-34-close.png` is today's control.
- `stills/zoom-<coast, mountain, name>-<1x, 2x, 4x>-<full, paint>.png`: the softness crops.
- `stills/room-*.png`, `stills/crop-strip-*.png`: the rooms and their controls, and the struck-through strip of room names at 1024.
- `stills/card-*.png`: the preview card built from each sheet by `src/render/og-card.ts`.
- `data/`: the measured rows (`letters.json` at 1:1 and Explorer width, `letters2x.json` at twice size, `rooms.json`).
- `probe/`: the scripts that made them, run from this folder.

No still-judge comparison: it is not owed, since `git diff` on the drawing sources against the base prints nothing.
