import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Faq } from "@/components/sections/faq/faq";
import { Eras } from "@/components/sections/eras/eras";
import { Founders } from "@/components/sections/founders/founders";
import { ClayHero } from "@/components/sections/hero/clay-hero";
import { How } from "@/components/sections/how/how";
import { Make } from "@/components/sections/make/make";
import { MascotWorld } from "@/components/sections/mascot-world/mascot-world";
import { Pricing } from "@/components/sections/pricing/pricing";
import { VideoTypes } from "@/components/sections/video-types/video-types";
import { Work } from "@/components/sections/work/work";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <ClayHero />
        <Work />
        <Eras />
        <VideoTypes />
        <Make />
        <How />
        <MascotWorld />
        <Founders />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
