# Issue #1351: an independent reading of the ruled nav mock

Read from the round's `ruled` pages (the exact ruled pair, four rows under Rooms, no stand-in), with the control `today` served by the round's `serve.ts` on port 8351. Sites as built from `95fd7216`. 1024x768, 1280x800 and 640x768; chart 42 where a room takes a chart. My own probes, real mouse presses and real keys.

`ruled` was served by the harness's own static server from `out/1351/.sites/ruled`, because `serve.ts` does not list it.

## Findings, ranked

1. **Mock. A name that is open and has the keyboard is crowded by its own ring.** The ink ring sits at offset 0 on a box as tight as the word: the first letter and the drawn arrow touch it at both ends (the underline under "Rooms" starts at x 155, the box's own left edge), and the ring paints over the 0.2em cream margin the open press otherwise has. Contrast is fine (ink on cream 9.4 to 9.6); it is the fit. `focus-rings-4x.png`.
2. **Mock. The lit name's underline fuses with its ring.** The underline is painted on row y 103; the ring starts at y 103.8. A shut, focused "Rooms" in the Print Room reads as a box with a thick broken floor. New, since the current room's name is not focusable today.
3. **Mock. "Today" got no press pad.** The four names that open are hit over 24px of height (46 to 74 wide); "Today" beside them is hit over 14px (38x14). The mismatch is the mock's. The tight figure itself is the live site's, the same in `today`: Today's box centre is at y 94.8 and the trail's "Vellum" at y 119.4, 24.6px apart, 0.6px more than the 24px rule needs.
4. **Alex's eye. Shut, the top line says which menu you are in, not which room.** The lit cream against the unlit is 1.17 to 1, so a 1px underline (42px under "Rooms") is the whole cue. It is clear of the trail's ink (row 103 against 114) and visible at full size, but it is quieter than the trail's longer underline just below. The room itself is told by the trail and the corner title, and by "you are here" once opened. `shut-every-room-1024.png`.
5. **Mock. The arrow reads at 1:1, but sits halfway to the next dot.** It is 7x5px, 19 changed pixels, 10 of them at 3:1 or better, best 7.8 to 8.2. A chevron, not mud. It stands 4px from its name and 4px from the dot after it, while that dot stands 6px from the next name. `stills/marks/names-enlarged-6x.png`.
6. **Build. The Explorer menu leaves half words beside it.** It covers 7% of the trail's "Vellum" and 66% of "learn this room", so the other ends peek out at its left edge, in every room. Rooms cuts the trail's room name the same way.
7. **Live site, fixed by the ruled pair.** In `today`, "Glossary" lies on the Writing Room's slip frame by 30.81x6.09 and on Today's by 30.81x0.69, and comes within 8.91px of the Portfolio's.
8. **The opening veil, not the nav's (live site, inferred).** On a first visit to home the veil covers the whole top for about 5s and a press on a name lands on the veil (seen on `ruled` at 1024; not pressed on `today`). Later visits have none. `shut.json`'s home-1024 rows (both directions) and `open.json`'s home-1024-Explorer were read under it; the boxes are unaffected, and the home stills and that menu were re-read after it lifted. With motion reduced, a fresh profile opened Rooms at 3s, which is why a camera run with reduced motion never meets it.

## The questions

**1. Menus shut.** No name, trail link or press overlaps a room corner, slip or panel in any of the eight rooms at 1024, 1280 or 640. On home the head stands on the full-bleed chart, as it is meant to. No sideways scroll at 1024 or 1280. At 640 every head piece is at its 1024 place (largest shift 0) and the page overhangs by exactly 384.

**2. Menus open.** Every row of all four menus, in all eight rooms, at both widths, was inside its sheet and the window, and hit at its centre and four inset corners (the small map's rooms at the centre, with corners allowed anywhere on the map). The one first miss, home at 1024 Explorer, was the veil (finding 8); re-read after it lifted, all rows hit. Grid sampling with pointer events forced on found nothing painting over any sheet (0 points). No menu lies on a word or control of a corner.

What each covers:

| menu | box (left, top, right, bottom) | chart at 1024 | chart at 1280 |
|---|---|---|---|
| Explorer | 60, 110, 272 to 313, 251 | 6.1 to 11.7% | 4.5 to 5.1% |
| Rooms | 140, 110, 351 to 366, 251 | 5.9 to 11.8% | 3.9 to 7.0% |
| Help | 272, 110, 483 to 514, 219 | 2.8 to 7.4% | 2.1 to 4.4% |
| Atelier | 26, 110, 570, 509 | 67.7 to 99.9% | 46.4 to 59.7% |

Today's small map (box 26, 186, 570, 585) covers 80.5 to 99.2% at 1024 and 56 to 69.3% at 1280. The ruled one laps the Explorer's slip by 34px and the Ribbon's corner by 51x59px over no word. On home at both widths it covers 98% of the Notice to Mariners, as today's does. At 640 every menu stays inside the window and adds no scroll.

**3. Contrast and rings.** Every ink at rest, hover, focus and open passes 4.5. Lowest by kind: menus shut 5.15 ("Atelier", home at 1024); a name under the pointer 6.00, a row under the pointer 10.44; a resting name while a menu is open or a row is hovered 5.09 ("Explorer", home at 1024); focused 5.93; open name 9.4; menu rows 9.94. Over the zoomed chart 6.67. A script reading of 1.0 to 1.02 on the focused open name is an artifact of its sampling box touching the ring; read inset by a pixel it is 9.49 and 9.64.
Every ring is visible, the open name's included: names at rest 9.3 to 10.2 median against what lies under them (6.1 to 6.4 over home's chart), rows 10.44, open name ink ring against cream 9.5 or better. On the small map's rooms the ring is the live site's own and I judged it by eye only (`focus-rings-4x.png`).

**4. At a glance.** Findings 4 and 5. Open: the pressed name turns to a solid cream tab with its arrow turned over, unmistakable at full size (`open-print-and-explorer-1024.png`).

**5. Mouse and keyboard.** (`measure/hands.txt`)
- A resting mouse opens nothing. The menu opens on release, not on button down.
- A second press shuts. One at a time held over all 12 ordered pairs.
- Escape shuts and returns focus to the name, in all four.
- A press on bare ground shuts, focus to the page body. A press on the seed box shuts and focuses the box.
- Enter and Space open and leave focus on the name; Tab walks the rows; Tab past the last row shuts and lands on the next name (Help lands on the trail's "Vellum"). Shift+Tab off a name shuts. Arrow keys do nothing, with no scroll.
- The small map is 13 Tab stops.
- With the Explorer's drawer open, Escape shuts the menu and leaves the drawer.
- A wheel over the open Explorer menu, at a point (150, 225) where the menu lies over the chart, does not zoom and leaves the menu open; the same point with the menu shut zooms. A wheel on bare chart zooms and shuts the menu (the mock-only listener; the build's).
- Back after choosing a row arrives shut.

**6. Against the designer's figures.**
Agreed: names end 326.83 (today 661.81); clear 271.58 Print, 191.58 Ribbon, 367.58 Portfolio, 402.48 Today, 408.97 Explorer, 450.42 Writing (today 25.61, 25.61, 32.59, 67.50, 73.98, 115.44); 0.6px spare; rows 32px; map lap 34px and 51x59; map foot 509; no row cut; no corner word covered; no sideways scroll; menu cover ranges within a point; 5.25 for "Explorer" on home with motion reduced.
Differ:
- The lowest contrast is not 5.25. "Atelier" on home with the menus shut reads 5.15 (not among the states the designer read), and with motion on "Explorer" reads 5.09. Both pass.
- The designer's wheel check ("a wheel turned over the open menu does not zoom the chart under it") was turned at the sheet's centre, (166, 180), which does not zoom with the menu shut either: it is above the chart, so the check could not fail. The claim itself holds at (150, 225).
- The small map at 1280 covers at most 59.7% in the rooms I read, against 63% (I did not read every room he did).

## Not read
Scripts off, touch, a zoomed chart's thin line under a finger, the Primer and its arrivals, the Prospect, Reading Room, Gallery, Glossary and Specimen.

## Console and network
No 4xx in either direction. `ruled` logged "Transition was aborted because of invalid state" twice, as a press on a row changed the page; no other errors. The designer's logs show the same note on `today`; I did not press through a change of page there.

## Still judge (advisory)
Not owed. `git merge-base HEAD origin/main` printed `95fd7216c6c90ad3b94ab5fdacc2eb95fe5f6d9b` and `git diff --stat` from it over the engine paths printed nothing.

## Files
- `shut-every-room-1024.png`, `open-print-and-explorer-1024.png`, `focus-rings-4x.png`
- `stills/` (`shut-*`, `open-*`, `focus/`, `marks/`)
- `measure/`: `shut.json`, `open.json`, `ink.json`, `ring-marks-targets.json`, `hands.txt`, and the probe scripts as run

No delivery page was made: `npm run delivery` rebuilds `out/index.html` by walking every delivery folder, including ones this reading was told not to open.
