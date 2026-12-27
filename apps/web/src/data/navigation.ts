export const homeHref = "/#top";
export const managedServiceHref = "/managed-service";
/** The four agents, one section each. */
export const agentsHref = "/agents";
/** The five steps on the managed service page. */
export const howItWorksHref = `${managedServiceHref}#how`;

/** The video showcase on the home page. */
export const ourWorkHref = "#work";

/** Header links, in order. Section links start with "/" so they also work from other pages. The agents link opens a menu. */
export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#make", label: "What we make" },
  { href: agentsHref, label: "Agents" },
  { href: managedServiceHref, label: "Managed service" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
] as const;

/** The closing section, for the pricing plans. */
export const bookCallHref = "#book";

/** Calendly page behind every "Start a project" button. No month in the URL, so it opens on the current one. */
export const growthCallUrl = "https://calendly.com/d/dwg6-kq4-kzx/growth-call-with-aditya-and-samreen";

/** Footer columns, in order. */
export const footerColumns = [
  {
    title: "Studio",
    links: [
      { href: "/#work", label: "Our work" },
      { href: "/#types", label: "Video types" },
      { href: "/#make", label: "What we make" },
      { href: "/#mascot", label: "Mascot world" },
      { href: "/#founders", label: "Founders" },
      { href: agentsHref, label: "Agents" },
      { href: managedServiceHref, label: "Managed service" },
    ],
  },
  {
    title: "Start",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
      { href: growthCallUrl, label: "Start a project" },
    ],
  },
] as const;
