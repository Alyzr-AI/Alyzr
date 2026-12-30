import type { ClayFilmName } from "@/components/clay/clay-film";

/** What Alyzr makes, one panel each. `picture` is /assets/clay/make-<picture>.webp; `tone` picks the panel colour in make.css. */
export const makeItems: { picture: string; alt: string; tone: string; title: string; text: string; tags: string[] }[] = [
  {
    picture: "content",
    alt: "A clay man in a yellow jacket talking into a microphone",
    tone: "sand",
    title: "Content videos",
    text: "Tell your story on camera. We script it, cut it and make it worth watching.",
    tags: ["Launch videos", "Funding announcements", "Explainers", "Clips"],
  },
  {
    picture: "ads",
    alt: "A clay woman with big round glasses cheering next to a giant phone",
    tone: "sky",
    title: "Ad videos",
    text: "New ads every month, ready for you to run.",
    tags: ["UGC videos", "Product showcases", "Motion graphics"],
  },
  {
    picture: "claymation",
    alt: "A clay woman in an apron waving in a workshop",
    tone: "indigo",
    title: "Claymation",
    text: "Your product, shaped in clay and moved one frame at a time.",
    tags: ["Shorts", "Launch films"],
  },
  {
    picture: "world",
    alt: "A clay man with open arms on top of a small purple planet",
    tone: "amber",
    title: "Mascot worlds",
    text: "A character of your own, and a place for it to live.",
    tags: ["Character", "World", "Stories"],
  },
  {
    picture: "social",
    alt: "A clay woman in a blue blazer pointing at a content calendar",
    tone: "cream",
    title: "Social scheduling",
    text: "You approve the posts. We put them out on time.",
    tags: ["Instagram", "YouTube", "LinkedIn", "X"],
  },
];

/** Every kind of video, for the list that plays through them. `tone` picks the scene's colour in video-types.css. */
export const videoTypes: { film: ClayFilmName; tone: string; name: string; text: string }[] = [
  { film: "launch", tone: "sand", name: "Launch videos", text: "Show the world what you built, on day one." },
  { film: "funding", tone: "indigo", name: "Funding announcements", text: "Share the news in a way people stop to watch." },
  { film: "product", tone: "sky", name: "Product showcases", text: "Your product, from its best side." },
  { film: "ugc", tone: "amber", name: "UGC videos", text: "Ads that feel like a friend made them." },
  { film: "ads", tone: "sky", name: "Reels", text: "Short, vertical and made for the feed." },
  { film: "clips", tone: "sand", name: "Clips", text: "The best moments, cut from your longer videos." },
  { film: "explainer", tone: "amber", name: "Explainers", text: "Make a hard idea easy to get." },
  { film: "motion", tone: "sky", name: "Motion graphics", text: "Shapes, words and numbers that move." },
  { film: "clay", tone: "indigo", name: "Claymation", text: "Shaped by hand, moved one frame at a time." },
  { film: "town", tone: "amber", name: "Mascot world", text: "A character of your own, and a world to put it in." },
];

export const howSteps: { film: ClayFilmName; title: string; text: string }[] = [
  { film: "step-1", title: "Tell us the idea", text: "Book a call or send a short brief." },
  { film: "step-2", title: "We make it", text: "Our agents write, build and edit. Our team finishes every piece." },
  { film: "step-3", title: "You say yes, we post", text: "Ask for a change or approve it. Then it goes out on schedule." },
];
