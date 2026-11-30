import { createRng } from "../core/rng.ts";
import { ribbonPlate } from "../itinerary/finished.ts";
import { defaultJourney } from "../itinerary/route.ts";
import { plateDressFor } from "../prospect/dress/context.ts";
import { birdseyePlate } from "../prospect/birdseye/plate.ts";
import { planPlate } from "../prospect/plan-view/plate.ts";
import { prospectPlate } from "../prospect/finished.ts";
import { renderMap } from "../render/map-renderer.ts";
import { armsSvgDocument, paletteForStyle } from "../render/layers/heraldry.ts";
import { STYLES, type StyleName } from "../render/style.ts";
import { escapeXml } from "../render/svg.ts";
import { THEMATIC } from "./thematic.ts";
import { createLoreWriter } from "../society/lore.ts";
import { createChainCache, type ChainCache } from "../world/detail-chain.ts";
import { LOD_BANDS, lodWindowFor, quantizeCenter, type LodBand } from "../world/lod.ts";
import { generateRegionWorld, regionDetailLevel, regionTitle, type RegionSpec } from "../world/region.ts";
import type { NamedSettlement, World } from "../world/types.ts";

/** key is a stable identifier (the CLI derives filenames from it, the Explorer uses it as a list key); svg is the single source of truth for the drawing. */
export type AtlasPlate = {
  readonly key: string;
  readonly title: string;
  readonly svg: string;
};

/** Filesystem-free and browser-safe (no node:fs), so the CLI and the Explorer compose the same atlas. */
export type AtlasComposition = {
  readonly world: World;
  readonly hero: AtlasPlate;
  readonly draughtings: ReadonlyArray<AtlasPlate>;
  readonly themes: ReadonlyArray<AtlasPlate>;
  readonly regions: ReadonlyArray<AtlasPlate>;
  readonly prospects: ReadonlyArray<AtlasPlate>;
  readonly ribbons: ReadonlyArray<AtlasPlate>;
  readonly bannersHtml: string;
  readonly chronicleHtml: string;
  readonly gazetteerHtml: string;
};

const KIND_LABEL: Record<string, string> = {
  capital: "Capital",
  town: "Town",
  village: "Village",
  hamlet: "Hamlet",
};

const gazetteerWriter = (world: World) => createLoreWriter(world, createRng(world.recipe.seed).fork("lore"));

// hamlet, farmstead and mill are unreachable (the gazetteer reads the BASE world); listed to keep the kind index total.
const KIND_ORDER = { capital: 0, town: 1, village: 2, hamlet: 3, farmstead: 4, mill: 5 };

function gazetteerOrder(world: World): number[] {
  return world.settlements
    .map((s, i) => ({ s, i }))
    .sort((a, b) => KIND_ORDER[a.s.kind] - KIND_ORDER[b.s.kind] || a.s.name.localeCompare(b.s.name))
    .map(({ i }) => i);
}

/** The travellers' notes in the gazetteer's own walk, keyed by settlement index: the writer's prose depends on call order, so the note a settlement gets exists only along this walk. */
function gazetteerNotes(world: World, lore: ReturnType<typeof createLoreWriter>): Map<number, string> {
  return new Map(gazetteerOrder(world).map((i) => [i, lore.settlementNote(world.settlements[i]!)]));
}

function gazetteerHtml(world: World): string {
  const lore = gazetteerWriter(world);
  const notes = gazetteerNotes(world, lore);

  const rows = gazetteerOrder(world)
    .map((i) => {
      const s = world.settlements[i]!;
      const realmId = world.realms.labels[s.x + s.y * world.elev.w] as number;
      const realm =
        realmId >= 0 && world.names.realms.length > 0 ? (world.names.realms[realmId] ?? "Independent") : "Independent";
      const note = notes.get(i)!;
      const former = s.formerName ? `<span class="former">Once called ${escapeXml(s.formerName)}.</span>` : "";
      return `<tr>
  <td class="name ${s.kind}">${escapeXml(s.name)}${former}</td>
  <td>${KIND_LABEL[s.kind]}</td>
  <td>${escapeXml(realm)}</td>
  <td class="note">${escapeXml(note)}</td>
</tr>`;
    })
    .join("\n");

  const realmLines =
    world.names.realms.length > 1
      ? `<p class="realms">${world.names.realms.map((r) => escapeXml(lore.realmNote(r))).join(" ")}</p>`
      : "";

  return `<section>
<h2>Gazetteer</h2>
${realmLines}
<table>
<thead><tr><th>Place</th><th>Rank</th><th>Realm</th><th>Travelers' notes</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</section>`;
}

function bannersHtml(world: World, style: StyleName): string {
  if (world.arms.length === 0) return "";
  const pal = paletteForStyle(STYLES[style]);
  const label = (realmId: number): string => {
    const named = world.names.realms[realmId];
    if (named) return named;
    const seatIdx = world.realms.seats[realmId];
    const seat = seatIdx !== undefined ? world.settlements[seatIdx] : undefined;
    return seat ? `Arms of ${seat.name}` : `Realm ${realmId + 1}`;
  };
  const banners = world.arms
    .map(
      (arms, realmId) =>
        `<figure class="banner">${armsSvgDocument(arms, 120, pal, `b${realmId}`)}` +
        `<figcaption>${escapeXml(label(realmId))}</figcaption></figure>`,
    )
    .join("\n");
  return `<section>
<h2>Banners of the Realms</h2>
<div class="banners">
${banners}
</div>
</section>`;
}

function chronicleHtml(world: World): string {
  const events = world.history.events;
  if (events.length === 0) return "";
  const items = events.map((e) => `<li><span class="year">${e.year}</span> ${escapeXml(e.text)}</li>`).join("\n");
  return `<section>
<h2>Chronicle</h2>
<p class="chronicle-intro">A brief history of ${escapeXml(world.title.title)}, in the years before the present survey.</p>
<ol class="chronicle">
${items}
</ol>
</section>`;
}

const REGION_PLATE_BAND = LOD_BANDS[2] as LodBand;

function regionPlateAnchors(world: World): NamedSettlement[] {
  const capital = world.settlements.find((s) => s.kind === "capital");
  if (!capital) return [];
  const towns = world.settlements.filter((s) => s.kind === "town");
  if (towns.length === 0) return [capital];
  const far = towns.reduce((a, b) =>
    Math.hypot(b.x - capital.x, b.y - capital.y) > Math.hypot(a.x - capital.x, a.y - capital.y) ? b : a,
  );
  return [capital, far];
}

export function regionPlateSpec(
  world: World,
  anchor: { readonly x: number; readonly y: number },
  chainCache?: ChainCache,
): RegionSpec {
  const size = REGION_PLATE_BAND.sizeUV;
  const q = quantizeCenter(anchor.x / (world.recipe.gridW - 1), anchor.y / (world.recipe.gridH - 1), size);
  const window = lodWindowFor(q.cx, q.cy, size);
  return {
    window,
    gridW: REGION_PLATE_BAND.gridW,
    gridH: REGION_PLATE_BAND.gridH,
    title: regionTitle(world, window),
    detail: true,
    chainCache,
  };
}

function regionPlates(world: World, width: number): AtlasPlate[] {
  const chainCache = createChainCache();
  return regionPlateAnchors(world).map((anchor, i) => {
    const spec = regionPlateSpec(world, anchor, chainCache);
    const regionRecipe = { window: spec.window, worldGridW: world.recipe.gridW, detail: regionDetailLevel(spec) };
    return {
      key: `region-${i + 1}`,
      title: spec.title,
      svg: renderMap(generateRegionWorld(world, spec), {
        style: "antique",
        widthPx: width,
        legend: true,
        regionRecipe,
      }),
    };
  });
}

export function prospectPlates(world: World, bannerStyle: StyleName, width: number): AtlasPlate[] {
  const capital = world.settlements.findIndex((s) => s.kind === "capital");
  if (capital < 0) return [];
  const name = world.settlements[capital]!.name;
  const dress = STYLES[plateDressFor(bannerStyle)];
  return [
    {
      key: "prospect-capital",
      title: `The Prospect of ${name}`,
      svg: prospectPlate(world, capital, dress, world.title.year, width),
    },
    {
      key: "birdseye-capital",
      title: `The Bird's-eye of ${name}`,
      svg: birdseyePlate(world, capital, dress, world.title.year, width),
    },
    {
      key: "plan-capital",
      title: `The Plan of ${name}`,
      svg: planPlate(world, capital, dress, world.title.year, width),
    },
  ];
}

export function ribbonPlates(world: World, bannerStyle: StyleName): AtlasPlate[] {
  const journey = defaultJourney(world);
  if (journey === null) return [];
  const svg = ribbonPlate(world, journey.fromIdx, journey.toIdx, plateDressFor(bannerStyle));
  if (svg === null) return [];
  return [
    {
      key: "ribbon-capital",
      title: `The Road from ${world.settlements[journey.fromIdx]!.name} to ${world.settlements[journey.toIdx]!.name}`,
      svg,
    },
  ];
}

export function composeAtlas(world: World, opts: { width?: number; bannerStyle?: StyleName } = {}): AtlasComposition {
  const width = opts.width ?? 1500;
  const bannerStyle = opts.bannerStyle ?? "antique";
  const hero: AtlasPlate = {
    key: "antique",
    title: "The world chart, drawn in the antique manner",
    svg: renderMap(world, { style: "antique", widthPx: width, legend: true }),
  };
  const draughtings: AtlasPlate[] = [
    {
      key: "topographic",
      title: "Topographic",
      svg: renderMap(world, { style: "topographic", widthPx: width, legend: true }),
    },
    {
      key: "ink",
      title: "Pen & ink",
      svg: renderMap(world, { style: "ink", widthPx: width, legend: true }),
    },
    {
      key: "nautical",
      title: "Nautical",
      svg: renderMap(world, { style: "nautical", widthPx: width, legend: true }),
    },
  ];
  const themes: AtlasPlate[] = THEMATIC.map(({ theme, title, style }) => ({
    key: `theme-${theme}`,
    title,
    svg: renderMap(world, { style, widthPx: width, theme, legend: true }),
  }));
  return {
    world,
    hero,
    draughtings,
    themes,
    regions: regionPlates(world, width),
    prospects: prospectPlates(world, bannerStyle, width),
    ribbons: ribbonPlates(world, bannerStyle),
    bannersHtml: bannersHtml(world, bannerStyle),
    chronicleHtml: chronicleHtml(world),
    gazetteerHtml: gazetteerHtml(world),
  };
}
