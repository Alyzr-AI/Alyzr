import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AgentProfiles } from "@/components/sections/crew/agent-profiles";
import { CrewHero } from "@/components/sections/crew/crew-hero";

const title = "Agents | Alyzr";
const description =
  "Meet the four AI agents behind Alyzr: the Growth Director, the Strategy Agent, the Video Agent and the Social Agent. See what each one does.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/brand/icon.png"] },
};

export default function AgentsPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <CrewHero />
        <AgentProfiles />
      </main>
      <SiteFooter />
    </>
  );
}
