import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { ClaySet } from "@/components/clay/clay-set";
import { situations } from "@/data/managed-service";
import { formatUsd, plans } from "@/data/pricing";

/** Three starting points, each matched to the plan that fits. Prices come from the pricing data. */
export function Situations() {
  return (
    <section className="ms-sec ms-sec--alt" aria-labelledby="fit-h">
      <div className="wrap">
        <h2 id="fit-h" className="big-h">
          Which one sounds like you?
        </h2>
        <ul className="ms-fit">
          {situations.map((s) => {
            const plan = plans.find((p) => p.id === s.plan)!;
            return (
              <li key={s.plan}>
                <Link className={`panel ms-fit__card ms-fit__card--${s.plan}`} href="/#pricing">
                  <ClaySet name={`plan-${s.plan}`} hoverRoot=".ms-fit__card" />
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
