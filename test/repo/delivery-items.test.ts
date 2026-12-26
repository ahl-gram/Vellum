import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { indexPage } from "../../scripts/agent-infra/delivery/index-page.ts";
import { deliveryPage } from "../../scripts/agent-infra/delivery/page.ts";
import { MARK, walkDelivery } from "../../scripts/agent-infra/delivery/walk.ts";

const RAW = `&<>"'`;
const ESCAPED = "&amp;&lt;&gt;&quot;&apos;";

const tempDir = (t: TestContext): string => {
  const dir = mkdtempSync(join(tmpdir(), "delivery-items-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
};

const written = (html: string, around: RegExp): string | undefined => around.exec(html)?.[1];

test("a delivery page escapes the file names and file bodies it writes, the apostrophe included (Issue #1567)", (t) => {
  const dir = tempDir(t);
  const put = (name: string, body: string): void => writeFileSync(join(dir, name), body);
  put(`picture${RAW}.png`, "not a real picture");
  put(`page${RAW}.html`, "<p>a page</p>");
  put(`table${RAW}.csv`, `"cell&<>""'"\n`);
  put(`json${RAW}.json`, JSON.stringify(RAW));
  put(`text${RAW}.txt`, `text ${RAW}`);
  put(`log${RAW}.log`, `log ${RAW}`);
  put(`code${RAW}.ts`, `code ${RAW}`);
  put(`other${RAW}.pdf`, "not a real pdf");
  symlinkSync(`target${RAW}`, join(dir, `link${RAW}`));
  put("notes.md", `# title ${RAW}\n`);
  const blocks = [
    `# heading ${RAW}`,
    `- bullet ${RAW}`,
    `1. numbered ${RAW}`,
    `| head ${RAW} |\n|---|\n| row ${RAW} |`,
  ];
  put(`prose${RAW}.md`, [...blocks, `paragraph ${RAW}`].join("\n\n"));
  put(`rows${RAW}.json`, JSON.stringify([{ [`key${RAW}`]: "value" }]));
  mkdirSync(join(dir, `folder${RAW}`));
  put(join(`folder${RAW}`, `inside${RAW}.txt`), "inside");

  const html = deliveryPage(walkDelivery(dir, `items${RAW}`));

  assert.equal(
    written(html, /<figure class="item picture".*?<figcaption><a href="[^"]*">(.*?)<\/a>/),
    `picture${ESCAPED}.png`,
    "a file's caption",
  );
  assert.equal(written(html, /<img src="[^"]*" alt="(.*?)" loading/), `picture${ESCAPED}.png`, "a picture's alt text");
  assert.equal(
    written(html, /<iframe src="[^"]*" loading="lazy" title="(.*?)"><\/iframe>/),
    `page${ESCAPED}.html`,
    "a frame's title",
  );
  assert.equal(
    written(html, /<summary><span class="mono">(log.*?)<\/span>/),
    `log${ESCAPED}.log`,
    "a folded file's summary",
  );
  assert.equal(written(html, /<td>(cell.*?)<\/td>/), `cell${ESCAPED}`, "a table cell");
  assert.equal(
    written(html, /<span class="mono">json.*?<pre>(.*?)<\/pre>/s),
    "&quot;&amp;&lt;&gt;\\&quot;&apos;&quot;",
    "a JSON file's body",
  );
  assert.equal(
    written(html, /<figure class="item text".*?<pre>(.*?)<\/pre>/s),
    `text ${ESCAPED}`,
    "a text file's body",
  );
  assert.equal(written(html, /<span class="mono">log.*?<pre>(.*?)<\/pre>/s), `log ${ESCAPED}`, "a log's body");
  assert.equal(written(html, /<li id="f\d+"><span class="mono">(.*?)<\/span>/), `link${ESCAPED}`, "a link's name");
  assert.equal(written(html, /a link to (.*?), not followed/), `target${ESCAPED}`, "a link's target");
  assert.equal(
    written(html, /<li id="f\d+"><a href="[^"]*">(other.*?)<\/a>/),
    `other${ESCAPED}.pdf`,
    "a listed file's name",
  );
  assert.equal(
    written(html, /<li><a href="#f\d+">(picture.*?)<\/a><\/li>/),
    `picture${ESCAPED}.png`,
    "the contents list",
  );
  assert.ok(!html.includes("<>"), "no name or body reaches the page unescaped");
});

test("the list of deliveries escapes each delivery's title and folder name, the apostrophe included (Issue #1567)", (t) => {
  const out = tempDir(t);
  const delivered = join(out, `delivered${RAW}`);
  mkdirSync(delivered);
  writeFileSync(join(delivered, "index.html"), MARK);
  writeFileSync(join(delivered, "notes.md"), `# title ${RAW}\n`);
  writeFileSync(join(delivered, `shot${RAW}.png`), "not a real picture");
  mkdirSync(join(out, `pageless${RAW}`));

  const html = indexPage(out);

  assert.equal(written(html, /<h2><a href="[^"]*">(.*?)<\/a><\/h2>/), `title ${ESCAPED}`, "a delivery's title");
  assert.equal(written(html, /<p><span class="mono">(.*?)\/<\/span>/), `delivered${ESCAPED}`, "a delivery's folder");
  assert.equal(written(html, /<li><a href="[^"]*">(pageless.*?)\/<\/a>/), `pageless${ESCAPED}`, "a pageless folder");
  assert.ok(!html.includes("<>"), "no name or title reaches the list unescaped");
});
