import test from "node:test";
import assert from "node:assert/strict";
import { generateWorld, defaultRecipe } from "../../src/world/generate.ts";
import { engravedPlanPlate } from "../../src/prospect/plan-view/plate.ts";
import { STYLES } from "../../src/render/style.ts";
import { prospectResultFor } from "../../src/site/explorer/prospect-job.ts";
import type { ProspectJob, ProspectResult } from "../../src/site/explorer/worker-client.ts";
import type { PlateView } from "../../src/site/shared/address-grammar.ts";
import { parseProspectAddress, viewHash } from "../../src/site/prospect/address.ts";
import { plateName, prospectTitle, subLine } from "../../src/site/prospect/note-lines.ts";
import { emitTable, parseTableValue, prospectItemFrom } from "../../src/site/shared/table-address.ts";
import { layOnTable, subOf, thumbJobFor, thumbNames } from "../../src/site/explorer/chart-drawer.ts";

const world = generateWorld(defaultRecipe(42));
const POAKOA = { ix: 35, iy: 19, sea: true, river: false };

const item = (view: PlateView) =>
  prospectItemFrom({ seed: 42, overrides: {}, style: "ink", index: 3, hamlet: null, year: 814, view })!;

test("PL1 prospectResultFor draws the view in plan through engravedPlanPlate byte for byte, and names the view it drew (Issue #1492)", () => {
  const plan = prospectResultFor(world, { index: 1, hamlet: null, dress: "antique", year: null, view: "plan" });
  const engraved = engravedPlanPlate(world, 1, STYLES.antique, world.title.year);
  assert.equal(plan.svg, engraved.svg, "the plan's svg is engravedPlanPlate's");
  assert.equal(plan.view, "plan", "the plan names its view");
  assert.deepEqual(
    plan.key,
    engraved.key.map(({ letter, label }) => ({ letter, label })),
    "the plan's key",
  );
  const ink = prospectResultFor(world, { index: 1, hamlet: null, dress: "ink", year: 300, view: "plan" });
  assert.equal(ink.svg, engravedPlanPlate(world, 1, STYLES.ink, 300).svg, "the plan in the ink at An. 300");
});

test("PL2 the Prospect's address reads view=plan, and viewHash writes it in place of any other view (Issue #1492)", () => {
  assert.equal(parseProspectAddress("#seed=42&i=1&view=plan").view, "plan", "the address reads view=plan");
  assert.equal(
    viewHash("#seed=42&i=1&year=900", "plan"),
    "#seed=42&i=1&year=900&view=plan",
    "viewHash writes view=plan",
  );
  assert.equal(viewHash("#seed=42&view=above&i=1", "plan"), "#seed=42&i=1&view=plan", "in place of view=above");
  assert.equal(viewHash("#seed=42&view=plan&i=1", "rise"), "#seed=42&i=1", "and the rise drops it");
});

test("PL3 a gathered plan spells its view once, after its year, and reads back as the plan (Issue #1492)", () => {
  assert.equal(emitTable([item("plan")]), "k-p.seed-42.style-ink.i-3.year-814.view-plan", "a plan spells view-plan");
  const plan = parseTableValue("k-p.seed-42.style-ink.i-3.year-814.view-plan")[0];
  assert.ok(plan?.kind === "prospect", "a gathered plan reads back as a prospect sheet");
  assert.equal(plan.view, "plan", "and as the plan");
});

test("PL4 the three views of one place in one year are three sheets, and the plan filed twice is refused (Issue #1492)", () => {
  assert.equal(
    layOnTable([item("rise"), item("above")], item("plan")).refused,
    false,
    "the plan is a third sheet beside the rise and the bird's-eye",
  );
  assert.equal(layOnTable([item("plan")], item("plan")).reason, "already", "the plan filed twice is refused");
});

test("PL5 a gathered plan draws the plan and names itself the plan of its town, in its title and its line (Issue #1492)", () => {
  assert.equal((thumbJobFor(item("plan")) as ProspectJob).view, "plan", "the job draws the plan");
  const result = {
    ok: true,
    name: "Paukilua",
    title: "The Isle of Rahai",
    svg: "",
    view: "plan",
  } as unknown as ProspectResult;
  assert.deepEqual(
    thumbNames(result),
    { title: "The Plan of Paukilua", worldTitle: "The Isle of Rahai" },
    "the cutting's title",
  );
  assert.equal(subOf(item("plan")), "a plan, pen & ink, 814", "the cutting's line");
});

test("PL6 the room's lines name the plan (Issue #1492)", () => {
  assert.equal(prospectTitle("Nailo", "plan"), "The Plan of Nailo", "the folio's title");
  assert.equal(plateName("Nailo", "plan"), "The plan of Nailo", "the image's name");
  assert.equal(
    subLine({ title: "The Isle of Rahai", view: "plan", hamlet: null }),
    "The Isle of Rahai · drawn in plan, as a surveyor lays the town on paper",
    "the folio's line",
  );
  assert.equal(
    subLine({ title: "The Isle of Rahai", formerName: "Haitani", view: "plan", hamlet: null }),
    "The Isle of Rahai · once called Haitani",
    "a former name wins",
  );
});

test("PL7 a hamlet asked for in plan is drawn and filed from the rise (Issue #1492, R3)", () => {
  const plan = prospectResultFor(world, { index: null, hamlet: POAKOA, dress: "antique", year: null, view: "plan" });
  const rise = prospectResultFor(world, { index: null, hamlet: POAKOA, dress: "antique", year: null, view: "rise" });
  assert.equal(plan.view, "rise", "a hamlet asked for in plan is drawn from the rise");
  assert.equal(plan.svg, rise.svg, "byte for byte");
  const filed = prospectItemFrom({
    seed: 42,
    overrides: {},
    style: "antique",
    index: null,
    hamlet: POAKOA,
    year: 1059,
    view: "plan",
  });
  assert.equal(filed?.view, "rise", "and files from the rise");
  const asRise = prospectItemFrom({
    seed: 42,
    overrides: {},
    style: "antique",
    index: null,
    hamlet: POAKOA,
    year: 1059,
    view: "rise",
  })!;
  const read = parseTableValue(`${emitTable([asRise])}.view-plan`)[0];
  assert.ok(read?.kind === "prospect", "a hamlet's sheet stated in plan is read");
  assert.equal(read.view, "rise", "a hamlet's sheet stated in plan reads as the rise");
});
