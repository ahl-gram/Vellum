import { createMatcher, type NameRow, type PlaceList } from "./place-match.ts";

export const EXPLORER_NAMES: ReadonlyMap<string, string> = new Map([
  ["ne-1159311103", "Burtnieki"],
  ["ne-1159317683", "Mazsalaca"],
  ["ne-1159317685", "Rūjiena"],
  ["ne-1159317687", "Naukšēni"],
  ["ne-1159317689", "Strenči"],
  ["ne-1159317691", "Beverīna"],
  ["ne-1159317697", "Kocēni"],
  ["ne-1159317699", "Pārgauja"],
  ["ne-1159317701", "Līgatne"],
  ["ne-1159317703", "Amata"],
  ["ne-1159317705", "Priekuļi"],
  ["ne-1159317707", "Rauna"],
  ["ne-1159317709", "Smiltene"],
  ["ne-1159317713", "Ape"],
  ["ne-1159317715", "Jaunpiebalga"],
  ["ne-1159317717", "Vecpiebalga"],
  ["ne-1159317719", "Ērgļi"],
  ["ne-1159317721", "Cesvaine"],
  ["ne-1159317723", "Lubāna"],
  ["ne-1159317725", "Varakļāni"],
  ["ne-1159309819", "Itasy"],
  ["ne-1159317849", "Bongolava"],
  ["ne-1159317851", "Analamanga"],
  ["ne-1159317853", "Vakinankaratra"],
  ["ne-1159309803", "Analanjirofo"],
  ["ne-1159317871", "Alaotra-Mangoro"],
  ["ne-1159317875", "Atsinanana"],
  ["ne-1159315327", "Washington, D.C."],
  ["ne-1159309399", "Lachin"],
  ["ne-1159309857", "Karonga"],
  ["ne-1159312063", "Daykundi"],
  ["ne-1159312097", "Panjshir"],
  ["ne-1159315077", "Kiruhura"],
  ["ne-1159312839", "Wirral"],
  ["ne-1159313239", "Altai Krai"],
  ["ne-1159316629", "Grand'Anse Mahé"],
  ["ne-1159308871", "East Berbice-Corentyne"],
  ["ne-1159308893", "Demerara-Mahaica"],
  ["ne-1159308895", "Essequibo Islands-West Demerara"],
  ["ne-1159308889", "Upper Demerara-Berbice"],
  ["ne-1159308901", "Upper Takutu-Upper Essequibo"],
  ["ne-1159308905", "Cuyuni-Mazaruni"],
  ["ne-1159308907", "Pomeroon-Supenaam"],
  ["ne-1159310225", "Northern Red Sea"],
  ["ne-1159310249", "Anseba"],
  ["ne-1159310247", "Maekel"],
  ["ne-1159310251", "Debub"],
]);

export function explorerRows(rows: ReadonlyArray<NameRow>): ReadonlyArray<NameRow> {
  return rows.map((row): NameRow => {
    const name = EXPLORER_NAMES.get(row[0]);
    return name === undefined ? row : [row[0], name, row[2], row[3]];
  });
}

export interface ShownNames {
  readonly rows: ReadonlyArray<NameRow>;
  readonly match: (query: string) => PlaceList;
}

export function createShownNames(load: () => Promise<ReadonlyArray<NameRow>>): () => Promise<ShownNames> {
  let held: { readonly fetched: ReadonlyArray<NameRow>; readonly shown: ShownNames } | null = null;
  return () =>
    load().then((fetched) => {
      if (held === null || held.fetched !== fetched) {
        const rows = explorerRows(fetched);
        held = { fetched, shown: { rows, match: createMatcher(rows) } };
      }
      return held.shown;
    });
}
