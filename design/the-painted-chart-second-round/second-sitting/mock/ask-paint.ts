// Issue #1616, second sitting: the pages about the wait, the arrival, the sizes, the trees, the paint and the margin. See ask.ts.
import { arm, ask, dots, frame, FULL, HALF, row, said, say, shown, today, worn } from "./ask-kit.ts";
import { at, C, D, finely, kilo, lighter, margin, mountains, secs, T, trees, W } from "./figures.ts";
import type { Clip } from "./page.ts";

const HOW = "The times are from this Mac, with my trial code laying the names. A phone will be slower, by how much nobody has measured.";
const PLAIN = "Flat colours: my stand-in", BIG = "A stand-in", FLAT = "Flat: stand-in";
ask("ask-04a-wait-map", "What do you see while a map is painted?", () =>
  worn(["painterly marks", 1])
  + say(`You have asked for chart 42, and chart 61 is on the desk. ${HOW}`)
  + arm("A", "The map at once, its paint after", row(frame("wait-lines", FULL, `${at(W.lines)} to ${at(W.painted)} seconds`, undefined, PLAIN)) + row(frame("wait-old", HALF, `0 to ${at(W.lines)}`), frame("wait-painted", HALF, at(W.painted))), "Names, roads and towns can be read and used while the paint is made.")
  + arm("B", "The last map stays until all is ready", row(frame("wait-old", HALF, `0 to ${at(W.painted)}`), frame("wait-painted", HALF, at(W.painted))), "The status line would say Painting, where today it says Drafting.")
  + arm("C", "The map at once, then a rough painting, then the fine", row(frame("wait-rough", FULL, `${at(W.rough)} to ${at(W.afterRough)} seconds`)) + row(frame("wait-lines", HALF, `${at(W.lines)} to ${at(W.rough)}`, undefined, FLAT), frame("wait-after", HALF, at(W.afterRough))) + row(frame("wait-rough", HALF, "Rough", [118, 20, 110]), frame("wait-after", HALF, "Fine", [118, 20, 110])), `The rough one is a third as fine. Painting twice makes the whole take ${at(W.afterRough - W.painted)} seconds longer. The rough one borrows its mountains from the fine: the painter as built sets them anew at each fineness, and they would jump.`)
  + `<section>${say("On the small chart 61 a village, Nairza, lies under the key and is not seen. Question 6 is what a panel may cover.")}</section>`
  + today("antique", row(shown("61-antique", HALF, undefined, { tag: `0 to ${at(T)}` }), frame("today-1600", HALF, at(T))), "The map before it stays until it is drawn. No paint, so almost no wait."));

ask("ask-04b-wait-close", "And while a close-up is painted?", () =>
  worn(["painterly marks", 1], ["panels that move off", 6], ["paint that grows in step", 7])
  + say("You have zoomed in on Seishgan, on chart 34. Each is the same choice as on the page before.")
  + arm("A", "The close-up at once, its paint after", row(frame("close-lines", FULL, `${at(C.lines)} to ${at(C.painted)} seconds`, undefined, PLAIN)) + row(frame("close-old", HALF, `0 to ${at(C.lines)}`, undefined, BIG), frame("close-painted", HALF, at(C.painted))))
  + arm("B", "The whole map, enlarged, stays until all is ready", row(frame("close-old", FULL, `0 to ${at(C.painted)} seconds`, undefined, "Enlarged by hand: a stand-in")) + row(frame("close-old", HALF, "The last moment before", undefined, BIG), frame("close-painted", HALF, at(C.painted))), "The Explorer keeps the enlarged map up today too, for its short wait.")
  + arm("C", "The close-up at once, then rough, then fine", row(frame("close-rough", FULL, `${at(C.rough)} to ${at(C.afterRough)} seconds`)) + row(frame("close-lines", HALF, `${at(C.lines)} to ${at(C.rough)}`, undefined, FLAT), frame("close-painted", HALF, at(C.afterRough))))
  + `<section>${say(`At the deepest zoom the wait is longer: ${at(D.painted)} seconds to the paint in A and B, and ${at(D.lines)} to the first lines in A and C.`)}</section>`);

const PART = [30, 78, 132] as const;
ask("ask-05a-arrival", "How does the paint arrive?", () =>
  worn(["painterly marks", 1])
  + say("Seconds from your asking. The small pictures are parts of the sheet at the size of the large one. The flat sea and land under the first paint are my stand-in, and each picture that shows them says so in red.")
  + arm("A", "The coast is inked, then the paint comes up under it", row(frame("ink-150", HALF, at(W.lines + 150), PART, FLAT), frame("ink-800", HALF, at(W.lines + 800), PART, FLAT)) + row(frame("wash-150", FULL, `${at(W.painted + 150)} seconds`, undefined, PLAIN)) + row(frame("wash-400", HALF, at(W.painted + 400), PART, FLAT), frame("wash-1200", HALF, at(W.painted + 1200), PART)), "The inking fills the wait. It needs the map to come at once, A or C of the question before.")
  + arm("B", "The coast is inked, then the paint runs out from it", row(frame("spread-150", FULL, `${at(W.painted + 150)} seconds`, undefined, PLAIN)) + row(frame("spread-400", HALF, at(W.painted + 400), PART, FLAT), frame("spread-1200", HALF, at(W.painted + 1200), PART)), "It begins as A does. The running out is the designer's own idea, and not in the issue."));
ask("ask-05b-arrival", "Or does the whole sheet fade up?", () =>
  worn(["painterly marks", 1])
  + arm("C", "The sheet fades up, finished", row(frame("fade-60", HALF, finely(W.painted + 60)), frame("fade-120", HALF, finely(W.painted + 120))) + row(frame("fade-240", FULL, `${finely(W.painted + 240)} seconds`)), "A third of a second, as a sheet settles today. Nothing is inked, and until then the last map stays.")
  + today("antique", row(frame("today-150", HALF, at(T + 150), PART), frame("today-400", HALF, at(T + 400), PART)) + row(frame("today-800", FULL, `${at(T + 800)} seconds`)) + row(frame("today-1600", HALF, at(T + 1600), PART)), "Its coast is inked round, its land and waterlines wash in, and all is still after two seconds. These are the house's own motions, stopped at each moment.")
  + `<section>${say("With motion turned off on your device, the sheet simply appears in every case.")}</section>`);

ask("ask-07-depths", "How fast do mountains and trees grow as you zoom in?", () =>
  worn(["painterly marks", 1], ["castles that grow as towns do", 8])
  + say("Toatauhe, on chart 42, at each of the five depths. Left A, right B. The town pictures grow the same in both.")
  + ([1, 2, 3, 4, 5] as const).map((d) => row(shown(`depth-${d}-step`, HALF, undefined, { tag: `A, ${["first", "second", "third", "fourth", "deepest"][d - 1]}` }), shown(`depth-${d}-round-one`, HALF, undefined, { tag: "B" }))).join("")
  + arm("A", "In step with the towns", row(shown("depth-5-step", FULL, [1020, 70, 366, 235])), `A quarter larger at each depth, so three times as large at the deepest. ${mountains(5, "step")} mountains stand on that sheet.`)
  + arm("B", "Faster, as round one drew them", row(shown("depth-5-round-one", FULL, [1020, 70, 366, 235])), `Twice as large at the second depth, which is all round one drew, and six times at the deepest if carried on. There ${mountains(5, "round-one") === 0 ? "no mountain finds room on this sheet, only great hills" : `${mountains(5, "round-one")} mountains are left`}.`));

const HOLD: Clip = [760, 560, 318, 175];
ask("ask-08-castles", "Close up, do castles stand half as big again?", () =>
  worn(["painterly marks", 1], ["paint that grows in step", 7])
  + arm("A", "No, they grow as the towns do", row(shown("depth-5-step", FULL)) + row(shown("depth-5-step", FULL, HOLD)) + row(shown("depth-3-step", FULL, [640, 500, 318, 93])), "Above, the deepest close-up; the last part is the third. The new castles already stand taller than a town.")
  + arm("B", "Yes, as today's do", row(shown("depth-5-castle", FULL)) + row(shown("depth-5-castle", FULL, HOLD)) + row(shown("depth-3-castle", FULL, [640, 500, 318, 93])), "You ruled this for today's marks in Issue #1104.")
  + today("antique, the deepest", row(shown("depth-5-antique", FULL, HOLD))));

ask("ask-09-trees", "How many trees stand alone, outside the woods?", () =>
  worn(["painterly marks", 1], ["paint that grows in step", 7], ["castles that grow as towns do", 8])
  + say("The painter scatters single trees over open ground, by its own choice. The world names no such trees.")
  + ([["A", "As many as now", "42-deep", "42-capital-2", "42-deepest", `On chart 42, ${trees("chart 42").alone} of its ${trees("chart 42").all} trees. On this deepest close-up, all ${trees("42-deepest").alone}.`], ["B", "Half as many", "42-lone-50", "42-capital-2-lone-50", "42-deepest-lone-50", ""], ["C", "None", "42-lone-0", "42-capital-2-lone-0", "42-deepest-lone-0", "Open ground is bare at every depth."]] as const).map(([b, head, whole, near, deep, note]) => arm(b, head, row(shown(whole, HALF), shown(deep, HALF)) + row(shown(near, FULL, [560, 400, 330, 168])) + row(shown(deep, FULL, [92, 112, 330, 94])), note)).join("")
  + `<section>${say("On the deepest close-up a farm, Toatarautani, lies under the title and is not seen. Question 6 is what a panel may cover.")}</section>`);

const LOOK = "A sharp laptop screen, with the map as large as the Glass lets it grow before the next close-up is drawn. Shown here enlarged, so that every dot of it shows.";
const pressed = (id: string): string => row(dots(`${id}-press`, 2 / 3));
ask("ask-10-fineness", "How fine is the paint?", () =>
  worn(["painterly marks", 1])
  + say(LOOK) + ([["A", "As now: one and a half times the sheet", "42-deep", "ours, 1.5 times, quality 80"], ["B", "Twice", "42-deep-fine-2", "ours, 2 times"], ["C", "Once", "42-deep-fine-1", "ours, 1 times"]] as const).map(([b, head, id, key]) => arm(b, head, pressed(id), `${kilo("42-deep", key)} in the sheet, painted in ${secs("42-deep", key)} seconds; a second-depth close-up is ${kilo("34-close", key)} and ${secs("34-close", key)} seconds.`)).join("")
  + `<section>${say("Mountains move between the three: the painter sets them anew at each fineness. That is the painter as built, and not part of the choice.")}${row(shown("42-deep", FULL, undefined, { tag: "Whole, A" }))}</section>`);
ask("ask-11-compression", "How hard is the picture pressed?", () =>
  worn(["painterly marks", 1])
  + say(LOOK) + ([["A", "As now: quality 80", "42-deep", "ours, 1.5 times, quality 80"], ["B", "Lighter: quality 70", "42-deep-quality-70", "ours, 1.5 times, quality 70"], ["C", "Heavier: quality 90", "42-deep-quality-90", "ours, 1.5 times, quality 90"]] as const).map(([b, head, id, key]) => arm(b, head, pressed(id), `${kilo("42-deep", key)} in the sheet, and ${kilo("34-close", key)} for a second-depth close-up.`)).join("")
  + `<section>${row(shown("42-deep", HALF, undefined, { tag: "Whole, A" }), shown("42-deep-quality-70", HALF, undefined, { tag: "Whole, B" }))}</section>`);
ask("ask-12-half-colour", "Is the colour kept at half the fineness?", () =>
  worn(["painterly marks", 1])
  + say(`${LOOK} Each part is where halving the colour changes its sheet most.`)
  + ([["A", "No, full colour", "colour-full", "trial, full"], ["B", "Yes, half", "colour-half", "trial, half"]] as const).map(([b, head, id, key]) => arm(b, head, row(dots(`42-bright-${id}-press`, 2 / 3, { tag: "Bright sea" })) + row(dots(`42-deep-${id}-press`, 2 / 3, { tag: "Deep sea" })), `${kilo("42-bright", key)} in the bright sheet, ${kilo("42-deep", key)} in the deep one.`)).join("")
  + `<section>${say(`Half colour is ${lighter} parts in 100 lighter over eight sheets. Both were pressed by the trial encoder, since the shipped one cannot halve colour; at full colour the two agree to within 50 bytes. The towns, roads and names are drawn over the paint and are not touched.`)}</section>`);

const pale = ((v) => (v[0] === v[1] ? v[0] : `${v[0]} to ${v[1]}`))(["42-limned", "42-limned-parchment", "42-limned-pale"].map(margin).sort().filter((_, i) => i !== 1));
const LINE: Clip = [702, 1090, 258, 46];
ask("ask-13-margin", "What does the pale sea's map call itself?", () =>
  worn(["painterly marks", 1])
  + `<section>${row(shown("42-limned", FULL))}${said("The words stand in the bottom margin, and nowhere else.")}</section>`
  + ([["A", "Limned", "42-limned"], ["B", "Parchment", "42-limned-parchment"], ["C", "Pale", "42-limned-pale"]] as const).map(([b, head, id]) => arm(b, head, row(shown(id, FULL, LINE)))).join("")
  + `<section>${say(`On a plain screen this line stands ${pale} to 1 against the pale margin, whichever word it has, and the house's floor is 4.5. Whoever builds it must make it darker. On the bright sea it stands ${margin("42-bright")} to 1, and on the deep ${margin("42-deep")}.`)}</section>`
  + arm("", "The other two, as you ruled", row(shown("42-bright", FULL, LINE)) + row(shown("42-deep", FULL, LINE)) + row(shown("42-bright", HALF), shown("42-deep", HALF)))
  + today("antique", row(shown("42-antique", FULL, LINE))));
