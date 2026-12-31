// Issue #1616: one page for each decision, for a phone. node out/1616/mock/ask.ts : each lays out 390 dots wide, the whole sheet for the glance and under it the same place at full size or larger; on a wide screen it stands at three times that, which is how its still is shot. data/ask-crops.txt says which names each crop holds.
import { readFileSync, writeFileSync } from "node:fs";
import { boxes, EDGES_DRAWN, LAND, MORE_THAN_THE_KEY, muddied, PLAIN, ruleId, RULES, shareOn, swept, sweptToday, total, under } from "./figures.ts";
import { OUT } from "./out-root.ts";
import { esc, plate, type Clip } from "./page.ts";

const W = 366, HALF = 179, GAP = 8;
const CSS = `
html{-webkit-text-size-adjust:none;text-size-adjust:none}
body{margin:0;background:#3a2c1e;color:#ecdfc0;font:15px/1.35 'EB Garamond',serif}
main{width:390px;margin:0 auto;padding:14px 12px 18px;box-sizing:border-box}
@media(min-width:1170px){main{zoom:3}}
h1{font:400 24px/1.12 'IM Fell English SC',serif;letter-spacing:.02em;margin:0 0 10px;color:#fdf3d8}
h2{font:400 19px/1.15 'IM Fell English SC',serif;letter-spacing:.02em;margin:0;color:#fdf3d8}
p{margin:0 0 8px}
section{margin-top:22px}
.head{display:flex;gap:9px;align-items:center;margin-bottom:7px}
.badge{flex:none;font:400 20px/29px 'IM Fell English SC',serif;color:#2a1c0e;background:#e3bf6c;border-radius:50%;width:30px;height:30px;text-align:center}
.today h2::before{content:"Today: ";color:#d9b86c}
.row{display:flex;gap:${GAP}px;margin-top:${GAP}px}.row:first-child{margin-top:0}
.plate{position:relative;flex:none;box-shadow:0 3px 11px #0009}.plate>img{display:block}
.crop{position:relative;overflow:hidden}.crop img{position:absolute;max-width:none}
.drawn svg{display:block}
.tag{position:absolute;right:0;bottom:0;background:#2a1c0eee;color:#fdf3d8;font:400 14px/1.2 'EB Garamond',serif;padding:3px 7px 4px}
.left{right:auto;bottom:auto;left:0;top:0}
.stand{background:#8a2f1d;font-size:15px;padding:4px 8px 5px}
.under{margin-top:6px}`;

const held: string[] = [];
let on = "";
/** One picture. A crop smaller than full size is refused, since the smallest names cannot be read below it. */
function shown(id: string, w: number, clip?: Clip, tag = "", tagClass = "tag"): string {
  if (clip) {
    const k = w / clip[2];
    if (k < 1) throw new Error(`${on}: ${id} cropped at ${k.toFixed(2)} to 1`);
    const whole = (boxes[id]?.names ?? []).filter((n) => !/frame|cartouche|scalebar/.test(n.layer) && n.box[0] >= clip[0] && n.box[1] >= clip[1] && n.box[2] <= clip[0] + clip[2] && n.box[3] <= clip[1] + clip[3]);
    held.push(`${on} ${id} [${clip.join(",")}] at ${k.toFixed(2)} to 1${whole.length ? `; smallest name ${(Math.min(...whole.map((n) => n.fs)) * k).toFixed(1)} dots; whole: ${whole.map((n) => `${n.t}${n.full === null ? "" : ` ${n.full}`}${n.plain === null ? "" : `/${n.plain}`}`).join(", ")}` : ""}`);
  }
  return `<div class="plate">${plate(id, w, clip)}${tag ? `<span class="${tagClass}">${esc(tag)}</span>` : ""}</div>`;
}
const row = (...cells: string[]): string => `<div class="row">${cells.join("")}</div>`;
const said = (s: string): string => (s ? `<p class="under">${esc(s)}</p>` : "");
const arm = (badge: string, head: string, body: string, note = ""): string => `<section><div class="head">${badge ? `<span class="badge">${badge}</span>` : ""}<h2>${esc(head)}</h2></div>${body}${said(note)}</section>`;
const today = (head: string, body: string, note = ""): string => `<section class="today"><div class="head"><h2>${esc(head)}</h2></div>${body}${said(note)}</section>`;
const drawn = (id: string): string => `<div class="drawn">${readFileSync(`${OUT}/charts/${id}.svg`, "utf8")}</div>`;
function ask(name: string, title: string, body: () => string): void {
  on = name;
  writeFileSync(`${OUT}/sheets/${name}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=390"><title>${esc(title)}</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../../../design/kit/fonts.css"><style>${CSS}</style></head><body class="ask"><main><h1>${esc(title)}</h1>${body()}</main></body></html>\n`);
}
const faint = (id: string): string => `Names too faint: ${under(id, 1500)} of ${total(id)} at full size, ${under(id, 1612)} in the Explorer on a sharp screen, ${under(id, 806)} on a plain one.`;

/** Two of the weakest names on the bright sea and on the limned one, River Ren and River Naikai, with four towns. */
const RIVERS: Clip = [845, 395, 320, 180];

ask("ask-01-lettering", "How strong should a name's edge be?", () =>
  EDGES_DRAWN.map(([e, head], i) => arm("ABC"[i]!, head, row(shown(`42-bright${e}`, W)) + row(shown(`42-bright${e}`, W, RIVERS)), `${faint(`42-bright${e}`)}${e === "-edge-one" ? " This is round one's edge on this round's sheet, not round one's sheet." : ""}`)).join("")
  + `<section><p>With Firm and Strong, the full-size count reads each letter against its own dark edge, not against the land behind it. That is true in snow too.</p>${row(shown("42-bright-winter", W, RIVERS, "Midwinter, firm"))}</section>`
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, RIVERS)), `${faint("42-antique")} ${PLAIN}`));

/** On each world, the sea beast's name and the weakest river names, by the limned sheet's own reading. */
const LIMNED: ReadonlyArray<readonly [number, ReadonlyArray<Clip>]> = [
  [42, [[1040, 908, 262, 90], RIVERS]],
  [47, [[600, 140, 262, 185], [530, 485, 262, 110]]],
  [34, [[560, 140, 262, 115], [560, 480, 262, 170]]],
];
ask("ask-02-limned", "Does the limned sea ship?", () =>
  arm("A", "In: a third sea", "<p>Under each sheet, close up: the sea beast's name, and the river name that reads worst.</p>") + LIMNED.map(([s, clips]) => `<section style="margin-top:12px"><p>${esc(LAND[s]!)}</p>${row(shown(`${s}-limned`, W))}${clips.map((c) => row(shown(`${s}-limned`, W, c))).join("")}${said(`${faint(`${s}-limned`)} Today's antique has ${under(`${s}-antique`, 1500)}, ${under(`${s}-antique`, 1612)} and ${under(`${s}-antique`, 806)}.`)}</section>`).join("")
  + arm("B", "Out: these two alone", row(shown("42-bright", HALF), shown("42-deep", HALF)) + row(shown("42-bright", W, RIVERS, "Bright")) + row(shown("42-deep", W, RIVERS, "Deep")))
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, RIVERS)), PLAIN));

const SOONG: Clip = [560, 485, 262, 165], STAD: Clip = [530, 485, 262, 110];
ask("ask-03-which-sea", "Which sea comes first?", () =>
  ([["A", "Bright sea", "bright"], ["B", "Deep sea", "deep"]] as const).map(([b, head, l]) => arm(b, head, row(shown(`42-${l}`, W)) + row(shown(`42-${l}`, W, RIVERS)), faint(`42-${l}`))).join("")
  + ([[34, SOONG], [47, STAD]] as const).map(([s, c]) => `<section><p>${esc(LAND[s]!)}</p>${row(shown(`${s}-bright`, HALF), shown(`${s}-deep`, HALF))}${row(shown(`${s}-bright`, W, c, "Bright"))}${row(shown(`${s}-deep`, W, c, "Deep"))}${said(`On a plain screen the Explorer has ${under(`${s}-bright`, 806)} names too faint on the bright sea and ${under(`${s}-deep`, 806)} on the deep one.`)}</section>`).join("")
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, RIVERS)), PLAIN));

const TOWNS: Clip = [680, 400, 240, 125];
ask("ask-04-marks", "How are the towns marked on the painted map?", () =>
  arm("A", "Pictures at every size", row(shown("42-bright", W)) + row(shown("42-bright", W, TOWNS)))
  + arm("B", "Towns and villages stay dots until you zoom in", row(shown("42-bright-dots", W)) + row(shown("42-bright-dots", W, TOWNS)))
  + `<section><p>Zoomed all the way in, both are the same.</p>${row(shown("42-deepest-bright", W, [150, 78, 358, 285]))}</section>`
  + `<section><p>All eight pictures at full size. Above each line, as the deepest close-up draws them. Below it, as the whole map does, where hamlets, farms and mills are not drawn.</p>${drawn("marks-phone")}</section>`
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, TOWNS)), PLAIN));

const LALO = "The Waters of Lalo";
ask("ask-05-whom", "Who gets the new pictures?", () =>
  arm("A", "The painted map alone", row(shown("42-antique", W)) + row(shown("42-antique", W, TOWNS)), "Today's maps keep their dots, as here.")
  + arm("B", "Today's maps as well, inked", row(shown("42-antique-inked", W, undefined, "A stand-in, not a built map", "tag left stand")) + row(shown("42-antique-inked", W, TOWNS, "A stand-in", "tag left stand")), `The stand-in is a finished map with its marks swapped. It pushed the towns' names a little aside and placed no name again, so how the names sit is not to be judged from it.`)
  + `<section><p>${LALO} lies ${shareOn("42-antique-inked", LALO)} parts in 100 on the castle here, and ${shareOn("42-antique", LALO)} on today's map. The stand-in did not move it. Today's rule puts it in that spot, and the new castle is bigger. What gives when a name lands on a town is its own question, and settles this.</p></section>`
  + `<section><p>Each of today's four dresses, at the deepest close-up's full size: today's own marks, then the new ones.</p>${drawn("marks-phone-inked")}</section>`);

const BITES: ReadonlyArray<Clip> = [[684, 416, 200, 98], [780, 736, 200, 84]];
ask("ask-06-names", "When a name lands on a town, what gives?", () =>
  RULES.map(([r, head], i) => {
    const n = swept(r), more = { fall: `Here ${LALO} lies on the castle and River Noa on Lamahai.`, keep: `Here ${LALO} and River Noa are both left out.`, seek: `Here River Noa finds clear ground, but ${LALO} is still left out.` }[r];
    return arm("ABC"[i]!, head, row(shown(ruleId(42, r), W)) + BITES.map((c) => row(shown(ruleId(42, r), W, c))).join(""), `${more} Over 120 charts, ${n.named} of ${n.of} waters and woods are named. ${n.on} names, towns' included, lie on a place's mark.`);
  }).join("") + today("antique", row(shown("42-antique", W)) + BITES.map((c) => row(shown("42-antique", W, c))).join(""), `Over the same 120 charts, ${sweptToday.named} of ${sweptToday.of} waters and woods are named. ${PLAIN}`));

const KEY: Clip = [1190, 716, 244, 366], KEYTOP: Clip = [1190, 716, 244, 135];
ask("ask-07-key", "What ground does the key sit on?", () =>
  arm("A", "Pale vellum", row(shown("42-bright-key", W)) + row(shown("42-bright-key", W, KEY)) + row(shown("42-deep-key", W, KEYTOP, "On the deep sea", "tag left")))
  + arm("B", "The frame's dark", row(shown("42-bright-key-night", W)) + row(shown("42-bright-key-night", W, KEY)) + row(shown("42-deep-key-night", W, KEYTOP, "On the deep sea", "tag left")))
  + today("antique", row(shown("42-antique-key", W)) + row(shown("42-antique-key", W, [1190, 752, 244, 330])), PLAIN));

const BOG: Clip = [728, 688, 180, 104];
ask("ask-08-reeds", "Should a marsh have reeds?", () =>
  arm("A", "Reeds", row(shown("42-bright", W)) + row(shown("42-bright", W, BOG)))
  + arm("B", "Greener ground alone", row(shown("42-bright-no-reeds", W)) + row(shown("42-bright-no-reeds", W, BOG)))
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, BOG)), PLAIN));

const LINE: Clip = [567, 1088, 366, 48], END: Clip = [694, 1096, 188, 32];
ask("ask-09-words", "What does the bottom margin say?", () =>
  arm("A", "Painted", row(shown("42-bright", W)) + row(shown("42-bright", W, LINE)) + row(shown("42-bright", W, END)))
  + arm("B", "Painted, and which sea", row(shown("42-bright-words-sea", W)) + row(shown("42-bright-words-sea", W, LINE)) + row(shown("42-bright-words-sea", W, [750, 1097, 182, 32])))
  + today("antique", row(shown("42-antique", W)) + row(shown("42-antique", W, LINE)) + row(shown("42-antique", W, END)), PLAIN)
  + `<section><p>The title and the scale are the same either way. Bright, then deep.</p>${row(shown("42-bright", W, [1040, 84, 274, 126]))}${row(shown("42-deep", W, [1040, 84, 274, 126]))}${row(shown("42-bright", W, [70, 1018, 256, 62]))}</section>`);

/** The mountains north of Laukuwelua, and beside them the key's colours. */
const PEAKS: Clip = [775, 195, 190, 161], SWATCH: Clip = [1266, 732, 139, 133];
const beside = (id: string, key: Clip = SWATCH): string => row(shown(id, 190, PEAKS), shown(id, 168, key));
ask("ask-10-theme", "What happens to the paint under a theme?", () =>
  arm("A", "It steps aside", row(shown("42-bright-vegetation-aside", W)) + beside("42-bright-vegetation-aside"), `The paint leaves the land, and the theme lies there as it does today. ${MORE_THAN_THE_KEY}`)
  + arm("B", "It stays, faint", row(shown("42-bright-vegetation-beneath", W)) + beside("42-bright-vegetation-beneath"), `Of the land, ${muddied("vegetation")} parts in 100 now look closest to another colour of the key than in A. For climate it is ${muddied("climate")}, for rainfall ${muddied("moisture")} and for population ${muddied("population")}.`)
  + ([["climate", "Climate"], ["moisture", "Rainfall"], ["population", "Population"]] as const).map(([t, name]) => `<section><p>${name}: A, then B.</p>${row(shown(`42-bright-${t}-aside`, HALF), shown(`42-bright-${t}-beneath`, HALF))}${row(shown(`42-bright-${t}-aside`, HALF, [775, 195, 178, 122]), shown(`42-bright-${t}-beneath`, HALF, [775, 195, 178, 122]))}</section>`).join("")
  + today("antique, vegetation", row(shown("42-antique-vegetation", W)) + beside("42-antique-vegetation", [1276, 770, 130, 125]), PLAIN));

ask("ask-11-road-strip", "What does a painted map's road strip wear?", () =>
  arm("A", "Today's strip, coloured by hand", row(shown("42-ribbon", W)) + row(`<div class="plate"><div class="crop" style="width:${W}px;height:${Math.round((125 * W) / 215)}px"><img src="../charts/42-ribbon.svg" style="width:${((1060 * W) / 215).toFixed(1)}px;left:${((-372 * W) / 215).toFixed(1)}px;top:${((-455 * W) / 215).toFixed(1)}px" alt=""></div></div>`))
  + `<section><p>The painted sheet it would go with, and the same town on it.</p>${row(shown("42-bright", W))}${row(shown("42-bright", W, [740, 690, 215, 125]))}</section>`
  + arm("B", "One painted to match", "", "Not drawn. It needs a design round and a build of its own."));

writeFileSync(`${OUT}/data/ask-crops.txt`, `Each crop on a decision page: where it is on its sheet, how many dots of a phone's screen to one sheet unit, its smallest name in those dots, and the names it holds whole, each with its contrast at full size and in the Explorer on a plain screen.\n${held.join("\n")}\n`);
