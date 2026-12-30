import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HandOver } from "@/components/sections/managed/hand-over";
import { ManagedHero } from "@/components/sections/managed/managed-hero";
import { Plays } from "@/components/sections/managed/plays";
import { ServiceSteps } from "@/components/sections/managed/service-steps";
import { Situations } from "@/components/sections/managed/situations";
import { WhoDoesWhat } from "@/components/sections/managed/who-does-what";

const title = "Managed service | Alyzr";
const description =
  "You brief, AI agents build, our team reviews and you approve. See how Alyzr makes launch videos, ads, claymation and social content, step by step.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/brand/icon.png"] },
};

export default function ManagedServicePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <ManagedHero />
        <ServiceSteps />
        <HandOver />
        <WhoDoesWhat />
        <Plays />
        <Situations />
      </main>
      <SiteFooter />
    </>
  );
}
