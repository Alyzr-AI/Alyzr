import Image from "next/image";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { WeekBoard } from "./week-board";

export function ManagedHero() {
  return (
    <section className="ms-hero" aria-labelledby="ms-h">
      <div className="wrap">
        <h1 id="ms-h">
          <span>You brief.</span> <span>We build.</span> <span className="muted">You say yes.</span>
        </h1>
        <p className="ms-hero__sub">
          Four AI agents plan, script, build and schedule your launch videos, ads, claymation and social content. Our
          team reviews every piece before you see it.
        </p>
        <div className="btn-row ms-hero__btns">
          <a className="btn btn--primary" href={growthCallUrl}>
            Start a project
            <ArrowIcon />
          </a>
          <a className="btn btn--secondary" href="#how">
            See how it works
          </a>
        </div>
      </div>
      <div className="wrap ms-factory">
        <Image
          src="/assets/clay/factory-review.webp"
          alt="A clay workshop: robots turn scripts into videos and posts on a conveyor belt, and at the end of it a person checks each piece and stamps it approved."
          width={1344}
          height={756}
          sizes="(max-width: 1240px) 100vw, 1200px"
          preload
        />
      </div>
      <div className="wrap">
        <WeekBoard />
      </div>
    </section>
  );
}
