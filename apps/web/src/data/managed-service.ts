/*
  Copy for the Managed service page. Every deliverable here comes from the plans in data/pricing.ts;
  change it there first. The week and the plays are examples, and the page labels them that way.
*/
import type { ClayFilmName } from "@/components/clay/clay-film";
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

export const serviceSteps: { film: ClayFilmName; title: string; text: string }[] = [
  {
    film: "talk",
    title: "We talk for 30 minutes",
    text: "You tell us about your product, your audience and what you are launching. We recommend a plan.",
  },
  {
    film: "step-1",
    title: "You brief",
    text: "Send a short brief in plain words. For a founder launch video, send us a recording and we edit it.",
  },
  {
    film: "step-2",
    title: "Agents build",
    text: "The Growth Director plans the month. The Strategy Agent writes the hooks, scripts and storyboards. The Video Agent makes the videos, and the Social Agent writes the posts.",
  },
  {
    film: "review",
    title: "We review",
    text: "A person on our team checks every script, video and post before you see it.",
  },
  {
    film: "step-3",
    title: "You approve",
    text: "Say yes or ask for a change. Then the Social Agent schedules your posts on Instagram, YouTube, LinkedIn and X. Nothing goes out without your approval.",
  },
];

/** The four agents, each played by a clay character. */
export const agents = [
  { name: "Growth Director", job: "Plans the month", sheet: "/assets/clay/mascot.webp" },
  { name: "Strategy Agent", job: "Writes hooks and scripts", sheet: "/assets/clay/mascot-sprout.webp" },
  { name: "Video Agent", job: "Makes the videos", sheet: "/assets/clay/mascot-party.webp" },
  { name: "Social Agent", job: "Writes and schedules posts", sheet: "/assets/clay/mascot-headphones.webp" },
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

export type Play = { id: string; film: ClayFilmName; name: string; goal: string; goodFor: string; channels: string; work: string[]; you: string };

export const plays: Play[] = [
  {
    id: "launch",
    film: "launch",
    name: "Launch videos",
    goal: "Show people who you are and what you built, on day one.",
    goodFor: "A new product, a funding round, a big release or a new website.",
    channels: "Your website, YouTube, LinkedIn, X and Instagram.",
    work: ["A founder launch or funding announcement video on every plan", "A website product launch video on Growth and Scale", "A 45-60 second claymation launch film on Scale"],
    you: "Record yourself once. We edit the rest.",
  },
  {
    id: "ads",
    film: "ads",
    name: "Ad videos",
    goal: "Have fresh ads ready every month, so you are not running the same one all year.",
    goodFor: "Brands that run ads, or are about to start.",
    channels: "Any ad account. You run the ads yourself.",
    work: ["UGC videos and product showcases", "2 a month on Starter, 4 on Growth and 6 on Scale"],
    you: "Tell us what to promote, and approve the videos.",
  },
  {
    id: "claymation",
    film: "claymation",
    name: "Claymation",
    goal: "Explain a technical product with something people want to watch.",
    goodFor: "Products that are hard to show in a screen recording.",
    channels: "Instagram, YouTube, LinkedIn and X.",
    work: ["A brand mascot on every plan, plus its own world on Growth and Scale", "Claymation shorts every month: 1 on Starter, 2 on Growth and Scale", "Scripts and storyboards for each one"],
    you: "Approve the mascot, then each short.",
  },
  {
    id: "social",
    film: "social",
    name: "Social content",
    goal: "Stay visible between launches without writing every post yourself.",
    goodFor: "Anyone who means to post every week and never gets to it.",
    channels: "Instagram, YouTube, LinkedIn and X.",
    work: ["Posts written for each platform", "Motion graphics reels, explainers and clips every month", "Everything scheduled after you approve it"],
    you: "Say yes, or ask for a change.",
  },
];

/** Matches a starting point to a plan in data/pricing.ts. */
export const situations: { plan: PlanId; title: string; text: string }[] = [
  { plan: "starter", title: "You are about to launch", text: "You need a launch video, and enough content to stay visible after it." },
  { plan: "growth", title: "You launched, and it went quiet", text: "You need a video for your website and fresh content every month." },
  { plan: "scale", title: "You want the full launch package", text: "You need three launch videos, more ads and more of everything each month." },
];
