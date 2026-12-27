import { createHash } from "node:crypto";

export type Part = { readonly name: string; readonly hash: string; readonly reads: string };
export type MeasuredSheet = { readonly sheet: string; readonly parts: ReadonlyArray<Part> };

export const shortHash = (part: unknown): string =>
  createHash("sha256")
    .update(ArrayBuffer.isView(part) ? (part as Uint8Array) : JSON.stringify(part))
    .digest("hex")
    .slice(0, 8);

export const edgeDistance = (value: number, step: number): number => {
  const v = value * step;
  return Math.abs(v - Math.floor(v) - 0.5) / step;
};

export const totalsOf = (part: unknown): string => {
  let count = 0;
  let sum = 0;
  const add = (n: number): void => {
    count += 1;
    sum += n;
  };
  const walk = (value: unknown): void => {
    if (typeof value === "number") add(value);
    else if (ArrayBuffer.isView(value)) for (const n of value as Float64Array) add(n);
    else if (typeof value === "object" && value !== null) for (const inner of Object.values(value)) walk(inner);
  };
  walk(part);
  return `${count} numbers, sum ${sum}`;
};

export const rowOf = ({ sheet, parts }: MeasuredSheet): string => [sheet, ...parts.map((p) => p.hash)].join(" ");

export const faultsOf = (
  stage: string,
  pinned: ReadonlyArray<string>,
  measured: ReadonlyArray<MeasuredSheet>,
): string[] => {
  const rows = new Map(
    pinned.map((row) => {
      const [sheet, ...hashes] = row.split(" ");
      return [sheet, hashes] as const;
    }),
  );
  return measured.flatMap(({ sheet, parts }) => {
    const pins = rows.get(sheet);
    if (pins === undefined) return [`${stage}, sheet ${sheet}: no pinned row`];
    return parts.flatMap(({ name, hash, reads }, i) =>
      hash === pins[i]
        ? []
        : [
            `${stage}, sheet ${sheet}: ${name} is ${hash} here and ${pins[i] ?? "not pinned"} in the pin. Here: ${reads}`,
          ],
    );
  });
};
