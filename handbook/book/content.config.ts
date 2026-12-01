import { defineCollection } from "astro/content/config";
import { docsSchema } from "@astrojs/starlight/schema";
import { fileURLToPath } from "node:url";
import { bookLoader } from "../../scripts/book/loader.ts";

export const collections = {
  docs: defineCollection({ loader: bookLoader(fileURLToPath(new URL("../..", import.meta.url))), schema: docsSchema() }),
};
