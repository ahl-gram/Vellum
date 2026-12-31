// Issue #1616: round one's palettes (design/the-painted-chart/mock/looks.ts), a copy with not a value changed. looks.ts takes the painter's part of each from here.
import { hex, type Rgb } from "./exact.ts";

export type Stops = ReadonlyArray<readonly [number, Rgb]>;
export type Ground = { readonly base: Rgb; readonly deep: Rgb; readonly lit: Rgb };
export type Crown = { readonly dark: Rgb; readonly mid: Rgb; readonly lit: Rgb };

export type Look = {
  readonly id: string;
  readonly title: string;
  readonly sea: Stops;
  readonly seaMottle: number;
  readonly seaWarp: number;
  readonly foam: Rgb;
  readonly foamAlpha: number;
  readonly sand: Rgb;
  readonly sandCold: Rgb;
  readonly ground: ReadonlyArray<Ground>;
  readonly mottle: number;
  readonly rock: { readonly lit: Rgb; readonly mid: Rgb; readonly shade: Rgb; readonly ink: Rgb };
  readonly snow: { readonly lit: Rgb; readonly shade: Rgb };
  readonly wood: { readonly under: Rgb; readonly round: Crown; readonly pine: Crown; readonly palm: Crown };
  readonly sun: Rgb;
  readonly sunK: number;
  readonly dusk: Rgb;
  readonly duskK: number;
  readonly river: Rgb;
  readonly riverLit: Rgb;
  readonly bank: Rgb;
  readonly mat: Rgb;
  readonly vignette: Rgb;
  readonly vignetteK: number;
  readonly rose: Rgb;
  readonly roseK: number;
  readonly grain: number;
  /** How far down its slopes a season lets the snow come, as a share of a mountain's height. */
  readonly snowDown?: number;
  readonly panel: { readonly fair: Rgb; readonly aged: Rgb };
  readonly vector: {
    readonly ink: string;
    readonly paper: string;
    readonly inkSoft: string;
    readonly coast: string;
    readonly coastOpacity: number;
    readonly label: string;
    readonly shadow: string;
    readonly seaLabel: string;
    readonly riverLabel: string;
    readonly road: string;
    readonly roadCase: string;
    readonly border: string;
    readonly borderCase: string;
    readonly frame: string;
    readonly frameText: string;
    readonly beastInk: string;
    readonly beastPaper: string;
  };
};

const g = (base: string, deep: string, lit: string): Ground => ({ base: hex(base), deep: hex(deep), lit: hex(lit) });
const crown = (dark: string, mid: string, lit: string): Crown => ({ dark: hex(dark), mid: hex(mid), lit: hex(lit) });
const stops = (...s: ReadonlyArray<readonly [number, string]>): Stops => s.map(([d, h]) => [d, hex(h)] as const);

// Biome order is BIOMES in src/climate/biomes.ts: ocean, beach, marsh, tundra, taiga, steppe, grassland, shrubland, temperateForest, rainforest, savanna, desert, tropicalForest, jungle, alpine, snow.
const BRIGHT: Look = {
  id: "bright",
  title: "The bright sea",
  sea: stops([0, "#c9f7e6"], [5, "#a5efe0"], [16, "#76dcd4"], [38, "#4ec4ca"], [78, "#34a3bd"], [130, "#2780a6"], [200, "#1f6792"], [300, "#195580"], [420, "#15466c"]),
  seaMottle: 0.13,
  seaWarp: 0.42,
  foam: hex("#f4fff6"),
  foamAlpha: 0.75,
  sand: hex("#f0dd9b"),
  sandCold: hex("#dfe6dd"),
  ground: [
    g("#b9c45c", "#8c9c42", "#dbdc84"),
    g("#e2cf84", "#c4ab62", "#f6e8ae"),
    g("#86a552", "#5f8245", "#a9bd6a"),
    g("#cbd0ba", "#a5b0a0", "#edf0e4"),
    g("#8da05a", "#69814c", "#b3bd78"),
    g("#cdbb62", "#a89a48", "#e9d98b"),
    g("#a9bd46", "#7f9d38", "#ced66a"),
    g("#bdb653", "#978f3f", "#dcd37b"),
    g("#84a83f", "#5f8834", "#aac45c"),
    g("#5f9c42", "#437c37", "#88b85a"),
    g("#d8bf58", "#b39a3f", "#f0db83"),
    g("#f0d274", "#d3ac4f", "#fce9a2"),
    g("#6fa53b", "#4b8232", "#98c258"),
    g("#4d9438", "#33722f", "#7bb450"),
    g("#b29a6a", "#8b754f", "#d3bf8f"),
    g("#eef1ea", "#c4d3da", "#ffffff"),
  ],
  mottle: 1,
  rock: { lit: hex("#e3c188"), mid: hex("#a97f4c"), shade: hex("#5a4034"), ink: hex("#2e1f1a") },
  snow: { lit: hex("#fffdf4"), shade: hex("#8fb0cc") },
  wood: { under: hex("#35592c"), round: crown("#26481f", "#4b7a2c", "#93b548"), pine: crown("#17352a", "#2f5b3b", "#6d9455"), palm: crown("#1d4a22", "#3d8230", "#9cc24a") },
  sun: hex("#fff3bd"),
  sunK: 0.62,
  dusk: hex("#2d2a3f"),
  duskK: 0.72,
  river: hex("#3fb0c4"),
  riverLit: hex("#a6ecea"),
  bank: hex("#3a5230"),
  mat: hex("#0a1f33"),
  vignette: hex("#04101f"),
  vignetteK: 0.5,
  rose: hex("#0c3a5c"),
  roseK: 0.42,
  grain: 5,
  panel: { fair: hex("#f6e7c1"), aged: hex("#cda56a") },
  vector: {
    ink: "#2f2013", paper: "#f3e4bd", inkSoft: "#6a5234", coast: "#1f3a33", coastOpacity: 0.85,
    label: "#fffaea", shadow: "#101c16", seaLabel: "#f3fffb", riverLabel: "#d9fbff", road: "#fbe7b0", roadCase: "#3b2a18", border: "#2a130c", borderCase: "#ffe9b8",
    frame: "#d9b770", frameText: "#c9ab6d", beastInk: "#e6fbf4", beastPaper: "#1f6d8c",
  },
};

const DEEP: Look = {
  ...BRIGHT,
  id: "deep",
  title: "The deep sea",
  sea: stops([0, "#9fd6c4"], [4, "#6fb3aa"], [11, "#437f80"], [26, "#33686e"], [55, "#2a5560"], [100, "#234753"], [170, "#1b3a46"], [300, "#142d39"], [460, "#0f222c"]),
  seaMottle: 0.42,
  seaWarp: 0.7,
  foam: hex("#bfe6d3"),
  foamAlpha: 0.55,
  sand: hex("#cdb57c"),
  sandCold: hex("#c3ccc4"),
  ground: [
    g("#8f9148", "#6b6f36", "#b3b068"),
    g("#c2a869", "#9c844d", "#dcc68e"),
    g("#6f7f45", "#4f6138", "#8f9a5a"),
    g("#a5a78d", "#838771", "#c9cab2"),
    g("#74794a", "#555e3c", "#959760"),
    g("#a89553", "#82733d", "#c8b574"),
    g("#8c9441", "#687433", "#b0b25c"),
    g("#9a8e4a", "#756c38", "#bbad69"),
    g("#6d7d38", "#4d602d", "#8f9a4f"),
    g("#54703a", "#3b562f", "#778f4e"),
    g("#b1974f", "#8b753a", "#d0b873"),
    g("#c9aa6a", "#a6854b", "#e2c88f"),
    g("#5f7836", "#43592b", "#82954c"),
    g("#486a34", "#31502a", "#6d8947"),
    g("#8d7a58", "#6a5a42", "#ae9b76"),
    g("#dde0da", "#aab8bf", "#f7f7f0"),
  ],
  rock: { lit: hex("#c9ab80"), mid: hex("#86674a"), shade: hex("#3f2f2c"), ink: hex("#1b1413") },
  snow: { lit: hex("#f8f6ec"), shade: hex("#7e98ab") },
  wood: { under: hex("#2a3a22"), round: crown("#1c2c17", "#3d5325", "#78863d"), pine: crown("#122721", "#26432f", "#56704a"), palm: crown("#17331b", "#325627", "#7a8f40") },
  sun: hex("#f3dfa6"),
  sunK: 0.5,
  dusk: hex("#16161f"),
  duskK: 0.8,
  river: hex("#4f98a0"),
  riverLit: hex("#a5d6d0"),
  bank: hex("#26321f"),
  mat: hex("#060d12"),
  vignette: hex("#010406"),
  vignetteK: 0.66,
  rose: hex("#02070b"),
  roseK: 0.8,
  grain: 6,
  panel: { fair: hex("#e6d2a4"), aged: hex("#a67f4b") },
  vector: {
    ink: "#1d140c", paper: "#e2cfa3", inkSoft: "#5b4529", coast: "#0b1613", coastOpacity: 0.9,
    label: "#f8eed2", shadow: "#070b0a", seaLabel: "#cfe6de", riverLabel: "#c6ece8", road: "#e9cf97", roadCase: "#20160c", border: "#160a07", borderCase: "#e8cf9c",
    frame: "#a88a54", frameText: "#a08a5e", beastInk: "#9cc4bb", beastPaper: "#16323b",
  },
};

const LIMNED: Look = {
  ...BRIGHT,
  id: "limned",
  title: "The limner's sea",
  sea: stops([0, "#6fa7a4"], [5, "#83b5ae"], [14, "#a3c6b8"], [32, "#c3d3bd"], [62, "#dbdcc0"], [110, "#e8dfc0"], [200, "#eaddb9"], [420, "#e2d1a8"]),
  seaMottle: 0.09,
  seaWarp: 0.5,
  foam: hex("#4f8a8c"),
  foamAlpha: 0.35,
  sand: hex("#efdcae"),
  sandCold: hex("#ece6d3"),
  ground: [
    g("#c9c484", "#a8a767", "#e4dda8"),
    g("#ead6a2", "#cfb67e", "#f7eac4"),
    g("#a8b57b", "#869763", "#c6cb98"),
    g("#d5d3bb", "#b7b79f", "#ece8d5"),
    g("#a9ad7c", "#878f62", "#c8c79a"),
    g("#dcc98c", "#bda96b", "#eeddae"),
    g("#c1c477", "#9fa65c", "#dcd999"),
    g("#cfc381", "#aea263", "#e6d9a4"),
    g("#a5b36a", "#829350", "#c3c98a"),
    g("#89a562", "#6a884c", "#acbd82"),
    g("#e0c67e", "#c2a55e", "#f1dca4"),
    g("#efd696", "#d5b670", "#f9e7ba"),
    g("#94ad63", "#73904c", "#b6c384"),
    g("#7c9f5a", "#5d8246", "#a2b97a"),
    g("#c5af86", "#a38c67", "#dfcba6"),
    g("#f6f2e6", "#d5dbd9", "#ffffff"),
  ],
  rock: { lit: hex("#ecd3a4"), mid: hex("#bd9668"), shade: hex("#765a4a"), ink: hex("#46322a") },
  snow: { lit: hex("#fffcf2"), shade: hex("#a9bccb") },
  wood: { under: hex("#667a48"), round: crown("#465f31", "#728d47", "#aebc6e"), pine: crown("#35503d", "#5a7a55", "#92a677"), palm: crown("#3b6138", "#669049", "#b0c473") },
  sun: hex("#fff6d2"),
  sunK: 0.55,
  dusk: hex("#5a4636"),
  duskK: 0.55,
  river: hex("#5b98a6"),
  riverLit: hex("#bfe0dc"),
  bank: hex("#6b6a45"),
  mat: hex("#e6d6ae"),
  vignette: hex("#6e4c22"),
  vignetteK: 0.36,
  rose: hex("#8a5a34"),
  roseK: 0.3,
  grain: 6,
  panel: { fair: hex("#fbf0d3"), aged: hex("#dfc08a") },
  vector: {
    ink: "#4a3018", paper: "#f7ebca", inkSoft: "#6a4a2a", coast: "#4f3a22", coastOpacity: 0.9,
    label: "#3a2412", shadow: "#fbf1d3", seaLabel: "#4c5c4e", riverLabel: "#1f4655", road: "#8c4a2c", roadCase: "#fbf0d0", border: "#8f2c1b", borderCase: "#fbf0d0",
    frame: "#6b4a26", frameText: "#5f4728", beastInk: "#4d6a62", beastPaper: "#d9dcc0",
  },
};

export const LOOKS = { bright: BRIGHT, deep: DEEP, limned: LIMNED } as const;
export type LookId = keyof typeof LOOKS;
