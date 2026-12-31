// node out/1616/probe/validate.ts : the ported probe over round one's archived charts, to be read against design/the-painted-chart/plate-read/data and measure/letters-1612.json before it is trusted here.
import { ROUND_ONE } from "../mock/out-root.ts";
import { onMap, readLetters, under } from "./read.ts";
import { shootLetters } from "./shots.ts";
const ids = ["today-42-antique", "42-bright", "42-deep", "42-limned"];
const geo = await shootLetters(ids.map((id) => ({ id: `r1-${id}`, url: `${ROUND_ONE}/${id}.svg` })), [1500, 806, 1612, 3000]);
for (const by of ["mask", "once"] as const) for (const id of ids) for (const w of [1500, 1612, 806, 3000]) {
  const all = readLetters(`r1-${id}`, geo[`r1-${id}`], w, by), map = all.filter(onMap);
  console.log(by === "mask" ? "as round one read it" : "each letter once", id, w, `names ${all.length}, on the map ${map.length}, under 4.5: ${under(map).length}`, w === 1500 ? map.filter((n) => Object.keys(n.hits).length).map((n) => `${n.t} ${n.on}/${n.ink} ${JSON.stringify(n.hits)}`).join(" | ") : "");
}
