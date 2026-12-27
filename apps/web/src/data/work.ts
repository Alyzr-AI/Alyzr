/*
  Videos in "Our work". Only real pieces belong here: add a client's video once they agree to show it.
  Files live in public/assets. Tall videos are 9:16, the film is 16:9, all without sound.
*/

/** `phone` is a 4:5 cut with larger words, shown on narrow screens. */
export type WorkItem = { id: string; title: string; kind: string; src: string; poster: string; phone?: { src: string; poster: string } };

export const workFilm: WorkItem = {
  id: "story",
  title: "The brief",
  kind: "Claymation film, made for Alyzr",
  src: "/assets/clay/film-story.mp4",
  poster: "/assets/clay/film-story.webp",
  phone: { src: "/assets/clay/film-story-tall.mp4", poster: "/assets/clay/film-story-tall.webp" },
};

export const workItems: WorkItem[] = [
  {
    id: "characters",
    title: "Every brand needs a character",
    kind: "Mascots, made for Alyzr",
    src: "/assets/clay/film-characters.mp4",
    poster: "/assets/clay/film-characters.webp",
  },
  { id: "ad", title: "Your next ad?", kind: "Ad video, made for Alyzr", src: "/assets/clay/film-ad.mp4", poster: "/assets/clay/film-ad.webp" },
  { id: "os", title: "How an operating system works", kind: "Explainer", src: "/assets/reels/how-os-works.mp4", poster: "/assets/reels/how-os-works.jpg" },
];
