import { LogoMark, Wordmark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { footerColumns, growthCallUrl, homeHref } from "@/data/navigation";
import { LiquidHeading } from "./footer/liquid-heading";
import { ProductFan } from "./footer/product-fan";
import { SignalField } from "./footer/signal-field";

/** Closing call to action (the #book target) and the footer: links, then the big wordmark. */
export function SiteFooter() {
  return (
    <footer className="closing" id="book" aria-labelledby="close-h">
      <div className="wrap">
        <div className="close-band">
          <LiquidHeading id="close-h">Content that turns into customers.</LiquidHeading>
          <p className="sub">
            Book a 30-minute call. We will look at your audience and your buyers, and show you how both agents would work for you.
          </p>
          <a className="btn btn--primary btn--xl" href={growthCallUrl}>
            Book a growth call
            <ArrowIcon />
          </a>
          <ProductFan />
        </div>
      </div>
      <div className="foot">
        <div className="wrap">
          <div className="foot__top">
            <div className="foot__brand">
              <a className="nav__logo" href={homeHref} aria-label="Alyzr home">
                <LogoMark />
                <Wordmark />
              </a>
              <p>A team of AI agents that build your audience and find your buyers.</p>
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
          <SignalField />
          <div className="wrap">
            <div className="foot__fit">
              <div className="foot__word">
                <Wordmark />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
