import { test } from "node:test";
import assert from "node:assert/strict";
import { createRng } from "../../src/core/rng.ts";
import {
  AROMATIC_GOODS,
  CAPITAL_NOTES,
  createLoreWriter,
  HAMLET_INLAND_NOTES,
  HAMLET_RIVER_NOTES,
  HAMLET_SEA_NOTES,
  HARBOR_NOTES,
  INLAND_NOTES,
  RIVER_NOTES,
} from "../../src/society/lore.ts";
import { defaultRecipe, generateWorld } from "../../src/world/generate.ts";
import type { NamedSettlement, World } from "../../src/world/types.ts";

// createLoreWriter reads only culture.id, elev.w, biomes[idx], and history.events, so a minimal stub isolates the situational lines (empty history = no founding/ruin clauses; ocean biomes = no biome note).
function stubWorld(cultureId: string): World {
  return {
    culture: { id: cultureId },
    elev: { w: 64 },
    biomes: new Uint8Array(64 * 8),
    history: { events: [] },
  } as unknown as World;
}

function harbor(i: number): NamedSettlement {
  return {
    x: i % 64,
    y: 1,
    kind: "town",
    harbor: true,
    onRiver: false,
    name: `T${i}`,
  } as unknown as NamedSettlement;
}

// Goods that must never follow "smell of": minerals and pelts have no aroma.
const NON_AROMATIC = [
  "obsidian",
  "black pearls",
  "iron ingots",
  "iron blooms",
  "black granite",
  "glazed tiles",
  "wolf pelts",
  "sealskin",
  "siege timber",
];

test("'smell of' notes never use a non-aromatic good", () => {
  const writer = createLoreWriter(stubWorld("oromi"), createRng(7).fork("lore"));
  let smelled = 0;
  for (let i = 0; i < 60; i++) {
    const note = writer.settlementNote(harbor(i));
    const m = note.match(/smell of (.+?) and old rope/);
    if (m) {
      smelled++;
      const good = m[1] as string;
      assert.ok(!NON_AROMATIC.includes(good), `"smell of ${good}" is not aromatic — in: ${note}`);
    }
  }
  assert.ok(smelled >= 1, "none of the 60 notes used the 'smell of' template, so no good was checked");
});

test("harbor notes do not repeat the same sentence excessively", () => {
  const writer = createLoreWriter(stubWorld("oromi"), createRng(7).fork("lore"));
  const counts = new Map<string, number>();
  for (let i = 0; i < 28; i++) {
    const note = writer.settlementNote(harbor(i));
    counts.set(note, (counts.get(note) ?? 0) + 1);
  }
  const max = Math.max(...counts.values());
  assert.ok(max <= 3, `a single harbor note repeated ${max}x across 28 settlements`);
});

test("lore is deterministic for a given seed", () => {
  const a = createLoreWriter(stubWorld("oromi"), createRng(7).fork("lore"));
  const b = createLoreWriter(stubWorld("oromi"), createRng(7).fork("lore"));
  for (let i = 0; i < 20; i++) {
    assert.equal(a.settlementNote(harbor(i)), b.settlementNote(harbor(i)));
  }
});

test("gazetteer notes reference the world's history (ruins + dated foundings)", () => {
  const w = generateWorld(defaultRecipe(42));
  const writer = createLoreWriter(w, createRng(w.recipe.seed).fork("lore"));
  const notes = w.settlements.map((s) => ({ s, note: writer.settlementNote(s) }));

  const ruin = notes.find((n) => n.s.ruined);
  assert.ok(ruin, "seed 42 has a ruined settlement");
  assert.match(ruin.note, /year \d+|abandon|ruin|empty|gone|stones|wind/i);

  assert.ok(
    notes.some((n) => /the year \d+/.test(n.note)),
    "some note cites a founding year",
  );
});

test("note pools are large enough to avoid clustering", () => {
  assert.ok(HARBOR_NOTES.length >= 12, `harbor pool is ${HARBOR_NOTES.length}`);
  assert.ok(RIVER_NOTES.length >= 12, `river pool is ${RIVER_NOTES.length}`);
  assert.ok(INLAND_NOTES.length >= 12, `inland pool is ${INLAND_NOTES.length}`);
});

test("'smell of' notes draw only from the aromatic register", () => {
  const writer = createLoreWriter(stubWorld("oromi"), createRng(11).fork("lore"));
  const aromatic = AROMATIC_GOODS["oromi"] as readonly string[];
  let smelled = 0;
  for (let i = 0; i < 60; i++) {
    const note = writer.settlementNote(harbor(i));
    const m = note.match(/smell of (.+?) and old rope/);
    if (m) {
      smelled++;
      assert.ok(aromatic.includes(m[1] as string), `non-aromatic smell: ${note}`);
    }
  }
  assert.ok(smelled >= 1, "none of the 60 notes used the 'smell of' template, so no good was checked");
});

test("the capital's note is drawn from its own register", () => {
  const writer = createLoreWriter(stubWorld("oromi"), createRng(3).fork("lore"));
  const capital = {
    x: 0,
    y: 0,
    kind: "capital",
    harbor: true,
    onRiver: false,
    name: "C",
  } as unknown as NamedSettlement;
  const note = writer.settlementNote(capital);
  const first = note.split(/(?<=\.)\s/)[0] as string;
  assert.ok(CAPITAL_NOTES.includes(first), `capital opens with: ${first}`);
  for (const template of HARBOR_NOTES) {
    if (!template.includes("%")) {
      assert.ok(!note.includes(template), `capital reused a harbor line: ${template}`);
    }
  }
});

function hamlet(i: number, harbor: boolean, onRiver: boolean): NamedSettlement {
  return { x: i % 64, y: 1, kind: "hamlet", harbor, onRiver, name: `H${i}` } as unknown as NamedSettlement;
}

const matchesOne = (note: string, list: ReadonlyArray<string>): boolean =>
  list.some((t) => new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%[ac]/g, ".+")}$`).test(note));

test("HM3 a hamlet's note is drawn from the hamlet's own lists by its water, never a town's (Issue #1200)", () => {
  const writer = createLoreWriter(stubWorld("oromi"), createRng(7).fork("lore"));
  for (let i = 0; i < 30; i++) {
    const sea = writer.settlementNote(hamlet(i, true, false));
    const river = writer.settlementNote(hamlet(i, false, true));
    const inland = writer.settlementNote(hamlet(i, false, false));
    assert.ok(matchesOne(sea, HAMLET_SEA_NOTES), `a sea hamlet's note is from its list: ${sea}`);
    assert.ok(matchesOne(river, HAMLET_RIVER_NOTES), `a river hamlet's note is from its list: ${river}`);
    assert.ok(matchesOne(inland, HAMLET_INLAND_NOTES), `an inland hamlet's note is from its list: ${inland}`);
    assert.ok(matchesOne(writer.settlementNote(harbor(i)), HARBOR_NOTES), "a town's harbour still draws its own list");
  }
});
