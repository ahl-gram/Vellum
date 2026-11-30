# How a change is made

Every change starts from an issue on GitHub and ends in a pull request that Alex reviews and merges. `handbook/specs/development-workflow.md` is the order of the steps between, which steps may never be skipped, and why; this page is only a sketch of it.

1. **Read the issue, its body and every comment**, with `npm run --silent issue -- <number>`; a later comment usually supersedes the body.
2. **Check that the issue still holds** against the repository, with the `vellum-spec-recon` agent.
3. **Plan, and stop** for Alex to rule on what the plan cannot decide alone. A lane runs this as two agents: `vellum-planner` plans the issue, and `vellum-implementer` builds the finished plan.
4. **Build it test first**: a test that fails on the thing you mean, then the code that passes it.
5. **Check it**: `npm run check`, `npm run lint`, `npm run format:check` and `npm test`, and the browser suites the change touches, one at a time, with `npm run build` and then `VELLUM_E2E_SUITES=<suite> npm run test:e2e`. CI runs every browser lane on the pull request, unless every file it changes is house prose.
6. **Prove each new test can fail**, with `vellum-guard-prover`, and, where the change is an appearance, measure how it looks with `vellum-plate-reader`.
7. **Open the pull request**, and have `vellum-pr-skeptic` read it cold.

Which check holds which kind of rule is `handbook/specs/check-placement.md`.
