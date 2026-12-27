/* The four agents, in the order they work. The sample plan, storyboard and posts are mock data. */

export type AgentId = "director" | "strategy" | "video" | "social";

/** tone: a = amber, i = indigo. */
export const agents: { id: AgentId; name: string; text: string; tone: "a" | "i" }[] = [
  { id: "director", name: "Growth Director", text: "Leads the team, plans your month and checks the work.", tone: "a" },
  { id: "strategy", name: "Strategy Agent", text: "Research, hooks, scripts and storyboards.", tone: "i" },
  { id: "video", name: "Video Agent", text: "Launch videos, ad videos, claymation and motion reels.", tone: "a" },
  { id: "social", name: "Social Agent", text: "Writes posts and auto-schedules them after your approval.", tone: "i" },
];

export const monthPlan = [
  { week: "Week 1", items: ["Launch video"] },
  { week: "Week 2", items: ["Ad video", "Motion reel"] },
  { week: "Week 3", items: ["Claymation short", "Ad video"] },
  { week: "Week 4", items: ["Product clip", "Motion reel"] },
];

export const storyboard = ["Hook", "Problem", "Product", "Call to action"];

export const scheduledPosts = [
  { platform: "Instagram", title: "Claymation short", time: "Tue 9:00" },
  { platform: "YouTube", title: "Launch video", time: "Wed 17:00" },
  { platform: "LinkedIn", title: "Founder post", time: "Thu 8:30" },
];
