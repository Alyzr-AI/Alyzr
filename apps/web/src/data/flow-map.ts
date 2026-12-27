/* Swimlane chart data: how a startup makes content today, and how it runs with Alyzr. */

export type FlowMode = "today" | "alyzr";

/** Lanes under the top bar, in order. Node lane numbers index into this list. */
export const flowLanes = ["Founder", "Production", "Review", "Audience"];

/** What the top lane is called in each mode. */
export const topLaneLabel: Record<FlowMode, string> = { today: "Your tools", alyzr: "Alyzr" };

/** Every stage with Alyzr, shown as one bar across the top lane. [title, detail] */
export const alyzrSegments: [string, string][] = [
  ["Brief", "In plain words"],
  ["Research", "Trends and hooks"],
  ["Storyboard", "Scene by scene"],
  ["Build", "Video and posts"],
  ["Review", "By our team"],
  ["Approve", "Your yes"],
  ["Publish", "On schedule"],
];

/** A step people still do. x is the centre, as a percent of the chart width. */
export type FlowNode = { lane: number; x: number; label: string; segment?: number };

export const flowModes: Record<FlowMode, { steps: number; outcome: string; nodes: FlowNode[] }> = {
  today: {
    steps: 8,
    outcome: "Content when there is time",
    nodes: [
      { lane: 0, x: 6, label: "Guesses what to make" },
      { lane: 1, x: 18.5, label: "Writes a script" },
      { lane: 1, x: 31, label: "Looks for an editor" },
      { lane: 2, x: 43.5, label: "Waits for a first cut" },
      { lane: 1, x: 56, label: "Asks for changes" },
      { lane: 2, x: 68.5, label: "Checks it again" },
      { lane: 3, x: 81, label: "Scrolls past" },
      { lane: 0, x: 94, label: "Starts over" },
    ],
  },
  alyzr: {
    steps: 4,
    outcome: "Fresh content every month",
    nodes: [
      { lane: 0, x: 7.1, label: "You brief", segment: 0 },
      { lane: 2, x: 64.3, label: "Our team reviews", segment: 4 },
      { lane: 0, x: 78.6, label: "You approve", segment: 5 },
      { lane: 3, x: 92.9, label: "Sees your brand", segment: 6 },
    ],
  },
};
