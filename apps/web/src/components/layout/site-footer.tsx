import { LogoMark, Wordmark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { footerColumns, growthCallUrl, homeHref } from "@/data/navigation";
import { AdCorridor } from "./footer/ad-corridor";
import { NameLights } from "./footer/name-lights";

/** Closing call to action in a corridor of ads (the #book target), then the footer: links and the name in front of a wall of lights. */
export function SiteFooter() {
  return (
    <footer className="closing" id="book" aria-labelledby="close-h">
      <AdCorridor>
        <div className="corridor__copy">
          <h2 id="close-h" className="big-h">
            <span>Don&apos;t Become</span> <span>an AI Expert.</span> <span>Get AI Results.</span>
          </h2>
          <p>Book a 30-minute call and tell us what you want to make.</p>
          <a className="btn btn--primary btn--xl" href={growthCallUrl}>
            Start a project
            <ArrowIcon />
          </a>
        </div>
      </AdCorridor>
      <div className="foot">
        <div className="wrap">
          <div className="foot__top">
            <div className="foot__brand">
              <a className="nav__logo" href={homeHref} aria-label="Alyzr home">
                <LogoMark />
                <Wordmark />
              </a>
              <p>A specialized team of AI agents building your brand.</p>
            </div>
            {footerColumns.map((col) => (
              <nav key={col.title} className="foot__col" aria-label={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <NameLights />
        <div className="wrap">
          <p className="foot__copy">
            <span>© 2026 Alyzr</span>
            <span>AI-native media agency</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
