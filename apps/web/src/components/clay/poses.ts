/** One drawing is held for this long, so clay moves like stop-motion. */
export const TICK = 125;
const COLUMNS = 4;
const ROWS = 3;

/** Frame numbers in the character sheets, left to right, top to bottom (POSES in tools/clay/render.html). */
export const moves = {
  idle: [0, 0, 1, 1, 2, 2, 2, 1, 1],
  blink: [3, 3],
  lookLeft: [4, 4, 4, 4, 4, 4, 4],
  lookRight: [5, 5, 5, 5, 5, 5, 5],
  wave: [6, 6, 7, 7, 6, 6, 7, 7, 6, 6],
  hop: [8, 8, 9, 10, 10, 10, 9, 11, 11, 0],
  dance: [4, 4, 9, 5, 5, 9, 4, 6, 5, 9, 10, 10, 9, 11, 11, 6, 7, 6, 0],
} as const;

export const frameAt = (frame: number) =>
  `${((frame % COLUMNS) / (COLUMNS - 1)) * 100}% ${(Math.floor(frame / COLUMNS) / (ROWS - 1)) * 100}%`;
