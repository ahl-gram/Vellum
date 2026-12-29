# Issue #1351: the names at the top of the site open into menus

## Ruled on 2026-12-28

Alex sat with the stills and gave four rulings. The record is Issue #1351 comment 8164639883, and these are its words:

1. **Where the small map of the rooms lives:** "A: Under Atelier".
2. **Where the Prospect, the Wayfarer's Ribbon and the Portfolio go:** "B: Under Explorer".
3. **How a menu opens with a mouse:** "A: When you press it".
4. **Each room's motto beside its name in the menu:** "No, names alone".

All four are rulings of feel, so they hold until he has used them, and the build owes a second look after that. My own calls, listed further down, stand as I made them: Alex was pointed to them and has not ruled on them one by one.

At the sitting this pair of answers existed as one crop. It is drawn whole now, in every room and every state, and called `ruled` in file names. It is `fiveopens` without the row that stood in for the coming room, since that row ships with its room.

## Look at these first

- `sheets/ruled.png`: the whole of it on one picture, sized for a phone.
- `sheets/ruled-which-chart.png`: **one question the ruling opens, and it is Alex's.** With chart 42 on the desk, Explorer then The Prospect opens the day's chart and not chart 42 (A in the picture). Every name on the line, the trail and the small map do that today. It matters more now, because these rooms hang from the Explorer's own name, over the chart you are looking at. B carries the chart along. The house has a written rule on the side of A: the top line lists rooms that belong to no one chart (`handbook/specs/site-architecture.md`). So B changes that rule, and it needs a script: with scripts off it falls back to A. The Print Room and the Reading Room, under Rooms, ask the same.
- `sheets/ruled/room-*-ruled.png`: one sheet a room, today beside it: the names at life size, scripts on and off, and the page at 1024 and 1280, shut and with each menu open.
- `sheets/ruled/every-other-state-ruled.png`: the keyboard, the zoomed chart, the Primer, the Explorer's drawer, an arrival carrying the Primer's note, and scripts off.

`working-page.html` can wear the ruled pair: press "A on the line" and "B under the Explorer". Its Rooms menu still has the stand-in row.

## What drawing it whole showed

Nothing in it breaks. Every menu was opened in every room at 1024 and at 1280: no row is cut or out of reach, no menu lies over a word or a control in the corner, and no page scrolls sideways.

| at 1024 by 768 | today | ruled |
|---|---|---|
| where the names end | 661.81 | 326.83 |
| the Print Room, clear | 25.61 | 271.58 |
| the Ribbon, clear | 25.61 | 191.58 |
| the Portfolio, clear | 32.59 | 367.58 |
| the Prospect, clear | 40.47 | 375.45 |
| Today, clear | 67.50 | 402.48 |
| the Explorer, clear | 73.98 | 408.97 |
| the Reading Room, clear | 75.97 | 410.95 |
| the Writing Room, clear | 115.44 | 450.42 |
| the Print Room's chart, wide | 450.53 | 473.52 |
| the Ribbon's chart, wide | 553.67 | 568.59 |

"Clear" is the space between the head cluster and the room's corner opposite. Every other chart keeps its size, and at 1280 all of them do.

- **What an open menu covers of a chart room's sheet**: Explorer and Rooms 6 to 12% at 1024 and 4 to 8% at 1280, Help 2 to 7%. The small map covers 68 to 100% at 1024 and 46 to 63% at 1280.
- **The small map stands higher than it did**, its foot at 509 where today's is at 585. So it no longer covers the zoom buttons in the Explorer or the choices under the Print Room's chart. It still laps the Explorer's panel by 34px, as today, and the empty left of the Ribbon's corner by 51 by 59px, over no word.
- **Scripts off**, no name lies under a control in any room. Today it happens four times: Glossary once in the Print Room, and in the Ribbon Q & A once and Glossary twice.
- **The Primer's hand meets the Print Room's style box at 1024**, because the four controls fit one row again. Today it does so at 1280 and not at 1024 (`stills/arrival/print-1024-ruled.png`, `stills/arrival/print-1280-today.png`). The first round's directions do the same, and I did not say so then. All 81 arrivals the Primer makes were opened on both sites (`measure/arrivals.txt`): the hand lies on some control in 6, where today it does in 5.
- **The Primer's note and the Ribbon's corner stand 3.5px apart** at 1024, since that corner fits one row again and its bottom line reaches further left. Today they are 77px apart. The note covers no word and no control in any of the 81 (`stills/arrival/ribbon-1024-ruled.png`).
- **One row does not cut the Print Room's style list.** "Topographic", the longest name, has 4.2px to spare, exactly as at 1280 today (`measure/style-box.txt`).
- **Two of my own calls change what Alex ruled on 2026-11-09** for the ninth name (Issue #1155): the dots drawn in to 0.3em, and the Print Room's buttons wrapped on a small screen. The room they were making is there again without them.
- **A finger that drags or pinches the chart leaves the menu open**, while the chart moves under it. The small map does the same today. A mouse that drags the chart shuts it (`measure/ruled-hands-ruled.txt`, `measure/ruled-hands-today.txt`).
- **Over the Explorer's own chart**: the chart's keys do not reach it while a name has the focus, a wheel over the open menu does not zoom the chart under it, and an open place card shuts as the name is pressed. With the drawer up every row of the menu and of the small map can be pressed.
- **The Primer's ring never meets the Explorer's menu** in any of the 41 arrivals in the Explorer. It would meet the open small map in 17 of them, and in 19 at today's seat.
- **Contrast**: the lowest ink is 5.25 to 1, a name on home's see-through panel; rows are 9.9 or better (`measure/ink-ruled.txt`). **Touch**: 0.6px is left over on the 24px rule at its tightest, the same as today (`measure/spacing-ruled.txt`).
- **The browser's note about a stopped transition** is not the menus': counted around each tap, it is logged once for every tap that changes the page, 9 of 9 in the ruled site and 13 of 13 in today's, and never when an address is typed.

`mock/` has the code as it ran. What only the ruled direction needed is in `mock/ruled-states.ts`, `mock/ruled-hands.ts` and `mock/ruled-sheets.ts`; the rest of it was drawn by the first round's files with its name after them, as in `node out/1351/mock/shut.ts ruled`.

---

# The notes as they stood at the sitting

What follows is what was put to Alex, unchanged. Where it says a thing is open, the rulings above have closed it.

Drawn from the built site at `95fd7216c6c90ad3b94ab5fdacc2eb95fe5f6d9b`. Every picture is a real page wearing a changed top line; chart 42 is on the desk wherever a chart is asked for.

## Look at these first

Three pictures, one for each question, sized for a phone. The letters are the menu's letters.

| question | picture | A | B | C |
|---|---|---|---|---|
| 1. Where does the small map of the rooms live? | `sheets/1-where-the-small-map-lives.png` | under Atelier, on the top line | where it is now, no Atelier name | |
| 2. Where do the Prospect, the Ribbon and the Portfolio go? | `sheets/2-where-the-other-three-go.png` | in Rooms, set apart | under the Explorer | not on the line, as today |
| 3. With a mouse, how does a menu open? | `sheets/3-how-a-menu-opens.png` | when you press it | when the mouse rests on it | |

My picks are 1A, 2A and 3A. Any answer goes with any other. The list as Alex wrote it is 1A with 2C; 2A adds the three rooms it left unnamed.

What question 1 does to rulings already made: 1A takes the map's press off the end of the trail, which Issue #671 D2 put there and Issue #736 ratified, and so out of the thin line a zoomed chart keeps (Issue #989). D2's reason was that a line of its own shrank every chart; under 1A no chart shrinks at either width, and two grow. 1B leaves both rulings alone. Every answer here ends the flat line of Issue #202 decision 4, which is what this issue asks for: a room in a menu is two presses away, where today it is one.

One extra is on offer and needs a yes: `sheets/extra-each-rooms-own-line.png` puts each room's own line beside its name.

## Try it

- **Double-click `working-page.html`.** It is one file and needs nothing running. It was tried here as a file in a desktop browser; on a tablet it is UNVERIFIABLE from this desk. The bar at the top holds the three questions, the extra, and a switch back to today's nine names. The names, menus and small map are live and take you from room to room; the room under them is a picture.
- **The whole living site, with the same bar:** run `node /Users/ahl/CodeProjects/Vellum/out/1351/mock/serve.ts` and open `http://localhost:8351/_round/`. Add `--lan` to reach it from a tablet on the same network. Stop it with ctrl-c.
- Straight to one direction, on either page: end the address with `?d=five`, `?d=four`, `?d=opens` or `?d=today`.

## The rest of the pictures

- `sheets/rooms/room-*.png`: one sheet a room, all thirteen and the Specimen, today first. Each has the names at life size, the page at 1024 by 768 shut and open, the top with scripts off, and the page at 1280 by 800, with its measurements under it. The tight rooms are the Writing Room, Today, the Print Room, the Ribbon and the Portfolio.
- `sheets/every-other-state.png`: the keyboard on a name and on a row, the small map open on the Explorer and in the Ribbon, Help open, the zoomed chart with the menu shut and open, the Primer at rest and with Help open, and an arrival from the Primer carrying its note.
- `sheets/mine-the-room-you-are-in.png` and `sheets/mine-with-scripts-off.png`: two of my own calls, drawn so you can overrule them.
- `stills/`: every still at full size. The name says the room, the page width, the direction and the menu that is open.
- `measure/`: the figures behind the captions, and the logs of the checks.

The directions drawn whole:

| in file names | what it is | answers |
|---|---|---|
| `today` | the site now, nine names | |
| `five` | Today, Explorer, Rooms, Atelier, Help | 1A with 2A |
| `four` | Today, Explorer, Rooms, Help | 1B with 2A |
| `opens` | Today, Explorer (opens), Rooms, Help | 1B with 2B |

The other pairs are in the working page: `fiveopens` is 1A with 2B, `fiveoff` is 1A with 2C, `fouroff` is 1B with 2C.

## My own calls

Overrule any of them.

1. **A name that opens is only a press, never a page.** There is no page for Rooms or Help to be. It brightens under a mouse but does not rise, since rising is what a name that goes somewhere does.
2. **The room to come sits under Rooms**, last of the first group.
3. **The room you are in lights its menu's name** when the menu is shut, brightened and underlined. In the open menu its row is underlined and says "you are here", and is not a link.
4. **The one `aria-current` mark stays on the trail's last step** for every room inside a menu, and on the name itself for Today and the Explorer (in `opens`, only Today). That is the rule as written today.
5. **The trail stays as it is.** It gains no "Rooms" step, since every step of it goes somewhere.
6. **The chart of the atelier is still the whole listing**, wherever its press lands. The menus are a short way, not a replacement.
7. **The Primer keeps its second way in.** "also reached from Questions & Answers" and the dashed track stay, since both are still true. `stills/primer/primer-1024-five-no-alias.png` shows the page without the line.
8. **With scripts off the menus still open and shut**, because they are the browser's own fold. What they lose is shutting on a press elsewhere and on Escape.
9. **The menus carry the rooms' full names**, in Alex's order.
10. **The dots between names go back to 0.35em**, what they were before PR #1355 squeezed them to 0.3em for the ninth name. The Print Room's controls go back to one row by themselves, with no change to their styles.
11. **The Chart Table gets no seat**, being a drawer of the Explorer and not a page.

## For whoever builds it

Be faithful to:

- The menu's dress in `mock/menu.css`: the atelier panel's own dark ground at 0.985, its hairline and its shadow; rows 2rem tall; the lit cream press while open; the drawn sign after a name that opens, which turns over. It hangs 0.5rem under its name, its row text in line with the name.
- One menu open at a time, the small map included: they share one `name` on `details`, so it holds with scripts off too.
- In 1A the small map hangs from the names' line at the cluster's left edge, not under its own name: it is 544px wide, and under its name it would run into the slip at 1024. Even so it laps the empty left of the Ribbon's corner by 51 by 59px, over no word and no control (`stills/open/ribbon-1024-five-atelier.png`).
- An open press under the keyboard takes its ring in ink inside a wider cream. The cluster's own ring is cream on cream there and cannot be seen.

What the build owes, which the mock only stands in for:

- **A hold for the sliding head.** `Hold` in `src/site/shared/slide-away-bind.ts` knows a pointer, a focus and the atelier. A menu opened by a press needs one of its own, since the head's hold zone is its own box and an open menu hangs below it. The mock pins the head with a rule marked "Mock only", and lifts the Primer's band the same way.
- **The nav's foot must be read off the names' line.** `lineFoot(nav.rooms)` in `src/site/shared/slide-away-page.ts` and the same Range in `src/site/primer/head-away.ts` take in everything inside the nav, so an open menu would change how far the head slides. The mock shuts the menu on a wheel instead.
- **The head takes no pointer except on `a` and `summary`**, so a menu built from anything else is dead to a mouse. The mock's sheet takes its own `pointer-events`.
- **A room that leaves `NAV_ITEMS` with no seat in `ROUTE_CHILDREN` loses its trail**, since `seatOf` in `src/layouts/nav.ts` finds it nowhere.
- **In 1A the small map leaves the thin top line.** On a zoomed chart, and on the Primer at rest, the trail and "learn this room" stay and the small map goes up with the names. A mouse brings the head home by resting there; a finger has to zoom out first, as it does today for every name.
- Escape, a press elsewhere, focus leaving and the page being left all shut a menu, as `bindAtelier` does for the small map. `mock/menu.ts` has them.
- The menu's fall is the mock's. Issue #905 will unfurl the small map, and the two should move alike.
- The Primer's ring and hand stand at z 46 and 47, over an open menu. In the arrival drawn they point at the room's corner and never meet it.
- Lines a build edits: `rulebook.md` (Retired rules, "The nav is a flat top line over a tree"), `ui-design.md` (the head cluster, and the atelier press's place if 1A), `site-architecture.md` ("The nav's top line lists ROOMS"). The readers and tests are in the recon ledger's Q2, `/Users/ahl/CodeProjects/Vellum/out/1351-recon/ledger.md`.

Not ruled, so do not build it as if it were:

- **"a room to come"** is a stand-in for the room of Epic Issue #1611's Sub 13, which has no name. It is never a link here. Until that room ships, the row should not ship either.
- **"by way of the Explorer"** is my wording, and so are "you are here" in a row and the 120ms rest and 260ms leave of 3B.
- The pointer in the third picture is drawn in.
- The visit counter is cut out of every page here, the control's too.
- In `working-page.html` the rooms are pictures at 1280 by 800, and the Atlas is not in the file.
- `data-mark`, `data-alias`, `data-rows` and `data-open` on the page are the round's switches.

## What was measured

At 1024 by 768 unless it says otherwise. "Clear" is the space between the head cluster and the room's corner opposite.

| room | today | `five` | `four` | `opens` |
|---|---|---|---|---|
| where the names end | 661.81 | 318.47 | 248.27 | 256.63 |
| the Print Room, clear | 25.61 | 279.94 | 266.52 | 266.52 |
| the Ribbon, clear | 25.61 | 199.94 | 67.19 | 67.19 |
| the Portfolio, clear | 32.59 | 375.94 | 286.13 | 286.13 |
| the Prospect, clear | 40.47 | 383.81 | 148.23 | 148.23 |
| Today, clear | 67.50 | 410.84 | 376.72 | 376.72 |
| the Writing Room, clear | 115.44 | 458.78 | 431.98 | 431.98 |

- **What was past the edge is back.** Today "Glossary" runs 30.81px past the left edge of the panel's frame in seven rooms (Today and the Writing, Print, Reading, Ribbon, Portfolio and Prospect rooms; the ledger counts six, without the Reading Room), on the Specimen, and 126.2px past the Explorer's wider one. It lands on the frame in two, by 6.09px in the Writing Room and 0.69px on Today, and passes above it in the rest. In every direction no name reaches the panel.
- **Two charts grow.** The Print Room's goes from 450.53 to 473.52 wide (5.1%), because its controls fit one row again. The Ribbon's goes from 553.67 to 568.59 (2.7%). At 1280 every chart keeps its size.
- **Scripts off, the collisions go.** Today in the Print Room "Glossary" lies under the number box by 56.97 by 14px. The ledger suspected that figure; it is true at this sha. In the Ribbon "Q & A" and "Glossary" lie under "setting out from" by 32.05 and 31 by 13.92, and "Glossary" under the first town box by 17.97 by 14. None is left in any direction.
- **No open menu covers a word or a control in the corner, or reaches the panel.** Every menu was opened in every room at 1024, and no row in any of them is cut off or dead. A menu covers part of the trail and "learn this room", and of the chart: Rooms with eight rows covers 19 to 34% of a chart room's sheet at 1024 and 15 to 21% at 1280, Rooms with five rows 9 to 16%, the Explorer's menu 6 to 12%, Help 3 to 7%.
- **The small map meets more.** It laps the Explorer's panel by 34px in every direction, as it does today. Under 1A only, it laps the Ribbon's corner as said above. With the extra on, Help is wider: it laps the Explorer's panel by 50px and the Ribbon's corner by 68, over no word there either.
- **On home and on a zoomed chart the head's dark ground is less than half as wide**: 292.88, 222.67 or 231.03 on home against 636.22.
- **Contrast**: the lowest ink is 5.25 to 1 against the floor of 4.5, a name on home's see-through panel. Every row in an open menu is 9.9 or better.
- **Touch**: rows are 32px tall. On the shut line the 24px rule is met with 0.6px left at its tightest, "Today" over the trail's "Vellum", the same as today.
- **Mouse, keyboard and finger** were worked with real input in all three directions: `measure/hands-*.txt`. Each file carries one `NO`: the browser logged "Transition was aborted because of invalid state" once, as a tap on a row changed the page. The tap still went where it should. In a trial of six taps each, today's site logged it once (from the small map) and the mock not at all. The cause is not pinned.
- **The scripts-off pictures** are the same pages with every script cut out. Held against the pages with scripts truly disabled, every figure quoted agrees; the corner's height reads 1px shorter in one room on some runs, not always the same room.

The commands, run from the design tree in this order: `build-sites.ts`, `shut.ts`, `states-shoot.ts`, `questions.ts`, `pocket.ts`, `sheets.ts`, `ink.ts`, `spacing.ts`, `off-check.ts <direction>`, `hands.ts <direction>`, `pocket-check.ts`, each as `node out/1351/mock/<file>`.

No library is proposed. Nothing here would ship into `src/prospect/`, so the prospect byte pins do not apply; the code uses no clock, no `Math.random` and no locale formatting to draw anything.

`mock/` is the round's code as it ran. It imports the design tree's `src/`, so of these only `serve.ts` runs from this folder. The seven sites it serves are in the hidden folder `.sites/`.
