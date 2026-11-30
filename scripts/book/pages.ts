import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export interface BookPage {
  readonly id: string;
  readonly path: string;
  readonly title: string;
  readonly body: string;
}

export const BOOK_DIR = "handbook/book";
export const SPECS_DIR = "handbook/specs";

export const GUIDE: readonly { readonly id: string; readonly path: string }[] = [
  { id: "index", path: "handbook/book/index.md" },
  { id: "running-vellum", path: "handbook/book/running-vellum.md" },
  { id: "the-repository", path: "handbook/book/the-repository.md" },
  { id: "making-a-change", path: "handbook/book/making-a-change.md" },
  { id: "which-spec-first", path: "handbook/book/which-spec-first.md" },
];

export const splitTitle = (text: string, path: string): { readonly title: string; readonly body: string } => {
  const heading = /^# (.+)\r?\n/.exec(text);
  if (heading === null) throw new Error(`${path} does not open with a # heading, which the book takes as its title`);
  return { title: heading[1]!.trim(), body: text.slice(heading[0].length) };
};

const pageOf = (repo: string, id: string, path: string): BookPage => ({
  id,
  path,
  ...splitTitle(readFileSync(join(repo, path), "utf8"), path),
});

const markdownIn = (repo: string, dir: string): string[] =>
  readdirSync(join(repo, dir))
    .filter((name) => name.endsWith(".md"))
    .sort();

export const bookPages = (repo: string): readonly BookPage[] => {
  const named = GUIDE.map((entry) => entry.path);
  for (const name of markdownIn(repo, BOOK_DIR))
    if (!named.includes(`${BOOK_DIR}/${name}`))
      throw new Error(`${BOOK_DIR}/${name} is not in GUIDE in scripts/book/pages.ts`);
  return [
    ...GUIDE.map((entry) => pageOf(repo, entry.id, entry.path)),
    ...markdownIn(repo, SPECS_DIR).map((name) =>
      pageOf(repo, `specs/${name.slice(0, -".md".length)}`, `${SPECS_DIR}/${name}`),
    ),
  ];
};

export const routeOf = (id: string): string => (id === "index" ? "/" : `/${id}/`);
