/* Mock data for the hero's product windows. Not a real client or account. */

export const trendGradients = [
  "linear-gradient(160deg,#ffb020,#ff6a3d)",
  "linear-gradient(160deg,#6366f1,#22d3ee)",
  "linear-gradient(160deg,#f472b6,#6366f1)",
  "linear-gradient(160deg,#34d399,#0ea5e9)",
  "linear-gradient(160deg,#ffcf70,#f97316)",
  "linear-gradient(160deg,#818cf8,#312e81)",
];

/** Scenes of the launch video on the storyboard pane. */
export const scenes = [
  { line: "“Your launch gets one first day”", meta: "Scene 1 · Hook", length: "0:04" },
  { line: "Founder to camera: why we built it", meta: "Scene 2 · Story", length: "0:14" },
  { line: "The product, in three clicks", meta: "Scene 3 · Demo", length: "0:18" },
  { line: "Try it today", meta: "Scene 4 · Call to action", length: "0:06" },
];

/** Video captions, shown word by word. Words at index 2 and the last word are highlighted. */
export const reelCaptions = [
  ["Your", "launch", "deserves", "a", "better", "video"],
  ["Meet", "the", "mascot", "of", "your", "brand"],
  ["You", "brief.", "Agents", "build.", "You", "approve."],
];

/** [platform initials, video, platform, slot] */
export const postQueue: [string, string, string, string][] = [
  ["IG", "Claymation short", "Instagram", "Tue 9:00"],
  ["YT", "Launch video", "YouTube", "Wed 17:00"],
  ["LI", "Founder clip", "LinkedIn", "Thu 8:30"],
  ["X", "Motion reel", "X", "Thu 12:00"],
  ["IG", "Ad video", "Instagram", "Fri 9:00"],
  ["YT", "Product explainer", "YouTube", "Fri 17:00"],
];

export const calendarRows = [
  { channel: "Instagram", events: [{ label: "Claymation short", tone: "a", cols: "2/4" }, { label: "Ad video", tone: "i", cols: "5/7" }] },
  { channel: "YouTube", events: [{ label: "Launch video", tone: "i", cols: "3/5" }] },
  { channel: "LinkedIn", events: [{ label: "Post", tone: "a", cols: "2/3" }, { label: "Founder clip", tone: "a", cols: "4/6", live: true }] },
  { channel: "X", events: [{ label: "Post", tone: "i", cols: "6/7" }] },
] as const;

export const approvalRows = [
  { id: "LV", title: "Launch video", note: "Founder, 0:42" },
  { id: "CS", title: "Claymation short", note: "Mascot, 0:15", on: true },
  { id: "AD", title: "Ad video", note: "Vertical, 0:20" },
  { id: "MR", title: "Motion reel", note: "Feature drop, 0:18" },
  { id: "EX", title: "Product explainer", note: "Demo, 0:35" },
];

/** "Before" side of the hero landing: the tracker and notes a founder keeps by hand. Mock data. */
export const beforeSheet = {
  file: "video_plan_v3.csv",
  columns: ["Video", "Who", "Due", "Status"],
  rows: [
    ["Launch video", "Freelancer 1", "Mon", "Late"],
    ["Ad video, v4", "Agency", "Tue", "Waiting"],
    ["Mascot", "Nobody yet", "?", "Late"],
    ["Demo clip", "Me", "Wed", "Not started"],
    ["Podcast cut", "Freelancer 2", "Thu", "Waiting"],
    ["Product reel", "Me", "Fri", "Late"],
    ["LinkedIn posts", "Me", "", "?"],
  ],
} as const;

export const beforeNotes = {
  file: "post-ideas.txt",
  lines: [
    { text: "what do we post this week??", done: false },
    { text: "record launch video (tues)", done: true },
    { text: "find an editor", done: false },
    { text: "ask about claymation prices", done: false },
  ],
} as const;
