# A map of the repository

These folders hold nearly everything:

- `src/` is the product, the code Vellum runs: the engine that invents a world, the renderer that draws its chart, the command line, and the site's pages, their scripts and their stylesheets.
- `scripts/` holds what runs around the product: the commands that build the site, check it, review a change or measure a world, and the house's own lint rules.
- `test/` is the unit suite that `npm test` runs, with its helpers in `test-support/`.
- `e2e/` holds the browser checks, which CI runs against the built site.
- `design/` is the archive of the design rounds, one folder to a round, beside `design/kit/`, the faces and assets the rounds share.
- `handbook/` is the house's prose: the specs, the agents' own instructions, this book, the plans each issue was built to, the errata, and, in `handbook/retired/`, what the house has retired.

Where each kind of file belongs, and why, is the section "What `src/` holds, and what runs around it" of `handbook/specs/rulebook.md`.
