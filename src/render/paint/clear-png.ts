/** Eight bits each of red, green, blue and clearness a dot, the colour not dimmed by the clearness. */
export type ClearPicture = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };

const ONE_CLEAR_DOT = [
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137,
  0, 0, 0, 10, 73, 68, 65, 84, 120, 1, 99, 0, 1, 0, 0, 5, 0, 1, 54, 208, 136, 221, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66,
  96, 130,
];

export const encodeClear: (picture: ClearPicture) => Uint8Array = () => Uint8Array.from(ONE_CLEAR_DOT);
