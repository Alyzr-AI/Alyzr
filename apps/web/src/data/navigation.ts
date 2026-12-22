export const homeHref = "/#top";
export const managedServiceHref = "/managed-service";
/** The five steps on the managed service page. */
export const howItWorksHref = `${managedServiceHref}#how`;

/** Header links, in order. Section links start with "/" so they also work from other pages. */
export const navLinks = [
  { href: "/#social", label: "Social" },
  { href: "/#leads", label: "Leads" },
  { href: managedServiceHref, label: "Managed service" },
  { href: "/#start", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
] as const;

/** The closing section, for buttons that lead up to booking (hero and pricing). */
export const bookCallHref = "#book";

/** Calendly page behind every "Book a call" button. No month in the URL, so it opens on the current one. */
export const growthCallUrl = "https://calendly.com/d/dwg6-kq4-kzx/growth-call-with-aditya-and-samreen";

/** Footer columns, in order. */
export const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/#start", label: "How it works" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
      { href: growthCallUrl, label: "Book a call" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: managedServiceHref, label: "Managed service" },
      { href: "/#social", label: "Social agent" },
      { href: "/#leads", label: "Leads agent" },
    ],
  },
] as const;
