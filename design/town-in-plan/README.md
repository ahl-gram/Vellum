# The town in plan

The design round for Issue #1492: a town seen from directly above, drawn from the plan Issue #793's planner makes, as a plate of its own. Alex ruled where it lives before the round was drawn (the Prospect room alone, never on a close-up), and then from the round's stills its dress, its facing, its words, its address, its weight, the bound atlas's plate, its houses, where its key sits and how the Chart Table's drawer shows it.

- **Drawn:** by `vellum-designer` on 2026-11-29, from a tree detached at `c2d4201f`, origin/main that day, in two passes the same day: the round, then a second pass on the three defects `vellum-plate-reader` found in it. Every still is real engine output at that commit, drawn by the round's own code beside this file, and every PNG was shot through the shared camera (`scripts/design/shoot.ts`).
- **Plate-read:** by `vellum-plate-reader` on 2026-11-29, between the two passes, as `handbook/specs/conventions.md` owes the mock pages. Its notes, data, harness and stills are in `plate-read/`. The second pass's stills were measured by the designer's own scripts and not plate-read again.
- **Ruled:** by Alex on 2026-11-29, relayed by the orchestrating session: before the round, M1 and M2 of the plan the round was drawn to (Issue #1492 comments 7260379190 and 7264539940, the plan archived as comment 7260262806); at the sitting, rulings 1 to 7 (comment 7266059288) and 8 and 9 (comment 7266456569).
- **Built to by:** Issue #1492's build, planned by the fold of these rulings.
- **Kept:** the round as it ran, both passes, with the plate read, as Issue #793's archive kept its round (`design/town-plans/README.md`). What is left out, and why, is below.

Everything here is the round as it ran. Nothing is edited to match the build or the rulings, as the fidelity rule says (`handbook/specs/conventions.md`).

The notes, the code and the shot lists name the round's delivery folder in the main checkout, out/1492/, which is gitignored; a path they give under out/1492/ names the same file under this directory. The code ran from the designer's tree, and its imports (`../../../src/...`) read the engine of whatever checkout it stands in; `OUT_ROOT` in `mock/root.ts` sends its output to the main checkout's out/1492/ unless `OUT_1492` is set, so replaying it as committed draws against today's engine and writes over that folder. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots.

## What is in the archive

- **`notes.md`**: the designer's notes as they stood at the end of the second pass: the second pass first, what to look at, the two directions, what was measured, the menu as it was put, what is ruled and what is not ("For whoever builds it"), what could not be drawn truthfully, the designer's own bold choices, the code as it ran and the references.
- **`stills/`**: the SVG plates as the drawers wrote them and the PNG shots. For each of the nine places (Issue #793's seven, the ruin Homaitani and Laukuwelua at An. 400 before its founding), today's plates from the rise and from above (`rise-*`, `bird-*`) and the plan in direction A, the coloured survey, and direction B, the engraved plan (`plan-a-*`, `plan-b-*`), in the antique and the ink; the whole plates at 1040 wide and the twice-size crops (`full-*`, `crop-*`); the room at 1280 by 800 and 1024 by 768 (`room-*`); the Chart Table's drawer (`table-*`), the Portfolio (`portfolio-*`) and the bound atlas's prospect row (`atlas-*`); the turned plates and the key's two arms (`plan-a-turned-*`, `plan-a-keyclear-*`, `plan-a-keybr-*`, the last two each with two census witnesses); and the twelve contact sheets (`sheet-*.png`).
- **`sheets/`**: the pages the contact sheets were shot from, `sheets/view.html`, the plate viewer the `full-*` and `crop-*` shots load, and their shot lists and results, the room's, the drawer's and the atlas's included. The pages link the house faces through `/design/kit/fonts.css`, and every page but `sheets/view.html` links its stills root-absolute under `/out/1492/stills/`, which names the same file under `stills/` here, so served from a fresh clone's root those pages show no pictures; `sheets/view.html` links `../stills/`.
- **`mock/`**: the plan's drawer (`mock/plan-frame.ts`, `mock/plan-country.ts`, `mock/plan-compose.ts`, `mock/plan-dress.ts`, `mock/plan-plate.ts`, which holds the key's seat `visibleSeat` and the numerals' `seatTags` and `TAG_SEATS`), the harness that drew the stills, the sheets, the room, the drawer and the atlas, and every measurement script.
- **`measure/`**: the measurements' data, which is not logs: the weight census (`census-*.jsonl`, `census-summary.txt`), the key's seats over the census in both passes (`seats-*`, `key-census-*`, `key-arms.json`), what the drawer's band covers (`drawer-cover.json`), and the first pass's census as it stood before the second pass reran it (`measure/pass1/`).
- **`plate-read/`**: `vellum-plate-reader`'s notes (`plate-read/notes.md`), its data (`*.json`), its harness (`*.ts`, `*.html`) and its stills (`plate-read/stills/`), as it measured the first pass.
- **`sizes.json`** and **`atlas/sizes.json`**: every plate's bytes and render time, and the bound atlas's download with and without the plan.
- **`mock/lint.config.ts`** and **`mock/lint-witness.ts`**: how the round ran `vellum/prospect-libm-clock-free` over its drawer, and the witness that the run can fail.
- **`refs/`**: `refs/NOTES.md`, what each reference plan taught, and `refs/refs.json`, each one's page, original address, pixel size and licence field (3 public domain).

## What the archive leaves out, on purpose

- **The three reference scans** under out/1492/refs/ (brisach-1703.jpg, neuf-brisach-1705.jpg, nolli-1748.jpg), as `handbook/specs/conventions.md` says a round keeps its references: by link. `refs/refs.json` gives each one's page.
- **The measurement logs** under out/1492/ (`facts.log` and the `*.log` files of `measure/` and `measure/pass1/`), which `.gitignore` ignores, as Issue #793's archive left its own (Issue #793 comment 7193906561). Each script that wrote one can be run again.
- **The round's page and the plate read's page**, the generated index.html of out/1492/ and of out/1492/plate-read/, which link every file by the delivery's layout. This README replaces them.
- **The bound atlas's own pages and plates** (about 13 MB each), which the round did not keep either; `mock/atlas.ts` writes them again.

## The rulings, as ruled

Each as the comment that records it gives it, beside the stills it was ruled from; where a ruling runs on (rulings 4 to 9 carry measurements and notes for the build), the table quotes its opening and the comment holds the whole.

Before the round (Issue #1492 comments 7260379190 and 7264539940):

> **M1: "Wait for #1200".** The town-plan design round waits until Issue #1200 (a close-up's hamlets) has had its own round and build, so the Prospect room's address is designed once for both.

> **M2: "The room alone".** The design round draws the plan as a third view in the Prospect room only, beside "from the rise" and "from above". The plan never meets a close-up, so the two close-up homes (laid on it, and the inset) are not drawn.

At the sitting (Issue #1492 comments 7266059288 and 7266456569):

| ruling | as ruled | ruled from |
|---|---|---|
| 1 | "**The dress: A, the coloured survey.** Red roofs on green yards with contour lines, not B's engraved ink blocks and hachures. Feel ruling, provisional." | `stills/room-plan-a-capital-laukuwelua-antique.png` against `stills/room-plan-b-capital-laukuwelua-antique.png` and the control `stills/room-control-above-capital-laukuwelua-antique.png`; the third and fourth columns of each `stills/sheet-<place>.png` |
| 2 | "**North at the top**, not turned to the bird's-eye's facing. Feel ruling, provisional." | `stills/sheet-turned.png` |
| 3 | "**The words: the press reads "in plan"**, the plate "The Plan of X", its line "drawn in plan, as a surveyor lays the town on paper". Feel ruling, provisional." | `stills/room-crop-presses-plan-a-capital-laukuwelua-antique.png` |
| 4 | "**The address: `view=plan`**, written only when the plan is drawn, so every link today still opens the rise; a sheet on the Chart Table carries it as it carries `view=above`. Contract ruling. The build owes `src/site/shared/table-address.ts` a third word, since it reads only `"above"` today and would drop a plan sheet from the table silently." | the menu's words alone |
| 5 | "**The weight limit is taken over both populations**: every place of seeds 1 to 40 and 42 and the capitals of seeds 43 to 300, the heaviest plus 5%, 282.0 KB for A. No plate thins." | `measure/census-summary.txt` |
| 6 | "**The bound atlas prints the capital in plan** as a third plate in the prospect row." | `stills/atlas-plan-a-prospect-row.png` against `stills/atlas-control-prospect-row.png` |
| 7 | "**Houses where the bird's-eye thins: the plan keeps every house.**" The comment also corrects the plan's contract item 4: the function is `planHouses` in `src/prospect/birdseye/houses.ts`, and `leanHouses` does not exist. | the menu's words alone |
| 8 | "**The key takes the clearest corner.** It sits in the corner covering the fewest houses and key numbers, with ties broken by the fewest towers, gates, landmarks, ships and neighbour marks, and never over a placed name. The sea's name and the neighbours' names are placed first, clear of the bottom-right seat. Feel ruling, provisional." | the second pass's `stills/sheet-key.png` |
| 9 | "**The Chart Table's drawer shows the plan as filed, with its caption band over the town's foot.** The town is not drawn smaller, and the drawer does not frame it again. Feel ruling, provisional." | the second pass's `stills/table-drawer-plan-a.png` and `stills/table-drawer-plan-a-seethrough.png` |

The numerals' seats, carried into the fold from the second pass and not separately ruled, are drawn in Voorea's second-pass plates (`stills/sheet-village-voorea.png`).
