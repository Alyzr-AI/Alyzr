import { assurances, planHelp, plans, pricingTerms } from "@/data/pricing";
import { PlanCard } from "./plan-card";

/** Three monthly plans. The clay world in each card grows with the plan. */
export function Pricing() {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-h">
      <div className="wrap">
        <h2 id="pricing-h" className="big-h">
          Pricing
        </h2>
        <ul className="pricing__terms">
          {pricingTerms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="plans">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
        <ul className="pricing__terms pricing__terms--plain" aria-label="What every plan includes">
          {assurances.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="plans__help">
          {planHelp.text} <a href={planHelp.link.href}>{planHelp.link.label}</a>
        </p>
      </div>
    </section>
  );
}
