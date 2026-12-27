# Issue #1614 plan, second pull request: the painted chart's first design round goes into the archive

One new directory, `design/the-painted-chart/`, holding the round Alex ruled from on 2026-12-26: its notes, stills, charts, code and figures, the plate read of it, and the measurements the later subs quote, copied byte for byte from three folders of the main checkout by the script below, with a README the script writes from this plan. Nothing of other people's is in it, and nothing that shows or reads it. Nothing in the product moves.

- **Planned at:** `origin/main` `3c84e0484f7231cda97696c77ee28d812757e8f9`, which holds this issue's first pull request, PR #1622. Issue #1614: 7 comments shown, 0 withheld. Epic Issue #1611: 2 shown, 0 withheld. The comments on Issue #1614 are the first pull request's: two rulings (8109571297, 8109601440), a plan archive (8109630481) and a list of calls (8109739487); then the three rulings below.
- **Rulings:** Alex, 2026-12-26, three, each the option this plan recommended. (1) The six-picture sheet of chart 42 stays out: "Leave it out (Recommended)", https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110101603. (2) The archive keeps about 173 MB: "173 MB: drop the repeats (Recommended)", the 13 repeats and nothing else of ours, https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110116446. (3) The archived cost.ts takes a new name: "Rename the archived one (Recommended)", as `page-cost.ts`, its contents untouched and the spec not edited, https://github.com/ahl-gram/Vellum/issues/1614#issuecomment-8110130413. The twelve rulings the README records are Issue #1611 comments 8108066869 and 8109121660.
- **Open decisions:** none
- **Sources**, all gitignored and only in the main checkout: /Users/ahl/CodeProjects/Vellum/out/1611/, /Users/ahl/CodeProjects/Vellum/out/1611-plates/ and /Users/ahl/CodeProjects/Vellum/out/1611-breakdown/measure/. The script reads them by absolute path. Never write, move or delete anything there.
- **The dispatching session**, for the trailers and the slip: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g
- **Order:** the first pull request, PR #1622, is merged. It changed `handbook/specs/rulebook.md` and `handbook/specs/chart-dress.md`, and this one touches neither.

## The hard rule, before anything else

**Nothing of other people's art, and nothing that shows or reads it, is committed, posted, uploaded or sent to any outside service.** The round looked at five maps by others. So:

- Copy only through the script, which copies from the allow list in this plan and never a folder. Never `cp -r`, `rsync` or `git add` a source folder.
- Open nothing under /Users/ahl/CodeProjects/Vellum/out/1611/refs/, and none of these in the same checkout: out/1611/index.html, out/1611/stills/sheet-town-gap.png, out/1611/sheets/town-gap.html, out/1611-plates/index.html, out/1611-plates/stills/index-1440-top.png. Not with the Read tool either: reading a picture sends it. The script reads the five files' bytes on this machine to search for them, which is the one use allowed.
- Attach no picture to the pull request, the issue or a comment.
- The references' artist is named nowhere: not in a file, a commit message, the body or a report.

## Specs

- `handbook/specs/conventions.md`, "How a design decision is made" (a ruled round is archived under `design/`, one directory per round, content only, in its own pull request; references are cited by link and never committed; the archive owes the cold skeptic and the plate reader) and "The fidelity rule" (the archive is never edited to match the site).
- `handbook/specs/development-workflow.md`, steps 7 to 15, step 8 above all: this file's name and place are that step's rule for a later pull request.
- `CLAUDE.md`, Process: the attribution lines, no em-dash, and "Read an issue or a pull request only through the reader".

## The design

`design/the-painted-chart/` has the round's own layout at its top, so that each path `notes.md`, the shot lists and the code give under out/1611/ names the same file. The plate read goes in as `plate-read/`, the name `design/town-in-plan/` and `design/town-plans/` use, and the breakdown's measurements as `measure/`, the name their own folder has and the issues quote. 262 files are copied and the README is written, 263 in all.

Every copied file is byte for byte as it ran, but for one row cut from each of `shots-more.json` and `shots-more-result.json`: the shot of the town comparison, which Issue #1614 says to leave out. The script cuts it, checks that it cut exactly one, and checks the result's sum. One file also takes a new name with its content untouched: the trial encoder's cost.ts is archived as `measure/own-encoder/page-cost.ts`. A second tracked file called cost.ts turns `test/repo/prose-paths.test.ts` red ("matches 2 tracked files"), because line 81 of `handbook/specs/engine-invariants.md` cites `scripts/measure/region-detail/cost.ts` by its last part alone (measured with the archive in the tree). The README says both, and the new name is Alex's ruling (comment 8110130413).

**What makes the list safe, and how it was measured.** The list is literal: 262 paths, each with its size and the start of its SHA-256, so a file added to a source folder later is not on it, and a file changed since stops the script.

1. *Where each picture came from.* Every kept still of the round has its row in `shots-result.json`, `shots-more-result.json` or `room-result.json`, and each row's page is a kept page of `sheets/`, or the site's own Writing Room or Explorer. Every chart those pages show is a kept file of `charts/`. The one still with no row, `stills/preview-cards.png`, is four cards `mock/print.ts` built from the round's own drawings of seed 42. Every picture of the plate read was shot from `plate-read/probe/inline.html` (one chart of `charts/`), from a card built from one of those charts, or from the concept rooms, or is a crop of such a shot; the only other page it opened is the round's index page, and that shot is left out.
2. *What each page links.* The script's `check` walks every page in the archive and stops on a link that leads anywhere but to a file of the archive or the house's kit.
3. *Bytes.* `check` looks for five pieces of each of the five maps, as they are and in base64, in every file of the archive.
4. *Words.* `check` stops if a file names the site the maps came from (the README alone may, once), or the artist's mark.
5. *By eye and by pixel, at planning.* All kept stills were looked at. A search by colour of all 168 distinct pictures in the three folders, those inside charts and pages included, found the maps in out/1611/stills/sheet-town-gap.png alone (0.98 likeness; every other picture 0.86 or under; the five maps laid by hand on a sheet at 8 to 25% of its width read 0.91 to 0.98). The search cannot see a map smaller than 8% of a picture's width, and errs towards silence there; the first point is what covers that.

**What was dropped for size:** 13 pictures, 21 MB: the plate reader's own shots of seven sheets and six rooms that the round's `stills/` already hold at the same size. Compared dot by dot, at most 1.96% of a sheet's dots and 0.07% of a room's differ by more than 8 parts in 255, and by eye they are the same picture. Two more of its rooms are kept, because `stills/` has no such shot: today's Writing Room at 1,440 wide, and the concept Explorer at 1,024 with its panel not scrolled. The archive comes to 173 MB on disk. The largest today, `design/the-primer-seats/`, is 165 MB (`du -sh`).

**Alternatives rejected:**

- *Keeping the six-picture sheet of chart 42.* Alex ruled it out (comment 8110101603). Two of its captions say a look was drawn after someone else's map.
- *Keeping all of our own pictures (275 files, 194 MB), or dropping 54 (221 files, 137 MB).* Alex ruled 173 MB (comment 8110116446): the 13 repeats go, and nothing else of ours.
- *The issue's own list of what to leave out, as it stands.* It misses four files that show or open the round's page (index.html, stills/index-1440-top.png, probe/page.ts and probe/idx2.ts, all under out/1611-plates/), and the built copy of the site, out/1611/room-site/, which holds library code.
- *Editing `mock/build-more.ts` so that it can stay.* The archive keeps code as it ran, and it imports the script that reads the maps. The README says what went with it.
- *Keeping the two text files of refs/*, as `design/town-in-plan/` kept its own. Issue #1614 leaves out the whole folder, and both describe the maps, and one names an artist. The README gives the link and the rights line, which is what `handbook/specs/conventions.md` asks for.
- *Naming the committed charts of seed 42 in place of today's two on the six-picture sheet*, as Issue #1614 says. They are not the same drawings: the committed ones carry the key. The same two drawings are in `charts/`.
- *"Held only until Sub 9" for every matter of feel*, as Issue #1614 says. That fits the seas. The room and the painted town are looked at again at Sub 15 (comment 8108066869, The breakdown).
- *Keeping the lock files of `lib-spike/`.* `design/prospects-after-braun-hogenberg/lib-spike/` keeps `package.json` and no lock file. A lock file adds nothing here, since the versions are in `notes.md`.
- *Giving `handbook/specs/engine-invariants.md` the full path*, so that cost.ts could keep its name: Alex ruled that the archived script gives way and the spec is not edited (comment 8110130413). *Leaving the script out*: `measure/own-encoder/cost.txt` would then have nothing behind it.
- *A test over the archive.* A test that reads `design/` would hold a record to today's rules.

## Files

- **Created:** `handbook/plans/1600/1614/1614-pr2-plan.md`, this plan as it is in the scratchpad.
- **Created:** `design/the-painted-chart/README.md`, from the block below, by the script.
- **Created:** the 262 files of the allow list, by the script: 22 in `measure/`, 5 in `plate-read/data/`, 1 `plate-read/notes.md`, 12 in `plate-read/probe/`, 67 in `plate-read/stills/`, 34 in `charts/`, 11 in `data/`, 11 in `lib-spike/`, 32 in `mock/`, 11 at the top, 10 in `sheets/`, 46 in `stills/`.
- **Nothing else.** No file under `src/`, `scripts/`, `test/`, `e2e/`, `handbook/specs/` or elsewhere in `design/`.

Issue #1614's acceptance says this pull request "touches nothing outside `design/the-painted-chart/`". It touches this plan as well, because workflow step 8 asks every planned pull request to carry its plan. The archive pull requests built from a plan before this one did the same (PR #1294, PR #1480, PR #1495). The body says it in one sentence.

No file is written by hand, so the 400-line bound meets only the README, at 128 lines.

## The script

Take it out of the archived plan with this one command, which writes it to your scratchpad (put your scratchpad's path in place of `<scratchpad>`):

```text
node -e 'const f=require("fs"),p=f.readFileSync("handbook/plans/1600/1614/1614-pr2-plan.md","utf8"),o="\n```ts archive-script\n",a=p.indexOf(o)+o.length;f.writeFileSync(process.argv[1],p.slice(a,p.indexOf("\n```\n",a)+1))' <scratchpad>/1614-pr2-archive.ts
shasum -a 256 <scratchpad>/1614-pr2-archive.ts
```

The sum must be `f69b37f458e7c7882c9df176b9410b4f22cb95e93117bcd5f1a06b576a4ba5bb`. It is a tool of this one copy and is committed only inside this plan.

```ts archive-script
// Issue #1614, second pull request. node <this file> copy|readme|check, from the worktree root. Reads its list, its README and its sums from the archived plan, and stops on the first thing that differs.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const PLAN = "handbook/plans/1600/1614/1614-pr2-plan.md";
const OUT = "/Users/ahl/CodeProjects/Vellum/out";
const TO = "design/the-painted-chart";
const NEVER = /refs\/|town-gap|build-more\.ts|index\.html|index-1440|probe\/(page|idx2)\.ts|room-site|node_modules|package-lock|\.DS_Store/;
const HOMES: ReadonlyArray<readonly [string, string]> = [
  ["1611-plates/", "plate-read/"],
  ["1611-breakdown/measure/", "measure/"],
  ["1611/", ""],
];

const RENAMED: Readonly<Record<string, string>> = { "1611-breakdown/measure/own-encoder/cost.ts": "measure/own-encoder/page-cost.ts" };

const plan = readFileSync(PLAN, "utf8");
const block = (label: string): string => {
  const open = plan.indexOf(`\n${label}\n`);
  if (open < 0) throw new Error(`the plan holds no block ${label}`);
  const fence = /^`+/.exec(label)![0];
  const start = open + label.length + 2;
  return plan.slice(start, plan.indexOf(`\n${fence}\n`, start) + 1);
};
type Expect = {
  readonly files: number;
  readonly bytes: number;
  readonly sum: string;
  readonly readme: string;
  readonly cut: Readonly<Record<string, string>>;
};
const expect = JSON.parse(block("```json expect")) as Expect;
const sha = (b: Buffer | string): string => createHash("sha256").update(b).digest("hex");
const same = (what: string, got: unknown, want: unknown): void => {
  if (got !== want) throw new Error(`${what}: ${String(got)}, and the plan says ${String(want)}`);
};
const homeOf = (source: string): string => {
  const renamed = RENAMED[source];
  if (renamed !== undefined) return renamed;
  const home = HOMES.find(([from]) => source.startsWith(from));
  if (!home) throw new Error(`${source} has no home in the archive`);
  return home[1] + source.slice(home[0].length);
};
const list = block("```text allow-list")
  .trimEnd()
  .split("\n")
  .map((line) => {
    const [hash, bytes, source] = line.split(" ") as [string, string, string];
    if (NEVER.test(source)) throw new Error(`${source} is on the never list`);
    return { hash, bytes: Number(bytes), source, dest: homeOf(source) };
  });
same("files on the list", list.length, expect.files);
same("distinct places", new Set(list.map((f) => f.dest)).size, expect.files);

const cutRow = (b: Buffer, source: string): Buffer => {
  const text = b.toString("utf8");
  const rows = JSON.parse(text) as ReadonlyArray<unknown>;
  const tail = text.endsWith("\n") ? "\n" : "";
  same(`${source} written again`, JSON.stringify(rows, null, 1) + tail, text);
  const kept = rows.filter((r) => !JSON.stringify(r).includes("town-gap"));
  same(`rows cut from ${source}`, rows.length - kept.length, 1);
  return Buffer.from(JSON.stringify(kept, null, 1) + tail);
};

const walk = (dir: string): ReadonlyArray<string> =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const byName = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const sumOf = (dests: ReadonlyArray<string>): string =>
  sha(
    [...dests]
      .sort(byName)
      .map((d) => `${sha(readFileSync(join(TO, d)))}  ${d}\n`)
      .join(""),
  );

function copy(): void {
  if (existsSync(TO)) throw new Error(`${TO} is there already`);
  const read = list.map((f) => {
    const b = readFileSync(join(OUT, f.source));
    same(`bytes of ${f.source}`, b.length, f.bytes);
    same(`sum of ${f.source}`, sha(b).slice(0, 16), f.hash);
    const cut = expect.cut[f.source];
    if (cut === undefined) return { dest: f.dest, b };
    const trimmed = cutRow(b, f.source);
    same(`sum of ${f.source}, one row cut`, sha(trimmed).slice(0, 16), cut);
    return { dest: f.dest, b: trimmed };
  });
  for (const f of read) {
    mkdirSync(dirname(join(TO, f.dest)), { recursive: true });
    writeFileSync(join(TO, f.dest), f.b, { flag: "wx" });
  }
  same("bytes copied", read.reduce((n, f) => n + f.b.length, 0), expect.bytes);
  same("sum of the copy", sumOf(list.map((f) => f.dest)), expect.sum);
  console.log(`COPY OK: ${read.length} files, ${expect.bytes} bytes, sum ${expect.sum}`);
}

function readme(): void {
  const text = block("````markdown readme");
  same("sum of the README", sha(text), expect.readme);
  writeFileSync(join(TO, "README.md"), text);
  console.log(`README OK: ${text.trimEnd().split("\n").length} lines, sha256 ${expect.readme}`);
}

function check(): void {
  const files = walk(TO).map((f) => relative(TO, f));
  const want = [...list.map((f) => f.dest), "README.md"].sort(byName);
  same("files in the archive", [...files].sort(byName).join("\n"), want.join("\n"));
  same("sum of the archive without its README", sumOf(list.map((f) => f.dest)), expect.sum);
  const refs = readdirSync(join(OUT, "1611/refs")).filter((f) => f.endsWith(".jpg"));
  same("references to look for", refs.length, 5);
  const needles = refs.flatMap((name) => {
    const b = readFileSync(join(OUT, "1611/refs", name));
    return [0.1, 0.3, 0.5, 0.7, 0.9].flatMap((at) => {
      const cut = b.subarray(Math.floor(b.length * at), Math.floor(b.length * at) + 90);
      return [cut, ...[0, 1, 2].map((o) => Buffer.from(cut.subarray(o, o + 60).toString("base64")))];
    });
  });
  const marks = [...readFileSync(join(OUT, "1611/refs/refs.json"), "utf8").matchAll(/marked \\"([^"\\]+)\\"/g)].flatMap((m) => m[1]!.toLowerCase().split(" @"));
  same("artist's marks to look for", marks.length, 2);
  let site = 0;
  for (const f of files) {
    const b = readFileSync(join(TO, f));
    const text = b.toString("latin1").toLowerCase();
    const hits = text.split("inkarnate").length - 1;
    if (hits > 0 && f !== "README.md") throw new Error(`${f} names the references' site`);
    site += hits;
    if (marks.some((m) => text.includes(m))) throw new Error(`${f} names a references' artist`);
    if (needles.some((n) => b.includes(n))) throw new Error(`${f} carries a reference's bytes`);
    if (/\.[cm]?jsx?$/.test(f) && !f.startsWith("lib-spike/entries/")) throw new Error(`${f} is JavaScript the plan does not name`);
  }
  console.log(`references: 0 of ${needles.length} byte needles in ${files.length} files; "inkarnate" ${site} times, all in README.md`);
  let links = 0;
  for (const f of files.filter((n) => n.endsWith(".html"))) {
    const text = readFileSync(join(TO, f), "utf8");
    if (/<iframe/i.test(text)) throw new Error(`${f} frames another page`);
    for (const m of text.matchAll(/(?:src="|href="|url\()(\.\.?\/[^")]+)/g)) {
      const at = resolve(TO, dirname(f), m[1]!);
      const inside = !relative(resolve(TO), at).startsWith("..") || !relative(resolve("design/kit"), at).startsWith("..");
      if (!inside || !(m[1]!.endsWith("/") || existsSync(at))) throw new Error(`${f} links ${m[1]!}, which the archive does not hold`);
      links++;
    }
  }
  console.log(`pages: ${links} relative links, all to files of the archive or design/kit`);
  const words = readFileSync(join(TO, "README.md"), "utf8");
  if (/[\u2013\u2014]/.test(words)) throw new Error("the README carries a dash the house does not write");
  const paths = [...words.matchAll(/`([^`\s]+)`/g)].map((m) => m[1]!).filter((p) => /\/|\.(md|ts|json|jsonl|txt|png|svg|html|diff)$/.test(p) && !/[<*]|^\.\.\//.test(p));
  const lost = paths.filter((p) => !existsSync(join(TO, p)) && !existsSync(p));
  if (lost.length > 0) throw new Error(`the README names what is not there: ${lost.join(", ")}`);
  console.log(`README: ${paths.length} backticked paths, all there`);
  const pointed = files.filter((f) => /^(stills|plate-read\/stills)\//.test(f)).filter((f) => {
    const name = f.split("/").pop()!;
    return !words.includes(name) && ![...words.matchAll(/`([^`\s]*\*[^`\s]*)`/g)].some((m) => new RegExp(`^${m[1]!.replace(/[.]/g, "\\.").replace(/\*/g, "[^/]*")}$`).test(f));
  });
  if (pointed.length > 0) throw new Error(`the README points at none of: ${pointed.join(", ")}`);
  console.log("CHECK OK");
}

const step = { copy, readme, check }[process.argv[2] ?? ""];
if (!step) throw new Error("say copy, readme or check");
step();
```

What it expects:

```json expect
{
  "files": 262,
  "bytes": 180763695,
  "sum": "ca7d97509268c6306319f7abb6d77c66e644329f2abfb1ff90ec99f2973d9e9b",
  "readme": "269edf93814f1b23ff5321e6262b89e5039a6e91c34965041fa41fea7f0a2ebc",
  "cut": {
    "1611/shots-more.json": "063bf23965475fc8",
    "1611/shots-more-result.json": "6c44fa29e7a03bbc"
  }
}
```

## The allow list

One line a file: the first 16 characters of its SHA-256, its bytes, and its path under /Users/ahl/CodeProjects/Vellum/out/. The script turns 1611-plates/ into `plate-read/`, 1611-breakdown/measure/ into `measure/` and 1611/ into the archive's top.

```text allow-list
7362dc5e106c13ce 494 1611-breakdown/measure/engine-copy.diff
5052e401d7686eb8 5569 1611-breakdown/measure/letters-1612-read.ts
64bbf33dd0bbe631 4850 1611-breakdown/measure/letters-1612-shoot.ts
4dafe00508bae48e 82261 1611-breakdown/measure/letters-1612.json
e2858eac29aafe4e 19417 1611-breakdown/measure/mountains.jsonl
3d084800cd42d20c 2003 1611-breakdown/measure/mountains.ts
c140f58e6bd571e5 1726 1611-breakdown/measure/own-encoder/cost.ts
3d95232de22c34fb 1349 1611-breakdown/measure/own-encoder/cost.txt
2a7e43910b600f9e 9012 1611-breakdown/measure/own-encoder/encode.ts
7b938ce13da0cb1f 85 1611-breakdown/measure/own-encoder/entry.ts
6c77d9515a87327e 2952 1611-breakdown/measure/own-encoder/measure.ts
ad1f24d93201fb02 4090 1611-breakdown/measure/own-encoder/result.txt
3b51e20e7c8ce217 24121 1611-breakdown/measure/panels.jsonl
d8a6e47bf6409c94 2430 1611-breakdown/measure/panels.ts
a562e231331419c9 1288 1611-breakdown/measure/picture-drift.ts
0f04db50feb28605 1266 1611-breakdown/measure/ridges.ts
2e5f1e35382bb612 763 1611-breakdown/measure/sea-names-read.ts
913d3d882c58e7d3 34252 1611-breakdown/measure/sea-names.jsonl
418d9486405eae02 4136 1611-breakdown/measure/sea-names.ts
8ec3653201231db7 1888 1611-breakdown/measure/softness-again.ts
00c6814576450bd8 436 1611-breakdown/measure/town-colour.txt
825be8d9c1e8f146 820 1611-breakdown/measure/town-plates.ts
0e21697b78fb4c30 749379 1611-plates/data/geo.json
7d5099c8db3e5d4f 2427449 1611-plates/data/glance-probes.json
0ec1811f70f44806 218078 1611-plates/data/letters.json
2eccc86ed237363c 81665 1611-plates/data/letters2x.json
6225225641546db1 49909 1611-plates/data/rooms.json
7ca244eef18facc1 1416 1611-plates/notes.md
a618b8ae5b2c2c5b 5289 1611-plates/probe/analyse.ts
37c13fcdc97514a1 5369 1611-plates/probe/analyse2x.ts
168229e10b2b4cfe 1271 1611-plates/probe/cardcoast.ts
a3aa36376818b49b 372 1611-plates/probe/ctl.ts
28e4ca758bbb69e6 5538 1611-plates/probe/glance.ts
be9facbeeeb29d6b 492 1611-plates/probe/inline.html
6abe2dd2f778f127 2060 1611-plates/probe/last.ts
772a28b602f9e3c8 4750 1611-plates/probe/letters.ts
45d7f38eb35debae 4700 1611-plates/probe/letters2x.ts
9c4e5b4bda6f2ce4 1780 1611-plates/probe/report.ts
3023df6e1f5a3978 5763 1611-plates/probe/rooms.ts
b9281e69289b6398 2609 1611-plates/probe/soft.ts
ebcfd214b79c1499 565314 1611-plates/stills/1x1-34-sea-name.png
57bea61bfba30bcb 617975 1611-plates/stills/1x1-34-southwest.png
0a077b5bf889602a 525365 1611-plates/stills/1x1-42-bright-capital-overlap.png
a4b40a66c53e29ef 279283 1611-plates/stills/1x1-crop-42-bright-centre.png
dcb4db88c77e243b 269447 1611-plates/stills/1x1-crop-42-limned-centre.png
00ef7a134bb14d2d 1518903 1611-plates/stills/1x1-today-34-close.png
e622f01dd181c8ef 1508773 1611-plates/stills/1x1-today-61-close.png
c773a2305072f788 1419662 1611-plates/stills/3x-crop-42-limned-rivers.png
445677d27a3f1417 808641 1611-plates/stills/card-42-bright.png
94805430ec6b0101 792173 1611-plates/stills/card-42-deep.png
ad6d2977bef1b7e4 771586 1611-plates/stills/card-42-limned.png
ef29dab955b4f574 706445 1611-plates/stills/card-42-storybook.png
05ec076037eb5433 492424 1611-plates/stills/card-today-42-antique.png
858f6eef94085648 112950 1611-plates/stills/crop-strip-concept-room-1024.png
242f80b587a19b45 110828 1611-plates/stills/crop-strip-today-writing-room-1024.png
ba93aacb4012def1 22999 1611-plates/stills/glance-42-bright-120-plain.png
cf4377e794dc97c6 182225 1611-plates/stills/glance-42-bright-363-plain.png
778a3cc75019f405 250215 1611-plates/stills/glance-42-bright-435-plain.png
3c77f6d969f47073 674328 1611-plates/stills/glance-42-bright-734-plain.png
c2fe42e29e695120 21327 1611-plates/stills/glance-42-deep-120-plain.png
dc6e2493f3218d42 174188 1611-plates/stills/glance-42-deep-363-plain.png
43608d508dbf2d64 239616 1611-plates/stills/glance-42-deep-435-plain.png
5120a450b6f3182b 648837 1611-plates/stills/glance-42-deep-734-plain.png
98303b75d6d2051f 22514 1611-plates/stills/glance-42-limned-120-plain.png
9bb55fadfb714f83 182212 1611-plates/stills/glance-42-limned-363-plain.png
223e5aabf21e313a 249909 1611-plates/stills/glance-42-limned-435-plain.png
0435bcbc55f33b76 675913 1611-plates/stills/glance-42-limned-734-plain.png
26de47ea4ed4e6fc 18339 1611-plates/stills/glance-42-storybook-120-plain.png
d66c4dce12530955 118255 1611-plates/stills/glance-42-storybook-363-plain.png
3e0454ec7a648587 161013 1611-plates/stills/glance-42-storybook-435-plain.png
6c802aea118dd5d4 387127 1611-plates/stills/glance-42-storybook-734-plain.png
d94d543cd1c1d878 4833754 1611-plates/stills/glance-sizes-rows-today-bright-deep-limned-storybook.png
9e80f6d16198c78f 18021 1611-plates/stills/glance-today-42-antique-120-plain.png
af862117342bb74f 129852 1611-plates/stills/glance-today-42-antique-363-plain.png
ab4d80f9914fef15 179758 1611-plates/stills/glance-today-42-antique-435-plain.png
52c51b01102f6b01 453117 1611-plates/stills/glance-today-42-antique-734-plain.png
c14486fda33958e7 625534 1611-plates/stills/room-concept-explorer-1024.png
7685e6e9329daa01 919819 1611-plates/stills/room-today-writing-room-1440.png
dda00be8ac3426ac 927068 1611-plates/stills/sheet-34-close-deep-explorer806.png
e0f0a1806c458452 792371 1611-plates/stills/sheet-42-bright-explorer806.png
ab82a93e5a80a7bd 763357 1611-plates/stills/sheet-42-deep-explorer806.png
b166fda12534739a 797397 1611-plates/stills/sheet-42-hand-explorer806.png
c7682cef1a86acdf 794033 1611-plates/stills/sheet-42-limned-explorer806.png
332a80fd5ee044c9 449089 1611-plates/stills/sheet-42-storybook-explorer806.png
72b22aba5c09c10c 978732 1611-plates/stills/sheet-61-close-bright-explorer806.png
c8f78a2479504da0 1573154 1611-plates/stills/sheet-today-42-antique-1x1.png
03a90d3718d1eb8b 532996 1611-plates/stills/sheet-today-42-antique-explorer806.png
41d638956abbfb0d 1128044 1611-plates/stills/zoom-4x-coast-and-mountain.png
d86d59ddf268b0c1 1109347 1611-plates/stills/zoom-4x-paint-only.png
44b37f255f2a9d70 54866 1611-plates/stills/zoom-coast-1x-full.png
005ddbc9b94925ee 53622 1611-plates/stills/zoom-coast-1x-paint.png
075df7808609d13a 171719 1611-plates/stills/zoom-coast-2x-full.png
09add27b88e56c7a 166969 1611-plates/stills/zoom-coast-2x-paint.png
cbfe5830034a5a62 489249 1611-plates/stills/zoom-coast-4x-full.png
ebcf1c5f045c93aa 476857 1611-plates/stills/zoom-coast-4x-paint.png
c63e3c0c0751c7e8 65574 1611-plates/stills/zoom-mountain-1x-full.png
62b26125fde6f74d 65632 1611-plates/stills/zoom-mountain-1x-paint.png
d108f7c53687fa9e 219271 1611-plates/stills/zoom-mountain-2x-full.png
ff015d4cb83d2216 219147 1611-plates/stills/zoom-mountain-2x-paint.png
b9e9f91850e5bdd5 655252 1611-plates/stills/zoom-mountain-4x-full.png
0fe9e56a37b84965 652340 1611-plates/stills/zoom-mountain-4x-paint.png
750eabd496c75326 8853 1611-plates/stills/zoom-name-1x-full.png
124928ed86349d51 7955 1611-plates/stills/zoom-name-1x-paint.png
588414314005c5dc 28767 1611-plates/stills/zoom-name-2x-full.png
ffbf43f793aa1dbf 25693 1611-plates/stills/zoom-name-2x-paint.png
06e265ddede21ae8 81358 1611-plates/stills/zoom-name-4x-full.png
72b8c8af9fcc90d3 73375 1611-plates/stills/zoom-name-4x-paint.png
7bd02da7cf8b6ba4 1307434 1611/charts/34-bright.svg
fcbe73514d718cd3 1370545 1611/charts/34-close-deep.svg
263dbe12640289f5 1278929 1611/charts/34-deep.svg
1ad05a79b780b80f 1319184 1611/charts/42-autumn.svg
4bcbab6e74159774 1269592 1611/charts/42-baked-jpeg-1.5x.svg
d96cab0ae6d754ad 802500 1611/charts/42-baked-webp-1.5x.svg
4bcbab6e74159774 1269592 1611/charts/42-bright.svg
4329e67825d87032 1230815 1611/charts/42-deep.svg
334eb1056dba48fb 1283662 1611/charts/42-hand.svg
d2c555a6f783be08 353308 1611/charts/42-laid-plain-sheet.svg
7fe7b599190b61c3 1272547 1611/charts/42-limned.svg
9ce702dc81a5c2b2 1146485 1611/charts/42-polar.svg
d5227854debf3a63 1993015 1611/charts/42-storybook.svg
0373ababb73998fb 1260824 1611/charts/42-tropical.svg
a75b79ac2169199f 1994488 1611/charts/42-vector-filtered.svg
52b8bd26bbdc29a7 1241828 1611/charts/42-winter.svg
fe5030fb593de2ae 1182949 1611/charts/47-bright.svg
837d732004df8ea8 1150644 1611/charts/47-deep.svg
b82ad8ec66448e33 1432611 1611/charts/61-bright.svg
c8237fa35685ff31 1464712 1611/charts/61-close-bright.svg
5e4c41807c59a52d 1370210 1611/charts/61-deep.svg
e9b664c75b2952eb 10546 1611/charts/stamps.svg
a7705872ba94205b 720041 1611/charts/today-34-antique.svg
74fb0398983df25f 338152 1611/charts/today-34-close.svg
1397708d134f3960 1760136 1611/charts/today-34-topographic.svg
b49add521f22b2e3 752442 1611/charts/today-42-antique.svg
34119e07d1a0b9ea 482613 1611/charts/today-42-birdseye.svg
31b55791abd19230 224251 1611/charts/today-42-prospect.svg
026e92f681d716ab 1774568 1611/charts/today-42-topographic.svg
1159748ca7b5c31b 786872 1611/charts/today-47-antique.svg
148c57e784011a85 1745535 1611/charts/today-47-topographic.svg
1ef50230a7b301e2 735057 1611/charts/today-61-antique.svg
b13a2d405e7a1f41 288472 1611/charts/today-61-close.svg
bb56b35b137b453d 1732086 1611/charts/today-61-topographic.svg
e5a24c1dbeed7444 1504 1611/data/arms.txt
21585e2a3faeea0e 855 1611/data/byte-lint.txt
f7995ce5b2474128 4357 1611/data/encoders.txt
d0d647e10353d3f4 204 1611/data/hand-link.txt
8618644944459b33 5725 1611/data/legible.txt
aef73560a77cf9bf 1145 1611/data/libraries.txt
b1cfaa10e676d59a 11266 1611/data/pan-zoom.txt
786eb77dec2f738e 529 1611/data/parity.txt
2a37bc48ed928b82 3214 1611/data/print.txt
bd1ea0d9a45b62ce 466 1611/data/seats.txt
284d6dd9d617263e 264 1611/data/webp-builds.txt
f33671c90d4db513 98 1611/lib-spike/entries/fflate.js
f1a38ca2f55dd378 92 1611/lib-spike/entries/jpeg-js.js
947bd22365169300 116 1611/lib-spike/entries/jsquash-webp.js
9fb76f9c2b8f388a 124 1611/lib-spike/entries/perfect-freehand.js
afe5213805552eab 162 1611/lib-spike/entries/pixi.js
1dcb4a217633e4c2 89 1611/lib-spike/fflate/package.json
53608548b9047287 91 1611/lib-spike/jpeg-js/package.json
7d7530f3426b6251 102 1611/lib-spike/jsquash-webp/package.json
e3b94adbfd044f67 983 1611/lib-spike/measure-bundles.ts
7262ce23c584c0ba 109 1611/lib-spike/perfect-freehand/package.json
6e87fa7557c24371 92 1611/lib-spike/pixi.js/package.json
7548a81239ea8c82 3405 1611/mock/arms.ts
4ae5379e3cd5f8d0 11951 1611/mock/build.ts
46aaa636c235d9f5 652 1611/mock/bundle.ts
7f214482d0c74af5 137 1611/mock/closeups.ts
32b88f6263921620 2270 1611/mock/encoders.ts
193e9e7082fcf1f9 3620 1611/mock/exact.ts
682d9e809a2f6c37 971 1611/mock/hand-example.ts
7a0ed8c221a03c08 9961 1611/mock/hand.ts
6d79ecf73734da20 5194 1611/mock/legible.ts
40681a5a7298c339 1682 1611/mock/lint-bytes.ts
c67b84948b877e63 8876 1611/mock/looks.ts
1ad2886e91552972 3915 1611/mock/marks.ts
713bb39f7ffc30a5 1572 1611/mock/measure-encoders.ts
c0e08ffec2419b1e 8056 1611/mock/measure-frames.ts
2400fd555929826b 215 1611/mock/out-root.ts
47f75185d7ad4faf 2456 1611/mock/page.ts
bb2e0eb1285ceea4 3376 1611/mock/page/paint-page.ts
3090ea92ef4f6962 955 1611/mock/page/print-page.ts
12d4b8dcd33a8122 28378 1611/mock/paint.ts
01d563dede001353 1310 1611/mock/parity.ts
ab801ce19313e5ed 6719 1611/mock/plane.ts
df076d74fa5cbf58 2947 1611/mock/png.ts
9c5a819549fa34be 2648 1611/mock/print.ts
02a64ba521ea749a 10592 1611/mock/rooms.ts
ef6b0e0de7bf0f52 1707 1611/mock/seasons.ts
676d3eb8cfcd92b7 2300 1611/mock/seats.ts
d87a5d3e45c56514 20501 1611/mock/sheet.ts
618c96f7559062b5 9983 1611/mock/stamps.ts
f4b4d2c262b99133 1907 1611/mock/try-hand.ts
542ffcadf4aebc53 2547 1611/mock/try.ts
097e75ac348cc59d 9148 1611/mock/vector.ts
62998d2609e24934 1743 1611/mock/webp-builds.ts
efe7ccecedadf277 11235 1611/notes.md
420b93893b6421e9 2550 1611/room-result.json
4474bc56aa9ac162 85710 1611/room-shots.json
471745bdeb175a65 2659 1611/sheets/close-up.html
80c7284d6d2bd095 2896 1611/sheets/dress-choices.html
5c05ac96263a2aca 309 1611/sheets/inline.html
dde696612dfd0bee 294 1611/sheets/plate.html
26e4cf4a5b2bf087 3134 1611/sheets/small.html
655c5d334e366d05 1662 1611/sheets/stamps.html
bee3891749a24060 5236 1611/sheets/three-ways.html
7a614229a006dde2 2234 1611/sheets/world-34.html
9e895875c09323ec 2245 1611/sheets/world-47.html
cff6faec708da75d 2272 1611/sheets/world-61.html
b432074f3ef04379 1239 1611/shots-more-result.json
ff9b072ff991f1cb 1074 1611/shots-more.json
600494565642ef6e 10956 1611/shots-result.json
af474a944bc41e90 10421 1611/shots.json
3504e171a6150ace 2500300 1611/stills/34-bright.png
43ac65af621be8ab 2897939 1611/stills/34-close-deep.png
834ce4b30b076909 2423328 1611/stills/34-deep.png
3e59d92e212f19e7 2400277 1611/stills/42-autumn.png
4565ec59e0cecf0e 2386105 1611/stills/42-bright.png
b26ee29d62ea0359 2312169 1611/stills/42-deep.png
fdb1088040560dcf 2398586 1611/stills/42-hand.png
93726a9ea95f1d3e 2410640 1611/stills/42-limned.png
0cb69e025339797a 1209565 1611/stills/42-storybook.png
1b6e829410798ec5 1936970 1611/stills/42-vector-filtered.png
b7a786307f0462f2 2345704 1611/stills/42-winter.png
e7f9b43b32c105f7 2236376 1611/stills/47-bright.png
ed36b634c27f06b5 2157969 1611/stills/47-deep.png
bd88cd01e3d2a745 2627182 1611/stills/61-bright.png
49f5689fc8b5fc0b 3097530 1611/stills/61-close-bright.png
464774f2ab2478b1 2539765 1611/stills/61-deep.png
a7a12fc5ed8d1aa7 629311 1611/stills/concept-explorer-1024.png
a90e429b3a61e11a 1233556 1611/stills/concept-explorer.png
fd62e77379a41128 688959 1611/stills/concept-room-1024.png
0b05ef8f0c25c5e7 1243662 1611/stills/concept-room.png
eeb2f8bc1a9b6070 2045567 1611/stills/crop-34-bright.png
28fe6cbed1e67385 1960979 1611/stills/crop-34-close-deep.png
311854f416360058 1999076 1611/stills/crop-42-bright.png
b18dd5500d19042e 1917392 1611/stills/crop-42-deep.png
5a3f2203922ff842 1704753 1611/stills/crop-42-hand.png
6c8635c3db9091e6 1882378 1611/stills/crop-42-limned.png
6dc39d9d3fdce7c8 1356978 1611/stills/crop-42-storybook.png
7b479652fec34a6f 938481 1611/stills/crop-42-today-antique.png
f965ff73a786b785 1745368 1611/stills/crop-42-vector-filtered.png
f92dfb1e0230076e 1636570 1611/stills/crop-47-bright.png
f0109d0a772c5829 2130742 1611/stills/crop-61-bright.png
6df1a3bc56e5fd4f 2027945 1611/stills/crop-61-close-bright.png
1b49eab68316a86a 5771187 1611/stills/preview-cards.png
40680c772c0c73af 4640482 1611/stills/sheet-close-up.png
e2b90cc99acef889 5891951 1611/stills/sheet-dress-choices.png
5fd5ef8592be0f47 5090488 1611/stills/sheet-small.png
e087b709df56cc89 87477 1611/stills/sheet-stamps.png
9767339e0d51311c 3463200 1611/stills/sheet-three-ways.png
e4bfa397952d2805 3652658 1611/stills/sheet-world-34.png
3b3745096a3a9297 3357285 1611/stills/sheet-world-47.png
fa6f487c00d3910a 3733808 1611/stills/sheet-world-61.png
5b8b3326b44f231e 1172835 1611/stills/today-42-birdseye.png
75267792e10f81d6 1271079 1611/stills/today-42-prospect.png
3e69a507e31c824c 540969 1611/stills/today-explorer-1024.png
623c7d21004a8955 952975 1611/stills/today-explorer.png
76f076e537c9a0ee 552798 1611/stills/today-writing-room-1024.png
8c87161955271d1b 5880 1611/sweep-closeups.json
46e2f75f86140bdf 2111 1611/sweep-closeups.ts
0fb58c4965bd79fc 33162 1611/sweep.json
426831aa36aacc95 1916 1611/sweep.ts
```

## The README

Written by the script, never by hand. Its sum is in the block above.

````markdown readme
# The painted chart

The first design round for Epic Issue #1611: a fifth way to dress a chart, painted in full colour, with the land, the sea and the mountains as a picture and the names, borders and roads laid over it as today. The round drew four looks over one painter on four real worlds, two close-ups, three ways of making the paint, three seasons, and one concept each of a room and an Explorer panel where a reader sets things down by hand. Alex sat with its stills on 2026-12-26 and gave twelve rulings. They are below, with what he has not ruled.

- **Drawn:** by `vellum-designer` on 2026-12-26, from a tree detached at `51485fbe`. Every world is the engine's own at that commit, and the chart number is the seed. The paint, the town marks and the things a hand sets down are the round's own drawing.
- **Plate-read:** by `vellum-plate-reader` on 2026-12-26, before the sitting, at `bcded751` (the rooms from the round's own built copy at `51485fbe`). It is in `plate-read/`. That folder holds figures and pictures and no written findings, so the findings are written out below.
- **Ruled:** by Alex on 2026-12-26. The twelve rulings are Issue #1611 comment 8108066869. The same day, comment 8109121660 restated ruling 9 and confirmed how three points are to be read. Where the two differ, the second is right.
- **Kept:** the round as it ran, under Issue #1614. What is left out, and why, is below.

Everything here is the round as it ran, and nothing is edited to match a ruling or a build, as the fidelity rule says (`handbook/specs/conventions.md`). There are two exceptions. `shots-more.json` and `shots-more-result.json` have each lost one row, the one for the town comparison that is left out. And `measure/own-encoder/page-cost.ts` ran as cost.ts: it has a new name and not a word changed, because `handbook/specs/engine-invariants.md` calls another script by that name alone, and a repository test asks that such a name be the only one (Alex, 2026-12-26, Issue #1614 comment 8110130413).

The notes, the code and the shot lists name the round's delivery folders in the main checkout, which are gitignored. Each path they give names the same file here:

| in the round's own files | here |
|---|---|
| out/1611/ | this directory |
| out/1611-plates/ | `plate-read/` |
| out/1611-breakdown/measure/ | `measure/` |

## What is in the archive

- **`notes.md`**: the designer's notes as they stood when the round was put to Alex: what to look at first, which file answers which question, why these four worlds, the libraries measured, what a builder must be faithful to, what was not ruled that day, and the designer's own ideas. Its list of what is not ruled was written before the sitting. The one below is up to date.
- **`charts/`**: every sheet as SVG. `42-*` is the Isle of Rahai in each look (`charts/42-bright.svg`, `charts/42-deep.svg`, `charts/42-limned.svg`, `charts/42-storybook.svg`), each season (`charts/42-autumn.svg`, `charts/42-winter.svg`), the two climates the Explorer already offers (`charts/42-tropical.svg`, `charts/42-polar.svg`), each way of making the paint, and with eight things set down on it (`charts/42-hand.svg`). `61-*`, `47-*` and `34-*` are the other three worlds, `34-close-deep` and `61-close-bright` the two close-ups, `today-*` today's own sheets of the same places, and `charts/stamps.svg` the ten things a hand may set down.
- **`stills/`**: the pictures the sitting was held from. The contact sheets are `stills/sheet-*.png`; the single charts (`stills/42-*.png`, `stills/61-*.png`, `stills/47-*.png`, `stills/34-*.png`) are at full size, 1,500 dots wide; `stills/crop-*.png` are at twice the size; `stills/concept-*.png` and `stills/today-*.png` are the two concept rooms, today's rooms and today's two town plates; and `stills/preview-cards.png` is the card a shared link shows, in four arms.
- **`sheets/`**: the pages those stills were shot from. `sheets/plate.html` and `sheets/inline.html` show one chart each, named after the `#` in the address.
- **`mock/`**: the painter and the rest of the round's code. `mock/paint.ts`, `mock/plane.ts`, `mock/stamps.ts` and `mock/exact.ts` are the paint, `mock/looks.ts` and `mock/seasons.ts` its colours, `mock/sheet.ts` and `mock/marks.ts` the sheet around it, `mock/hand.ts` the reader's hand, `mock/rooms.ts` the two concept rooms, `mock/build.ts` the charts and pages, and the rest the measurements.
- **`data/`**: what each measurement printed: the ways of making the paint (`data/arms.txt`, `data/encoders.txt`, `data/webp-builds.txt`), dragging and zooming (`data/pan-zoom.txt`), the same bytes in Node and in Chromium (`data/parity.txt`), the paint code against the house's exact-arithmetic rule (`data/byte-lint.txt`), the names against the bare paint (`data/legible.txt`), print, posters and the card (`data/print.txt`), where mountains and trees stand (`data/seats.txt`), the hand's cost in a link (`data/hand-link.txt`) and what each library weighs (`data/libraries.txt`).
- **`lib-spike/`**: what was measured of the five libraries: each one's `package.json`, the few lines that call it, and `lib-spike/measure-bundles.ts`.
- **`sweep.json`** and **`sweep-closeups.json`**, each with its script: how the four worlds and the two close-ups were chosen.
- **`shots.json`**, **`shots-more.json`** and **`room-shots.json`**, each with its result file: the shot lists.
- **`plate-read/`**: `plate-read/notes.md`, the reader's list of its files; `plate-read/data/`, the figures; `plate-read/probe/`, the scripts that took them; and `plate-read/stills/`, its own pictures.
- **`measure/`**: what the designer measured for the epic's breakdown, which the later subs quote: the trial of an encoder of our own (`measure/own-encoder/`), panels over places (`measure/panels.jsonl`), mountains the sheet has no room for (`measure/mountains.jsonl`), sea names over land (`measure/sea-names.jsonl`), the plate reader's figures at one more width (`measure/letters-1612.json`), and how much strong colour a town plate carries today (`measure/town-colour.txt`).

## The rulings, as ruled

Each in the words of comment 8108066869, except ruling 9, which is in the words of comment 8109121660. **Contract** is settled once and built to. **Feel** is held until he has used it and ruled again. Where a ruling runs on, the table quotes its opening and the comment holds the whole. The marking is the comment's own, confirmed by the second comment.

The comment names no stills. The last column gives the ones the round's notes named for each question (`notes.md`, Which file answers which question), which is what the sitting was put with. Which of them he had open for each answer is not recorded.

| ruling | as ruled | kind | the round's stills for it |
|---|---|---|---|
| 1 | "**What it is (D1): a fifth style**, beside antique, topographic, ink and nautical, replacing none." | contract | the six-picture sheet of chart 42, left out, below; `stills/sheet-small.png`; as a room of its own, `stills/concept-room.png` |
| 2 | "**Linux is measured in Sub 1**, in its own pull requests, and nowhere before." | contract | words alone |
| 3 | "**How the paint is made (D3): baked into the sheet**, as a picture the engine makes." | contract | `stills/sheet-three-ways.png`, `stills/preview-cards.png` |
| 4 | "**What makes the picture file (D8), in his words: "Write our own encoder, with jpeg-js handed in as a fallback."**" | contract | the table of libraries in `notes.md` |
| 5 | "**Which looks (D4): the bright sea and the deep sea, now.** The limned sea goes back to the second round to be drawn again with stronger lettering, is shown to him again, and is dropped if its names still cannot be read." | feel; looked at again at Sub 9, once the painted chart has been used | the six-picture sheet of chart 42, left out, below; `stills/sheet-world-61.png`, `stills/sheet-world-47.png`, `stills/sheet-world-34.png`; `stills/42-bright.png`, `stills/42-deep.png`, `stills/42-limned.png`, `stills/42-storybook.png`; the crops |
| 6 | "**Which scales (D5): the world, the close-up and the town.**" The comment goes on: "A town opened from a painted chart will be a painted one, by a design round and a build of its own." | contract; the town's look is feel once it is drawn, and is looked at again at Sub 15 | `stills/sheet-close-up.png`, `stills/34-close-deep.png`, `stills/61-close-bright.png`, `stills/crop-34-close-deep.png`, `stills/crop-61-close-bright.png`; the town from a comparison sheet that is left out, below |
| 7 | "**How far the reader's hand goes (D6): sea and season, yes; things set down by hand, yes; asking for mountains, yes, in this epic. Reshaping the land, no, not in this epic.**" | contract | `stills/sheet-dress-choices.png`, `stills/42-hand.png`, `stills/crop-42-hand.png`, `stills/sheet-stamps.png` |
| 8 | "**Where a reader's marks are kept: in the chart's link, and in a file later.**" | contract | words alone |
| 9 | "**The room for the reader's hand goes wherever the round of Issue #1351 places it.**" | feel; looked at again at Sub 15 | `stills/concept-room.png` against `stills/concept-explorer.png`; the same two on a small screen, `stills/concept-room-1024.png` and `stills/concept-explorer-1024.png`; today's rooms beside them |
| 10 | "**Its name (D2): Painted.** It is printed on every sheet and is part of every link." | contract | words alone; the margin of every painted sheet reads PAINTED |
| 11 | "**When: now, in a phase of its own** on the roadmap board" | contract | words alone |
| 12 | "**What is filed: this comment, the phase, and Subs 0 to 3.**" | contract | words alone |

Two of the rulings stand in the specs, since PR #1622. Ruling 1 is in `handbook/specs/chart-dress.md`, in the paragraph that opens "Ask of a new dress which one it replaces; the answer may be none." Ruling 11 is in `handbook/specs/rulebook.md` (Scheduling rules), in the line that opens "Issue #1611 (The Painted Chart) has its slot".

Two points the second comment settles, because a builder needs them. One encoder ships: ours is written first, and jpeg-js is taken only if ours fails at Sub 1 (Issue #1615). And antique and painted are both drawn again as the Glass goes down, while topographic, ink and nautical stay magnified.

**Ruling 9 changed what a still shows.** `stills/concept-room.png` has the room's name in the site's top line. That was the first form of the ruling, and it no longer stands.

## What is not ruled

Nothing in this list may be built from these stills as if it were settled. Where a sub has the question, it is named.

- **The limned sea.** Not ruled in. It goes back to the second round (Sub 2, Issue #1616).
- **The storybook look.** Drawn and not picked.
- **Which of the two seas comes first**, when a link names none. Sub 2.
- **The town marks.** The small painted castles and houses are stand-ins, larger than the room the engine keeps for them. Sub 2, read with Issue #1130.
- **The key.** Not drawn on any painted sheet. Sub 2.
- **The words in the frame.** The name Painted is ruled. How PAINTED is set in the margin is a stand-in. Sub 2.
- **The strength of the lettering's edge.** Too weak as drawn, below. Sub 2.
- **Panels over places.** The panels are solid here and hide what is under them, below. Sub 2.
- **What paint does under a theme**, such as rainfall; **what the Wayfarer's Ribbon wears** when it is opened from a painted chart; **what a reader sees while the paint is made, and how the chart arrives.** Sub 2.
- **By eye:** how large things stand on a close-up (2.6 times the world sheet), the lone trees the painter adds in open country, and the weight of the paint (one and a half times the sheet's size, JPEG at quality 80). Sub 2.
- **The colours of the seasons and of the snow.** That a reader picks the season is ruled. These colours were chosen by eye.
- **The looks on other worlds.** The limned sea, the storybook and the seasons are drawn on seed 42 alone.
- **The things a hand sets down.** The ten stamps, the eight set down on chart 42, their names and their number are made up. They are a sub of their own, not yet filed.
- **Both concept rooms, and every word in them**: "The Limner's Room", "The Paintbox", "The Case", "The Second Hand" and the rest. That there will be a room is ruled, and nothing about how it looks.
- **The card a shared link shows**, and **whether a painted seed 42 joins the committed charts.**
- **The trial encoder** (`measure/own-encoder/`) is a trial. No ruling was made from it.

## What the plate reader found

A ruled still is a ruling on the look and not on these. Each was read off the round's own sheets and rooms. The figures are in `plate-read/data/`, and where a picture shows the thing, it is named.

- **Names lie across town marks.** On seed 42 "The Waters of Lalo" crosses the capital's castle with a fifth of its ink (`plate-read/stills/1x1-42-bright-capital-overlap.png`), and "River Noa" crosses a town with about an eighth (`plate-read/data/letters.json`). On today's antique sheet each barely touches.
- **A town is lost whole.** On the close-up in the deep sea (`stills/34-close-deep.png`) the title panel covers the town of Gor, mark and name, and the scale bar covers about half of Tatgan's mark (`plate-read/stills/1x1-34-southwest.png`). Today's sheet shows the town faintly through its panel (`plate-read/stills/1x1-today-34-close.png`).
- **The names' edge is too weak, and the limned sea's names are the faintest.** The names on the map of seed 42 that read under 4.5 to 1 against what lies one to two dots from the letter, of 42:

  | | today's antique | bright | deep | limned | storybook |
  |---|---|---|---|---|---|
  | full size, 1,500 dots wide | 26 | 9 | 0 | 31 | 8 |
  | in the Explorer, double-density screen, 1,612 | 23 | 3 | 0 | 26 | 2 |
  | in the Explorer, ordinary screen, 806 | 41 | 27 | 13 | 40 | 26 |
  | twice the size, 3,000 | 15 | 9 | 0 | 10 | 5 |

  The limned sea's river names are the worst (`plate-read/stills/3x-crop-42-limned-rivers.png`). The 1,612 row is the designer's, taken with the reader's own script (`measure/letters-1612.json`).
- **The paint goes soft before the letters do.** At four times the size an edge in the paint is 5 to 8 dots wide, and a letter's is 1.65 (`plate-read/stills/zoom-4x-coast-and-mountain.png`).
- **The sea's name lies mostly on land** on the same close-up: "The Sea of Lait", 79% of it (`plate-read/stills/1x1-34-sea-name.png`). It stands where today's sheet puts it, and is Issue #1619.
- **The rooms on a small screen, 1,024 by 768.** The panel's rule strikes through the room names in the top line, as it does in today's Writing Room (`plate-read/stills/crop-strip-concept-room-1024.png`, `plate-read/stills/crop-strip-today-writing-room-1024.png`). In the concept room three of the eight things set down, and the button that copies the link, are below the fold (`stills/concept-room-1024.png`).
- **The card a shared link shows cuts off the chart's own title** in every look, today's included (`plate-read/stills/card-*.png`).

Its other pictures: `plate-read/stills/glance-*.png` are the looks at the size of a card and smaller; `plate-read/stills/zoom-*.png` the paint at one, two and four times; `plate-read/stills/1x1-*.png` places at full size; `plate-read/stills/sheet-*.png` each sheet at the width the Explorer shows it, with today's at full size too; and `plate-read/stills/room-*.png` two rooms the round's own stills do not show that way: today's Writing Room on a large screen, and the concept Explorer on a small one with its panel not yet scrolled.

## What the archive leaves out, on purpose

- **Other people's maps, and everything that shows or reads them.** The round looked at five maps made by others on https://inkarnate.com/. They are other people's work, all rights reserved. The round found no page of its own for any of the five, so the site is the only link there is. The round took from them the kind of picture and no part of one; Issue #1611 says so under "What we take and what we do not". Left out with them:
  - the folder they are in, out/1611/refs/, with the two files that describe them;
  - the sheet that set two of them beside today's town plates (stills/sheet-town-gap.png), its page (sheets/town-gap.html), its figures (data/town-gap.txt), the script that read them (mock/town-gap.ts), and its row in the two shot files. The town half of ruling 6 was put with that sheet. Our own figures from it are kept, in `measure/town-colour.txt`;
  - the script that drew that sheet, mock/build-more.ts. It also drew `sheets/three-ways.html` and copied `stills/preview-cards.png` into place, which are both kept. No script here writes that page again;
  - the round's own page (index.html), and four files of the plate read that show it or open it (index.html, stills/index-1440-top.png, probe/page.ts and probe/idx2.ts).
- **The six-picture sheet of chart 42** (stills/sheet-world-42.png and its page, sheets/world-42.html): today's antique and topographic sheets with the four looks under them. Two of its captions say which of those maps a look was drawn after. Alex ruled that it stays out (2026-12-26, Issue #1614 comment 8110101603). Every picture on it is here: the four looks at full size in `stills/`, today's two as `charts/today-42-antique.svg` and `charts/today-42-topographic.svg`, and all but the topographic side by side on `stills/sheet-small.png`. The committed charts of seed 42 are not those two drawings, since they carry the key. The two captions are still in `mock/build.ts`, which draws every other sheet but one, and `shots.json`, `shots-result.json` and `notes.md` still name the sheet.
- **The libraries' own files.** Nothing installed is here, nor the lock files that pin it, nor room-site/, the built copy of the site that the concept rooms were shot from, which carries the libraries the site ships. The versions are in `notes.md`.
- **Thirteen pictures, for size.** They are the plate reader's own shots of seven sheets and six rooms that `stills/` already holds at the same size (its sheet-<chart>-1x1.png and most of its room-*.png). They are the same drawings: at most 2 dots in 100 differ by more than a trace. The round's notes name none of them for a question. Alex ruled this size (2026-12-26, Issue #1614 comment 8110116446).
- **The breakdown's working papers** under out/1611-breakdown/, but for its measurements. The subs are filed as issues, and the two scripts that checked and copied the drafts (measure/check-drafts.ts, measure/make-ready.ts) measured nothing.

The archive is 173 MB on disk, 262 files beside this one. The three folders it was copied from were 262 MB, 53 MB of that the built copy of the site.

## Opening it, and running it again

Serve the root of a clone and open a page under `sheets/`. Every link in those pages leads to a file here or to the house faces in `design/kit/`, so each shows its pictures.

The code is kept as it ran and is a record first. It is neither type-checked nor linted: `design/` is outside `tsconfig.json`'s include and the lint's roots. Four things differ from where it ran:

- `mock/`, `lib-spike/`, `measure/` and the two sweeps stand as deep as they did, so their imports reach the engine of whatever checkout they stand in, which may have moved on since `51485fbe`. Four files also need a library installed under `lib-spike/` first (`mock/encoders.ts`, `mock/webp-builds.ts`, `mock/page/paint-page.ts` and `lib-spike/measure-bundles.ts`), and whatever imports those.
- `plate-read/probe/` stands one folder deeper than it did, so its imports of `scripts/` and `src/` do not reach them, and `plate-read/probe/inline.html` looks for the charts at ../../1611/charts/.
- `measure/own-encoder/` ran as a folder beside `mock/`, so its imports reach only from there.
- Most scripts name a folder on the machine they ran on: `mock/out-root.ts` sends the round's output to the main checkout's out/1611/, and most of those in `measure/` read the tree or the scratch folder of that day.
````

## Tests, in the order they are written

None. The issue says so ("No test proves this one"), and no rule changes. So no guard is owed to `vellum-guard-prover`, no browser check is planned, and no reading of one was taken. What stands in for a test is the script, which stops on the first thing that differs, and the repository's own tests, which read every tracked file.

## Order of commits

Work in your own tree. Rename the branch first: `git branch -m chore/1614-painted-chart-archive`.

1. Copy this plan, unchanged, to `handbook/plans/1600/1614/1614-pr2-plan.md`. Commit it alone, subject `#1614 The plan for the painted chart's archive`, and push.
2. Take the script out and check its sum. Then run these three, in this order, and stop if one fails:

   ```text
   node <scratchpad>/1614-pr2-archive.ts copy
   node <scratchpad>/1614-pr2-archive.ts readme
   node <scratchpad>/1614-pr2-archive.ts check
   ```

   They print, as measured in the planner's tree:

   ```text
   COPY OK: 262 files, 180763695 bytes, sum ca7d97509268c6306319f7abb6d77c66e644329f2abfb1ff90ec99f2973d9e9b
   README OK: 128 lines, sha256 269edf93814f1b23ff5321e6262b89e5039a6e91c34965041fa41fea7f0a2ebc
   references: 0 of 100 byte needles in 263 files; "inkarnate" 1 times, all in README.md
   pages: 60 relative links, all to files of the archive or design/kit
   README: 145 backticked paths, all there
   CHECK OK
   ```

   Nothing under `design/` is staged before `check` has printed `CHECK OK`.
3. Commit in four parts and push after each. Name the paths, never `git add -A` or `git add .`:
   - `git add design/the-painted-chart/README.md design/the-painted-chart/notes.md design/the-painted-chart/charts design/the-painted-chart/data design/the-painted-chart/lib-spike design/the-painted-chart/mock design/the-painted-chart/sheets design/the-painted-chart/*.json design/the-painted-chart/*.ts`, subject `#1614 The painted chart's first round is archived: its README, notes, charts and code`
   - `git add design/the-painted-chart/stills`, subject `#1614 The stills the painted chart was ruled from`
   - `git add design/the-painted-chart/plate-read`, subject `#1614 The plate read of the painted chart's round`
   - `git add design/the-painted-chart/measure`, subject `#1614 The measurements the painted chart's later subs quote`
4. `git status --short` prints nothing, and `node <scratchpad>/1614-pr2-archive.ts check` still prints `CHECK OK`.

Each commit message ends with these three lines and no other attribution line. This is the house's own and replaces whatever the harness supplies:

```text
Drafted-By: vellum-implementer (<the model you are>)
Agent-Harness: claude-code <the first word `claude --version` prints>
Agent-Session: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g
```

## Rosters and doctrine

None joined and none contradicted. The one tracked file that names this directory is the first pull request's plan, `handbook/plans/1600/1614/1614-plan.md`, a record that is never edited (`git grep` at the planned sha), so no pointer moves. `design/` is outside `tsconfig.json`'s include, the lint's TypeScript roots and Prettier. The five files of `lib-spike/entries/` are JavaScript, which `design/` alone may hold (`CLAUDE.md`, One language, one pipeline). The words "A new dress replaces one rather than adding another" are in neither the README nor this archive as a rule that stands, since PR #1622 took them out of the spec. The README points at the two lines that pull request wrote, by the words each opens with. The roadmap board is the dispatcher's.

## Evidence

Run in the worktree, in this order, and quote each in the body:

1. `git diff --stat=200 origin/main...HEAD` lists this plan, the README and the 262 files of the allow list: 264 files changed. Paste its last line and the tally by folder, and point at this plan for the list.
2. `node <scratchpad>/1614-pr2-archive.ts check`, its three lines and `CHECK OK`.
3. `git grep -il inkarnate -- design/the-painted-chart` prints `design/the-painted-chart/README.md` and nothing else, and `git grep -io inkarnate -- design/the-painted-chart` prints one line.
4. `git ls-files design/the-painted-chart` holds no `node_modules`, `package-lock.json`, `room-site`, `refs` or `town-gap`: `git ls-files design/the-painted-chart | grep -cE "node_modules|package-lock|room-site|refs/|town-gap|index\.html|index-1440"` prints `0`.
5. `du -sh design/the-painted-chart` prints `173M`.
6. `node --test test/repo/*.test.ts test/site/fonts.test.ts test/site/app-bundles.test.ts test/site/served-sources.test.ts`, every test that reads the tracked files: 876 pass, 0 fail, with the archive in the planner's tree. Run it while no other lane's suite is running. The whole unit suite is CI's.
7. `npm run lint` and `npm run format:check`, both clean. `npm run check` has nothing to read here, since `design/` and `handbook/` are outside it.
8. `git diff -U0 origin/main...HEAD -- '*.md' | grep '^+' | grep $'\xe2\x80\x94'` prints nothing.

No e2e suite is touched and none is run. CI runs every lane on this pull request, because `design/` is not one of the folders `scripts/ci/docs-only.ts` passes unbuilt.

**The plate reader is owed**, once, over the archive's own pages, after commit 3 and before the pull request opens. The round's pages were already measured before the sitting, and those findings are in the README, so this run asks one thing: do the archived pages show what the archived stills show? Dispatch it in the foreground with this brief, word for word, with your worktree's path in place of `<tree>`:

> Read the archived mock pages of `design/the-painted-chart/` in the worktree at `<tree>`, and nothing else. Shoot them through `scripts/design/shoot.ts` with `<tree>` as the site: `/design/the-painted-chart/sheets/` `world-61.html`, `world-47.html`, `world-34.html`, `close-up.html`, `dress-choices.html`, `small.html` and `three-ways.html`, `stamps.html`, `plate.html#42-bright`, `plate.html#42-hand` and `plate.html#34-close-deep`, each with the size, wait and `full` its row has in the archive's `shots.json` or `shots-more.json`. For each, say whether every picture and house face loaded (failed requests, console errors, pictures with no size), and what share of dots differs from the archived still of the same name in `design/the-painted-chart/stills/`. Write to `<tree>/out/1614-pr2-plate-read/`. The still judge is not owed: no engine file moves. HARD RULE: open nothing under `out/` in the main checkout, no page and no picture. It holds other people's art. Send nothing to any outside service and attach no picture anywhere.

**Its pass line:** every page loads all of its pictures and faces, with no failed request and no console error. The share of differing dots is reported and is not a gate.

At planning the same shots gave: every page met it. Ten of the eleven matched their archived still dot for dot. `small.html` differed in 9,802 of its 7,112,600 dots, by 21 parts in 255 at most, all inside its smallest picture of the bright sea, 120 dots wide. Shot three more times it came out the same each time, and by eye the two are one picture. A finding about the round's drawing is not a defect of this pull request: it goes in the README's list only if it is new, and that is a planner's change, so hand it back. A page that does not show its pictures is a stop.

**The cold skeptic is owed**: `vellum-pr-skeptic`, dispatched with the pull request number and nothing else. One round.

## The comment on the issue, before the pull request opens

One dated comment on Issue #1614, posted with `gh issue comment 1614 --body-file`, its first line saying it concerns the second pull request only, carrying **Calls made** below. No closing keyword beside a number in it.

## The pull request

- **Title:** `#1614 The painted chart's first design round goes into the archive (pull request 2 of 2)`
- **Closing line:** `Closes #1614`. This is the issue's last pull request, and PR #1622 is merged. Then `gh pr view <N> --json closingIssuesReferences` lists Issue #1614 alone.
- **What changed:** the archive, what is in it in four lines, how large it came out, and what was dropped for size by his ruling. What it leaves out, by kind, with the README for the list. The one sentence on this plan's file being outside the folder. That the two shot files each lost one row, and that one script took a new name.
- **For whoever reviews it**, in the body: the references are not to be opened or uploaded to check this. `check` compares their bytes on this machine, and the body pastes what it printed.
- **Guards:** `None. This PR carries no test.`
- **Ran:** the test files and the count under Evidence 6; e2e: none run, CI runs every lane; `npm run lint`, `npm run format:check`; `npm run check` not run, with the reason under Evidence 7.
- **Records:** guard prover not owed (no new guard); plate reader, the run above; skeptic's ledger as the template asks.
- **Rulings:** the comment above, and Alex's three, by link: 8110101603, 8110116446 and 8110130413; open decisions still Alex's: none.
- **Look for these when you use it:** nothing on the site changes. The archive's README is the page to read, "What is not ruled" first.
- **The slip:** `*Drafted by*`, `**Claude Code <version>**`, `*the pages above, and the session that set them down: https://claude.ai/code/session_01DktzEsfqVBrhNXMXBnfq6g*`.

## Calls made

1. **The plan is committed beside the archive**, though the issue says nothing outside the folder. Workflow step 8 asks for it, and PR #1294, PR #1480 and PR #1495 did it.
2. **Five things more are left out than the issue lists**, under its own rule (everything that shows or reads other people's art, and the libraries' files): four files of the plate read that show or open the round's page, and the built copy of the site.
3. **The whole folder of references stays out, its two text files too**, and the README gives the site's link and the rights line in their place. The artist is not named anywhere.
4. **The layout:** the round at the top, the plate read in `plate-read/`, the measurements in `measure/`, as `design/town-in-plan/` is laid out.
5. **One row is cut from each of two shot files**, by script, as the issue asks, and the README names it as the one edit.
6. **The lock files and two scripts that only checked and copied the breakdown's drafts stay out**: neither is a measurement or the round's own work.
7. **"Feel" is not all "until Sub 9".** The README says which later sub looks at each again, from comment 8108066869.
8. **The README says which stills the round's notes named for each ruling, and that the ruling's comment names none**, as `design/hamlet-plates/README.md` does. Which stills he had open is not recorded, so it is not claimed.
9. **The plate reader's findings are written into the README**, because its folder holds figures and no findings. At planning the counts of names, the names over marks, the name on land, the covered towns and the softness were computed again from its data and stills, and the rooms and the card were read again by eye from the stills the README names.
10. **What is not ruled is the round's list brought up to date** from the two comments on Issue #1611 and from Issue #1616: the name and where marks are kept came off it, since both are ruled.
11. **Closes Issue #1614**, since PR #1622, the first pull request, is merged.

## Open decisions

none

## Stop conditions

Hand back, and do not adapt, if:

- the script stops, whatever it says: a sum differs, or a link or a path leads nowhere;
- **a source file's size or checksum no longer matches the allow list, or the file is gone.** Stop there. Never write the list again, never change a sum or the script, never copy the file by hand, and never leave it out and go on. A file that changed since planning has not been looked at for other people's art, so only a planner may put it on a list. The script checks every source before it writes any, so nothing is left behind when it stops this way;
- the script taken out of the plan does not have the sum given above;
- any picture, page or line you see in the archive looks like someone else's art, or names the artist. Stop before you commit or push, and say which file;
- a file is needed that is not on the allow list, or one on it should not be there;
- `git diff --stat` shows a file this plan does not name;
- a test under Evidence 6 is red with the archive in the tree and green without it;
- a page of `sheets/` does not show its pictures;
- the skeptic faults the README's words on a ruling, or what is not ruled. The words are quotations or a planner's reading, so they are not reworded at review;
- Issue #1614 or Epic Issue #1611 has a comment past the counts above, other than a plan archive (its first line begins `Plan archive, not a ruling:`), one about the first pull request alone, or your own.
