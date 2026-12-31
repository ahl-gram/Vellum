import { renderMap } from "../../src/render/map-renderer.ts";
import { namedForestBlob } from "../../src/render/named-forest.ts";
import { generateWorld, defaultRecipe } from "../../src/world/generate.ts";
let waters = 0, drawn = 0, places = 0;
for (let seed = 1; seed <= 120; seed++) {
  const w = generateWorld(defaultRecipe(seed)), svg = renderMap(w, { style: "antique" }).replaceAll("&apos;", "'").replaceAll("&#39;", "'");
  const said = new Set([...svg.matchAll(/<text[^>]*>(?:<tspan[^>]*>)?([^<]*)</g)].map((m) => m[1]!.toUpperCase()));
  const want = [...w.names.rivers.values(), ...w.names.lakes.map((l) => l.name), ...(w.names.forest && namedForestBlob(w) ? [w.names.forest] : [])];
  waters += want.length; drawn += want.filter((n) => said.has(n.toUpperCase())).length; places += w.settlements.length;
}
console.log({ waters, drawn, places });
