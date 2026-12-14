/** Site-wide settings used for metadata and links. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alyzr.tech",
  title: "Alyzr: a growth team for startups, without hiring one",
  description:
    "Two AI agents for founders: one turns what is trending in your niche into reels, the other finds verified buyers among the people watching them.",
  ogTitle: "Alyzr: AI growth team for startups",
  ogDescription:
    "A content agent that makes reels from what is trending, and a leads agent that turns viewers into verified customers.",
} as const;
