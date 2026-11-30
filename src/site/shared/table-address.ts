// The Chart Table's grammar (Sub 1 of Issue #401): one key, two hosts. It rides in the Explorer's hash while the table is being gathered and it IS the Portfolio page's address once the button is pressed, so the folio survives a reload and a round trip to the Prospect page. Pure and DOM-free like its siblings in src/site/{explorer,prospect,ribbon}/address.ts, because three bundles import it. The key is `table` (ruled at Issue #518's sitting, 2026-09-07; `plates` is taken by the Explorer's order button and the poster/atlas plates).
import {
  LATTICE_DIVISIONS,
  LOD_BANDS,
  lodWindowFor,
  plotUvFromSheet,
  type LodBand,
  type SheetMargins,
  type UvCamera,
} from "../../world/lod.ts";
import { plateDressFor } from "../../prospect/dress/context.ts";
import { parseYear } from "./year.ts";
import {
  CLIMATE_BANDS,
  MAP_TYPES,
  STYLE_NAMES,
  THEME_NAMES,
  coastFromAddress,
  gateLand,
  keptKeys,
  landFromAddress,
  oneOf,
  overridesOfLand,
  PLATE_VIEWS,
  type PlateView,
} from "./address-grammar.ts";
import { readShapeKeys, shapeOf, shapePairs, type ShapeOverrides } from "./shape-address.ts";
import { HAMLET_KEYS, hamletPairs, readHamletPlace, seedFromHash } from "../explorer/address.ts";
import type { UvWindow, MapType } from "../../terrain/heightfield.ts";
import type { ClimateBand } from "../../climate/climate.ts";
import type { StyleName } from "../../render/style.ts";
import type { ThemeName } from "../../render/layers/field.ts";
import { CULTURE_IDS, type CultureId } from "../../society/culture-ids.ts";
import type { HamletPlace } from "../../society/hamlets.ts";
import type { WorldRecipe } from "../../world/types.ts";

export const TABLE_KEY = "table";
/** Issue #401 ruling 5. The refusal wording is the hosts', not the grammar's. */
export const TABLE_CAP = 6;

// The urlencoded serializer leaves only A-Za-z0-9 and * - . _ alone, so the epic body's `~` would have ridden as %7E; this is also why a centre encodes as an integer index and never as a decimal.
const ITEMS = "_";
const FIELDS = ".";
const PAIR = "-";

/** The Explorer's own override set (`app.ts`), presence-gated: an absent land is the world's natural waterline, not a default. */
export interface TableOverrides extends ShapeOverrides {
  readonly mapType?: MapType;
  readonly band?: ClimateBand;
  readonly landFraction?: number;
  readonly coastWarp?: number;
  readonly culture?: CultureId;
}

export function tableOverridesOf(o: Partial<WorldRecipe>): TableOverrides {
  return {
    ...(o.mapType !== undefined ? { mapType: o.mapType } : {}),
    ...(o.band !== undefined ? { band: o.band } : {}),
    ...(o.landFraction !== undefined ? { landFraction: o.landFraction } : {}),
    ...(o.coastWarp !== undefined ? { coastWarp: o.coastWarp } : {}),
    ...shapeOf(o),
    ...(o.culture !== undefined ? { culture: o.culture } : {}),
  };
}

export interface TableWorld {
  readonly seed: number;
  readonly overrides: TableOverrides;
}

export const RUNGS = [1, 2, 3, 4, 5] as const;
export type Rung = (typeof RUNGS)[number];
export const isRung = (n: number): n is Rung => (RUNGS as readonly number[]).includes(n);

/** A committed redraft: the RegionJob tuple with `window` as (rung, lattice centre) and `render` decomposed. `rung` is the Glass's LOD band, NOT called `band`, which every host key name already spends on the climate band. */
export interface SurveyItem extends TableWorld {
  readonly kind: "survey";
  readonly rung: Rung;
  readonly lx: number;
  readonly ly: number;
  readonly style: StyleName;
  readonly legend: boolean;
  readonly arms: boolean;
  readonly beasts: boolean;
  readonly theme: ThemeName | null;
}

/** The ProspectJob tuple, in `parseProspectAddress`'s own key names; the plate's dress derives from the style through `plateDressFor`. */
export interface ProspectItem extends TableWorld {
  readonly kind: "prospect";
  readonly style: StyleName;
  readonly index: number | null;
  readonly hamlet: HamletPlace | null;
  readonly year: number | null;
  readonly view: PlateView;
}

export type TableItem = SurveyItem | ProspectItem;

/** One world's run of sheets. `seed` and `overrides` are the group's own, so Sub 3 calls `worldFor(group.seed, group.overrides)` without reaching into an entry. */
export interface TableGroup {
  readonly seed: number;
  readonly overrides: TableOverrides;
  readonly entries: ReadonlyArray<{ readonly at: number; readonly item: TableItem }>;
}

// `beasts` rides though Issue #519 lists a four-field dress, because a survey whose window holds the world's beast haunt draws that beast when the seal is set (Issue #421).

// undefined = not stated; null = stated and unreadable, which drops the whole ITEM rather than quietly drafting a different world. Continuous values clamp instead.
type Field<T> = T | null | undefined;

const allowed = <T extends string>(raw: string | undefined, list: readonly T[]): Field<T> =>
  raw === undefined ? undefined : oneOf(raw, list);

const nat = (raw: string | undefined): Field<number> => (raw === undefined ? undefined : seedFromHash(raw));

const landField = (raw: string | undefined): Field<number> => (raw === undefined ? undefined : landFromAddress(raw));

const coastField = (raw: string | undefined): Field<number> => (raw === undefined ? undefined : coastFromAddress(raw));

const seal = (raw: string | undefined): Field<boolean> =>
  raw === undefined ? undefined : raw === "1" ? true : raw === "0" ? false : null;

const regionBand = (rung: number): LodBand | null => (isRung(rung) ? (LOD_BANDS[rung] as LodBand) : null);

const latticeStep = (band: LodBand): number => band.sizeUV / LATTICE_DIVISIONS;
const latticeMax = (band: LodBand): number => LATTICE_DIVISIONS / band.sizeUV;

function readFields(chunk: string): Map<string, string> | null {
  const fields = new Map<string, string>();
  for (const field of chunk.split(FIELDS)) {
    const at = field.indexOf(PAIR);
    if (at <= 0) return null;
    const key = field.slice(0, at);
    if (fields.has(key)) return null; // a field stated twice names two sheets, so it names none
    fields.set(key, field.slice(at + 1));
  }
  return fields;
}

function readWorld(fields: Map<string, string>): TableWorld | null {
  const seed = nat(fields.get("seed"));
  const mapType = allowed(fields.get("type"), MAP_TYPES);
  const band = allowed(fields.get("band"), CLIMATE_BANDS);
  const landFraction = landField(fields.get("land"));
  const coastWarp = coastField(fields.get("coast"));
  const culture = allowed(fields.get("culture"), CULTURE_IDS);
  const shape = readShapeKeys((k) => fields.get(k), mapType);
  if (seed == null || mapType === null || band === null || landFraction === null || coastWarp === null) return null;
  if (culture === null) return null;
  if (shape === null) return null;
  return {
    seed,
    overrides: {
      ...(mapType !== undefined ? { mapType } : {}),
      ...(band !== undefined ? { band } : {}),
      ...overridesOfLand(gateLand({ land: landFraction ?? null, coast: coastWarp ?? null, shape })),
      ...(culture !== undefined ? { culture } : {}),
    },
  };
}

function readItem(chunk: string): TableItem | null {
  const fields = readFields(chunk);
  if (!fields) return null;
  const kind = fields.get("k");
  const world = readWorld(fields);
  const style = allowed(fields.get("style"), STYLE_NAMES);
  if (!world || style == null) return null;
  if (kind === "s") {
    const legend = seal(fields.get("legend"));
    const arms = seal(fields.get("arms"));
    const beasts = seal(fields.get("beasts"));
    const theme = allowed(fields.get("theme"), THEME_NAMES);
    const rung = nat(fields.get("rung"));
    if (legend == null || arms == null || beasts == null || theme === null || rung == null) return null;
    const seat = isRung(rung) ? rung : null;
    const band = seat === null ? null : LOD_BANDS[seat];
    if (!band || seat === null) return null;
    const lx = nat(fields.get("lx"));
    const ly = nat(fields.get("ly"));
    const max = latticeMax(band);
    if (lx == null || ly == null || lx > max || ly > max) return null;
    return { kind: "survey", ...world, style, legend, arms, beasts, theme: theme ?? null, rung: seat, lx, ly };
  }
  if (kind === "p") {
    const index = nat(fields.get("i"));
    const yearRaw = fields.get("year");
    // The one year grammar, imported rather than copied: digits making a positive whole number.
    const year = yearRaw === undefined ? undefined : parseYear(yearRaw);
    const stated = allowed(fields.get("view"), PLATE_VIEWS);
    const view: PlateView | null = stated === undefined ? "rise" : stated === "rise" ? null : stated;
    if (index === null || year === null || view === null) return null;
    const hamlet = readHamletPlace((k) => fields.get(k));
    if (hamlet === null && [...fields.keys()].some((k) => HAMLET_KEYS.test(k))) return null;
    if ([fields.get("sea"), fields.get("river")].some((v) => v !== undefined && v !== "1")) return null;
    return {
      kind: "prospect",
      ...world,
      style,
      index: hamlet === null ? (index ?? null) : null,
      hamlet,
      year: year ?? null,
      view: hamlet === null ? view : "rise",
    };
  }
  return null;
}

export function parseTableValue(raw: string): ReadonlyArray<TableItem> {
  return raw
    .split(ITEMS)
    .map(readItem)
    .filter((item): item is TableItem => item !== null)
    .slice(0, TABLE_CAP);
}

/** The items a hash carries, or null when it carries no table at all (which the hosts read differently from an empty one). */
export function parseTable(hash: string): ReadonlyArray<TableItem> | null {
  const raw = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash).get(TABLE_KEY);
  return raw === null ? null : parseTableValue(raw);
}

/** One address with its table key replaced, keeping every other key verbatim and in place. Issue #522: the Prospect page files onto the table and STAYS (ruled 2026-09-17), so its own address carries the gathering; Issue #634: the Explorer's road to the Portfolio carries its whole address the same way, so the press back returns the reader's world and not only their sheets. */
export function tableHash(hash: string, table: string): string {
  const keys = keptKeys(hash, new RegExp(`^${TABLE_KEY}(=|$)`));
  const all = table === "" ? keys : [...keys, `${TABLE_KEY}=${table}`];
  return all.length === 0 ? "" : "#" + all.join("&");
}

const worldFields = (overrides: TableOverrides): string[] => [
  ...(overrides.mapType !== undefined ? [`type${PAIR}${overrides.mapType}`] : []),
  ...(overrides.band !== undefined ? [`band${PAIR}${overrides.band}`] : []),
  ...(overrides.landFraction !== undefined ? [`land${PAIR}${Math.round(overrides.landFraction * 1000)}`] : []),
  ...(overrides.coastWarp !== undefined ? [`coast${PAIR}${Math.round(overrides.coastWarp * 100)}`] : []),
  ...shapePairs(overrides).map(([key, value]) => `${key}${PAIR}${value}`),
  ...(overrides.culture !== undefined ? [`culture${PAIR}${overrides.culture}`] : []),
];

const dressFields = (item: TableItem): string[] =>
  item.kind === "survey"
    ? [
        `legend${PAIR}${item.legend ? 1 : 0}`,
        `arms${PAIR}${item.arms ? 1 : 0}`,
        `beasts${PAIR}${item.beasts ? 1 : 0}`,
        ...(item.theme !== null ? [`theme${PAIR}${item.theme}`] : []),
        `rung${PAIR}${item.rung}`,
        `lx${PAIR}${item.lx}`,
        `ly${PAIR}${item.ly}`,
      ]
    : [
        ...(item.index !== null ? [`i${PAIR}${item.index}`] : []),
        ...(item.hamlet !== null ? hamletPairs(item.hamlet).map(([k, v]) => `${k}${PAIR}${v}`) : []),
        ...(item.year !== null ? [`year${PAIR}${item.year}`] : []),
        ...(item.view === "rise" ? [] : [`view${PAIR}${item.view}`]),
      ];

const emitItem = (item: TableItem): string =>
  [
    `k${PAIR}${item.kind === "survey" ? "s" : "p"}`,
    `seed${PAIR}${item.seed}`,
    ...worldFields(item.overrides),
    `style${PAIR}${item.style}`,
    ...dressFields(item),
  ].join(FIELDS);

/** The key's VALUE, in one canonical field order, capped. The host writes NO key at all when this is empty (ruled 2026-09-07), the way `emitLive` omits its own. */
export function emitTable(items: ReadonlyArray<TableItem>): string {
  return items.slice(0, TABLE_CAP).map(emitItem).join(ITEMS);
}

export function emitTableKey(params: URLSearchParams, items: ReadonlyArray<TableItem> | null | undefined): void {
  if (!items || items.length === 0) return;
  params.set(TABLE_KEY, emitTable(items));
}

// There is deliberately no window-to-lattice twin: `lodWindowFor` clamps at the sheet edge, so that direction is lossy (1200 of 4225 band-3 windows rebuild differently from their own midpoint), and every caller has the camera anyway.
/** The Glass's settled centre as the integer index the address carries, on `quantizeCenter`'s own operands so the two agree bit for bit. */
export function latticeFromCentre(
  cx: number,
  cy: number,
  rung: number,
): { readonly lx: number; readonly ly: number } | null {
  const band = regionBand(rung);
  if (!band) return null;
  const step = latticeStep(band);
  const max = latticeMax(band);
  const lx = Math.round(cx / step);
  const ly = Math.round(cy / step);
  if (!Number.isFinite(lx) || !Number.isFinite(ly)) return null;
  return lx < 0 || ly < 0 || lx > max || ly > max ? null : { lx, ly };
}

/** The seat a settle landed on, from the camera the Glass reports. The conversion lives HERE and not at the call site because the two spaces are the whole hazard: `decideSettle` quantizes `plotUvFromSheet(cam, margins())`, and the raw sheet-fraction camera is a different number that still rounds to a plausible seat. A caller that never touches plot uv cannot pass the wrong one. */
export function latticeFromSettle(
  cam: UvCamera,
  m: SheetMargins,
  rung: number,
): { readonly lx: number; readonly ly: number } | null {
  const plot = plotUvFromSheet(cam, m);
  return latticeFromCentre(plot.cx, plot.cy, rung);
}

/** The decode half: the window the redraft must be drawn from, exactly the one `decideSettle` committed. */
export function tableWindow(item: SurveyItem): UvWindow {
  const band = LOD_BANDS[item.rung] as LodBand;
  const step = latticeStep(band);
  return lodWindowFor(item.lx * step, item.ly * step, band.sizeUV);
}

/** The ONE builder both capture points use (Issue #522). It lives here rather than beside `surveyItemFrom` in ../explorer/chart-drawer.ts because two bundles build a prospect item where only the Explorer builds a survey one, and `sameSheet` is byte equality on the emitted item: a card spelling the dress and a page spelling the chart's style would make one plate two sheets, defeating the cap and the dedupe. */
export function prospectItemFrom(c: {
  readonly seed: number;
  readonly overrides: TableOverrides;
  readonly style: StyleName;
  readonly index: number | null;
  readonly hamlet: HamletPlace | null;
  readonly year: number | null;
  readonly view: PlateView;
}): ProspectItem | null {
  if (!Number.isInteger(c.seed) || c.seed < 0) return null;
  if ((c.index === null) === (c.hamlet === null)) return null;
  if (c.index !== null && (!Number.isInteger(c.index) || c.index < 0)) return null;
  if (c.year === null || !Number.isInteger(c.year) || c.year <= 0) return null;
  return {
    kind: "prospect",
    seed: c.seed,
    overrides: tableOverridesOf(c.overrides),
    style: plateDressFor(c.style),
    index: c.index,
    hamlet: c.hamlet,
    year: c.year,
    view: c.hamlet === null ? c.view : "rise",
  };
}

/** Sub 3's drafting order: one run per world, first-seen. Keyed on the world the ADDRESS states, never a stringified overrides object, whose key order would split one world in two and regenerate the parent twice through the single-entry `worldFor` cache. */
export function groupByWorld(items: ReadonlyArray<TableItem>): ReadonlyArray<TableGroup> {
  const order: string[] = [];
  const runs = new Map<string, TableGroup>();
  items.forEach((item, at) => {
    const key = [`seed${PAIR}${item.seed}`, ...worldFields(item.overrides)].join(FIELDS);
    const run = runs.get(key);
    if (run) (run.entries as Array<{ at: number; item: TableItem }>).push({ at, item });
    else {
      order.push(key);
      runs.set(key, { seed: item.seed, overrides: item.overrides, entries: [{ at, item }] });
    }
  });
  return order.map((key) => runs.get(key) as TableGroup);
}
