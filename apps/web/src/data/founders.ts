/** `phone` is a 4:5 cut with larger words, shown on narrow screens. */
export type WorkItem = { id: string; title: string; kind: string; src: string; poster: string; phone?: { src: string; poster: string } };

/** The two founder films, 9:16 and without sound. */
export const founders: (WorkItem & { frame: "amber" | "indigo"; friend: string })[] = [
  { id: "samreen", title: "Samreen", kind: "Founder", src: "/assets/reels/founder.mp4", poster: "/assets/reels/founder.jpg", frame: "amber", friend: "sprout" },
  { id: "aditya", title: "Aditya", kind: "Co-founder", src: "/assets/reels/co-founder.mp4", poster: "/assets/reels/co-founder.jpg", frame: "indigo", friend: "block" },
];
