import type { ClayFilmName } from "@/components/clay/clay-film";

/**
 * How ads changed, one entry per era. The pictures are our own work, made in the style of the time (tools/clay/eras.js):
 * no real brand's old ads are used. The newest two are films.
 */
export type Era = { id: string; label: string; title: string; text: string; worked: string; alt: string; film?: ClayFilmName };

export const eras: Era[] = [
  {
    id: "1980s",
    label: "1980s",
    title: "The TV years",
    text: "A few channels, and everyone watching the same ad. A good tune could stay in your head for years.",
    worked: "A tune you could hum",
    alt: "A 1980s style magazine ad: a clay character climbs out of a wooden television. The headline says: Don't touch that dial.",
  },
  {
    id: "1990s",
    label: "1990s",
    title: "The louder, the better",
    text: "Billboards, magazines and the first banner ads. Brands shouted to be seen over each other.",
    worked: "The biggest splash",
    alt: "A 1990s style poster: a clay character with headphones jumps in front of the word Loud, in bright yellow, orange and pink.",
  },
  {
    id: "2000s",
    label: "2000s",
    title: "The search box",
    text: "People typed what they wanted. Ads became a line of text next to the answer.",
    worked: "The right word",
    alt: "A 2000s style web browser with search results, a sponsored link, and a pop-up where a clay character waves hello.",
  },
  {
    id: "2010s",
    label: "2010s",
    title: "The feed",
    text: "Ads moved in between photos of friends, and had to look like they belonged there.",
    worked: "The perfect picture",
    alt: "A 2010s style photo post: a clay character leans on a coffee cup. The caption says: But first, coffee.",
  },
  {
    id: "2020s",
    label: "2020s",
    title: "The swipe",
    text: "Phones went vertical and everything became video. You got about a second to earn the next one.",
    worked: "The first second",
    alt: "A 2020s style vertical video: a clay character films itself in front of a ring light. The words say: Wait for it.",
  },
  {
    id: "2026",
    label: "2026",
    title: "The flood",
    text: "Anyone can make a video in a minute, so the feed fills up with the same one. Being different is the hard part.",
    worked: "A look of your own",
    film: "2026",
    alt: "A moving ad: a wall of grey videos that all look the same, each marked Seen it. In front, a bright clay character jumps up and says: Oh, hello.",
  },
  {
    id: "2027",
    label: "2027",
    title: "The age of characters",
    text: "Our guess: people will skip ads and follow characters. A face they know, a new story every week. That's what we make.",
    worked: "Someone to remember",
    film: "2027",
    alt: "A moving ad that looks like a show: clay characters on a small film set, then the title The Tiny Studio, new episode this Friday.",
  },
];
