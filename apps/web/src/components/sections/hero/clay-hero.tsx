import { LogoMark } from "@alyzr/ui/brand";
import { ClayWorld } from "@/components/clay/clay-world";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl, ourWorkHref } from "@/data/navigation";

/** First screen: one headline above the clay world. */
export function ClayHero() {
  return (
    <section className="clay-hero" aria-labelledby="hero-h">
      <div className="wrap clay-hero__copy">
        <p className="pill-label clay-hero__badge e1">
          <LogoMark />
          AI-native creative studio
        </p>
        <h1 id="hero-h" className="e2">
          A specialized team of <span className="c-amber">AI agents</span> building your <span className="c-indigo">brand</span>.
        </h1>
        <p className="lead e3">
          Launch videos, ads, claymation, mascots and social content. Made by our agents, finished by our team, posted for you.
        </p>
        <div className="btn-row e4">
          <a className="btn btn--primary" href={growthCallUrl}>
            Start a project
            <ArrowIcon />
          </a>
          <a className="btn btn--secondary" href={ourWorkHref}>
            See our work
          </a>
        </div>
      </div>
      <ClayWorld eager />
    </section>
  );
}
