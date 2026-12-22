import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { WeekBoard } from "./week-board";

export function ManagedHero() {
  return (
    <section className="ms-hero" aria-labelledby="ms-h">
      <div className="wrap">
        <h1 id="ms-h">
          We run your growth. <span className="muted">You say yes.</span>
        </h1>
        <p className="ms-hero__sub">
          AI agents write your content and find your buyers. Our team checks the work and handles the replies. It takes
          you about 30 to 45 minutes a week.
        </p>
        <div className="btn-row ms-hero__btns">
          <a className="btn btn--primary" href={growthCallUrl}>
            Book a growth call
            <ArrowIcon />
          </a>
          <a className="btn btn--secondary" href="#how">
            See how it works
          </a>
        </div>
        <WeekBoard />
      </div>
    </section>
  );
}
