import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { fileURLToPath } from "node:url";
import { houseFavicon } from "../../scripts/book/favicon.ts";
import { bookCss } from "../../scripts/book/house.ts";
import { bookPages } from "../../scripts/book/pages.ts";
import { BOOK_TITLE, bookSidebar } from "../../scripts/book/sidebar.ts";

const REPO = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig({
  srcDir: ".",
  outDir: "../../out/book",
  integrations: [
    houseFavicon(REPO),
    starlight({
      title: BOOK_TITLE,
      customCss: ["../../design/kit/fonts.css"],
      head: [{ tag: "style", content: bookCss() }],
      expressiveCode: { themes: ["starlight-light"], useStarlightUiThemeColors: true },
      markdown: { processedDirs: ["../.."] },
      sidebar: bookSidebar(bookPages(REPO)),
    }),
  ],
});
