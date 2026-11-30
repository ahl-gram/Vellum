import { copyFileSync } from "node:fs";
import { join } from "node:path";
import type { AstroIntegration } from "astro";

export const houseFavicon = (repo: string): AstroIntegration => ({
  name: "vellum-book-favicon",
  hooks: {
    "astro:build:done": ({ dir }) => {
      copyFileSync(join(repo, "src/static/favicon.svg"), new URL("favicon.svg", dir));
    },
  },
});
