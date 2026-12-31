import { ArrowIcon } from "@/components/icons/arrow-icon";
import { formatUsd, LAUNCH_SPOTS, type Plan } from "@/data/pricing";

/** One monthly plan: a pane of coloured light with the name and price, the button, then everything included. */
export function PlanCard({ plan }: { plan: Plan }) {
  const featured = Boolean(plan.badge);
  return (
    <article className={`glass plan plan--${plan.id}${featured ? " plan--featured" : ""}`} aria-labelledby={`plan-${plan.id}`}>
      <div className="plan__top">
        <div className="plan__head">
          <h3 id={`plan-${plan.id}`}>{plan.name}</h3>
          {plan.badge && <span className="plan__badge">{plan.badge}</span>}
          <p>{plan.description}</p>
        </div>
        <p className="plan__price">
          <b>{formatUsd(plan.price)}</b>
          <span>per month</span>
        </p>
        {plan.launchPrice && LAUNCH_SPOTS > 0 && <p className="tag plan__offer">Launch offer: {formatUsd(plan.launchPrice)}</p>}
      </div>
      <a className="plan__btn" href={plan.cta.href}>
        {plan.cta.label}
        <ArrowIcon />
      </a>
      <p className="plan__label">What’s included</p>
      <ul className="plan__list">
        {plan.features.map((f) => (
          <li key={f.text} className={f.tag === "Coming soon" ? "is-soon" : undefined}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.4 8.6 6.5 11.6 12.8 4.8" />
            </svg>
            <span>
              {f.lead && <b>{f.lead} </b>}
              {f.text}{" "}
              {f.tag && <i>{f.tag}</i>}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
