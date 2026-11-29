import { bindChartDrawer } from "../src/site/explorer/chart-drawer-bind.ts";
import type { TableItem } from "../src/site/shared/table-address.ts";
import { El } from "./element-shim.ts";

export function drawer(
  opts: { onScreen?: boolean; drawThumb?: (item: TableItem) => Promise<{ url: string; title: string } | null> } = {},
) {
  const el = (tag: string) => new El(tag);
  const cuttings = el("ol");
  cuttings.rect =
    opts.onScreen === false
      ? { left: 0, top: 0, right: 0, bottom: 0 }
      : { left: 251, top: 567, right: 1077, bottom: 785 };
  const root = el("div");
  root.rect =
    opts.onScreen === false
      ? { left: 0, top: 0, right: 0, bottom: 0 }
      : { left: 0, top: 552, right: 1280, bottom: 800 };
  const said: string[] = [];
  const changes: number[] = [];
  const els = {
    root,
    tab: el("button"),
    shut: el("button"),
    count: el("p"),
    cuttings,
    full: el("p"),
    road: el("button"),
  };
  const deps = {
    say: (line: string) => {
      said.push(line);
    },
    onChange: (items: ReadonlyArray<TableItem>) => {
      changes.push(items.length);
    },
    ...(opts.drawThumb ? { drawThumb: opts.drawThumb } : {}),
  };
  const table = bindChartDrawer(els as unknown as Parameters<typeof bindChartDrawer>[0], deps);
  return { table, els, said, changes, cuttings };
}
