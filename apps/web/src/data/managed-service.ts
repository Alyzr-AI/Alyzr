import type { CrewId } from "./crew";
/*
  Copy for the Managed service page. Every deliverable here comes from the plans in data/pricing.ts;
  change it there first. The week and the plays are examples, and the page labels them that way.
*/
import type { PlanId } from "./pricing";

export type Lane = "you" | "people" | "agents";

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

/** day: 1 to 5. span: how many days it runs. row: line inside the lane, when two things run at once. */
export type WeekItem = { day: number; span: number; row?: number; text: string };

export const weekLanes: { id: Lane; name: string; items: WeekItem[] }[] = [
  {
    id: "you",
    name: "You",
    items: [
      { day: 1, span: 1, text: "Send your brief" },
      { day: 4, span: 1, text: "Approve the work" },
    ],
  },
  {
    id: "people",
    name: "Our team",
    items: [
      { day: 2, span: 1, text: "Check the scripts" },
      { day: 3, span: 1, text: "Review the videos" },
    ],
  },
  {
    id: "agents",
    name: "AI agents",
    items: [
      { day: 1, span: 2, row: 1, text: "Research, hooks and storyboards" },
      { day: 4, span: 2, row: 1, text: "Schedule what you approved" },
      { day: 2, span: 2, row: 2, text: "Build and edit the videos" },
      { day: 4, span: 2, row: 2, text: "Make your revisions" },
    ],
  },
];

export const serviceSteps: { title: string; text: string }[] = [
  {
    title: "We talk for 30 minutes",
    text: "You tell us about your product, your audience and what you are launching. We recommend a plan.",
  },
  {
    title: "You brief",
    text: "Send a short brief in plain words. For a founder launch video, send us a recording and we edit it.",
  },
  {
    title: "Agents build",
    text: "The Growth Director plans the month. The Strategy Agent writes the hooks, scripts and storyboards. The Video Agent makes the videos, and the Social Agent writes the posts.",
  },
  {
    title: "We review",
    text: "A person on our team checks every script, video and post before you see it.",
  },
  {
    title: "You approve",
    text: "Say yes or ask for a change. Then the Social Agent schedules your posts on Instagram, YouTube, LinkedIn and X. Nothing goes out without your approval.",
  },
];

/** Everything it takes to make content with AI tools, and who does it here. "you" is what stays with the customer. */
export type Chore = { text: string; by: string; tone: "you" | "agent" | "people" };

export const chores: Chore[] = [
  { text: "Say what you want to make", by: "You", tone: "you" },
  { text: "Find the right AI tools", by: "Our agents", tone: "agent" },
  { text: "Learn to write prompts", by: "Our agents", tone: "agent" },
  { text: "Find a hook that stops people", by: "Strategy Agent", tone: "agent" },
  { text: "Write every script", by: "Strategy Agent", tone: "agent" },
  { text: "Make the video, again and again", by: "Video Agent", tone: "agent" },
  { text: "Fix what the AI got wrong", by: "Our team", tone: "people" },
  { text: "Keep it all on brand", by: "Our team", tone: "people" },
  { text: "Write a post for each platform", by: "Social Agent", tone: "agent" },
  { text: "Schedule everything", by: "Social Agent", tone: "agent" },
  { text: "Say yes", by: "You", tone: "you" },
];

/**
 * One receipt per agent in data/crew.ts. `alone` is what the same job looks like with only an AI tool, `left` is what the customer still does.
 * `note` is a small extra line. Jobs that are not on every plan name their plans there: keep it in step with data/pricing.ts.
 */
export type Receipt = { agent: CrewId; jobs: { text: string; note?: string }[]; alone: string; left: string; aside: string; stamp: string };

export const receipts: Receipt[] = [
  {
    agent: "director",
    jobs: [{ text: "Reads your brief" }, { text: "Picks the videos and posts" }, { text: "Plans it week by week" }, { text: "Keeps the work on plan" }],
    alone: "Waits for your next prompt",
    left: "One short brief",
    aside: "in plain words!",
    stamp: "Month planned",
  },
  {
    agent: "strategy",
    jobs: [
      { text: "Looks for viral trends", note: "On Growth and Scale" },
      { text: "Studies your competitors", note: "On Growth and Scale" },
      { text: "Writes hooks that stop people" },
      { text: "Writes scripts and storyboards" },
    ],
    alone: "You do the research",
    left: "Nothing",
    aside: "homework done",
    stamp: "Script ready",
  },
  {
    agent: "video",
    jobs: [{ text: "Launch videos and ads" }, { text: "UGC, reels and explainers" }, { text: "Claymation and your mascot" }, { text: "Edits and your changes" }],
    alone: "You retry until it looks right",
    left: "One recording",
    aside: "we edit the rest",
    stamp: "Cut checked",
  },
  {
    agent: "social",
    jobs: [{ text: "Writes for each platform" }, { text: "Posts to four platforms", note: "Instagram, YouTube, LinkedIn, X" }, { text: "Schedules every post" }, { text: "Waits for your yes" }],
    alone: "You still have to post it",
    left: "Say yes",
    aside: "then it goes out",
    stamp: "Approved",
  },
];

export const agentWork = [
  "Planning the month",
  "Researching trends and competitors, on Growth and Scale",
  "Writing hooks, scripts and storyboards",
  "Making launch videos, ads, UGC, explainers and motion reels",
  "Animating claymation and your brand mascot",
  "Writing social posts",
  "Scheduling posts after your approval",
];

export const peopleWork = [
  { title: "Your voice and your facts", text: "We read every script and post for tone, accuracy and brand risk." },
  { title: "The quality of every video", text: "We watch each cut before you do, and send it back when it isn’t good enough." },
  { title: "Your feedback", text: "You ask for a change, and we make sure the next version has it." },
];

/** The pictures are files in public/assets, the front one first. */
export type Play = { id: string; pictures: string[]; name: string; goal: string; goodFor: string; channels: string; work: string[]; you: string };

export const plays: Play[] = [
  {
    id: "launch",
    pictures: ["ads/now-1", "ads/solene", "ads/pasture"],
    name: "Launch videos",
    goal: "Show people who you are and what you built, on day one.",
    goodFor: "A new product, a funding round, a big release or a new website.",
    channels: "Your website, YouTube, LinkedIn, X and Instagram.",
    work: ["A founder launch or funding announcement video on every plan", "A website product launch video on Growth and Scale", "A 45-60 second claymation launch film on Scale"],
    you: "Record yourself once. We edit the rest.",
  },
  {
    id: "ads",
    pictures: ["ads/popcrunch", "ads/atlas", "ads/now-2"],
    name: "Ad videos",
    goal: "Have fresh ads ready every month, so you are not running the same one all year.",
    goodFor: "Brands that run ads, or are about to start.",
    channels: "Any ad account. You run the ads yourself.",
    work: ["UGC videos and product showcases", "2 a month on Starter, 4 on Growth and 6 on Scale"],
    you: "Tell us what to promote, and approve the videos.",
  },
  {
    id: "claymation",
    pictures: ["clay/make-claymation", "clay/make-world", "clay/make-content"],
    name: "Claymation",
    goal: "Explain a technical product with something people want to watch.",
    goodFor: "Products that are hard to show in a screen recording.",
    channels: "Instagram, YouTube, LinkedIn and X.",
    work: ["A brand mascot on every plan, plus its own world on Growth and Scale", "Claymation shorts every month: 1 on Starter, 2 on Growth and Scale", "Scripts and storyboards for each one"],
    you: "Approve the mascot, then each short.",
  },
  {
    id: "social",
    pictures: ["ads/aurelia", "ads/atlas", "ads/now-2"],
    name: "Social content",
    goal: "Stay visible between launches without writing every post yourself.",
    goodFor: "Anyone who means to post every week and never gets to it.",
    channels: "Instagram, YouTube, LinkedIn and X.",
    work: ["Posts written for each platform", "Motion graphics reels, explainers and clips every month", "Everything scheduled after you approve it"],
    you: "Say yes, or ask for a change.",
  },
];

/** Matches a starting point to a plan in data/pricing.ts. */
export const situations: { plan: PlanId; title: string; text: string; pictures: string[] }[] = [
  { plan: "starter", title: "You are about to launch", text: "You need a launch video, and enough content to stay visible after it.", pictures: ["aurelia"] },
  { plan: "growth", title: "You launched, and it went quiet", text: "You need a video for your website and fresh content every month.", pictures: ["now-2", "popcrunch"] },
  { plan: "scale", title: "You want the full launch package", text: "You need three launch videos, more ads and more of everything each month.", pictures: ["now-1", "atlas", "solene"] },
];
