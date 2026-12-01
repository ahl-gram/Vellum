import { fileURLToPath } from "node:url";
import { build, preview } from "astro";

const BOOK_ROOT = fileURLToPath(new URL("../../handbook/book/", import.meta.url));

const main = async (mode: string | undefined): Promise<void> => {
  if (mode !== undefined && mode !== "build") throw new Error(`npm run book takes "build" or nothing, not "${mode}"`);
  await build({ root: BOOK_ROOT });
  if (mode === "build") return;
  await preview({ root: BOOK_ROOT });
};

if (import.meta.main) await main(process.argv[2]);
