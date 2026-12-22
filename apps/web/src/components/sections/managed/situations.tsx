import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { situations } from "@/data/managed-service";
import { formatUsd, plans } from "@/data/pricing";

/** Three starting points, each matched to the plan that fits. Prices come from the pricing data. */
export function Situations() {
  return (
    <section className="ms-sec ms-sec--alt" aria-labelledby="fit-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="fit-h">Which one sounds like you?</h2>
        </div>
        <ul className="ms-fit">
          {situations.map((s) => {
            const plan = plans.find((p) => p.id === s.plan)!;
            return (
              <li key={s.plan}>
                <Link className="panel ms-fit__card" href="/#pricing">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="ms-fit__plan">
                    <span>
                      <b>{plan.name}</b> {formatUsd(plan.price)}/month
                    </span>
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
