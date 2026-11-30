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
  void path;
  return { title: "", body: text };
};

export const bookPages = (repo: string): readonly BookPage[] => {
  void repo;
  return [];
};

export const routeOf = (id: string): string => {
  void id;
  return "/";
};
