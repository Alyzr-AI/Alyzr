import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { StudioLine } from "./studio-line";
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
      <StudioLine />
      <div className="wrap">
        <WeekBoard />
      </div>
    </section>
  );
}
