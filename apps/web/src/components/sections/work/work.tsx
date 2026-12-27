import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl } from "@/data/navigation";
import { workFilm, workItems } from "@/data/work";
import { WorkVideo } from "./work-video";

/** Our work: one wide film, then a row of tall videos ending in a space for the visitor's own. */
export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <h2 id="work-h" className="big-h">
          Our work
        </h2>
        <WorkVideo item={workFilm} auto />
        <ul className="work__row">
          {workItems.map((item) => (
            <li key={item.id}>
              <WorkVideo item={item} />
            </li>
          ))}
          <li>
            <a className="work__next" href={growthCallUrl}>
              <span className="work__next-art" aria-hidden="true" />
              <b>Your video goes here</b>
              <span>
                Start a project <ArrowIcon />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
