# Hamlet plates

The design round for Issue #1200: the engraved plate of a close-up's hamlet, drawn from the rise, in both plate dresses. Alex had ruled which places get one, how a hamlet is named, which water it shows and that a round comes first; the round drew what the plate looks like beside today's engine, and he ruled its picture, its ribbon, its note and its ground in front from the stills.

- **Drawn:** by `vellum-designer` on 2026-11-29, from a tree detached at `d37b7b05`, origin/main that day, with no source edited. Every plate is real engine output for a real hamlet on a real close-up, drawn on the random streams the build gives it (`hamlet:<ix>,<iy>`).
- **Ruled:** by Alex on 2026-11-29, relayed by the orchestrating session: the plan's menu that ordered the round (Issue #1200 comment 7260365216) and the round's sitting (comment 7261188158).
- **Built to by:** Issue #1200's two pull requests, PR #1529 (the plate) and PR #1530 (the way in from a close-up). PR #1529's fidelity check measured its 22 ruled plates against this round's own SVGs: `identical 22, differ 0` (PR #1529's body).
- **Kept:** the round as it ran, as Issue #793's archive kept its round (`design/town-plans/README.md`); what is left out is below. The archive's name and contents were ruled on 2026-11-29 (Issue #1200 comment 7266652752).
- **Not plate-read.** `handbook/specs/conventions.md` owes the mock pages a `vellum-plate-reader` read, and this round never had one; Alex chose to record that rather than run one after the build (2026-11-29). The built pages were read at PR #1530's step 11, in the main checkout's out/1200-plate-read/, which is that pull request's record and not part of this round.

Everything here is the round as it ran. Nothing is edited to match the build or the rulings, as the fidelity rule says (`handbook/specs/conventions.md`).

The notes, the code and the shot lists name the round's delivery folder in the main checkout, out/1200-round/, which is gitignored; a path they give under out/1200-round/ names the same file under this directory, its code under `code/`. The code ran from the designer's tree, and its imports read the engine of whatever checkout it stands in; `OUT_ROOT` in `code/mock/build.ts` sends its output to the main checkout's out/1200-round/ unless `OUT_1200` is set, so replaying it as committed draws against today's engine and writes over that folder. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots.

## What is in the archive

- **`notes.md`**: the designer's notes as they stood when the menu was put: what to look at first, the control and the two directions, the places and why each, the menu, what was measured and the command behind each, what is ruled and what is not ("For whoever builds it"), what could not be drawn truthfully, and what was left out.
- **`plates/`**: every plate as SVG (`plate-<chart>-<place>-<direction>-<dress>.svg`, the direction `control`, `a` or `b`, with the `-land` and `-fields` readings of the ground in front where decision 4 asked), each with its 1400 px PNG twin in `plates/png/`, and chart 42's village Lokai for scale.
- **`stills/`**: the contact sheets (`sheet-*.png`: the overview, one per place, the strand, the words and the small sizes), the room at 1280 by 800 and the 1024 by 768 desk frame (`room-*.png`), and the twice-size crops (`crop2x-*.png`).
- **`sheets/`**: the pages the contact sheets and crops were shot from, and the room's and the phone's shot lists with their results.
- **`manifest.json`**: what each plate measured: its place, chart, close-up and window, and its bytes.
- **`code/mock/`**: the drawers (the hamlet picture `hamlet-b.ts`, the engraving `engrave.ts`, the words `words.ts`) and the harness (`build.ts`, `places.ts`, `room.ts`, `render.ts`, `preview.ts`, `picture.ts`, `hamlet-site.ts`). **`code/measure/`**: every measurement script.
- **`measure/`**: the sweeps' data (`hamlets.jsonl`, `hamlets-continent.jsonl`) and the sweep's error stream (`sweep-hamlets.err`).

## What the archive leaves out, on purpose

- **The measurement logs** (`build.log` and the `*.log` files of `measure/`), which `.gitignore` ignores, as Issue #793's archive left its own (Issue #793 comment 7193906561). Each script that wrote one can be run again.
- **The round's page**, the generated index.html of out/1200-round/, which links every file by the delivery's layout. This README replaces it.
- **The planner's control stills** in the main checkout's out/1200/, from which the plan's menu was ruled before the round: a sitting at the workflow's stop, which `handbook/specs/conventions.md` says owes no archive.
- **References**: the round drew on none of its own; it leans on Issue #747's reading of the Civitates (`design/prospects-after-braun-hogenberg/refs/NOTES.md`).

## Known untrue in these stills

The room's gloss "The same place, chart and year always press the same plate" stands untrue for the rare hamlet two close-ups disagree about (Poakoa presses two plates), left as it is in these stills (`notes.md`, What could not be drawn truthfully).

## The rulings, as ruled

Each as the comment that records it gives it, beside the stills it was ruled from.

From the plan's menu, before the round (Issue #1200 comment 7260365216), ruled from the planner's control stills, which this archive does not hold:

> 1. **Q1, which places: "Hamlets only".** A close-up's hamlets get an engraved picture of their own, with "View the prospect" and "Lay the prospect on the table" on their card and never "Take the road". Farmsteads and mills keep a card with no buttons; the design round draws hamlets only.
> 2. **Q2, the link: "Its fixed spot".** A hamlet is named by its fixed spot on the world's hamlet lattice; the room draws it at once from the main chart, with its realm's arms, and one hamlet keeps one link wherever it is met.
> 3. **Q3, the water.** In Alex's words: "If any place is on the water, it's prospect should accurately show water. If that place is inland, then the prospect should accurately show no water (unless there's other circumstances, like being on a river, etc)." Read with him as the close-up's reading, since the close-up is the only map that draws a hamlet and places it against the real shore (the plan's option (a)); and asked how to break the rare tie where two neighbouring close-ups disagree (about 1 hamlet in 470), "The close-up you came from".
> 4. **Q4, order: "Design round first".** A `vellum-designer` round draws the hamlet plate and its words beside today's look, Alex rules from stills, then one build.

From the round's sitting (Issue #1200 comment 7261188158). The sitting's comment names no stills ("Alex ruled from PNG stills"), so the stills column gives those the menu named for each decision (`notes.md`, The menu, each decision's "Stills:" line), which is what the sitting was put with; which PNGs were sent to Alex is not recorded.

| ruling | as ruled | the menu's stills |
|---|---|---|
| 1 | "**The picture: "B: drawn as a hamlet".** The hamlet's cottages come down onto the near meadow, drawn larger, gathered with a byre and a haystack, chimney smoke; inland a green with a well and geese, by a river stepping stones and a punt, by the sea boats on a pebble beach with nets drying and a small jetty; the key names what is drawn ("The Well", "The Ford", "The Jetty")." | `stills/sheet-overview.png`, `stills/crop2x-42-kaki-b-antique-hamlet.png` beside `stills/crop2x-42-kaki-a-antique-hamlet.png`, `stills/sheet-small-sizes.png` |
| 2 | "**The ribbon: "Say what water".** By the sea "a fisher hamlet upon <the sea>", by a river "a hamlet at the ford", inland unchanged." | `stills/sheet-words.png`, `stills/crop2x-42-poakoa-loatunui-a-antique-words.png` beside `stills/crop2x-42-poakoa-loatunui-control-antique-words.png` |
| 3 | "**The note: "Notes for a hamlet".** Three short lists (sea, river, inland) a handful of households can bear, and the line under the title reads "drawn side-on from the hamlet's own ground"; the wording stays open to Alex's pen." | `stills/room-42-poakoa-loatunui-b-1280x800.png` beside `stills/room-42-poakoa-loatunui-control-1280x800.png`, `stills/sheet-words.png` |
| 4 | "**An inland hamlet whose ground in front reaches the main chart's coast: "Option 1: land behind".** The main chart's sea and beach are left out of the ground in front, which reads the land that is left (fields, greenwood, pinewood, fens), then the hamlet's own ground, then fields. Asked first with a sheet, Alex could not tell which picture belonged to which option ("I like the picture where the hamlet is closer to the foreground"); asked again with one labelled plate per option, all drawn as B, he chose option 1." | `stills/sheet-strand.png`, `stills/room-15-vlarvladov-b-land-1280x800.png` beside `stills/room-15-vlarvladov-control-1280x800.png`; the second asking's labelled plates are not in the round's folder (its B plates per option are `plates/plate-15-vlarvladov-b-land-*.svg`, `plates/plate-15-vlarvladov-b-fields-*.svg` and `plates/plate-7-mamupau-b-fields-*.svg`) |

"All four are feel rulings, provisional until used. The designer's own choices in B (how near and large the hamlet stands, its place right of the figures, the byre's and haystack's size and roofs, no trees on strand or bare hills) and its flagged delights (the geese, the woman at the well, the washing, the smoke, the fisher, the new key entries) are built as drawn."
