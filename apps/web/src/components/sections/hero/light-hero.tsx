import { LogoMark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl, ourWorkHref } from "@/data/navigation";
import { TwoLights } from "./two-lights";

/** First screen: one headline in open space, above two waves of light that run into the page. */
export function LightHero() {
  return (
    <section className="hero-light" aria-labelledby="hero-h">
      <TwoLights />
      <div className="wrap hero-light__copy">
        <p className="hero-light__badge e1">
          <LogoMark />
          AI-native media generation company
        </p>
        <h1 id="hero-h" className="e2">
          A specialized team of <span className="nowrap">AI agents</span> building your brand.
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
      <a className="hero-light__down e4" href="#how">
        See how
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <path d="m3 5 4 4 4-4" />
        </svg>
      </a>
    </section>
  );
}
