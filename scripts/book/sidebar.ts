import type { BookPage } from "./pages.ts";

export const BOOK_TITLE = "The Vellum Handbook";
export const GUIDE_LABEL = "The guide";
export const SPECS_LABEL = "The specs";

export const bookSidebar = (pages: readonly BookPage[]): { label: string; items: { slug: string }[] }[] => {
  void pages;
  return [
    { label: GUIDE_LABEL, items: [] },
    { label: SPECS_LABEL, items: [] },
  ];
};
