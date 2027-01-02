# Vellum

*An atelier of imaginary cartography.*

[![CI](https://github.com/ahl-gram/Vellum/actions/workflows/ci.yml/badge.svg)](https://github.com/ahl-gram/Vellum/actions/workflows/ci.yml)

![The Vellum wordmark and a compass rose on a dark walnut ground, with the chart of seed 42 faint behind](src/static/og.png)

**Vellum lives at <https://www.vellumworlds.com/>.** No install, no account:
the whole engine runs client-side in your browser.

Vellum surveys worlds that don't exist and drafts them as atlas charts.
Give it a seed and it invents a landmass, simulates the rain that carves its
rivers, grows its forests, founds its harbor towns, names everything in an
invented language, and partitions the land into quarrelsome realms. Then
Vellum sits down at the drafting table and draws the maps, complete with
parchment texture, hatched mountain ranges, a compass rose, a sea serpent, and
a title cartouche. The site has rooms for exploring those worlds, watching
them unfold, and printing them.

## Same seed, same world

Every chart is reproducible: the same seed and settings always draw the same
world, down to the last coastline. The seed is printed in the chart's corner.
Each stage of a world is a pure function of the stage before it, and every
random choice comes from its own labeled fork of the seed, so adding a stage
never reshuffles the others. The [Q & A](https://www.vellumworlds.com/faq/)
covers how a world is built, the styles it is drawn in, and how to reproduce a
chart you saved.

## Run it locally

```bash
git clone https://github.com/ahl-gram/Vellum
cd Vellum
npm install
npm run dev        # the whole site on a local dev server
```

Vellum needs **Node 24.2+**.

The engine is also a command-line tool that draws one chart at a time,
straight from the TypeScript source:

```bash
npm run chart -- --seed 42     # → out/chart-42-antique.svg
node src/cli/main.ts help      # every flag
```

Charts land in `out/` (gitignored) as plain SVG files you can open in any
browser.

## License

Vellum's source code is released under the [MIT License](LICENSE).

Maps you generate with Vellum are licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use them for
anything, including commercial work, and give credit when you share one, with
this line:

> Map made with Vellum, vellumworlds.com (CC BY 4.0)

Where links work, link vellumworlds.com and the license. If you changed the map,
say so. [MAPS.md](MAPS.md) has the terms in full, including the maps made under
the earlier ones, which stay in the public domain.

---

## For contributors

Want to dig in? The project's guides live in [`handbook/specs/`](handbook/specs/), and `npm run book` builds them, with a guide to start from, into a book you can browse and search.
