import { test } from "node:test";
import assert from "node:assert/strict";
import { HAMLET_GLOSS, eraLine, subLine, whereLine } from "../../src/site/prospect/note-lines.ts";

test("eraLine names the era and the year", () => {
  assert.equal(eraLine({ era: "standing", year: 1059 }), "Standing · An. 1059");
  assert.equal(eraLine({ era: "ruined", year: 1039 }), "Ruined · An. 1039");
  assert.equal(eraLine({ era: "before-founding", year: 300 }), "Before the founding · An. 300");
});

test("whereLine is the epithet with the founding, except before the founding, when the epithet already carries the year", () => {
  assert.equal(
    whereLine({ era: "standing", epithet: "chief port of the Chiefdom of Rekekoa", founded: 451 }),
    "chief port of the Chiefdom of Rekekoa · founded An. 451",
  );
  assert.equal(
    whereLine({ era: "ruined", epithet: "thrown down An. 1039", founded: 812 }),
    "thrown down An. 1039 · founded An. 812",
  );
  assert.equal(
    whereLine({ era: "before-founding", epithet: "the ground where Paukilua will rise · An. 300", founded: 812 }),
    "the ground where Paukilua will rise · An. 300",
  );
});

test("subLine is the world with the former name when there is one, else the room's line", () => {
  assert.equal(
    subLine({ title: "The Isle of Rahai", formerName: "Haitani", view: "rise", hamlet: null }),
    "The Isle of Rahai · once called Haitani",
  );
  assert.equal(
    subLine({ title: "The Isle of Rahai", view: "rise", hamlet: null }),
    "The Isle of Rahai · drawn side-on from the town's own ground",
  );
});

test("RW1 a hamlet's room says it is drawn from the hamlet's own ground, and its gloss holds for a hamlet two close-ups disagree about (Issue #1200)", () => {
  const hamlet = { ix: 35, iy: 19, sea: true, river: false };
  assert.equal(
    subLine({ title: "The Isle of Rahai", view: "rise", hamlet }),
    "The Isle of Rahai · drawn side-on from the hamlet's own ground",
  );
  assert.equal(
    subLine({ title: "The Isle of Rahai", view: "rise", hamlet: null }),
    "The Isle of Rahai · drawn side-on from the town's own ground",
  );
  assert.equal(
    HAMLET_GLOSS,
    "The same hamlet, chart and year always press the same plate, with the water the close-up you came from drew beside it. Open another settlement's prospect from its card in the Explorer.",
  );
});
