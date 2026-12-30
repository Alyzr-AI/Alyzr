/*
  The wall of black and white ads and posters. Most of them belong to other people and are shown because we admire them,
  so the credit on the wall has to stay. Files live in public/assets/wall.
*/
export type Poster = { id: string; width: number; height: number };

export const posters: Poster[] = [
  { id: "talking", width: 720, height: 900 },
  { id: "propaganda", width: 720, height: 900 },
  { id: "camera", width: 499, height: 612 },
  { id: "inception", width: 637, height: 900 },
  { id: "club", width: 300, height: 300 },
  { id: "tools", width: 599, height: 900 },
  { id: "brands", width: 697, height: 900 },
  { id: "authenticity", width: 675, height: 900 },
  { id: "corset", width: 413, height: 612 },
  { id: "fashion", width: 743, height: 900 },
];

export const storyLines = ["You have a story worth telling.", "We turn it into a brand worth following."];
export const storyCredit = "Ads and posters we admire. They belong to their owners.";
