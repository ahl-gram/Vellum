# The look and feel of Vellum

What Vellum looks like, how it sounds, how it moves, and how to build a new piece of it so that it
belongs. This is the record of the idiom itself, not of how a decision gets made: **how a decision
gets made lives in `handbook/specs/conventions.md`, the rules in `handbook/specs/rulebook.md`, the order of operations
in `handbook/specs/development-workflow.md`, process at the keyboard in `CLAUDE.md`, and a ruling about one
feature as a dated comment on its own issue.** Two halves of the look stand beside this file:
`handbook/specs/chart-dress.md` is how a chart itself is dressed, and `handbook/specs/cascade-traps.md` is what the
browser does to the declaration you write to get the look ruled here.

Where this file names a measured value, a guard pins that value, and **the guard is right if they
disagree.** Where it names a role, the role is the durable thing and the value behind it may be
re-ratified. The ruled pixels live under `design/`, one directory per design round.

## The ground

**The site is an atelier at night: parchment sheets on a walnut desk.** One fixed dress, sitewide.
The deep is painted behind every page and every sheet floats on it. The room's furniture is held to
the edges, and the thing the reader came for (a chart, a sheet of prose, a plate) takes the middle.

Two layers soften the deep, both worn by every room: **the fog**, the mockup's parchment
breath drifting slowly over the walnut, and **the vignettes**, the two fixed edge fades that keep
parchment chrome legible when a pale chart fills the frame. Neither is decoration that can be
dropped: the vignettes are load-bearing contrast.

**This is not a dark mode and there is no theme toggle**, a description of the code rather than a
ruling: there are no `prefers-color-scheme` blocks in the authored sheets. The tokens sit in
inverted roles and
`color-scheme: light` still stands, so a reader on an OS dark setting keeps light form controls and
scrollbars. Do not offer a theme swap as though it were tractable: the page chrome is tokens and
would swap, but the chart cannot, because the renderer writes literal hex into the SVG it emits. The
painted chart is dark because its *style* is, not because the page is; a dark twin of any other style
would be a style of its own, meaning new palettes plus new committed artifacts plus a regen.
(Separately: the Explorer's "theme" control picks a map tint, not a colour scheme.)

## The case

Three faces, three roles, self-hosted, ratified as the Punchcutter's Case (#228). The face files and
the role variables are declared in `src/styles/shared/fonts.css`:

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

**The chart's own lettering is not in this case.** The renderer sets its SVG text in the Iowan serif
stack, and that side is the byte-determinism contract: changing it owes a regen. A guard refuses any
Fell or Garamond leaking into rendered SVG. Keep the boundary.

**The prospect plate is lettered in neither.** Its words are IM Fell DW Pica, roman, italic and small
capitals, drawn as outlines from the committed tables under `src/prospect/letter/` (Issue #754), so a
plate names no font and draws the same on every device. The face has no "№", so the plate's is
drawn by hand in the face's ink (`src/prospect/letter/numero.ts`). That face is the plate's alone: it is not
self-hosted, never joins `src/styles/shared/fonts.css`, and its tables are written only by `npm run plate-face`.

Things the Fell faces do that have each cost something:

- **Fell has no bold cut.** Asking for weight 700 gets synthetic bold, which looks like a rendering
  fault. Pin the weight you mean explicitly rather than letting a tag's user-agent default choose:
  swapping an element between `h1` and `p` silently flips it.
- **In Fell English SC no lowercase letter descends**, so a nav underline can clear every label and
  still collide. The capital Q carries a drawn flourish and is the letter that finds the floor.
- **The small caps are the face's own**, not a `text-transform`. Nav labels stay mixed-case in the
  markup and let the face set them.
- **Diacritics are avoided outright.** The self-hosted faces are latin-subset, so an accented glyph
  has no coverage.
- **A manicule or other ornament pins the plain serif stack**, never the Fell variable, for the same
  coverage reason.

The fallback stack is written inline as each variable's fallback on purpose: a generated atlas
download links no stylesheet of ours, so with the variables undefined it still lands on a serif.

## The palette, by role

Every colour is a named token, declared once in `src/styles/shared/shell.css` and mirrored for the generated documents;
`vellum/css-token-by-name` refuses a token's colour written raw in a sheet or in the CSS the code builds.
The roles are what to design against:

**Inks.** `--ink-dark` is the dark walnut of borders, buttons, prose and emphasis. `--ink-brown` is
the flourish brown of taglines, captions and asides. `--ink-faded` is the faded ink of marks that
are not words, such as rules, borders, strokes, underlines and a slider's resting thumb, and never a
word's colour (Colour, contrast and legibility). Two journal inks stand apart, chosen by eye from a
rendered contact sheet: the chronicler's iron-gall for annals entries and the surveyor's walnut
italic for the prologue, whose gutter days take the same walnut since its faded companion read
3.04:1 on the panel (Alex, 2026-12-03, Issue #1190 comment 7396281523, D5 and D6). `--ink-tale` is
the note ink of place-card tales and atlas notes. `--iron-red` is the ink red of the hunt star and statuses, and of a step the Primer sees done: its seal is that red under a cream shine written as alpha over `--parchment-bright`, never a lighter red of its own (`.primer-seal` in `src/styles/shared/primer-marks.css`; Alex, 2026-11-09, Issue #1155 comment 6754142680, ruling 7), and the chart of lessons inks each sealed step's mark, and the road from home to each room holding a seal, in it (Issue #1155 comment 7136681098, Q2 and Q3).

**Papers.** `--parchment` is the sheet ground; `--parchment-panel` the raised panels, cards and
pinned slips; `--parchment-bright` the lit cream of hovers and reveals; `--parchment-deep` the
pressed tan of code chips.

**Hairlines.** `--line-tan` for outer frames, `--line-faint` for interior rules. That split is
ratified and it is the fastest way to tell whether a border is framing something or dividing it. **A double outline drawn outside a frame takes the ink its piece's round drew it in**, so the pieces differ on purpose, as two of them show: the document sheet's is tan, like its border (`.sheet` in `src/styles/shared/document-room.css`; Issue #461 comment 5418660767, ruling 3), and the slip's is faint outside a tan border, as the station card it grew from wears it (`.slip` in `src/styles/shared/atelier.css`; Issue #462 comment 5459457562, chart-room ruling 3). The Primer's note under the trail wears a tan one (`.primer-slip` in `src/styles/shared/primer-hand.css`).

**Quotations from the chart.** `--chart-paper` and `--chart-ink` are borrowed from the renderer's own
constants and pinned equal to them by test. **Every depth shadow on the site is cast in chart ink**,
and alpha over a token is written with the relative-colour form rather than a raw triplet, which a
guard enforces. Four shadow tokens carry that ink: the sheet's and the stage's in `src/styles/shared/shell.css`, the
raise and the press in the motion sheet. A `box-shadow` used as a ring rather than a depth (the
slider thumbs) is not one of these and wears its own ink.

**The deep itself** is a token, a two-layer radial construction lighter at the centre so a chart does
not wash out on it. `--band-h` and the two chrome offsets are tokens beside it so a room's furniture
anchors through them.

**A new colour goes in both places or the palette test reds.** Per-element data never travels through
a custom property: there is no honest stylesheet default for one settlement's coordinates, so
per-element values go inline on the element.

**That join is stated here for colours, and the tokens it does not reach are
`handbook/specs/site-architecture.md`'s**, under tokens outside the palette join. The boundary is a
derivation rather than a list, so check it there before assuming a token has a remembered home.

## The chart's own dress

**How the chart itself is dressed is `handbook/specs/chart-dress.md`'s**, from the style as a palette over
identical geometry to the sea beasts; this file is the site around it.

## The room and its furniture

Two room patterns, both ratified whole after live use (#462, ratified at #454).

**A chart room.** The chart is the room: full bleed on the deep, pannable and zoomable, fitted to
what the chrome leaves and **measured off the chrome's own rects where each piece stands at home,
never off a piece slid toward its edge, and never guessed** (`rectOf` in
`src/site/shared/room-seats.ts`; and measured after the chrome has its text, or the fit reads an
empty box, and again once the fonts are ready, on every resize, and whenever the head cluster or
the room folio changes size, which `bindRoom` in `src/site/shared/room.ts` wires). **The stage is the fixed
box the chart is mounted in, the whole window or the desk frame below**, declared as `body.chart-room .stage` in
`src/styles/shared/atelier.css`; a room that hangs its plates on the deep rather than mounting one chart has
none, and the Gallery is that room today. No band, no footer: a chart room with a
stage does not scroll, save down a desk frame taller than the window. **The chart keeps a minimum size**: where the chrome would leave the sheet
under half the width it could have (the window less an open slip, at the window's full height, or the desk frame's), the
sheet takes all of that room instead, centred and wholly inside the window, and runs under the
chrome; it does not pan at rest, and the reader zooms to see beneath the chrome (`fitStage` in
`src/site/shared/stage-fit.ts`, which marks the page `stage-under` while it does). **Provisional
until the post-use review:** the floor's trigger and its size. **A room narrower than 1024 keeps its
1024 layout at full size and the window scrolls sideways over it** (Alex, 2026-10-06, Issue #762):
there is one layout, every piece of the chrome stands on the 1024 page where it stands at 1024, and
the fit reads that page at the window's height, or at the desk frame's. Home takes the same floor: its stage, its camera and
its corners stand on the 1024 page, and its riding cluster is laid out against that page, never the
window.

**Where the page boots set small to fit the screen, a chart room keeps the desk frame** (Alex,
2026-10-13 and 2026-10-14, Issue #778 rulings 9 and 10 and their re-takes in issuecomment-6182363777):
it lays out 1024 by 768, the window it is designed at, at the top of its page, whichever way the
screen is held, and never fits the screen's own shape. Below a frame that stops short of the screen's
foot lies the desk, flat chart ink; a screen shorter than the frame scrolls down it, the Glass and
the chart folio starting below the screen. Whether the page is set small is read once, as the room
binds (`deskFrameDue` in `src/site/shared/page-box.ts`, called by `bindRoom`), so a pinch that zooms
the page never moves the frame. Home, the Gallery, the document rooms and every desktop or laptop
window, whatever its shape, take none. **Provisional until the post-use review:** the frame's size
and which screens take it.

**A chart room without a stage is the exception and it does scroll**, its
content passing under the fixed chrome, which is why it backs every piece of that chrome rather than
the cluster alone, and why **it wears no vignettes**: a vignette is a fixed darkening band, and on a
scrolling page it washes out whatever passes through it. Four corners, each a named piece of the kit:

- **The head cluster**, top left: wordmark, flourish tagline, the top line's five names with dots between them and, on every
  page with a seat in the route tree, the trail under it, directly on the deep. On every page whose room the Primer teaches, the press that opens the Primer at that room stands on a line of its own under the trail, and under the alias line where the page has one, its words after a manicule (`trailPressHref` in `src/site/primer/page.ts`), and in the Gallery the first row of plates keeps its gap under it (`--primer-press-h` in `src/styles/shared/shell.css`). Fixed in a room,
  riding the page on home. The motto keeps its line and the wordmark its size at every width. **The
  cluster and the right-hand corner share one top row** on every page, laid out from their own boxes
  by `src/site/shared/shell/top-row.ts`: a corner wider than the kit's gives way toward the kit's width,
  never below it, so the two boxes stand at least `--chrome-x` apart, less a half pixel, wider than
  any backing the corner draws toward the nav. The nav keeps one line and never wraps. With scripts on, at
  1024, it stands clear of every room's corner up to the browser's very large text size, and at that size the
  side panel's frame runs over the foot of its last name, Help, in the Writing Room and in Today, and leaves
  it 23.5px of press in the first, half a pixel under a thumb's 24, a cost taken (Alex, 2026-12-28,
  Issue #1351 comment 8171550824; `handbook/errata/site.md`, Ruled and left). With scripts off nothing narrows
  a corner, and past the browser's large text size the Ribbon's lies on the nav's last names at 1024, as the
  Print Room's does at the very large one (`handbook/errata/site.md`).
- **The room folio**, top right: the room's name and tagline, with the room's *one* primary control
  under them. One control. The rest of the press is the legend row. A room that widens its folio
  declares its cap as `--folio-cap` over the kit's `--folio-w`, with no width query, and the top row
  narrows it toward the kit's width wherever the cap would run under the nav.
- **The chart folio**, bottom left: the lines the room's script fills at the draw, the chart's title,
  survey line and coordinates.

**In every zoom room the head cluster and the chart folio follow the zoom to thin lines** (Alex,
2026-10-22, Issue #989; every room, Alex, 2026-10-23, Issue #997): from the depth where the Glass's
press before the press that fills lands they slide toward their nearest edge, the head up and the
folio down, in step with the camera's depth, finishing exactly as the chart, magnified as the Glass
magnifies it, covers the screen beside the room's slip, so nothing moves until the press that fills;
they leave the trail as a thin top line, on the Prospect with
its alias line under it, the Primer's press on its own line under them, and the chart folio's title as a thin bottom line, on the Reading Room
under its strip. **On the Primer, which has no zoom, the head cluster stands at that thin top line
at rest** (Alex, 2026-11-25, Issue #1392 comment 7179714830, D3): the band shrinks to the thin
line's foot, the same holds bring the head back and the band's ground with it while the page does
not move, and with scripts off it stands home (`bindHeadAway` in `src/site/primer/head-away.ts`).
The Seed of the Day, whose Glass magnifies about its whole stage, is judged where
its chart really grows, against the left, the top and the foot. A fold of the side panel, or the
Chart Table opened, part way through a zoom keeps the depth the slide started from until the reader
zooms past the fill or back to that depth, so the pieces come part way back and leave again as the
zoom goes on, also where the wider room then fills only at a later press (Issue #996 step 6 ruling
4; Alex, 2026-10-23, Issue #1034). A link that opens zoomed, and a zoom a room makes for the reader
(the Ribbon's itinerary row, the Specimen Book's leaned state), keep them home until the reader's
own first zoom, pan or key on the chart, or on the Explorer a key anywhere; a mouse brought to rest
on a thin line brings that piece back, keyboard focus, or a menu or the chart of the atelier opened, brings the
head back, and neither ever leaves the tab order or the accessibility tree (`bindSlideAway` in
`src/site/shared/slide-away-bind.ts`). **Provisional until the post-use review:** where the follow
starts and its curve, what a fold or the Chart Table does mid-zoom (part way back on a wide window,
further out on 1024 by 768), the thin lines' margins and their panels running off the edge, the
hover's rest and linger, the ease, the 1024 Press staying risen, the jump under reduced motion, the
Reading Room's folio under its strip and back by a mouse resting on Play's lower half or the strip's
foot, the Prospect's two lines, the Seed of the Day's edges, and the Specimen Book's leaned and slid
away states.
- **The Surveyor's Glass**, bottom right of the chart: the camera's presses, and where touch is the
  main pointer one more above them, a manicule that gives the reader's fingers to the chart, lit
  while it does (Alex, 2026-10-13, Issue #778). On the Explorer two presses of the room's own stand
  between the manicule and the camera's presses, seated through the component's `presses` slot: the
  hold, lit while the sheet is held, while the caption line ends `held`, and the loupe, lit while
  its lens is on (Alex, 2026-10-04 and 2026-10-20, Issue #751). Where it is seated and why, and what
  the manicule does, are `handbook/specs/explorer-doctrine.md`'s, under the camera, the gesture and
  the fit. **A toggle press is lit when on, never in the dress of its own hover**, since a touch
  browser leaves a tapped press hovered and focused. **Provisional until the post-use review:** the
  manicule's glyph, its seat, its lit dress and its name, the hold's glyph, seat, name, caption mark
  and ceiling, and the loupe's glyph, seat, name, key, size, power, rings, touch form and darkness
  past the sheet.

Between them: **the slip**, the working panel on the right, which is the mockup's station card grown
into a desk. It folds away to a bookmark tab on the right edge, and the chart slides with it from the
press, at the slip's own pace and curve, the Glass and the legend row moving with them; under reduced
motion the chart stands at its new fit at the press (Issue #1261). **The legend row** runs along the bottom and carries the roads out, seated in the gap beside
the chart folio; where its presses would stack down the page there (more than two lines, or two or
more presses each alone on its line), it stands above the chart folio instead, from the chrome's
inset to the Glass or the slip (`placeLegendRow` in `src/site/shared/room-seats.ts`). **A risen row
that would come within the gap of the head cluster's foot sheds its note and every head line that
holds no control** (Alex, 2026-10-06, Issue #762: lean), decided on the row as it stands unshed, so
the shed never undoes itself. **Provisional until the post-use review:** where the risen row stands,
and the chart's slide with the fold.

**A press whose words change with its state keeps the width of its widest face** (Issue #1558), so the row it stands in never moves under the reader: the kit lays each face the press can show in an unseen hold beside its words, out of the accessibility tree (`.room-hold` in `src/styles/shared/atelier.css`), and the Explorer's Turn press takes both faces' words from one constant (`TURN_FACES` in `src/site/explorer/verso.ts`).

**The Prospect turns its plate between the view from the rise, the view from above and the plan with three presses at the head of the engraver's note** (Alex, 2026-11-26, Issue #755 comment 7203257230, D1 (b); its seat, words and the chart folio's line, comment 7208662448, D1 (c); the third press, its words and the plan's line, Issue #1492 comment 7266059288, rulings 3 and 4), "from the rise", "from above" and "in plan" in the display face, the drawn one lit dark with chart-paper words, the others cream (`#pp-view` in `src/styles/prospect/index.css`); the room folio keeps its one control, the year. A hamlet is drawn from the rise alone (Issue #793 comment 7179424246, ruling 2), so its room hides the presses through style, as it hides the road (Issue #1200).

**On the Explorer the slip stands inboard of the Drawer tab**: its inset is a token only the Explorer's
sheet changes (`--slip-right` in `src/styles/explorer/index.css`), and the room's fit and the Glass
read the inset off the slip itself (`slipInset` in `src/site/shared/room-seats.ts`), so the open slip
and its painted ring clear the tab at every window (BR15 in `e2e/suites/broadside/tab.ts`). The Glass,
the legend row and the chart stand that much further from the right, so the Explorer's legend row
takes tighter presses, which keep it on one line from 1280 up on seed 42 (BR2 in `e2e/suites/broadside.ts`); a world whose caption is longer may take two lines at 1280, as seed 29's did before the bill (Issue #1159 comment 6559571937).
**The Broadside is dressed as a posted bill** (Alex, 2026-11-01, Issue #1159 comments 6558722588, 6559571937 and 6560214826): a twelfth wider than its ledger first took (`--slip-w` in `src/styles/explorer/index.css`), a dark printed border and two brass tacks, the proclamation head (the verb on a heavy rule, the title across the sheet, the where line on the closing rule) with a mark on the title, standing outside the heading so the slip is named "The Broadside" alone (its `aria-labelledby` held by `test/site/built-pages.test.ts`, from e2e BR9), whose note says why it is a broadside, three groups, the Land, the Strand and the Hand, whose heads stand on rules of their own in dark ink, the Land's as the others' (Alex, 2026-12-04, Issue #1262 comment 7420328790), and a printer's line at the foot naming the chart on screen, a chart drawn anew in place included (`BR12` and `BR23` in `e2e/suites/broadside/dress.ts`). **The bill grows into the free height under it, down to its floor at every window** (Alex, 2026-11-05, Issue #1260 comments 6666875967 and 6668005484; at every window, Alex, 2026-12-04, Issue #1262 comment 7420328790): every gap opens, a gap between the groups (above the Land, between the groups and above the printer's line) twice what a gap between rows or under a group's gloss opens and the masthead a row's share above and below, while a held box's note stays tucked under its row; it takes all the room `placeSlip` leaves it, and stops opening at twice its own width, past which its border runs on to the floor and the blank paper above the printer's line carries a printer's flower drawn as a shape, shown once the paper holds twice its height; it follows a resize, and a choice that adds or removes rows, at once; at every zoomed rest it stands at its content's height, as it stood before it grew (Alex, 2026-11-06, Issue #1260 comment 6684513791): the Glass's first press closes it in step with the chart, finishing as the press lands, and The whole sheet, or Draw back to it, from any depth opens it the same way, finishing as the chart reaches the whole sheet, while a press from one zoomed rest to another leaves it closed throughout and any other move of the camera (a wheel, a pinch, a double click, a link that opens zoomed) has it closed in the frame the chart first zooms and open in the frame the chart reaches the whole sheet (`spreadOf` and `closingOf` in `src/site/explorer/bill-spread.ts`; `BR25b`, `BR25d`, `BR25f`, `BR25h` and `BR25i` in `e2e/suites/broadside/grow.ts`, the stop and the flower checked by eye since Issue #1273). Its dress is `src/styles/explorer/broadside-bill.css`, which the Explorer alone links, every rule scoped to `#broadside`, and no sheet another room links carries any of it: the Portfolio's slip, which stands for every room's, wears neither its border, its tacks nor any arm of its head (checked by eye since Issue #1273). **The Land and the Strand keep every row and set aside what the world on screen cannot use**: such a row stays in its group inside that group's held box, the cream ground behind a dashed rule, under a note saying what holds it and how to free it, every step in the order the rows allow it, calling the shape box by its label (Alex, 2026-12-04, Issue #1262 comment 7420328790; every step, Alex, 2026-12-04, Issue #1262 comment 7422722365), and it refuses a press rather than being disabled (`seatOf` in `src/site/explorer/land-rows.ts`); a written world holds every row both groups show, the type and the climate among them, under the sentence's own note, whose closing words are the road back to the Writing Room, standing once, under the Strand's box, until a new chart number lets it go (Alex, 2026-11-01, Issue #393 comment 6559676010; its seat, Issue #1159). At 1024 by 768 the panel does not scroll in its tallest seats, a place picked over a held count, as picked and loosened to the end, and a written counted archipelago; the slip body's foot (`#broadside .slip-body`'s bottom padding) and the lines of a held box's note (`.broadside .held-note`'s line height) are tightened to make that room (the note's lines, Alex, 2026-12-04, Issue #1262 comment 7420799349) (`BR16` in `e2e/suites/broadside/shape.ts`).

**The head cluster says where the reader is standing, on every page with a seat in the route tree.**
Exactly one element on the page carries the current-page mark (`aria-current`): the page's name on the
top line where it is one, which Today alone is, and the trail's last segment on every other. The mark is brightened
AND underlined, never colour alone; on Today the trail's last segment wears the same
dress without the mark, which its name carries. Home carries none, its wordmark being its mark, and
so does a page deliberately outside the tree. The trail's links and the Primer's press under them are parchment like the nav's, never
a dimmer ink, and at every width each clears a thumb's 24px from the cluster's other links and
controls. **Ratified at the post-use review (Issue #736):** the trail's size step under the nav, its separator glyph, the margins that clear the targets' spacing, the Gallery's first row given back its gap, and the alias link's strengthened underline. They are checked by eye since Issue #1273 deleted the cluster suite's DR13 and DR16, which held the size step, the margins, the trail's line, the underline's strength and the Gallery's clearance; the Gallery's spacing is not pinned (`handbook/errata/site.md`). The Primer's press under the trail is held to the thumb's 24px in every room it stands in by RH33 (`e2e/suites/runninghead/press.ts`; Alex, 2026-11-23, Issue #1254 comment 7111239318, Q1). **Still provisional:** the alias line's wording and whether it earns its place. The trail and the nav sharing one ink stays as `handbook/errata/site.md` records it.

**The top line is five names, and a name that opens is a press and never a page** (Alex, 2026-12-28, Issue
#1351 comment 8164639883): Today is a page; Explorer, Rooms and Help each open a menu of pages, a row to a
page and its name alone in the row; Atelier opens the chart of the atelier (`TOP_LINE` in
`src/layouts/nav.ts`; its dress is `src/styles/shared/top-line.css`). A small sign after a name says it opens,
and turns over while it is open. A name opens and shuts at a press, by a mouse, a finger or a key alike, one
at a time, by a fold the browser keeps, so it works with scripts off. Nothing shuts an open menu or the chart
of the atelier there as the keyboard goes on past it, so with scripts off its sheet stands down, and the lines
under the names come back, while focus is anywhere else on the page. A menu hangs under its own name, and
while one is open the lines under the names fade and come back as it shuts (Alex, 2026-12-28, Issue #1351
comment 8169242653 ruling 7), since it would leave half words of them at its edge. The pointing hand's note, a
card with an edge of its own, stays, and the menu lies over it as it lies over the chart. An open name stands
in dark ink on a cream ground, which its hover never wears, and its ring under the keyboard is ink inside a
wider cream. The name whose menu holds the page the reader is on is bright and underlined while it is shut,
and in the open menu that page's row says "you are here" and is not a link. Save where the head cluster's entry
above has a name run over or lain on at a larger text size, every name and every row clears a
thumb's 24px, and the dots stand 0.35em from the names (Alex, 2026-12-28, Issue #1351 comment 8166641456
ruling 6). **Provisional until the post-use review:** the grouping and the names, two presses to the Explorer,
the press in place of a hover, the names alone in the rows, the lit name told from its neighbours by its
underline almost alone, the lines that fade under an open menu, the sign, the fall a menu and the chart of the
atelier share, and what follows the reader from room to room: the chart, and the Prospect's town
(`handbook/specs/site-architecture.md`, the head cluster's links).

**The chart of the atelier is the listing, laid over the trail as a layer.** Its name on the top line,
Atelier (Alex, 2026-12-28, Issue #1351 comment 8164639883 ruling 1), opens a small
chart of the site's own shape: every route in the tree is a place and the atlas an isle off home
(`PLACES` in `src/layouts/atelier-chart.ts`, held to the tree by `test/site/atelier-chart.test.ts`),
the roads are drawn, an alias is a dashed track, home sits at sea as a ring, and a pin stands on the
page's own place, which is the one place that is not a link and carries no page mark. Pull it and
the menus and the trail still reach every page. The shell's script adds to it and to every menu what a fold
lacks: Escape, a click elsewhere, focus leaving it and leaving the page shut it (`bindHeadFolds` in
`src/site/shared/shell/head-folds.ts`).
Its panel stands inside the head cluster, so it rides with the cluster on every page and keeps its
place on the 1024 page; the cluster rises above the room's furniture while it is open, so none of
the room's furniture paints over it, the carried sheet, the desk notice and the veil alone standing above; a closed fold's content stands down by display, since a script reading
it otherwise finds its boxes. On a window too short for it the panel is cut at the window's foot, a
cost recorded in `handbook/errata/site.md`. Every word on it wears a wide outline in the panel's own
ink, so the roads and the coast stop short of the names. **Provisional until the post-use review:**
the drawing (the coast, the places, their ranks and labels, the roads, the atlas isle), its seat under
Atelier, the panel's size, opacity and seat, the key
line, the outline, and the cut on a short window.

**The Primer's pointing hand** (Issue #1155 rulings 1, N2, N3, M4; Issue #1248 item 5; Issue #1253): a reader who arrives from a Try it finds each control the step names ringed in gold over a walnut line with a breathing halo, the house's manicule left of the first, and a slim note under the head cluster's trail and the Primer's press with the step in hand, the road back to its step on the Primer, "‹ Back a step" to the step before it in the same room of the Primer, which a room's first step has none of, and the press onward, those two each opening their step at that step's own address (`buildNote` in `src/site/shared/primer/hand-note.ts`), save that where the step onward stands on this step's own address and opens with acts its address cannot carry, as the Print Room's thumbnail and keep steps open on a bound atlas, the press onward moves the hand onto it in the page, with no load, so what the reader made stays, and the address keeps the room's own photograph with that step's key in place of this one's (`movesInPlace` in `src/site/shared/primer/hand-steps.ts`; `mountStep` in `src/site/shared/primer-hand.ts`); a step the room sees done is sealed, and the note says what it did: its own "what you will see" sentence stands beside the seal in place of the instruction (`markDone` in `src/site/shared/primer/hand-note.ts`); a step that cannot apply on this device carries its mark. Where no control the step names stands, the ring holds the first of the step's opening acts whose control stands, a wait counting only where it is the first of them: so on the Chart Table's first step and the Portfolio lesson's second, which open by waiting for the survey's turned-up corner, the corner is ringed once it shows; and an opening press counts as done while its control and a wait after it both stand, so once every opening press is done the ring holds the first of the step's own acts whose control stands, as the first thumbnail of the Contents on the Print Room's thumbnail step once the atlas is bound (`ringTargets` in `src/site/shared/primer/hand-geometry.ts`). **Provisional until used (Issue #1258 comment 7248831022, ruling 6):** the ring on the turned-up corner. A step whose road leaves for another room is sealed at a press of that road, never on arrival, and the press carries the step to the room the road opens, where its note stands done, saying what it did, with the road back to its step on the Primer, "‹ Back a step" and the press onward, those two each opening their step at that step's own address, and with no ring and no manicule, since what the step names stands in the room it left; a press the room holds back, as the Journal's road holds its first to ask "Leave the voyage?", carries nothing, and nor does a press on a road that is a link made with a modifier key or another button, which the browser opens apart (`leaves` in `src/site/shared/primer/shape.ts`; `watchRoad` in `src/site/shared/primer/hand-watch.ts`; `roadStep` in `src/site/shared/primer/hand-steps.ts`; `PW1` in `e2e/suites/primer-reading-room.ts`). **Provisional until used (Issue #1258 comment 7248831022, ruling 1; comment 7259162831):** a road carrying its step into the room it opens, the Gallery's plates among the roads, the step sealed at the road's press. Where a step names more than one control, each has a ring of its own and what lies between them stays clear, the manicule at the first the sentence names: a word set in a press rings the whole press, the words on one row of the Explorer's ledger ring as one control, and two rings that would stand under ten pixels apart, where their lines would meet, are drawn as one (`ringsOf` in `src/site/shared/primer/hand-geometry.ts`; the press and the row are found in `controlBoxes` in `src/site/shared/primer-hand.ts`), so on the Print Room's impression step, and on its road step once a road is chosen, the list and the poster press each take a ring. The note's done row stands beside the step's sentence where the two fit on one line, and on a line of its own under it, to the right, where they do not, so the sentence is never squeezed beside the row; its presses wrap onto a further line where the row is still wider than the note, and the onward press keeps its words on one line, and a step's words are kept short enough that the whole press is at most `ONWARD_MAX` characters (`test/site/primer-hand-steps.test.ts`), so that line stays inside the narrowest note (Issue #1385; Issue #1458; `PH9` in `e2e/suites/primer-explorer/hand.ts`). The note is part of the head cluster, so the chart is fitted under it and it rides the cluster's slide; in the Gallery, which hangs its plates with no stage, the first row of plates keeps its gap under it (`--primer-slip-h` in `src/styles/shared/primer-hand.css`). Under reduced motion nothing breathes; on paper none of it prints. **Provisional until used (Issue #1258 comment 7249018551, ruling 11; comment 7248831022, rulings 2, 3 and 5; comment 7258073941):** how many rings a step draws, what each encloses, how close each sits and which ring the manicule points at (ruling 11), the sentence a done step says beside its seal (ruling 2), the note's row with its press back a step, waiting and done (rulings 2 and 3), and the press onward that moves the hand in place, with the ring on work already done (ruling 5, as comment 7258073941 ruled it).

**The chart of lessons** (Issue #1155 comment 7136681098; Issue #1257) stands under the open room's step on the Primer's sheet (Issue #1392 D2), and across the head of the sheet with scripts off: the chart of the atelier's coast, places and roads drawn again on the chart's own paper, every place named as the rooms name themselves and those the Primer does not teach drawn pale, and round each room it teaches a ring of marks, one to a step, a lesson parted from the next by a gap. A step this browser has sealed is a red mark, a step this device cannot take and has not sealed a dotted one, and the road from home to every room holding a seal is inked red, The Seed of the Day and the Gallery, which no road reaches, inking alone. The room open on the page stands in a gold light, with the house's manicule at its next step this device can take; the hand keeps the seat that step gives it, across a room's name where it falls there, as it does the Explorer's on a first visit, and takes no press, so a press on that name still opens the room (Issue #1257 comment 7144617260). A press on a room's place, name or ring opens that room on its next step, the page brought to its top. It is drawn at build from `PLACES` in `src/layouts/atelier-chart.ts` and the Primer's ladders (`chartOfLessons` in `src/layouts/chart-of-lessons.ts`) and inked by the page's script (`inkChart` and `lightChart` in `src/site/primer/chart-ink.ts`); with scripts off every mark stands open, and on paper the light and the hand print as nothing. Its title, `CHART_TITLE` in `src/site/primer/words.ts`, stands over the frame as a heading in the lesson heads' small capitals (`.col-title` in `src/styles/shared/chart-of-lessons.css`), and the drawing carries none of its own (Alex, 2026-11-28, Issue #1258 comment 7249018551, ruling 10, and comment 7249297584). **Provisional until used (Issue #1258 comment 7249018551, ruling 10):** the title and the key line.

**A document room** is the sheet instead. It keeps the band and the footer because it scrolls, and it
replaces a table of contents with an **index slip** that inks the section being read, as the page scrolls and whenever the sheet changes what it shows (`inkOnChange` in `src/site/shared/index-ink.ts`), and keeps it in
view. **Where its list runs past the slip, the list fades evenly into the paper, `--index-fade` deep,
at the slip's foot while more lies below and at its head once it has scrolled**
(`src/styles/shared/document-room.css`), and that fade stands in place of the rule that no row is cut
at the slip's edge at 1024 by 768. The row the slip keeps in view, and an index link a keyboard
reaches, stop just clear of the fade, so they stand in full ink (`inViewBy` in
`src/site/shared/index-ink.ts`) (Alex, 2026-11-12, Issue #1363 comments 6834904585, 6834927955 and
6836048723). **The Primer's index lists every room and the open room's lessons alone**, and every
lesson with scripts off (`bindPrimer` in `src/site/primer/bind.ts`; Issue #1363 comment
6834904585). Folding the index hands the sheet the width, in one smooth settle, and gives it back the same
way. **The band buys the ground for what the cluster carries**: its height is keyed to the
cluster's contents, never to a page's name, and raised only on a room that renders a band.

**The Primer's sheet shows the open room one step at a time** (Alex, 2026-11-25, Issue #1392 comment 7179714830, D1, D2, D4, D5, D6; 2026-11-26, comments 7199849912 and 7201280596): the step under its room's and its lesson's heads, above the chart of lessons, with Skip under it, Back beside Skip on every step but the room's first, and the hand's own count; Skip moves on and keeps nothing, and a press on Skip or Back keeps the keyboard on the walk; back from a Try it, by the hand's road or by the browser's Back to the page it kept, a Done line with the step's seal and what it did, its own "what you will see" sentence, stands above the next step; a room's end shows its road onward with "‹ Back a step" at the left of its line, which shows the room's last step again, and the last room's end, which no road leaves, shows "‹ Back a step" alone (`show` in `src/site/primer/bind.ts`); once every step this device can take is sealed the closing stands where the step stood; an address naming a room, a lesson or a step, whether followed from another page or pressed on this one, lands the page at its top, the page holding its address back from the browser's own jump (`holdAddress` in `src/site/primer/hold-address.ts`), and so does a reload of the page; with scripts off and on paper the page is the whole guide (`landing` in `src/site/primer/walk.ts`). **Provisional until used (Issue #1258 comment 7248831022, rulings 2 and 4):** the Done line (ruling 2) and the end and its Back a step (ruling 4).

**The document sheet is a raised parchment panel** (Issue #461 comment 5418660767, ruling 3, ratified after live use at Issue #454 comment 5531575169, ruling 21): `--parchment-panel` under a faint lit wash, a tan border with the double outline the hairlines give it (The palette, by role), a 26px corner bracket in the same tan at its top left and at its bottom right, and the stage's chart-ink shadow (`--stage-shadow`), all of it `.sheet` in `src/styles/shared/document-room.css`.

**Q & A and the Glossary set their prose as a ruled broadside** (Issue #461 comment 5418660767, ruling 4, its column width superseded by Issue #462 comment 5459586757, document-room ruling 3, and comment 5462811529; ratified after live use at Issue #454 comment 5530746858, ruling 15, and comment 5531575169, ruling 22): the prose flows in columns at least 22rem wide, two at 1280 with the index open or folded, with a `--line-faint` hairline between them, and every section head spans them all (`.columns` and `h2` in `src/styles/shared/document-room.css`). The Primer's sheet is no broadside: its lessons are read in order down one column, as its round drew it (`.primer` in `src/styles/primer/index.css`). No check reads the sheet's dress, and the only one on the columns is the width `IX1` holds in `e2e/suites/document-rooms.ts`; the rest of both is checked by eye.

**A room's name stands in the corner, not on the sheet.** Exactly one `h1` per page, and it is the
first heading; the wordmark is the `h1` on home alone, because home is roomless.

**When an overlay takes the room, every member of the inert set sits INSIDE the scrim host's
subtree.** That is the whole of what the set owes. A click over an inert subtree retargets to its
nearest live ancestor, so a member outside the host retargets to something that is not the scrim and
is dead with no way out. Painted extent is a separate, visual question: a fixed wash may sit off an
inert region the page has scrolled without any harm, because the body is that region's host too.

**Which scrim shape belongs where follows the chrome.** Where the chrome rides the page, a fixed
scrim is the defect, because an open overlay scrolls away from it; where the chrome is fixed, the
mirror defect is an absolutely positioned one. Read the chrome first, then choose.

**The kit is lifted at second use, never at first** (#487). A piece is written in page CSS where it is first
needed; when a second room needs it, it moves to the shared sheet and a component in the same change,
and the first consumer is repointed. **No kit rule reaches home but the Glass's** (checked by eye
since Issue #1273): a panel home shares with the rooms is written again in home's
own sheet, as its seed box's, its legend's and its head cluster's are. Anything still used once
stays put. **A page seats a component;
it does not re-dress it.** A page may give its own element inside a piece a face, and may ink a row
under its own state, but an arm made only of kit classes may set no colour, border, shadow, font or
tracking. `vellum/css-kit-not-redressed` refuses exactly that.

**When the reader is zoomed in, or the room has no stage, or the sheet is floored under the chrome,
the furniture stands on a backing; at rest on a chart fitted clear of the chrome, the chrome
carries none.** **Zoomed, every corner but the Glass stands on home's crisp panel** (Alex,
2026-10-22, Issue #988 issuecomment-6352761013): the head cluster, the chart folio, the legend row
and the room folio, on a short window as on a tall one, so a zoomed chart room's corners read
alike, each the same as home's legend row; the Reading Room's strip stands on the same panel there,
drawn over its own fade and meeting the chart folio's panel, and its told line's year takes
parchment on it (Alex, 2026-10-24 and 2026-10-26, Issue #1052 issuecomment-6427899901 and issuecomment-6427927879). Each panel
stops short of the window's edge at the room folio's margins, save the edge a
slid piece has passed, which its panel runs off with it (Alex, 2026-10-23, Issue #996), and
where two panels meet they overlap. On it the chart folio's survey line and coordinates, and the Explorer's
section mark beside the Press, take parchment, without which they read under 4.5:1 over a pale
chart (`EZ1` in `e2e/suites/stage/zoomed.ts`). **Provisional until the post-use review:** the crisp
panels under the cluster, the chart folio and the strip, their margins at the window's edge, where
two panels meet, all four corners crisp on a short window, and the parchment on the folio's lines and the told
line's year. **With no stage, and on home, every corner but the Glass stands on the crisp panel at all times**
(Alex, 2026-10-24 and 2026-10-26, Issue #1052 issuecomment-6427899901): the Gallery's cluster,
legend row and room folio, and home's cluster as it rides the page; neither room's cluster slides
away. **Provisional until the post-use review:** the crisp cluster on home and in the Gallery.
**Over a floored sheet at rest they all stand on the cluster's blurred pool instead** (Alex,
2026-10-06, Issue #762: soft): the legend row's pool box ends inside the rise gap above the chart
folio, so no backing box lies over another piece's lines, while its blur reaches a few pixels over
the caption's top line, which is why every line there is read as it is painted, at 4.5:1 or better
(no check reads it as painted since Issue #1273 deleted `NS1`; `EA4` in `e2e/suites/stage/stage.ts`
reads computed ink against the painted ground, and the pool's blur is checked by eye). Over a floored
sheet the strip alone takes none: its lines stand on its own fade, and a pool there would lie over
the chart folio and the Glass. The room
folio's pool reaches only a little way toward the nav there.

**The legend row never takes a real padding.** Its seat gives it its width, and the footing that
looks like padding is the row's own pseudo-element drawn at those insets, so the row's box, which the
seat and the fit both read, never changes. A real padding on it wraps the roads.

**The desk notice is a note, never a wall.** A phone that had to shrink the page to fit sees the
Notice to Travellers: a tilted parchment stamp above the foot of the screen, or of the desk frame where the frame stops short of it, edged in a dark double
rule with a close walnut halo so it stands clear of the page beneath it, and sized in units of the
shrink so its text reads at 16 pixels on the phone's own screen, re-fitted when the phone turns. It
shows on every page the layout renders until "Continue anyway" is pressed once, then never again in
that browser; the served atlas, which carries none of the site's scripts, takes the fixed viewport
without it. It takes no focus and blocks nothing beyond its own footprint, though its halo dims the
page close around it while it is up; it sits under the first-arrival veil, prints as nothing, and
stays hidden with scripts off. Who sees it is `noticeDue` in `src/site/shared/shell/desk-notice.ts`, which
reads the page's own shrink. Never gate it on a screen size alone, which Brave disguises: a
screen-size test enters only as a second way in, for a browser that does not report the shrink. Nor on
a coarse pointer alone, which every tablet reports. **Provisional until the post-use review:** its
look, its words and its seat.

**A new component's CSS goes in its own sheet.** Fold it into an existing one only if a separate
sheet breaks something or costs performance; the rosters a new sheet joins are never the reason,
and what those rosters are and what each costs is `handbook/specs/site-architecture.md`'s.

**Derive a clearance from the token, never from either literal.** The panel-width token is redeclared
per page by design, so a clearance computed from a remembered value is right on one page and wrong on
the next.

**A multi-column index puts its entries level across columns**, so a reading spy that takes the last
entry above the line in document order marks the wrong column. Take the entry nearest the line from
above, break a tie to the earlier, and bound it below the section head, which is what `entryAt` in
`src/site/shared/index-ink.ts` does. The same geometry is why such a list is allowed to FLOW in
columns rather than being sized as a grid: a flowing list rebalances itself when an entry is added,
where a grid sized for today's entries spills.

## The voice

Vellum speaks in a period register, and the copy is designed, not written afterwards.

**A road out of a room is two lines: a verb, then a place.** "Take to / The Print Room". "Read the
journal in / The Reading Room". "See the road's end in / The Prospect". The verb line and the room
line wear different faces and different inks, and the pair is one component. A press that acts on the
sheet itself rather than going anywhere wears the same dress as a button. **A road out of a row or a
card that already names its places is one line, a verb on the thing**: the place card's "Take the
road" (Issue #428), and the journal's "Take this road" on a road leg's row, which stands pale and says
"Not reached yet" to a screen reader until the voyage reaches its row, and asks "Leave the voyage?"
before it goes (Alex, 2026-11-04, Issue #434 comments 6643897113, 6643975537, 6645742777 and
6645788043). **Provisional until the post-use review:** the journal press's gold dress, its own line
under the entry, its pale wait and its spoken note, the last entry standing plain, and when its
question closes.

**A slip introduces itself the same way**: a verb, a title, and a "where" line that says what is
inside. "Make one / The Broadside / the land, the strand, and the hand that dresses it". "Watch one / The
Journal / the survey sails first, and the history follows".

**Instruments are named for what they are, not for what they do.** The camera's group is called
Camera, but the house calls the piece the Surveyor's Glass; its presses read "Draw nearer", "Stand
off", "The whole sheet". A waiting frame says "Drafting…". A download offers "the engraving (SVG)".
Print options speak of the engraving itself, an impression, a finer impression.

**Name a new thing in that register**, and name it at the sitting rather than in the code. The Chart
Table's round named the table, its handle, the sheets on it, the road, the page and the address key
all at once, and checked the key against every key already in use.

Rules that catch drift:

- **A count in prose is derived from the thing it counts**, never written twice. A guard reads the
  roster and reds when the two part company.
- **Do not invent a fact for flavour.** A first draft of the glossary claimed a Japanese place name
  was voiced when it is not, and every glossed word must be traceable to a culture's own name
  templates, or no world can print it.
- **A glossed section runs to a small band of terms**, and a section that runs over is named as an
  exception rather than left to look like drift. A section under the floor is fine: the floor binds
  only the sections that introduced it. The test "the Glossary keeps its #353 shape in
  the built page" in `test/site/built-pages.test.ts` holds the cap and the named exceptions, read on
  the built page.
- **A homograph takes the period form**: one headword whose senses run together, rather than a second
  entry under the same word.
- **Culture sections are ordered alphabetically**, not in the order of the roster that generates
  them. The roster's own order is load bearing elsewhere, so the page may not be reordered to match
  it and the roster may not be reordered to match the page.

## Colour, contrast and legibility

**The floor is 4.5:1, and it is measured, not judged** (the plate reads on #458, #461, #464, #465
and #525 are where the misses below were each found). Every contrast miss in this project was found
by measuring; none was found by looking. The pattern repeats so often it has a shape: the mockup's
face is `--ink-faded` or `--line-tan`, and at small sizes on the deep or on a panel that lands
between 2.8:1 and 4.0:1, so **the shipped face goes up a step, to parchment on the deep or ink-brown
on a panel.** Assume a small label taken from a mockup needs this until you have measured it.

**Make a word quieter by setting it smaller, never in a fainter ink** (ruled with the nav round's stills, Alex, 2026-09-22, Issue #513 comment 5781877210): a link or a label that must recede beside its neighbours steps down a size and keeps an ink that clears the floor, as the trail's links do under the nav (The room and its furniture). A separator between links is a word for this rule too: it takes its links' ink, or the brown on a panel, at full size and full strength (Alex, 2026-12-03, Issue #1190 comment 7396281523, D1).

**Neither faded ink is a word's colour**, in a sheet or in the CSS the code builds (Alex, 2026-12-03, Issue #1190 comment 7396281523, D6): `--ink-faded` reads 3.93:1 on the panel and 4.33:1 at best on bright parchment, `--ink-surveyor-faded` read 3.04:1 on the panel, so neither clears the floor on any ground the screen paints. `vellum/css-no-faded-word` (`scripts/lint/sheet-ink.ts`) refuses one, and a ruled sign stands only as a `FADED_SIGNS` entry there. What that rule cannot see, an ink dimmed by opacity or alpha, an ink reaching a word through a custom property, a passing ink on a ground it fails, is `vellum-plate-reader`'s to measure.

**A press whose only face is a glyph is held to the same 4.5:1**, the slip's fold mark among them
(Alex, 2026-11-02, Issue #1160 comment 6569036260): the house keeps one floor for every glyph a
reader reads, and no lower one for a mark that is part of a control (`SB20` in
`e2e/suites/specimen/slip-ink.ts`). **The Glass's presses stand on their own fill of chart ink at
0.85**, the top stop of the corners' crisp panel, over which their parchment glyph reads 6.48:1 even
on white, so it clears the floor over any chart that runs under them, zoomed, floored or on home
(Alex, 2026-12-01, Issue #1098 comment 7329411632; `EZ5` in `e2e/suites/stage/glass-presses.ts`).
**Provisional until the post-use review:** the Glass's deeper fill.

**The floor has three exceptions, each a sign and not a line to read** (Alex, 2026-11-12, on PR
#1368, for the first two, and Alex, 2026-12-03, Issue #1190 comment 7396281523, D4, for the third).
**The words inside the index slip's fade** (Issue #1363 comment 6836048723) fall under 4.5:1
on purpose, to about 1:1 at the fade's very edge, as the sign that more of the list lies beyond, and
the slip is scrolled to bring a line to full ink before it is read. Every line wholly outside the
fade still reads 4.5:1 or better, which `vellum-plate-reader` measures whenever the fade or the
slip's inks change. **The journal strip's rows not yet inked** (`.rf-log-strip li` in
`src/styles/shared/reading-frame.css`, Issue #434) are dimmed under the floor on purpose, as the
sign of rows not yet reached, and come to full ink as each is inked. **Home's Notice to Mariners**
(`.notice-stamp` in `src/styles/index.css`), the mockup's decorative stamp over the chart's sea, is
kept at half strength in its pale inks on purpose, its words about 1.7:1 and its head about 1.3:1,
as the ruled decoration it is (Issue #454 decision 2): it is hidden from screen readers and not a
line to read, and `FADED_SIGNS` in `scripts/lint/sheet-ink.ts` names it.

**Sample a ground with the median of a wide run**, never a single point, and never a maximum or a
minimum: a maximum passes on one bright control sitting under the sample, a minimum fails on one
hairline crossing it, and the point you assumed was dark may be the parchment chart.

**Sample the ground UNDER the ink, not beside it.** Isolate the glyph pixels by rendering the ground
without the copy and diffing the two, sample the ground in a small halo around those pixels, take the
worst case, and make the guard model that same ground and assert it, not only the ratio divided by
it, since a walk up the ancestors' computed backgrounds cannot see a pseudo-element's paint under the
text. A number measured beside the text is a number
about a different place, and the error runs both ways: a ratio taken from the bright outer edge of a
radial ground overstates the margin, and one taken from a dark neighbour understates it.

**Measure a see-through panel against what shows through it**, never against its own ground alone: lay it over the page's busiest content, a heading and a paragraph, and read its words against what ghosts beneath them, at full scale and at a 2x crop (`.atelier` in `src/styles/shared/chart-of-the-atelier.css`, whose opacity the nav round's plate read raised for exactly that, `design/nav-wayfinding/README.md`; Alex, 2026-11-25, Issue #1491 comment 7181750605).

**Judge lettering inside a drawing the page scales at the pixels it renders**, never in the drawing's own units: once a label renders below about 5px the right ink no longer makes it read, so set a drawing's text sizes and strokes for every size the page gives it, and check every pair of its labels for overlap at that size (`design/nav-wayfinding/README.md`, the same plate read; Alex, 2026-11-25, Issue #1491 comment 7181750605; `CL5` and `CL6` in `test/site/chart-of-lessons.test.ts` hold the chart of lessons' names apart).

**Removing or changing a ground owes the whole surface a sweep.** When a fix changes what a surface's
background *is*, re-measure everything standing on it, not just the element the issue named. A dark
pool had been covering a phone sheet, and four separate things were leaning on it without anyone
knowing, including a keyboard focus ring that fell to about 1.0:1.

**A lens over the chart never puts paper under the chrome where it lies past the sheet as the sheet
lies on screen.** There the loupe shows opaque chart ink, so every piece of chrome painted over that
part of it keeps a dark ground (Alex, 2026-10-21, Issue #751: the cream folio, masthead, room folio
and Glass read as low as 1.07:1 over the light lens before). It answers what the panels answer for a
pale chart reaching the chrome while zoomed, but opaque, because the lens lies under the fog and the
panels above it: in a chart room the fog paints above the stage, and a darkness of 0.92 or 0.95 under
the fog's peak leaves the faintest chrome ink under 4.5:1.

**The focus ring is one face**, ratified on #324 and pinned: a control that draws its own is
conforming, not inventing. It is drawn *outside* the control, so it stands on the surrounding ground
and is measured against that ground. Where a ring's contrast leans on a footing, it is scoped with
that footing.

**A refusing press dims by swapping its ground, never by opacity.** Opacity takes the face under the
floor, where a cream ground under full-strength ink keeps it far above it (`.pc-lay.dim` in
`src/styles/shared/living-chart.css` carries the measurement). The press stays pressable rather than
`disabled`, so a keyboard reader still reaches it and hears why it refuses. **The one ruled
exception is the journal's pale "Take this road"**, which carries no address until the voyage
reaches its row, so no click of any kind leaves the room early and Tab passes over it until then
(Alex, 2026-11-05, Issue #434 comments 6647404370 and 6647997725; `paintSeat` in
`src/site/shared/living-chart/voyage-log-panel.ts`).

**Controls sit in three radius families, descending**: panels, then slips and controls, then chips.
Warnings are panels, not slips. Beside them: one standard control in the cream fill, one dark primary
whose text is chart paper, one featured gold action, and the overlay presses of the
Glass, whose own fill of chart ink lets a little of the chart show through while their glyphs keep
the floor (the paragraph opening "A press whose only face is a glyph").

**A control a reader types into, a field or a select, does not go below a 16px font in the corner chrome, in the legend row's head or on the Broadside's slip** (Alex,
2026-11-01, Issue #1140 comment 6551936310; the legend row's head, 2026-11-03, Issue #433 comments 6620144566 and 6623587000), because a smaller input font makes iOS Safari zoom the page on focus; the Broadside's
dropdowns and shape box are held to it by `BR21` in `e2e/suites/broadside/dress.ts`; the Print Room's two dropdowns are checked by eye since Issue #1273 moved PR36 to a unit test, which reads no resolved size. A press takes no typing and keeps the size of the line it rides, as a name on the top line does.

**On screen every page is laid out for 1024 wide and up, and nothing is designed for a narrower
window**, a desktop window zoomed until it is narrower than 1024 included: what a narrower window
and a phone get is `handbook/specs/site-architecture.md`'s, and a room's half is "The room and its
furniture" above.
**The head cluster and the room's right-hand corner never overlap, at any width from 1024 up:** a
room folio line, a control or a widened corner is written to fit beside the cluster rather than
accepted as a squeeze, the top row holds it by script, with scripts off nothing does
(`handbook/errata/site.md`), and `CO1` in `e2e/suites/corners.ts`
holds the Print Room to it. A deviation that is knowingly shipped is recorded with its measurement, not
left silent, because an unrecorded one reads to the next session as a defect and gets "fixed" back.
**A panel that quotes generated prose is sized for no copy in particular, because generated prose
has no length and a panel sized for the copy you measured overflows on the next seed**: give it a
definite width and cap it to the box it stands in, rather than letting it shrink to the room beside
whatever it points at. `P19` in `e2e/suites/cards/cap.ts` holds the place card's height to its box.

## Gesture

**A hover gesture promises navigation** (#289, ratified at #324's post-use feel review). A tip on
something that goes somewhere is the house's
gesture; a tip on something that does not is a false affordance, and the glossary term tip was
removed for exactly that reason. A non-navigating gesture is either a chart instrument, which is its
own ratified class, or it goes on the list awaiting a ruling. A new tip joins one of those lists
consciously, or `vellum/css-tip-goes-somewhere` refuses it. **The one ruled exception**: a mouse
brought to rest on a zoom room's thin top or bottom line, or on the Reading Room's strip where its
slid folio's panel lies beneath (Play's lower half and the strip's foot), brings the head cluster or
the chart folio back (Alex, 2026-10-22, Issue #989, ruled for that use alone; every zoom room, Alex,
2026-10-23, Issue #997). It reveals rather than goes
anywhere, carries no tip, and is no precedent for another reveal.

**Where touch is the main pointer a finger belongs to the page until the reader gives it to the
chart**, with the Glass's manicule (Issue #778): a pinch zooms the page and a swipe scrolls it, on the chart and
off it, except over an open place card, whose own vertical pan keeps a pinch that starts on it from the page
(`handbook/errata/site.md` holds it). How the camera stands down is `handbook/specs/explorer-doctrine.md`'s.

**A tip on an inline element needs `display: inline-block`** or the transform silently does nothing.
And an inline-block takes its baseline from its last line box, so a wrapping list item drops its
bullet beside line two: such a box pins `vertical-align: top`, which `vellum/css-inline-block-bullet`
holds. Never "fix" that by going back to `display: inline`, which kills the tip.

**How an affordance gate is written**, and why never on absent hover alone, is
`handbook/specs/cascade-traps.md`'s.

**A real tap fires the compatibility hover and focus events BEFORE its click**, and the tap's own
press light-dismisses an open auto popover first. So a press that toggles a popover needs the hover
and focus paths standing down on a touch-primary machine, and it needs the dismissal recorded
SYNCHRONOUSLY: the popover's `toggle` event is queued and lands after the click, while `beforetoggle`
is its synchronous twin. Without that record the closing half of a tap reads as an opening one and
the note re-shows. The working shape is `src/site/explorer/footnotes.ts`.

**A footnote's note opens under its mark's row, and above it wherever it would come within 8 px of the window's foot** (Alex, 2026-12-01, Issue #1189 comments 7331572212, 7331581419 and 7332201453). The row is the ledger row the mark labels, or the band it stands in: for the Press's mark the whole Press, its head line included, so the note never lies over "The Press". A note that fits on neither side opens on the side with more room, as the shape box's list does (`opensUp` and `seatNote` in `src/site/explorer/popover-seat.ts`).

## Motion and ceremony

Motion is design material here and it is ruled like the rest.

**Time a motion by its role, through that role's token in `src/styles/shared/motion.css`** (Alex, 2026-07-04, Issue #125, the Paper & Ink doctrine). A gesture of paper, a lift, a press, a tip or a fold, runs 160 to 340ms on an ease-out (`--paper-quick`, `--paper` and `--paper-settle` on `--ease-paper`, and the slip's fold `--fold` on `--ease-fold`), and the camera's glide takes `--glide`. A ceremony of ink, a coast drawn or a wash dried, runs 500 to 1500ms (`--ink-draw`, `--ink-dry`), and a redraft, which plays at every settle, runs its own shorter grade (the `--redraft-` tokens). The unfurl is the one ruled exception, 500 to 700ms on a stiff start that flexes past flat (`--unfurl` on `--ease-unfurl`), and a hover's preview of it runs about 60% of that (`--unfurl-quick`). A sheet turned over takes `--turn` on `--ease-turn`, and the verso's flip `--verso-turn`. Paper settles and never bounces: one ease-out, with at most a hint of overshoot. A stagger steps 40 to 80ms and has no token. **A new motion in one of these roles takes its role's token**, never a duration or a curve written out (Alex, 2026-11-25, Issue #1491 comment 7181750605); where a sheet still writes one out, `handbook/errata/site.md` records it.

**A ceremony is an arrival, and how often it plays is a ruling.** The homepage's veil plays once per
sitting and any click or key skips it (#457, ratified at #454 ruling 20); a room's landing ceremony
plays on every arrival (#461, ratified at #454 ruling 21); and the Wayfarer's Ribbon's ink-in, its
strips revealed one after another up the scroll, each along a soft moving edge, plays on the first
plate of a visit and on Turn about, never on a journey picked (Alex, 2026-09-03, Issue #432;
`src/site/ribbon/ink.ts`), and a press on an itinerary row ends it (the builder's call at Issue #432,
which Alex left to the builder). None is a default to reason from: a new surface asks which it is.
The ink-in's other parts are settled too: what each strip hides while it waits and what shows
there, its wait for the room's landing, the plate standing still under the pointer while it inks,
and its interruption policy.

**The sheet settles onto the desk, then the chrome inks in.** That is the order, and it is quicker and
subtler in a room than on the homepage. In a room the sheet, or the stage, settles in 0.55s on `--ease-fold`'s curve, and the chrome inks in over 0.5s from 0.18s after the settle begins (`sheet-land` and `ink-in` in `src/styles/shared/shell.css`; Issue #461 comment 5418660767, ruling 6, played on every arrival by comment 5459457663, and ratified after live use at Issue #454 comment 5531575169, ruling 21). No check reads either timing's value. Neither timing has a token yet, and each sheet that plays the landing writes both out again, which `handbook/errata/site.md` records.

**Reduced motion is the control, not just a courtesy.** The shared motion sheet zeroes every animation
and transition delay and cuts every duration to 0.01ms under `prefers-reduced-motion` with
`!important` (near zero, not zero, and a transition on every property wherever no rule names
which ones transition: `handbook/specs/cascade-traps.md`), and three things follow:

- **A functional animation is not a ceremony.** A timer or a progress indicator that must keep running
  needs its own same-origin `!important` exemption at higher specificity, or the blanket stops it.
- **Overriding an `!important` rule takes `!important`**, including from a `noscript` block, because
  author-important beats author-normal before source order is consulted at all.
- **Reduced motion is the honest control for a timing question.** When a defect might be ceremony
  timing rather than a real layout or paint fault, the reduced-motion run collapses the ceremony and
  settles it. It is also how two builds are compared without the compositor's text antialiasing
  producing a residual on identical geometry.

**Read the preference live.** A component that freezes the media query at construction stops responding
when the reader changes the setting.

**A piece that follows the camera moves on the camera's own frame and eases only where it starts to
move while the camera stands still.** A zoom room's slid head and folio are written on every camera
apply with no transition and take a timed ease for a hold, an arming or a re-measure that moves
them; a camera move inside that ease rides it to the follow's value rather than jumping, and the
follow is exact once it ends; under reduced motion they do not travel with the zoom, home short of
the fill depth and away at and past it.

**A piece seated by a transform is placed with the individual properties**, `translate` and `rotate`,
because the house lift writes `transform` and would replace the seat.

**An entrance animation with a `both` or `forwards` fill pins its final keyframe's transform at
animation-cascade priority permanently**, silently killing any hover transform on that element
afterwards. A shadow escapes if the keyframes do not own it. Only a rendered probe found this.

**That final keyframe is flat.** A 3D transform left filled on an element, even
`perspective(900px) rotateX(0)`, keeps it on a layer of its own that the compositor resamples, so the
place card's text read soft inside the magnified chart (Issue #751). So a 3D entrance rests flat.
Where the motion's last tilt must be kept, it is held at 99.99% and the final keyframe is
`transform: none`, which keeps every frame and fills flat (`paperUnfurl` in
`src/styles/shared/motion.css`); an entrance that need not fill takes `backwards` and rests on its
element's own
style (`prospectUnfurl` in `src/styles/reading-room/index.css`).

**A one-shot ceremony needs its own guard rather than an end event.** Hiding an element mid-animation
fires no animation event at all in Chrome, so a ceremony that must not replay cannot record that it
ran by listening for its own end. The recipe is a pair of rules:

- **The trigger is a class the host applies, never the hidden attribute.** Restoring display starts
  an animation afresh, so a rule gated on hidden replays the ceremony every time the element is shown
  again. `.rf-arrival` in `src/styles/shared/reading-frame.css` is the shape to copy.
- **The class retires when nothing is animating**, on the animation end plus a check that no
  animation is still running, AND deterministically at the top of the host's own draw. The second
  half is not belt and braces: it is the only path that runs when the first event never fires.

**A host that plays an arrival carries the arrival rules in its own page stylesheet**, scoped to its
own mount, or the ceremony is silently inert and its cleanup never runs.

**The voyage ship is the only plan-view object on the sheet**, top down solely so that turning it to
its heading works. That is why every other moving mark is a profile glyph that FLIPS east to west and
tilts, rather than rotating: a profile glyph has an up, and a full rotation lays it on its beam ends
on a northward leg. The tilt's own constant, and what moving it costs, are
`handbook/specs/region-and-voyage.md`'s.

## Print

**Print is paper.** The band, the head cluster, the slips, the instruments, the fog and the vignettes
print as nothing. The chart prints, the sheet prints as paper in one column, and the folio stands in
flow at full width, on the paper and not on its panel (the panel is a screen thing, painted
screen-only; in flow on paper an absolute panel resolved against the whole page, #538). Each room
stands its own furniture down as it converts. The take-home artifacts
are the atlas download and the Print Room's own output; the rest of the site is a screen.
On screen a stray edge hides inside a room's own side padding, but on paper the page box IS the
container, so a full-width bordered box counts its border inside its width or it prints past the
edge (#565, the Gallery's plates 2px over at a phone page and at Letter alike).
The stage's message boxes print as nothing too, in every chart room (#566, ruled 2026-09-11): the
status pill with its scripts-off notice, and the render-worker warning that stands on the notice's
own seat. The pill reports a draw that is over by the time the page is paper, and every one of them
is absolutely seated, so on paper the box resolves against the page box: the pill's laid a grey slab
that read 2.6:1 below the chart at phone width and about 3.0:1 across the chart itself at letter
width.

**A state expressed as a `:checked` or an open class needs its own print stand-down**, because state
survives the print stylesheet unless something says otherwise.

**A plate on a page the reader is meant to save as PDF carries no `loading="lazy"`.** A lazy plate
below the fold snapshots blank, so the page takes the eager default and authors nothing: this is a
prohibition, not an instruction to add an attribute. It is scoped to the printed page. The atlas
download is a heavyweight embed a reader scrolls rather than prints, and `handbook/specs/rulebook.md` ratifies
reserved frames plus lazy loading for it; that rule stands and this one does not reach it.

**Save-as-PDF fidelity is not automatable headlessly.** An e2e may assert that a file came out
non-empty with a plausible page count, and no further. Page breaks, margins and clipping owe a manual
pass in two browsers before a printing change is called done.

**A plain data-URI link is refused from a real file origin**, so a self-contained document links its
plates to a blob built by script at load instead. A link to a blob also never doubles the file the
way wrapping the data server-side would. `PLATE_LINK_SCRIPT` in `src/atlas/document.ts` is the live
form, and a plate whose link fails is left a plain image rather than a dead one.

## How the cascade breaks here

**The craft half of this file is `handbook/specs/cascade-traps.md`**: what the browser does to the declaration
you write to get the look above, read before writing or moving CSS.
