import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { FaqList } from "./faq-list";

export function Faq() {
  return (
    <section className="section faq-sec" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <span className="faq-side__mascot" aria-hidden="true" />
          <p className="faq-side__kicker">FAQ</p>
          <h2 id="faq-h">Good questions</h2>
          <p className="sub">Anything else, ask us on the call.</p>
          <a className="faq-side__cta" href={growthCallUrl}>
            <span>
              <b>Still deciding?</b>
              <small>Book a 30-minute call</small>
            </span>
            <ArrowIcon />
          </a>
        </div>
        <FaqList />
      </div>
    </section>
  );
}
