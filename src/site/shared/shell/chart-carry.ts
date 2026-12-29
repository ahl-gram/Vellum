export const CHART_KEY = "vellum.chart.v1";
export const PLATE_KEY = "vellum.plate.v1";
export const ROADS = "header.chrome a[href]";

export const chartIn = (_hash: string): string | null => null;

export const keysFor = (_path: string, _chart: string | null, _plate: string | null): string | null => null;

export interface CarryPage {
  readonly doc: Document;
  readonly address: () => string;
  readonly onLeave: (run: () => void) => void;
  readonly getStorage: () => Storage;
}

export function bindChartCarry(_page: CarryPage): void {}
