/*
  The four agents, in the order they work: the menu, the managed service page and the agents page all read this list.
  Everything here comes from the plans in data/pricing.ts and the steps in data/managed-service.ts; change it there first.
*/
import { agentsHref } from "./navigation";

export type CrewId = "director" | "strategy" | "video" | "social";

export type CrewMember = {
  id: CrewId;
  /** The section on the agents page. */
  slug: string;
  name: string;
  /** Three or four words, for cards and the menu. */
  job: string;
  /** The character in its work clothes, drawn by tools/clay (AGENTS in render.html). */
  sheet: string;
  lead: string;
  does: string[];
  needs: string;
  makes: string;
  check: string;
};

export const crew: CrewMember[] = [
  {
    id: "director",
    slug: "growth-director",
    name: "Growth Director",
    job: "Plans the month",
    sheet: "/assets/clay/agent-director.webp",
    lead: "Turns your brief into a plan, and keeps the other three agents on it.",
    does: ["Reads your brief and what you are launching", "Decides which videos and posts to make this month", "Puts everything in order, week by week", "Checks the work against the plan"],
    needs: "A short brief, in plain words",
    makes: "A plan for the month",
    check: "A person on our team checks it",
  },
  {
    id: "strategy",
    slug: "strategy-agent",
    name: "Strategy Agent",
    job: "Writes hooks and scripts",
    sheet: "/assets/clay/agent-strategy.webp",
    lead: "Finds the angle, then writes every word before anything gets made.",
    does: ["Writes the hook, the first line that makes people stop", "Writes the script for each video", "Draws the storyboard, shot by shot", "Researches trends and competitors, on Growth and Scale"],
    needs: "The plan for the month",
    makes: "Hooks, scripts and storyboards",
    check: "A person on our team reads every script",
  },
  {
    id: "video",
    slug: "video-agent",
    name: "Video Agent",
    job: "Makes the videos",
    sheet: "/assets/clay/agent-video.webp",
    lead: "Takes the storyboard and turns it into a finished video.",
    does: ["Makes launch videos, ads, UGC and product showcases", "Animates claymation and your brand mascot", "Builds motion reels, explainers and clips", "Edits your founder recording, and makes your revisions"],
    needs: "A script and a storyboard",
    makes: "Finished videos, ready to post",
    check: "We watch every cut before you do",
  },
  {
    id: "social",
    slug: "social-agent",
    name: "Social Agent",
    job: "Writes and schedules posts",
    sheet: "/assets/clay/agent-social.webp",
    lead: "Writes the posts and puts them on the calendar once you say yes.",
    does: ["Writes a post for each platform", "Schedules on Instagram, YouTube, LinkedIn and X", "Keeps you visible between launches", "Waits for your approval, every time"],
    needs: "Finished videos and your yes",
    makes: "Posts that go out on schedule",
    check: "Nothing goes out without your approval",
  },
];

export const crewHref = (member: CrewMember) => `${agentsHref}#${member.slug}`;
