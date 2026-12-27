import { LogoMark, Wordmark } from "@alyzr/ui/brand";
import { ClayWorld } from "@/components/clay/clay-world";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { footerColumns, growthCallUrl, homeHref } from "@/data/navigation";
import { ClayName } from "./footer/clay-name";

/** Closing call to action in the clay world (the #book target), then the footer: links and the name in clay. */
export function SiteFooter() {
  return (
    <footer className="closing" id="book" aria-labelledby="close-h">
      <div className="close-clay">
        <div className="wrap close-clay__copy">
          <h2 id="close-h" className="big-h">
            Bring the idea. We have the clay.
          </h2>
          <p>Book a 30-minute call and tell us what you want to make.</p>
          <a className="btn btn--primary btn--xl" href={growthCallUrl}>
            Start a project
            <ArrowIcon />
          </a>
        </div>
        <ClayWorld />
      </div>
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
          <p className="foot__copy">© 2026 Alyzr</p>
        </div>
        <div className="foot__stage">
          <ClayName />
        </div>
      </div>
    </footer>
  );
}
