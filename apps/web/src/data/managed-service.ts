/*
  Copy for the Managed service page. Every deliverable here comes from the plans in data/pricing.ts;
  change it there first. The week and the plays are examples, and the page labels them that way.
*/

export type Lane = "you" | "people" | "agents";

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

/** day: 1 to 5. span: how many days it runs. row: line inside the lane, when two things run at once. */
export type WeekItem = { day: number; span: number; row?: number; text: string };

export const weekLanes: { id: Lane; name: string; items: WeekItem[] }[] = [
  {
    id: "you",
    name: "You",
    items: [
      { day: 1, span: 1, text: "5-minute voice note" },
      { day: 3, span: 1, text: "Approve the drafts" },
      { day: 5, span: 1, text: "20-minute call" },
    ],
  },
  {
    id: "people",
    name: "Our team",
    items: [
      { day: 2, span: 2, text: "Check voice, facts and brand risk" },
      { day: 4, span: 2, text: "Handle replies and book meetings" },
    ],
  },
  {
    id: "agents",
    name: "AI agents",
    items: [
      { day: 1, span: 2, row: 1, text: "Draft posts, threads and carousels" },
      { day: 4, span: 2, row: 1, text: "Publish what you approved" },
      { day: 1, span: 3, row: 2, text: "Find buyers and verify every contact" },
      { day: 4, span: 2, row: 2, text: "Send outreach, build the weekly report" },
    ],
  },
];

export const serviceSteps = [
  {
    title: "We talk for 30 minutes",
    text: "You tell us about your product, your buyers and what you have tried. We recommend a plan, or tell you which half to start with.",
  },
  {
    title: "We set everything up",
    text: "In week 1 we write your Founder Profile, define your ideal customer, connect your accounts and set up your email domains. There is no setup fee.",
  },
  {
    title: "Agents draft, people check",
    text: "The Social agent turns your voice note into posts, threads, carousels and reel scripts. The Leads agent finds buyers and verifies them. A person on our team reviews the work before you see it.",
  },
  {
    title: "You approve",
    text: "Say yes, ask for a change or drop it. Nothing is posted or sent without your approval.",
  },
  {
    title: "We publish, reply and report",
    text: "Approved work goes out on schedule. We handle replies, put meetings on your calendar with a short brief before each one, and send you a report on what worked.",
  },
];

export const agentWork = [
  "Drafting posts, threads, carousels and reel scripts",
  "Building the content calendar",
  "Drafting comments on posts by people you want to reach",
  "Finding prospects with a “why now” reason",
  "Checking role, company and email",
  "Writing 3-step outreach for email and LinkedIn",
  "Preparing a brief before every call",
];

export const peopleWork = [
  { title: "Your voice and your facts", text: "A Social Strategist reads every piece for tone, accuracy and brand risk." },
  { title: "Who to go after", text: "An Outbound Specialist decides the targeting and checks outreach quality." },
  { title: "Real conversations", text: "When a buyer replies, a person handles it and forwards the interested ones to you." },
];

export type Play = { id: string; name: string; goal: string; audience: string; channels: string; work: string[]; you: string };

export const plays: Play[] = [
  {
    id: "launch",
    name: "Launch a product",
    goal: "Get your launch in front of people who could buy it, then follow up with the ones who react.",
    audience: "Founders and buyers already talking about the problem you solve.",
    channels: "X, LinkedIn and Instagram first. Email and LinkedIn for follow-up.",
    work: ["A thread and LinkedIn post that tell the story", "A reel from a script we write and edit", "Outreach that references the post they saw"],
    you: "Record the reel, approve the posts.",
  },
  {
    id: "voice",
    name: "Build a founder brand",
    goal: "Turn what you already know into a steady presence, without writing every post yourself.",
    audience: "Founders, investors and customers you want to be known by.",
    channels: "X, LinkedIn and Instagram.",
    work: ["Posts, threads and carousels from your weekly voice note", "A weekly list of people to comment on, with drafts", "A monthly report on reach, followers and inbound DMs"],
    you: "Send one 5-minute voice note a week.",
  },
  {
    id: "outbound",
    name: "Hand over founder-led sales",
    goal: "Keep the pipeline moving while you go back to building.",
    audience: "Decision-makers who match your buyer and have a reason to act now.",
    channels: "Email from warmed-up domains, and LinkedIn.",
    work: ["Verified leads, each with a “why now” reason", "3-step personalised outreach", "Replies handled and meetings booked"],
    you: "Join the calls we book.",
  },
  {
    id: "warm",
    name: "Turn followers into meetings",
    goal: "Find the buyers among the people who already engage with you.",
    audience: "People who like, comment on or reply to your content.",
    channels: "Your own posts and DMs, then email and LinkedIn.",
    work: ["Engaged people checked against your buyer profile", "Matches added to your pipeline as warm leads", "A first message about the post they engaged with"],
    you: "Approve the messages.",
  },
];

/** Matches a starting point to a plan id in data/pricing.ts. */
export const situations = [
  { plan: "social", title: "Nobody knows you yet", text: "You mean to post every week and never get to it. Start with an audience." },
  { plan: "leads", title: "You are the whole sales team", text: "You find, email and chase every lead yourself. Hand over the pipeline." },
  { plan: "growth", title: "You want both working together", text: "Content brings people in, outreach follows up, and one operator runs the lot." },
];
