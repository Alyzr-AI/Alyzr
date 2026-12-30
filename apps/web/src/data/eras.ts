/** One ad in the timeline. Width and height are the picture's own, so nothing is cropped. */
export type EraAd = { src: string; width: number; height: number; alt: string };

/**
 * How ads changed, one entry per era. `credit` says where the pictures come from. The 2000s, 2010s and 2020s show ads that
 * belong to other brands, so they must never be presented as Alyzr's work.
 */
export type Era = { id: string; label: string; title: string; text: string; worked: string; credit: string; ads: EraAd[] };

const concept = "Concept ad for an example brand, made with AI.";

export const eras: Era[] = [
  {
    id: "1980s",
    label: "1980s",
    title: "Give it a face",
    text: "Posters, print and TV. Brands turned everyday things into characters, and people remembered the character.",
    worked: "A face you remember",
    credit: concept,
    ads: [{ src: "/assets/ads/1980s.webp", width: 864, height: 1152, alt: "A retro cartoon poster for a restaurant called L'Étoile d'Or: a smiling soup bowl and a roast chicken carry plates through a kitchen." }],
  },
  {
    id: "1990s",
    label: "1990s",
    title: "The full page",
    text: "One big picture, one bold line and three columns to read. People gave an ad their time.",
    worked: "One clear idea",
    credit: concept,
    ads: [{ src: "/assets/ads/1990s.webp", width: 864, height: 1152, alt: "A magazine ad for Poolside FM: an early desktop computer next to a cold drink. The headline says: Poolside FM invents the internet radio. Again." }],
  },
  {
    id: "2000s",
    label: "2000s",
    title: "The big show",
    text: "Magazine ads looked like film posters, then sent you online for the rest of the story.",
    worked: "A story to follow",
    credit: "Subaru Impreza WRX print ad. It belongs to Subaru and is shown as an example of its time.",
    ads: [{ src: "/assets/ads/2000s.webp", width: 845, height: 1024, alt: "A Subaru Impreza WRX print ad: a black car below a painted dragon. The headline says: The legend is reborn." }],
  },
  {
    id: "2010s",
    label: "2010s",
    title: "The app",
    text: "Everyone had a phone in their hand. One picture, one line and one button were enough.",
    worked: "Keep it simple",
    credit: "Instagram's website in 2010. It belongs to Instagram and is shown as an example of its time.",
    ads: [{ src: "/assets/ads/2010s.webp", width: 860, height: 535, alt: "Instagram's website from 2010: a phone showing a photo feed, the words Meet Instagram, and an App Store button." }],
  },
  {
    id: "2020s",
    label: "2020s",
    title: "The scroll stopper",
    text: "Feeds got faster and louder. A quiet picture with one smart joke could make people stop.",
    worked: "One smart joke",
    credit: "Decibel Headphones ad for Top Goods. It belongs to its owners and is shown as an example of its time.",
    ads: [{ src: "/assets/ads/2020s.webp", width: 832, height: 1177, alt: "An ad for Decibel Headphones: a stone labelled Rock, and the same stone wearing headphones labelled Hard rock." }],
  },
  {
    id: "now",
    label: "Now",
    title: "Made with AI",
    text: "If you can describe it, you can make it. So the idea and the taste matter more than ever. That's our job.",
    worked: "A look of your own",
    credit: "Concept ads for example brands, made with AI.",
    ads: [
      { src: "/assets/ads/now-1.webp", width: 864, height: 1152, alt: "An ad for an energy drink called Polar: an icy can held by frozen ropes. The headline says: Unleash the arctic force." },
      { src: "/assets/ads/now-2.webp", width: 864, height: 1152, alt: "An ad for Solstice Coffee: a giant hand pours iced coffee into the mouth of a woman in the street. The headline says: Pour into the moment." },
    ],
  },
];
