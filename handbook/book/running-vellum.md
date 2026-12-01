# Running Vellum

How to run Vellum on your own machine is the section "Run it locally" of `README.md`, at the root of the repository: <https://github.com/ahl-gram/Vellum#run-it-locally>.

This book runs the same way, from the same clone:

- `npm run book` builds the book and serves it at a local address it prints.
- `npm run book -- build` builds it without serving it.

It reads its pages where they stand, the specs in `handbook/specs/` and this guide in `handbook/book/`, so it shows an edit at its next build. The checks a change runs before it is reviewed are on the page about how a change is made.
