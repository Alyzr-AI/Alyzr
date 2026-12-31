import { bookCallHref } from "./navigation";

/*
  Alyzr plans and prices. Edit copy and numbers here; the pricing section renders from this file, and the
  FAQ and managed service page describe the same plans. Keep the exact prices and promise no results.
*/

export type PlanId = "starter" | "growth" | "scale";

/** One tick in a plan. `lead` is set in bold before the text; `tag` is a small label after it. */
export type Feature = { lead?: string; text: string; tag?: string };

export type Plan = {
  id: PlanId;
  name: string;
  /** USD per month, billed monthly. */
  price: number;
  /** USD per month for the first 3 months, while the launch offer has places left. */
  launchPrice?: number;
  description: string;
  features: Feature[];
  /** Set on one plan only: it gets the indigo card. */
  badge?: string;
  cta: { label: string; href: string };
};

/** Places left in the launch offer. Change it here only: at 0 the banner and the labels on the cards disappear. */
export const LAUNCH_SPOTS: number = 5;

export const pricingTerms = ["Monthly billing", "No setup fee", "No long contract"];

/*
  Each list goes point by point: the videos made every month (they add up to the first line), the month 1 videos, then the rest.
  Product showcases, UGC, clips, reels, explainers and funding announcements are choices inside those counts, not extras.
*/
const posting: Feature[] = [
  { text: "Social posts written for you" },
  { text: "Auto-scheduled on Instagram, YouTube, LinkedIn and X" },
];
const launch: Feature = { lead: "1", text: "founder launch or funding announcement video", tag: "Month 1" };
const website: Feature = { lead: "1", text: "website product launch video", tag: "Month 1" };
const research: Feature = { text: "Competitor and trend research, monthly report" };

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 990,
    launchPrice: 490,
    description: "Launch and stay visible",
    features: [
      { lead: "6 short videos", text: "every month" },
      { lead: "2", text: "ad videos: UGC or product showcase" },
      { lead: "2", text: "motion graphics reels" },
      { lead: "1", text: "claymation short" },
      { lead: "1", text: "founder or product clip" },
      launch,
      ...posting,
      { text: "Brand mascot" },
      { lead: "1", text: "revision per video" },
    ],
    cta: { label: "Start with Starter", href: bookCallHref },
  },
  {
    id: "growth",
    name: "Growth",
    price: 1490,
    launchPrice: 790,
    description: "Fresh content and a website video",
    badge: "Most popular",
    features: [
      { lead: "10 short videos", text: "every month" },
      { lead: "4", text: "ad videos: UGC or product showcase" },
      { lead: "2", text: "motion graphics reels" },
      { lead: "2", text: "claymation shorts" },
      { lead: "2", text: "explainers, product videos or podcast clips" },
      launch,
      website,
      ...posting,
      research,
      { text: "Brand mascot and world" },
      { lead: "2", text: "revisions per video" },
    ],
    cta: { label: "Start with Growth", href: bookCallHref },
  },
  {
    id: "scale",
    name: "Scale",
    price: 2490,
    description: "The full launch package",
    features: [
      { lead: "14 short videos", text: "every month" },
      { lead: "6", text: "ad videos: UGC or product showcase" },
      { lead: "3", text: "motion graphics reels" },
      { lead: "2", text: "claymation shorts" },
      { lead: "3", text: "explainers, product videos or podcast clips" },
      launch,
      website,
      { lead: "1", text: "claymation launch film, 45-60 sec", tag: "Month 1" },
      ...posting,
      research,
      { text: "Brand mascot and world" },
      { lead: "2", text: "revisions per video" },
      { text: "Running paid ads", tag: "Coming soon" },
    ],
    cta: { label: "Start with Scale", href: bookCallHref },
  },
];

/** Short points under the plan cards, styled like the terms row in the head. */
export const assurances = [
  "Cancel anytime",
  "Reviewed by our team",
  "You approve everything before it goes out",
  "You keep your accounts",
];

/** The line under the points, linking to the booking section. */
export const planHelp = {
  text: "Not sure which plan fits?",
  link: { label: "Book a free 30-minute call and we will recommend one.", href: bookCallHref },
};

export const pricingFacts = [
  {
    title: "What happens in month 1",
    text: "We learn your product and your brand, plan the month with you, and make your launch video.",
  },
  {
    title: "Who has the final say",
    text: "You do. The accounts stay yours, and nothing is posted without your approval.",
  },
  {
    title: "Why not just hire",
    text: "You would need a strategist, an editor, a motion designer and a social media manager. Here they come as one team.",
  },
];

export const formatUsd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
