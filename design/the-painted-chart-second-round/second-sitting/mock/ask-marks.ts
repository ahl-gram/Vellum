// Issue #1616, second sitting: the pages about the marks and the names. See ask.ts.
import { arm, ask, dots, drawn, FULL, HALF, row, said, say, shown, table, today, worn } from "./ask-kit.ts";
import { clear, faintest, faintestStanding, faintestVillage, faintInPanels, hidden, legible, megabytes, movedOff, naimnaa, onToday, painted, reedsClear, seatTown, shareOn, shortBeasts, through } from "./figures.ts";
import type { Clip } from "./page.ts";

const LALO = "The Waters of Lalo";
const BAY: Clip = [757, 712, 236, 145], WEKI: Clip = [440, 652, 119, 84], NAILO: Clip = [395, 505, 119, 84];
const DIRS = [["A", "Painterly", ""], ["B", "Inked", "-pen"], ["", "The first sitting's", "-first"]] as const;

/** What page 1a says of each kind of mark, against the first sitting's: harder to see in both, but for the mill and the reeds, and the ruin in A. */
const versus = (v: ReadonlyArray<string>, want: string): boolean => [0, 1].map((i) => Math.sign(Number(v[i]) - Number(v[2]))).join() === want;
if (![clear("map", "village"), clear("map", "town"), clear("map", "seat"), clear("map", "capital"), clear("deepest", "hamlet"), clear("deepest", "farmstead")].every((v) => versus(v, "-1,-1")) || !versus(clear("map", "ruin"), "1,-1") || !versus(clear("deepest", "mill"), "1,1") || !versus(reedsClear, "1,1")) throw new Error("page 1a no longer says what was counted");
ask("ask-01a-marks-map", "Which way should the town pictures and reeds lean?", () =>
  DIRS.map(([b, head, d]) => arm(b, head, row(shown(`42-deep${d}`, FULL)) + row(shown(`42-deep${d}`, FULL, BAY)) + row(shown(`42-deep${d}`, HALF, WEKI), shown(`42-deep${d}`, HALF, NAILO)), d === "-first" ? `The marks you found a little too cartoony, for comparison. This sheet also has that sitting's older rule for names, so ${LALO} is not on it.` : d === "" ? `Soft brushwork, no outline. This map's file is ${megabytes("42-deep")} MB. Today's maps would need the inked set as well.` : `Fine pen lines over a light wash. This map's file is ${megabytes("42-deep-pen")} MB. The same drawings serve today's maps.`)).join("")
  + `<section>${say(`Most of the marks are harder to pick out than the first sitting's, in A and in B. The mill and the reeds are easier in both, and the ruin is in A. On the whole map the hardest to see is the village in A and the ruin in B; close up it is the farm in both. A realm's castle and a town also look a little more alike than they did. The page of the Explorer's own size has the counts.`)}</section>`);

const TOATARAUTANI = "On the deepest close-up a farm, Toatarautani, lies under the title and is not seen. Question 6 is what a panel may cover.";
ask("ask-01b-marks-close", "The same two, close up", () =>
  DIRS.map(([b, head, d]) => arm(b, head, row(shown(`42-deepest${d}`, HALF), shown(`42-capital-4${d}`, HALF)) + row(shown(`42-deepest${d}`, FULL, [92, 68, 330, 278])) + row(shown(`42-capital-4${d}`, FULL, [838, 446, 262, 130])))).join("")
  + `<section>${say(TOATARAUTANI)}</section>`);

const KEYS = ["-first", "", "-pen"], SHARE = 116;
ask("ask-01c-marks-all", "All eight marks, and the reeds", () =>
  say("Above the line, as the deepest close-up draws them. The dashed box is where no name may stand. Below it, as the whole map does, where hamlets, farms and mills are not drawn. The meadow is made for this page, and is no place on a map.") + drawn("marks-painted")
  + `<section>${say("In the key, whole map above and deepest close-up below, in the same order.")}${row(...KEYS.map((d) => shown(`42-deep${d}`, SHARE, [1246, 730, SHARE, 128])))}${row(...KEYS.map((d) => shown(`42-deepest${d}`, SHARE, [1246, d === "-first" ? 832 : 834, SHARE, 112])))}</section><section>${say(TOATARAUTANI)}</section>`);

ask("ask-01d-marks-explorer", "The same marks at the Explorer's own size", () =>
  say("The Explorer draws a whole map smaller than these pages do. Here is a part of it dot for dot, shown twice as large as life: a castle at the lower left, a village at the right and a ruin above it.")
  + DIRS.map(([b, head, d]) => arm(b, head, row(dots(`42-deep${d}-plain`, 2, { tag: "Plain screen" })) + row(dots(`42-deep${d}-sharp`, 1, { tag: "Sharp screen" })) + row(dots(`42-deepest${d}-plain`, 1, { tag: "Plain, deepest", top: true }), dots(`42-deepest${d}-sharp`, 0.5, { tag: "Sharp, deepest", top: true })))).join("")
  + `<section>${say("The two deepest parts are shown at life size, not twice. The sharp one has one and a half dots of this picture to each dot of the screen, so its edges are a little rougher here than there.")}</section>`
  + `<section><h2>What can be picked out</h2>${table(["Dots clear of the land", "A", "B", "First"], [["Village", ...clear("map", "village")], ["Ruin", ...clear("map", "ruin")], ["Town", ...clear("map", "town")], ["Realm's castle", ...clear("map", "seat")], ["Capital", ...clear("map", "capital")], ["Farm, deepest", ...clear("deepest", "farmstead")], ["The faintest farm", ...faintest("deepest", "farmstead")], ["Hamlet, deepest", ...clear("deepest", "hamlet")], ["Mill, deepest", ...clear("deepest", "mill")], ["Reeds, each clump", ...reedsClear]])}${said(`Plain screen, chart 42, the middling mark of each kind. On charts 34, 47 and 61 the faintest village has ${faintestVillage[0]} such dots in A and ${faintestVillage[1]} in B, with the panels moved off. Where the panels stand it has ${faintestStanding[0]} in both, because the key covers it. The outlines of a realm's castle and a town differ by ${seatTown[0]} parts in 100 in A and ${seatTown[1]} in B, where the first sitting's differed by ${seatTown[2]}.`)}</section>`);

const stay = onToday("stay"), fall = onToday("fall");
const HARBOUR: Clip = [672, 418, 262, 125], NOA: Clip = [760, 716, 262, 125];
if (stay.lost !== 0) throw new Error(`the page says none is lost, and ${stay.lost} are`);
ask("ask-02-today-names", "Do names move on today's maps too?", () =>
  worn(["every town a picture", 3])
  + arm("A", "Yes, the same rule", row(shown("42-antique-stay", FULL)) + row(shown("42-antique-stay", FULL, HARBOUR)) + row(shown("42-antique-stay", FULL, NOA)), `Over 120 charts every name today's maps print is still there, of every kind, and ${stay.gained} more are. ${stay.on} names lie on a mark. Here River Noa moves off Lamahai. ${LALO} finds no other spot and stays, ${shareOn("42-antique-stay", LALO)} parts in 100 of it on the castle.`)
  + arm("B", "No, they stay where they fall", row(shown("42-antique-fall", FULL)) + row(shown("42-antique-fall", FULL, HARBOUR)) + row(shown("42-antique-fall", FULL, NOA)), `${fall.lost} names that today's maps print are gone, on ${fall.lostCharts} of the 120 charts. Here it is Wuwatau, the village just above the word Laukuwelua. ${fall.gained} others are new, and ${fall.on} names lie on a mark.`)
  + today("antique, with today's marks", row(shown("42-antique", FULL)) + row(shown("42-antique", FULL, HARBOUR)), `Wuwatau has its name. ${LALO} lies ${shareOn("42-antique", LALO)} parts in 100 on the castle.`)
  + `<section>${say("In A and B the names are truly placed round the new marks. No key is lit on any of the three.")}</section>`);

const LEAL: Clip = [676, 648, 300, 160];
ask("ask-03a-today-maps", "Which of today's maps get the new pictures?", () =>
  worn(["in A and B, names that move", 2])
  + ([["A", "All of them", "84-antique-pictures", "Every place is a picture, whole map and close-up."], ["B", "All, but a town or village stays a dot until you zoom in", "84-antique-dots", "Castles and ruins are new here. Towns and villages turn to pictures at the first close-up."]] as const).map(([b, head, id, note]) => arm(b, head, row(shown(id, FULL)) + row(shown(id, FULL, LEAL)) + row(dots(`${id}-plain`, 2, { tag: "Explorer, plain screen, twice life" }, 78)), note)).join("")
  + arm("C", "Close-ups alone", row(shown("84-antique", FULL)) + row(shown("84-antique", FULL, LEAL)) + row(dots("84-antique-plain", 2, { tag: "Explorer, plain screen, twice life" }, 78)), "Whole maps stay exactly as they are today, which is what you see here."));
ask("ask-03b-today-close", "Today's maps, close up", () =>
  worn(["names that move", 2], ["castles that grow as towns do", 8])
  + say("Close up, all three choices look the same: the new pictures. Left, today. Right, the new.")
  + ([[1, "The first close-up"], [3, "The third"], [5, "The deepest"]] as const).map(([d, head]) => `<section>${say(head)}${row(shown(`84-depth-${d}-antique`, HALF), shown(`84-depth-${d}-pictures`, HALF))}${d === 5 ? "" : row(shown(`84-depth-${d}-antique`, HALF, d === 1 ? [752, 490, 174, 100] : [724, 520, 174, 110]), shown(`84-depth-${d}-pictures`, HALF, d === 1 ? [752, 490, 174, 100] : [724, 520, 174, 110]))}</section>`).join("")
  + `<section>${row(shown("84-depth-5-antique", FULL, [760, 560, 300, 130], { tag: "Today", top: true }))}${row(shown("84-depth-5-pictures", FULL, [760, 560, 300, 130], { tag: "New", top: true }))}</section>`
  + `<section>${say("All eight, today's and new, as the deepest close-up draws them.")}${drawn("marks-antique")}</section>`);

const off = painted("move"), home = painted("home"), bare = painted("none"), WHOLE = { off: legible("world", "move"), bare: legible("world", "none"), home: legible("world", "home") }, NEAR = { off: legible("close", "move"), home: legible("close", "home") }, none = (v: number): string => (v === 0 ? "none" : String(v));
/** The page's own words hold only for these counts, so it is not written if one of them has changed. */
if (off.lost.length || bare.lost.length || home.lost.join() !== "46 KRO" || WHOLE.off.lost || WHOLE.bare.lost || WHOLE.home.lost !== 1 || NEAR.off.lost || Object.values(WHOLE).some((q) => q.blot.length || q.over !== WHOLE.off.over) || NEAR.off.blot.join() !== "20 CHUANPEC" || [...NEAR.home.blot].sort().join() !== "1 XAMUAL,20 CHUANPEC,6 BREI" || NEAR.home.over !== 3 || NEAR.off.over !== 1 || shortBeasts.join() !== "32,42,52,81,90,98,104" || faintestStanding.join() !== "0,0") throw new Error(`the names page no longer says what was counted: ${JSON.stringify([off.lost, bare.lost, home.lost, WHOLE, NEAR])}`);
ask("see-01-names", "Your rule for names, drawn", () =>
  worn(["painterly marks", 1], ["panels that move off", 6])
  + say("Nothing to choose here. A name looks for clear ground. One that finds none stays where today's map prints it, on the town, and does not disappear.")
  + `<section>${row(shown("42-move", FULL))}${row(shown("42-move", FULL, HARBOUR))}${said(`${LALO} stays, ${shareOn("42-deep", LALO)} parts in 100 of it on the castle.`)}${row(shown("42-move", FULL, NOA))}${said("River Noa has moved off Lamahai.")}</section>`
  + `<section><h2>Is any name lost?</h2>${said("Every word on charts 1 to 120 was checked against today's map with its key on.")}${table(["120 whole maps", "Lost", "Printed over"], [["Panels moved off", none(WHOLE.off.lost), none(WHOLE.off.over)], ["No key", none(WHOLE.bare.lost), none(WHOLE.bare.over)], ["Panels where they stand", "1, Kro", none(WHOLE.home.over)]])}${said(`Kro is a village on chart 46. The new key is larger than today's and lies on top of it. With the panels where they stand, ${home.hidden} places on ${home.hiddenCharts} of the charts lie half or more under one. What a panel may cover is question 6, and not this rule's to mend.`)}${table([`${hidden.sheets} close-ups`, "Lost", "Printed over"], [["Panels moved off", none(NEAR.off.lost), none(NEAR.off.over)], ["Panels where they stand", none(NEAR.home.lost), none(NEAR.home.over)]])}${said(`Of the ${NEAR.home.lost} lost close up, ${NEAR.home.unprinted} are not printed, and ${NEAR.home.whole} lie under a panel with half or more of every letter covered.`)}</section>`
  + `<section><h2>Can every name be read?</h2>${said(`Not all. A name printed over is one that today's map shows clear, and here another name covers half or more of at least one of its letters. On the whole maps that is one letter or two of each. Close up it is worse. Chuanpec, on chart 20, cannot be read, with the panels moved off or not. Where they stand Xamual, on chart 1, cannot either, and Brei, on chart 6, loses half its letters. A realm's name lies on each. The rule does not yet hold a realm's name off the others, and the build must.`)}</section>`
  + `<section>${row(shown("34-move", 116), shown("47-move", 117), shown("61-move", 117))}${said(`On charts 34, 47 and 61 no name lies on a mark. Over all 120 charts ${off.on} do, where ${onToday("fall-key").on} would if none moved.`)}</section>`
  + `<section>${row(shown("119-move", FULL))}${row(shown("119-move", FULL, [1010, 482, 262, 125]))}${said(`The worst of them, chart 119: The Qaafara Flow hides ${naimnaa} parts in 100 of the picture of the village of Naimnaa.`)}</section>`
  + `<section><h2>The sea beasts</h2>${said("Chart 42 prints Rauhoahai, and not Rauhoahai, the Eater of Anchors. The key takes the room the longer line needs, and today's map with its key on does just the same. So it goes on six charts in 120, and on chart 90 the beast has no name at all. With no key all seven have their names in full. The Explorer opens with the beasts off.")}</section>`);

const TITLE: Clip = [220, 812, 366, 215];
ask("ask-06a-panels", "When the title lands on a town, what gives?", () =>
  worn(["painterly marks", 1], ["paint that grows in step", 7])
  + arm("A", "The panel moves off", row(shown("34-close-move", FULL)) + row(shown("34-close-move", FULL, TITLE)), `Gor and Tatgan stand clear. Over ${hidden.sheets} close-ups of charts 1 to 24, ${movedOff === "0" ? "no place is" : `${movedOff} have a place`} left hidden.`)
  + arm("B", "The panel thins, and the town shows through", row(shown("34-close-through", FULL)) + row(shown("34-close-through", FULL, TITLE)), `Little does. Half of each lies under a panel, and of that half ${through("Gor").share} parts in 100 of Gor can still be picked out, and ${through("Tatgan").share} of Tatgan. ${faintInPanels("34-close-through")} lines of the panels' own words fall too faint to read well, by the house's measure.`)
  + arm("C", "It stays, and covers", row(shown("34-close-home", FULL)) + row(shown("34-close-home", FULL, TITLE)), `About half of Gor and of Tatgan is covered. A place is hidden on ${hidden.some} of those ${hidden.sheets} close-ups, a town or greater on ${hidden.great}.`)
  + today("antique, the same close-up", row(shown("34-close-antique", FULL, TITLE)), "Today's panels stay too, and leave a ghost of what is under them."));
const KEY61: Clip = [1120, 720, 318, 200];
ask("ask-06b-panels-key", "The key is a panel too", () =>
  worn(["painterly marks", 1], ["paint that grows in step", 7])
  + ([["A", "The key moves off", "move", `Here it takes the corner above, and Nairza, Duugbalik and its two neighbours stand clear. Over 120 whole maps no place is hidden and no name is lost.`], ["B", "The key thins, and the towns show through", "through", `They hardly do. Of Nairza ${through("Nairza").share} parts in 100 can still be picked out, and of Duugbalik ${through("Duugbalik").share === 0 ? "nothing" : `${through("Duugbalik").share}`}. Their names run into the key's own words.`], ["C", "It stays, and covers", "home", `Nairza is under the key on chart 61, and Duugbalik and Tengkebalik on chart 34. Over 120 whole maps ${home.hidden} places are hidden, on ${home.hiddenCharts} charts.`]] as const).map(([b, head, way, note]) => arm(b, head, row(shown(`61-${way}`, HALF), shown(`34-${way}`, HALF)) + row(shown(`61-${way}`, FULL, KEY61)) + row(shown(`34-${way}`, FULL, [1120, 940, 318, 135])), note)).join("")
  + arm("", "On the deepest close-up of chart 42", row(shown("42-deepest-move", HALF, [68, 950, 179, 130], { tag: "A" }), shown("42-deepest-home", HALF, [68, 950, 179, 130], { tag: "C" })), "The farm of Toatarautani, lower left, is wholly under the title unless it moves."));

if (WHOLE.home.moves.join() !== "46 KRO,89 ELAELAS") throw new Error(`the page on Kro names two charts, and these were counted: ${WHOLE.home.moves.join()}`);
const KRO: Clip = [1130, 690, 300, 105];
ask("ask-06c-kro", "If panels stay, may Kro lose its name?", () =>
  worn(["painterly marks", 1])
  + say(`This is asked only if the panels stay where they are. If they move off, no name is lost and there is nothing to choose. Kro is a village on chart 46. The new key is taller than today's, and lies on it.`)
  + today("antique, with its key", row(shown("46-antique-key", HALF), shown("46-antique-key", HALF, [1236, 696, 179, 138])) + row(shown("46-antique-key", FULL, KRO)), "Kro stands just above the key, with its name.")
  + arm("A", "Yes, the key covers it", row(shown("46-home", HALF), shown("46-home", HALF, [1236, 696, 179, 138])) + row(shown("46-home", FULL, KRO)), `Its picture and its name are both gone. It is the only name lost so on 120 whole maps. On ${hidden.sheets} close-ups ${NEAR.home.lost} are lost: ${NEAR.home.unprinted} are not printed, and ${NEAR.home.whole} lie under a panel with half or more of every letter covered.`)
  + arm("B", "No, a panel moves if it would cover a place that today's map names", row(shown("46-move", HALF), shown("46-move", HALF, [1236, 696, 179, 138])) + row(shown("46-move", FULL, KRO)), `The key goes to the corner above. Of 120 whole maps it would move on two, this one and chart 89, where it lies over half of the castle of Elaelas; close up a panel would move on ${NEAR.home.moveSheets} of the ${hidden.sheets}. Counted are the sheets where a panel covers half or more of a place's picture, or of its name, and today's map prints that name in the clear. A place whose name today's own panels cover may stay covered.`));
