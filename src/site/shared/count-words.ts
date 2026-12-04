const COUNT = ["no", "one", "two", "three", "four", "five", "six"] as const;
export const countWord = (n: number): string => COUNT[n] ?? String(n);
export const sheetCount = (n: number): string => `${countWord(n)} ${n === 1 ? "sheet" : "sheets"}`;
