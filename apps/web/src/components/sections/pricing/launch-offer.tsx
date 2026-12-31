import { Fragment } from "react";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { formatUsd, LAUNCH_SPOTS, plans } from "@/data/pricing";

/** The launch offer above the plans: the places left, the lower prices and the call. Gone once every place is taken. */
export function LaunchOffer() {
  if (LAUNCH_SPOTS <= 0) return null;
  const offers = plans.filter((plan) => plan.launchPrice);
  return (
    <div className="glass offer" role="group" aria-labelledby="offer-h">
      <div className="offer__text">
        <div className="offer__head">
          <h3 id="offer-h">Launch offer</h3>
          <span className="tag offer__spots">
            {LAUNCH_SPOTS} {LAUNCH_SPOTS === 1 ? "spot" : "spots"} left
          </span>
        </div>
        <p>
          {offers.map((plan, i) => (
            <Fragment key={plan.id}>
              {i > 0 && ", "}
              {plan.name} <b>{formatUsd(plan.launchPrice!)}</b>/month (normally <s>{formatUsd(plan.price)}</s>)
            </Fragment>
          ))}{" "}
          for your first 3 months.
        </p>
      </div>
      <a className="btn btn--primary" href={growthCallUrl}>
        Claim a spot
        <ArrowIcon />
      </a>
    </div>
  );
}
