import type { WorkItem } from "./work";

/** The two founder films, 9:16 and without sound. */
export const founders: (WorkItem & { frame: "amber" | "indigo"; friend: string })[] = [
  { id: "samreen", title: "Samreen", kind: "Founder", src: "/assets/reels/founder.mp4", poster: "/assets/reels/founder.jpg", frame: "amber", friend: "sprout" },
  { id: "aditya", title: "Aditya", kind: "Co-founder", src: "/assets/reels/co-founder.mp4", poster: "/assets/reels/co-founder.jpg", frame: "indigo", friend: "block" },
];
