// Issue #1351 round: what puts a page into the state a still shows. A menu is found by its name on the line, so a state asked of a direction that has no such name throws rather than shooting a shut page.
const FIND = (label: string): string => `[...document.querySelectorAll("header.chrome details")].find((d) => { const s = d.querySelector("summary"); const n = s.querySelector(".menu-name") || s; return n.textContent.trim() === ${JSON.stringify(label)}; })`;
export const CHART = "the chart of the atelier";
export const openMenu = (label: string): string => `(() => { const d = ${FIND(label)}; if (!d) throw new Error("no ${label}"); d.open = true; })()`;
export const focusPress = (label: string): string => `(() => { const d = ${FIND(label)}; d.querySelector("summary").focus(); })()`;
export const focusRow = (label: string, at: number): string => `(() => { const d = ${FIND(label)}; d.open = true; d.querySelectorAll(".menu-sheet a")[${at}].focus(); })()`;
export const mark = (how: "name" | "room"): string => `void (document.documentElement.dataset.mark = ${JSON.stringify(how)})`;
export const aliasGone = `void (document.documentElement.dataset.alias = "gone")`;
export const pressZoom = (times: number): string => `(async () => { const v = document.querySelector("#map-viewport"); for (let i = 0; i < ${times}; i++) { v.dispatchEvent(new KeyboardEvent("keydown", { key: "+", bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 450)); } })()`;
export const mottoes = `void (document.documentElement.dataset.rows = "mottoes")`;
export const then = (...steps: string[]): string => `(async () => { ${steps.map((s) => `await ${s};`).join(" ")} })()`;
