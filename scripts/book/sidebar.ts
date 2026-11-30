import type { BookPage } from "./pages.ts";

export const BOOK_TITLE = "The Vellum Handbook";
export const GUIDE_LABEL = "The guide";
export const SPECS_LABEL = "The specs";

const isSpec = (page: BookPage): boolean => page.id.startsWith("specs/");

export const bookSidebar = (pages: readonly BookPage[]): { label: string; items: { slug: string }[] }[] => [
  { label: GUIDE_LABEL, items: pages.filter((p) => !isSpec(p)).map((p) => ({ slug: p.id })) },
  { label: SPECS_LABEL, items: pages.filter(isSpec).map((p) => ({ slug: p.id })) },
];
