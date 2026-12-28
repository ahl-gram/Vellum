# The nav's menus

The design round for Issue #1351: nine names stood at the top of the site, a tenth was due, and the names now open into menus. The round drew the real built pages wearing a changed top line, put three questions and an extra to Alex as lettered pictures, and then drew the answers he gave as one, in every room and every state. The nav's round before it is `design/nav-wayfinding/`.

- **Drawn:** by `vellum-designer` on 2026-12-28, from a tree detached at `95fd7216`. Every picture is a page of the built site at that commit with its head cluster rewritten by `mock/nav-html.ts` and dressed by `mock/menu.css`. Chart 42 is on the desk wherever a room takes a chart.
- **Ruled:** by Alex on 2026-12-28. The four rulings of the sitting are Issue #1351 comment 8164639883. Two more followed the same day, once the ruled direction was drawn whole: comment 8166641456.
- **Drawn again:** the same day, after the sitting. The pair of answers he gave had been drawn as one crop only (the B picture on `sheets/2-where-the-other-three-go.png`). It is whole here, under the name `ruled`. He ruled before those pictures existed.
- **Kept:** the sheets he was shown, today and the ruled direction whole, the directions not taken as the sheets show them, every table, and the code as it ran. What is not kept is below.

Nothing here is edited to match a ruling or a build, as the fidelity rule says (`handbook/specs/conventions.md`).

The notes, the code and the tables name the round's delivery folder in the main checkout, out/1351/, which is gitignored. Read a path under it as the same path under this directory.

## The rulings, as ruled

Each in the words of comment 8164639883. The quoted words inside a row are the options as Alex picked them. **All four are rulings of feel, so they are provisional until Alex has used them, and the build owes a re-review after use.**

| | the question | as ruled | what the comment adds | the picture it was put with |
|---|---|---|---|---|
| 1 | Where the small map of the rooms lives | "A: Under Atelier" | "The press of the chart of the atelier leaves the end of the trail line for the name Atelier on the top line. This changes Issue #671 D2, which Issue #736 ratified, and it takes the press out of the thin line a zoomed chart keeps (Issue #989)." | `sheets/1-where-the-small-map-lives.png` |
| 2 | Where the Prospect, the Wayfarer's Ribbon and the Portfolio go | "B: Under Explorer" | "So Explorer is a name that opens, with the Explorer itself first in its list, and opening the Explorer takes two presses." | `sheets/2-where-the-other-three-go.png` |
| 3 | How a menu opens with a mouse | "A: When you press it" | "By touch and by keyboard it is a press too." | `sheets/3-how-a-menu-opens.png` |
| 4 | Each room's motto beside its name in the menu | "No, names alone" | | `sheets/extra-each-rooms-own-line.png` |

Two more, in the words of comment 8166641456. They are not among the four that comment 8164639883 calls rulings of feel:

| | the question | as ruled | what the comment adds | the picture |
|---|---|---|---|---|
| 5 | Which chart a room opens on when it is picked from the nav | "The chart you had, everywhere" | "Also for the Explorer, Ribbon, Print Room and Reading Room, and from the small map. Changes a written rule and adds a small script." With scripts off, a room still opens on the day's chart. | `sheets/ruled-which-chart.png`, its B |
| 6 | The two squeezes made for the ninth name | "Undo both" | "The dots between the names go back from 0.3em to 0.35em (Issue #1155 comment 6754985610, ruling 1), and the Print Room's buttons go back to one row (Issue #1155 comment 6754142680, ruling 4)." | `stills/shut/print-1024-ruled.png` |

So the top line is, in the words of comment 8164639883:

- **Today**, a page
- **Explorer**, which opens: the Explorer, the Prospect, the Wayfarer's Ribbon, the Portfolio
- **Rooms**, which opens: the Print Room, the Reading Room, the Writing Room, the Gallery
- **Atelier**, which opens the chart of the atelier
- **Help**, which opens: the Primer, Questions & Answers, the Glossary

"This replaces the flat top line (Issue #202, decision 4): a room inside a menu is two presses away, where today it is one."

## What is in the archive

- **`sheets/`**: the pictures made to be read on a phone, as they were delivered. `sheets/ruled.png` is the ruled line and each of its menus on one picture, drawn after the sitting. `sheets/ruled-which-chart.png` is the question the ruled direction opened, which ruling 5 answers. The three question sheets and the extra are in the table above. `sheets/mine-the-room-you-are-in.png` and `sheets/mine-with-scripts-off.png` are two of the round's own calls. `sheets/every-other-state.png` and `sheets/rooms/`, one sheet a room, show today beside three directions, none of them picked whole: they are where the directions not taken can be seen.
- **`stills/`**: whole pages, today (`*-today*`) and the ruled direction (`*-ruled*`). A name says the room, the page's width, the direction and the menu that is open.
  - `stills/shut/`: every room at 1024 by 768 and at 1280 by 800, every menu shut, both.
  - `stills/open/`: the ruled direction with each of its four menus open, in every room at 1024, and at 1280 in the Explorer, the Print Room, the Ribbon and the Writing Room; and today's small map open in the Explorer.
  - `stills/scripts-off/`: every room at 1024 with scripts off, both; and each ruled menu open in the Explorer, the Print Room and the Ribbon.
  - `stills/focus/`: the keyboard on a shut name, on a row, on an open name and on Atelier.
  - `stills/zoomed/`: the Explorer's chart zoomed in, both, and with Explorer, Rooms and Atelier open over it.
  - `stills/primer/`: the Primer at rest, both, and with Help and Explorer open; and `stills/primer/primer-1024-five-no-alias.png`, the Primer without its line "also reached from Questions & Answers", which the round offered and did not pick.
  - `stills/arrival/`: a room as the Primer opens it, with the Primer's note under the trail: the Explorer, the Print Room and the Ribbon.
  - `stills/extra/`: the Explorer's drawer up with a menu open over it; the Prospect as it opens on the day's chart and on chart 42; and Rooms with a stand-in for the coming room.
- **`measure/`**: what was read in the page each still was taken of. `measure/shut-*.json`, `measure/open-*.json` and `measure/states-*.json` hold a row a still, by direction; `measure/ruled-own.json`, `measure/ruled-coming.json` and `measure/today-arrival.json` are the states drawn after the sitting, and `measure/variants.json` the first round's alternatives. `measure/hands-*.txt` is each direction worked with a real mouse, keyboard and finger, `measure/ruled-hands-ruled.txt` and `measure/ruled-hands-today.txt` what only the ruled pair makes new, beside today. `measure/ink.txt` and `measure/ink-ruled.txt` are contrast, `measure/spacing.txt` and `measure/spacing-ruled.txt` the 24px rule for touch, and `measure/off-check-*.txt` the scripts-off pages held against pages with scripts truly disabled. `measure/arrivals.txt` holds the Primer's note, hand and ring against the corner opposite in all 81 of its arrivals, and `measure/style-box.txt` the Print Room's style names against their box.
- **`mock/`**: the code as it ran. `mock/menu.css` and `mock/menu.ts` are the menus; `mock/directions.ts` says what each direction holds, and `mock/nav-html.ts` turns a built page into it.
- **`plate-read/`**: the plate read of the ruled direction, made the same day by `vellum-plate-reader` with probes of its own: `plate-read/notes.md`, its figures and code under `plate-read/measure/`, and four of its pictures. What it found is below.
- **`notes.md`**: the round's notes. The ruling and what drawing it whole showed come first; from "The notes as they stood at the sitting" on, they are what was put to Alex, unchanged.

The names of the directions, in file names and tables:

| name | the answers it stands for | drawn |
|---|---|---|
| `today` | the site at `95fd7216`, nine names | whole |
| `ruled` | 1A with 2B, Rooms with four rows | whole |
| `fiveopens` | 1A with 2B, with a stand-in row for the coming room | one crop at the sitting |
| `five` | 1A with 2A | whole, on the sheets |
| `four` | 1B with 2A | whole, on the sheets |
| `opens` | 1B with 2B | whole, on the sheets |
| `fiveoff`, `fouroff` | 1A with 2C, 1B with 2C | one crop and none; measured in two rooms |

## What is not ruled

Nothing in this list may be built from these stills as if Alex had settled it.

- **How the chart is carried from room to room.** Ruling 5 says that it is, and no page here does it: every link in the mock opens the day's chart, as today's site does (`measure/ruled-hands-today.txt`). Given its number in the address, the Prospect, the Ribbon, the Print Room and the Reading Room all opened on 42.
- **The round's own calls.** Alex was pointed to them and has not ruled on them one by one. In the comment's words, with where each can be seen:
  - "A name that opens is only a press, never a page."
  - "The coming room of Epic Issue #1611 (its Sub 13) sits last under Rooms, and has no row until it ships." `stills/extra/explorer-1024-fiveopens-rooms.png` shows where, with a stand-in for its name.
  - "The menu that holds the room you are in has its name lit while shut. In the open menu that room's row says "you are here"." `stills/shut/ribbon-1024-ruled.png` and `stills/open/ribbon-1024-ruled-explorer.png`; the way not taken is on `sheets/mine-the-room-you-are-in.png`.
  - "`aria-current` keeps today's rule: the trail's last step for a room inside a menu, the name itself for Today."
  - "The trail gains no new step, and the Primer keeps its second way in from Questions & Answers."
  - "With scripts off, the menus still open and shut on a press." `stills/scripts-off/print-1024-ruled-rooms.png`.
- **The menus' dress.** The sizes, the ground, the shadow, the sign after a name and how it turns, the lit press and the way a menu falls open were chosen by the designer. No question was asked about them. They are what the pictures show, so a build keeps to them, and they are looked at again with the rest after use.
- **What becomes of an open menu when a finger drags or pinches the chart.** It stays open while the chart moves under it. The small map does that today.

These are stand-ins:

- **"a room to come"**, on the sheets of the first round and in `stills/extra/explorer-1024-fiveopens-rooms.png`, is a room with no name yet. It is never a link.
- **"by way of the Explorer"**, on the same sheets, is the designer's wording for an arrangement that was not picked.
- The pointer on `sheets/3-how-a-menu-opens.png` is drawn in.
- `data-mark`, `data-alias`, `data-rows` and `data-open` in `mock/menu.css` and `mock/menu.ts` switch the pages to arms that were not taken, or to one the designer did not pick.
- The rules marked "Mock only" in `mock/menu.css` and `mock/menu.ts`: they hold the head home under an open menu, lift the Primer's band with it, and shut a menu on a wheel. The build does those three another way, below.
- The site's visit counter is cut out of every page here, today's too.

## For whoever builds it

Be faithful to:

- **The order of the names and of the rows**, and the rooms' full names in the rows.
- **`mock/menu.css`**, for the dress. A menu hangs 0.5rem under its name with its row text in line with the name; its rows are 2rem tall; its ground, hairline and shadow are the chart of the atelier's own. A name that opens carries a drawn sign and brightens under a mouse without rising, since rising is what a name that goes somewhere does. Its press is lit in cream while it is open.
- **One menu open at a time**, the small map included. They share one `name` on `details`, so it holds with scripts off.
- **The small map's seat**: from the names' line at the cluster's left edge, not under its own name. It is 544px wide, and under Atelier it would run into the panel at 1024. `stills/open/ribbon-1024-ruled-atelier.png` is its tightest room: it laps the empty left of the corner by 51 by 59px and touches no word.
- **An open press under the keyboard takes its ring in ink**, inside a wider cream (`stills/focus/explorer-1024-ruled-open-press.png`). The cluster's own ring is cream on cream there and cannot be seen.
- **Escape, a press elsewhere, focus leaving and the page being left** all shut a menu, as `bindAtelier` in `src/site/shared/shell/atelier.ts` does for the small map.

What the build owes, which the mock only stands in for:

- **A hold for the sliding head.** `Hold` in `src/site/shared/slide-away-bind.ts` knows a pointer, a focus and the atelier. A menu opened by a press needs one of its own.
- **The names' foot, read off the names.** `lineFoot(nav.rooms)` in `src/site/shared/slide-away-page.ts` and the reading in `src/site/primer/head-away.ts` take in everything inside the nav, so an open menu would change how far the head slides.
- **A pointer for the menu.** `header.chrome` takes none except on `a` and `summary`, so the sheet needs its own `pointer-events`, as the mock gives it.
- **A trail for every room.** `seatOf` in `src/layouts/nav.ts` finds a room by the top line or by `ROUTE_CHILDREN`, so a room that leaves `NAV_ITEMS` with no other seat loses its trail.
- **The small map's way back on a zoomed chart.** It goes up with the names (`stills/zoomed/explorer-1024-ruled.png`). A mouse brings the head home by resting there; a finger has to zoom out first.
- **One motion for both.** Issue #905 will unfurl the small map, and the menus should move with it.
- **The specs that say otherwise today**: `handbook/specs/rulebook.md` (the flat top line over a tree), `handbook/specs/ui-design.md` (the head cluster, the thin top line and the current-page mark) and `handbook/specs/site-architecture.md` (what the top line lists). `handbook/errata/site.md` carries four entries the menus end or may end. Three are gone at 1024 in the ruled line: names under a corner with scripts off (one row each from PR #1163 and PR #1355), and "Glossary" running past the panel's frame (the other row from PR #1355). The fourth, names running into a corner at a larger text size (PR #802), was not measured here.

## What drawing it whole showed

Every ruled menu was opened in every room at 1024 and at 1280, 112 stills. No row is cut or out of reach, no menu lies over a word or a control in the corner, and no page scrolls sideways (`measure/open-ruled.json`). At 1024 by 768:

| | today | ruled |
|---|---|---|
| where the names end | 661.81 | 326.83 |
| clear space to the corner opposite, the Print Room | 25.61 | 271.58 |
| the same, the Ribbon | 25.61 | 191.58 |
| the Print Room's chart, wide | 450.53 | 473.52 |
| the Ribbon's chart, wide | 553.67 | 568.59 |

No other chart changes its size at 1024, and none does at 1280. Five things a builder would otherwise meet cold:

- **The Primer's hand meets the Print Room's style box at 1024** (`stills/arrival/print-1024-ruled.png`), because the four controls fit one row again. Today it does so at 1280 (`stills/arrival/print-1280-today.png`) and not at 1024 (`stills/arrival/print-1024-today.png`). The first round's directions do it too, and its notes did not say so. Over all 81 arrivals the hand lies on some control in 6, where today it does in 5.
- **The Primer's note stands 3.5px from the Ribbon's corner at 1024** (`stills/arrival/ribbon-1024-ruled.png`), where today it is 77px, since that corner fits one row again. It covers no word there or in any other arrival.
- **The small map stands higher than it did**, its foot at 509 where today's is at 585, so it no longer covers the zoom buttons in the Explorer. It still laps the Explorer's panel by 34px, as today.
- **The Primer's ring stands above an open menu.** In the 41 arrivals the Primer makes in the Explorer it never meets the Explorer's menu, and it would meet the open small map in 17, where today it would in 19.
- **The browser's note about a stopped transition**, the one `NO` in each `measure/hands-*.txt`, is not the menus'. In the runs written to `measure/ruled-hands-ruled.txt` and `measure/ruled-hands-today.txt` it was counted around each tap: once for every tap that changes the page, on today's site as on this one, and never when an address is typed. Its cause is not pinned; `e2e/support/console.ts` already lists that sentence among the cancellations the browser suites expect (Issue #613).

`notes.md` has the rest of the figures, and the defects in today's site that the menus take away.

## What the plate reader found

It read the ruled direction in eight rooms at 1024 and 1280, and at 640 with the menus shut, beside today. The layout holds: no name meets a corner or a panel, every row can be pressed, nothing paints over an open menu and no ink falls under 4.5 to 1. Its own page is `plate-read/notes.md`. **These are faults of the drawing, and a build puts them right rather than copying them:**

- **The ink ring on an open name is too tight.** It touches the first letter and the sign, and covers the cream margin the press has without it (`plate-read/focus-rings-4x.png`). That the ring is ink stands; where it sits does not.
- **The lit name's underline runs into its focus ring** when the menu is shut, on the same picture.
- **"Today" is pressed over 14px of height**, where the four names beside it have 24.
- **The sign stands 4px from its name and 4px from the next dot**, and that dot 6px from the name after it (`plate-read/stills/marks/names-enlarged-6x.png`).
- **The Explorer's open menu leaves half words at its left edge**, of the trail and of "learn this room".

One is for the re-review after use: with its menu shut, the name of the menu you are in differs from its neighbours by its underline almost alone, since lit cream against unlit is 1.17 to 1. The trail below it and the corner's title name the room.

It corrects two of the round's figures. The lowest contrast is 5.09 to 1 and not 5.25: a resting name on home while a menu is open. And the check in `mock/ruled-hands.ts` that a wheel over an open menu leaves the chart alone was made at a point where the wheel does nothing with the menu shut either, so it could not fail; the plate reader tried it over the chart, and the claim holds.

It did not read scripts off, touch, the Primer and its arrivals, the Prospect, the Reading Room, the Gallery, the Glossary or the Specimen.

## What is not kept

- **The built sites**, .sites/ in the delivery: the pages of eight directions, today's among them, each with a scripts-off twin. `mock/build-sites.ts` makes them from a build.
- **The plate read's other stills**, 73 MB of full pages of rooms that `stills/` already shows. `plate-read/notes.md` names them.
- **The working page**, working-page.html, 5.5 MB: one file with the house faces and a picture of every room inside it. `mock/pocket.ts` makes it, and `measure/pocket-check.txt` is the log of its being tried.
- **Repeats of one picture.** The ruled direction's own sheet for each room and for every other state, sheets/ruled/, which show the pages in `stills/` side by side. The crops the phone sheets are made of, stills/crops/ and stills/mark/. The ruled menus at 1280 in the ten rooms not named above, where a menu has the same size and place as at 1024. And the full pages of `five`, `four` and `opens`, which the sheets show; every figure measured on them is in `measure/`.
- **The pictures under measure/**: the pairs, the arrivals, the style box and the hands, which are the pages the tables were read from.
- **The shot lists**, 5 MB, nearly every row of which carries the whole of `mock/probe.ts`. Every script writes its own as it runs.
- **The delivery's page**, index.html, which linked every file. This README replaces it.

`notes.md` names some of these, and those names lead nowhere here: every file under sheets/ruled/, the working page, the built sites, and the stills whose names carry `five`, but for the two kept.

**The full pages are not the camera's own bytes.** Everything under `stills/`, with `sheets/rooms/` and `sheets/every-other-state.png`, went through `scripts/design/stills.ts`, the house's reduction to 256 colours, which takes the whole archive's pictures to well under half their weight. Lettering, places and sizes are untouched. The charts' tints come out a little flat and the dark ground a little grained, so take a colour from `mock/menu.css` and a contrast from `measure/ink-ruled.txt`, never from these pictures. The other eight pictures in `sheets/` are byte for byte as delivered.

No file here carries an email address, a credential or a home network address. The tables and the code keep the absolute paths of the checkout they ran in.

The archive is 64 MB, 324 files beside this one: `stills/` 202 files and 33.7 MB, `sheets/` 23 and 21.8 MB, `plate-read/` 22 and 7.1 MB, `measure/` 49 and 1.0 MB, `mock/` 27 and 0.1 MB, and `notes.md`. Without the plate read, the same files in full colour are 153 MB.

## Running it again

The code is a record first. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots. `mock/` stands as deep here as it did where it ran, so its imports of `src/`, `scripts/` and `e2e/` reach whatever checkout it stands in, which may have moved on since `95fd7216`.

- `mock/paths.ts` sends everything to the main checkout's out/1351/, by an absolute path. Change it first, or a run writes over that folder.
- The order is a build of the site, then `mock/build-sites.ts`, `mock/shut.ts`, `mock/states-shoot.ts`, `mock/questions.ts`, `mock/pocket.ts`, `mock/sheets.ts`, `mock/ink.ts`, `mock/spacing.ts`, `mock/off-check.ts`, `mock/hands.ts` and `mock/pocket-check.ts`. `mock/arrivals.ts` and `mock/style-box.ts` came after the sitting and print to the terminal. For the ruled direction the shooting and measuring ones take `ruled` after their name, and `mock/ruled-states.ts`, `mock/ruled-hands.ts` and `mock/ruled-sheets.ts` do the rest.
- The plate read's code, under `plate-read/measure/`, names the main checkout by an absolute path too, and writes to its out/1351-plate-read/. Change `plate-read/measure/lib.ts` first.
- Four files took small changes after the sitting, so that they could be given the ruled direction: `mock/states-shoot.ts`, `mock/spacing.ts`, `mock/ink.ts` and `mock/hands.ts`. `mock/directions.ts` gained one entry. Given what they were given for the sitting, they do what they did then.
- `mock/serve.ts` serves the sites with a bar to switch between the answers. It answers this machine alone unless it is given `--lan`, which opens it to every device on the network for as long as it runs.
