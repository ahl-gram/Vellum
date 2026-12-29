# How the cascade breaks here

The craft half of `handbook/specs/ui-design.md`. This class of defect has shipped repeatedly and reads as correct
in the source every time, because **the failing declaration is present in the file and merely loses.**
A text search over the CSS passes on the broken code; pin the resolved value instead.

Read this file before writing or moving CSS, and before reading a rendered frame after a change:
`handbook/specs/ui-design.md` rules what the site looks like, and this file is what the browser does to the
declaration you write to get there. The checklist form of the same lines is `vellum-footguns` Gate
3, which points here rather than copying the reasons.

- **A media query adds no specificity.** An override inside a media block (print, reduced motion, a
  short window) written at a bare class loses to any wider-specificity rule outside the block, however
  far above it that rule sits.
- **The arms of a selector list rank independently.** Scoping one arm of a two-arm painting rule is
  scoping neither, and a repair that carries one arm will pass a guard written for the other.
- **The best fix is often no media query at all.** Ask whether the state you are dressing already
  implies the condition: an override scoped on that state alone wins outright and fights nothing.
- **The shell sheet, `src/styles/shared/shell.css`, loads after the page stylesheet**, so a page override of a shell
  rule needs higher specificity or it silently does nothing. Equal specificity is not enough.
- **A rule carrying an id cannot be beaten by a plain class.** Change that rule's own variables.
- **The house sheets dress every button, and their hover lift sits three classes deep.** The lift in
  `src/styles/shared/motion.css` writes `transform` and `box-shadow` at (0,3,1), and on a piece
  turned by `rotate` it moves in the turned frame, so a tab turned upside down sinks.
  A button that must not lift writes `transform: none` and `box-shadow: none` in its own hover at
  that weight or heavier, since every sheet but the fonts is linked after the motion sheet, and a
  button on a load-bearing transform joins the exclusions or reuses the excluded class. The hover wash in
  `src/styles/shared/house.css` holds its exclusions in `:where()` and weighs one class, and that
  sheet is linked before every sheet but the fonts and the motion sheet, so a button a sheet
  dresses with a class of its own keeps that dress under the hand and writes its own hover where it
  wants one. A wash written heavier paints such a button's dark ground pale under its pale
  lettering (Issue #1552), which `vellum/css-every-button-yields` refuses when it is written on the
  bare `button` type; the same paint written under the root (`body button:hover`) or by CSS
  nesting is a miss the rule does not read.
- **An author `display` beats the user-agent `[hidden]` rule**, so on a piece that declares its own
  display, setting the `hidden` attribute does nothing at all. Hide it through style.
- **A piece a script moves to another parent takes that parent's positioning**: where it goes static
  there, an absolutely positioned pseudo-element on it resolves against whatever positioned ancestor
  it lands in and can span a whole sheet. `seatFrame` in `src/site/reading-room/seats.ts` moves the
  Reading Room's parts this way at boot.
- **A flex item defaults to `min-width: auto` and refuses to shrink below its content width**, so a
  control row overflows its box while every rule in it reads as correct. Zero the item's
  own minimum; where the row still cannot fit, let it wrap as well. A range input is the usual
  culprit, because its intrinsic width is far wider than it looks.
- **A percentage max-height dies inside an auto grid track.** Containment without script is an
  absolutely positioned box with auto margins against a definite one, never a viewport formula,
  which crops the moment the chrome above it changes height.
- **A sticky box is clamped inside its containing block.** Pulling a sticky cap into a scroll
  container's padding with a negative margin does not stick it at the top; the browser slides it to
  the content-box top, over the first items. Make the cap the spacer itself, with no padding above
  it, and hit-test the items rather than reading their rects, because the rects still look right.
- **A full-bleed absolutely positioned layer kills anything authored beneath it.** Laid over a
  panel's head, it leaves every control in that head dead to a real touch, so such a control takes
  its own stacking layer.
- **A shown popover renders in the TOP LAYER, which no z-index reaches**, so a scrim cannot dim one.
  Popovers stand down with the scrim instead.
- **The head cluster pins its own line-height**, because a page sheet sets the body's for reading and
  the cluster must not inherit it.
- **The head cluster takes no pointer, and everything in it inherits that.** `header.chrome` is `pointer-events: none` in `src/styles/shared/shell.css`, so the hand passes through the cluster to the chart beneath it (`CL5` in `e2e/suites/cluster.ts`), and since the property inherits, a piece seated in the cluster is dead to a mouse and to a tap until a rule gives it back: a link or a fold's `summary` takes the shell's own (`header.chrome :is(a, summary)` there), and a panel the cluster carries declares its own (`.menu-sheet` in `src/styles/shared/top-line.css`, `.atelier` in `src/styles/shared/chart-of-the-atelier.css`, `.primer-slip` in `src/styles/shared/primer-hand.css`). A new `button` seated there without one reads as correct in every rule and a keyboard still reaches it, so give it its allowance in the change that seats it, and press it for real in its check, never through `element.click()` (Issue #513 comment 5781877210).
- **An absolutely positioned box wider than the 1024 page fails two ways, by the body it lands in.**
  On a page that scrolls, a phone's or a tablet's browser shrinks the whole page further to fit it,
  and clipping overflow at the root does not stop that, while a desktop window scrolls sideways past
  the page. In a staged chart
  room, whose body clips (the `contain: layout` trap below), it is cut off at the body's edge in
  silence: the root's overflow read does not see it, so read the box's own rect against the body's.
  Cap the box.
- **When an engine-dressing rule is the one losing, the opt-out may not be written in the host's own
  sheet.** `handbook/specs/explorer-doctrine.md` rules that engine dressing is edited in the one shared sheet
  and never in a host's, so the repair belongs to the rule that is losing.
- **A transform on a container re-anchors every fixed descendant to it** for the length of the
  animation, so a landing settle applied to the wrong element throws the corner furniture across the
  page.
- **`contain: layout` re-anchors every fixed descendant too, and for good**: the element becomes their
  containing block and a stacking context. The 1024 floor relies on it, on a staged chart room's body,
  so the fixed furniture lays out on the 1024 page and scrolls sideways with it; and that body clips
  (`overflow: clip`) rather than hides, since an `overflow: hidden` box is a scroll container that a
  focus moving onto a piece can scroll out from under the reader (`FL5` in `e2e/suites/corners/floor.ts`).
  Their overflow also counts in the element's own `scrollWidth` and `scrollHeight`, so a script that
  sizes a capture or a scroll by that body reads past anything a reader can reach; read the
  document's instead. **A desk frame makes that body shorter than the window**
  (`handbook/specs/ui-design.md`): the containment keeps the body's own ground off the canvas, so the
  desk below is painted on the root (`html.desk-frame` in `src/styles/shared/atelier.css`), and where the frame
  is taller than the window the fixed furniture scrolls down with the page, so a script that seats a
  piece reads its rects in page coordinates on both axes (`pageTop` and `pageBottom` beside
  `pageLeft` in `src/site/shared/page-box.ts`).
- **Under reduced motion a change of style is a transition, even where no rule wrote one.** The
  blanket in `src/styles/shared/motion.css` sets `transition-duration: 0.01ms !important` on every element,
  and `transition-property` is `all` wherever no rule sets it, so a height, an inset or a
  transform that a class or a script changes reaches its new value a frame or two later rather
  than at once. A rect read in the same task, or in a `ResizeObserver` callback of the next
  frame, reads the old geometry, and a layout taken from it stays wrong until something lays the
  page out again. With motion on only a property a rule names transitions; the lag the blanket
  adds shows only under reduced motion, and only where the page had resolved its style before
  the change. What stops it on one element is `transition-property: none`, since the blanket's
  `!important` forces only the duration and the delay, so a `transition-duration: 0s` there
  loses. The desk frame's body rule in `src/styles/shared/atelier.css` carries `transition: none` for this
  (Issue #778), as `placeLegendRow` in `src/site/shared/room-seats.ts`, `fitRoom` in
  `src/site/shared/room.ts` (Issue #1261: the camera's refit read the sheet's old size through the lag,
  and the Explorer's framing moved across a fold) and `layRow` in
  `src/site/shared/shell/top-row.ts` hold the transition off while they write and read; the cases still
  open are Issue #868's.
- **An absolutely positioned box with no positioned ancestor lays out against the window, not the
  floored page.** Its containing block is the initial one, the window's size, so under the 1024
  floor a shrink-to-fit box there wraps at a narrow window while every piece around it keeps its
  1024 seat. Home's riding head cluster is one; its body is made its containing block
  (`position: relative`).
- **An affordance gate is `(hover: none) and (pointer: coarse)`, never `(hover: none)` on its own**,
  wherever it is asked, which today is a `matchMedia` call rather than a sheet, written once
  (`TOUCH_PRIMARY` in `src/site/shared/chart-touch.ts`, read by the footnotes and by the Glass's
  touch press). A machine with no pointing device at all reports `hover: none`
  together with `pointer: none`, so the bare query matches it too and stands the affordance down
  exactly where a keyboard user needs it. Linux headless CI is such a machine (e2e BR4 and BR5 hold the line). The bare query is still the
  right tool for **asking what the environment reports**, which is why an e2e probe uses it to detect
  whether emulation took effect; the rule is about gating an affordance, not about the query. So a
  check asserts a visibility that depends on the environment only under the matching `matchMedia`
  condition, and pins the rule's own scoping by reading the CSSOM, which reproduces a failure only
  CI's machine shows on any machine.
- **In an SVG drawing a stylesheet's `r` outranks every circle's own `r` attribute.** `r` is a CSS property, and an SVG attribute is only a presentation hint that any rule in a sheet beats, so one value written for a class of circles flattens every size the markup gave them: the chart of the atelier's capital, town and village pips collapsed into one size that way in its round (`design/nav-wayfinding/README.md`). Both drawings on the site size their pips per rank by attribute (`PIP_R` in `src/layouts/atelier-chart.ts`), so a sheet leaves `r` to the attribute, or writes it once per rank.

These are about looking rather than the cascade, and belong beside them:

- **Structural tests cannot see layout.** A stylesheet that scrolled a page sideways at a width it was
  meant to fit passed the full unit suite, the full e2e suite and a twenty-two agent adversarial
  review, because every assertion read file text or DOM shape. Render it and measure it.
- **Read the whole frame of an after-shot**, not the piece you changed. A row that wrapped, a seat that
  moved, a control that fell off the edge: the eye goes to the target and reads past them.

---

*Companion to `handbook/specs/ui-design.md` (the look these traps break), `handbook/specs/site-architecture.md`
(where the authored CSS lives and what the build does to it), `handbook/specs/explorer-doctrine.md` (the
engine dressing one of these traps defers to), and `handbook/specs/settle-doctrine.md` (how a rendered frame
is read in the harness).*
