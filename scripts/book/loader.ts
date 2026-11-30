import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Loader, LoaderContext } from "astro/loaders";
import { linkPages } from "./links.ts";
import { bookPages, routeOf } from "./pages.ts";

export const bookLoader = (repo: string): Loader => ({
  name: "vellum-book",
  load: async (context: LoaderContext) => {
    context.store.clear();
    const pages = bookPages(repo);
    const routes = new Map(pages.map((page) => [page.path, routeOf(page.id)]));
    for (const { id, path, title, body } of pages) {
      const filePath = relative(fileURLToPath(context.config.root), join(repo, path));
      const data = await context.parseData({ id, data: { title }, filePath });
      const rendered = await context.renderMarkdown(body, { fileURL: pathToFileURL(join(repo, path)) });
      context.store.set({
        id,
        data,
        body,
        filePath,
        digest: context.generateDigest(body),
        rendered: { ...rendered, html: linkPages(rendered.html, routes) },
      });
    }
  },
});
