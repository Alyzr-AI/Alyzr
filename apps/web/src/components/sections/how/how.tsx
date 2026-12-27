import Link from "next/link";
import { ClayFilm } from "@/components/clay/clay-film";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { howSteps } from "@/data/make";
import { howItWorksHref } from "@/data/navigation";

/** How it works, in three short steps. */
export function How() {
  return (
    <section className="section how" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <h2 id="how-h" className="big-h">
          How it works
        </h2>
        <ol className="how__steps">
          {howSteps.map((step, i) => (
            <li key={step.film}>
              <ClayFilm name={step.film} />
              <h3>
                <span>{i + 1}</span>
                {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="how__more">
          <Link className="btn btn--secondary" href={howItWorksHref}>
            See every step
            <ArrowIcon />
          </Link>
        </p>
      </div>
    </section>
  );
}
