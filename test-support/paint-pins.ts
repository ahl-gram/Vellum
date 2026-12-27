export type Part = { readonly name: string; readonly hash: string; readonly reads: string };
export type MeasuredSheet = { readonly sheet: string; readonly parts: ReadonlyArray<Part> };

export const edgeDistance = (_value: number, _step: number): number => 1;

export const faultsOf = (
  _stage: string,
  _pinned: ReadonlyArray<string>,
  _measured: ReadonlyArray<MeasuredSheet>,
): string[] => [];
