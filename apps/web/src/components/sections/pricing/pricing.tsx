import { assurances, planHelp, plans, pricingTerms } from "@/data/pricing";
import { SoftGlass } from "@/components/ui/soft-glass";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { LaunchOffer } from "./launch-offer";
import { PlanCard } from "./plan-card";

/** Three monthly plans on clear glass, then one wide pane with what they share and the call for people who are not sure. */
export function Pricing() {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-h">
      <SoftGlass className="wrap">
        <h2 id="pricing-h" className="big-h">
          Pricing
        </h2>
        <ul className="pricing__terms">
          {pricingTerms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <LaunchOffer />
        <div className="plans">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
        <div className="glass every-plan">
          <ul aria-label="What every plan includes">
            {assurances.map((t) => (
              <li key={t}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.4 8.6 6.5 11.6 12.8 4.8" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <div className="every-plan__help">
            <p>{planHelp.text}</p>
            <a className="plan__btn" href={planHelp.link.href}>
              {planHelp.link.label}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </SoftGlass>
    </section>
  );
}
