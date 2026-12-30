import { AdLoop } from "./ad-loop";
import { StudioFilm } from "./studio-film";

/** Our work: one wide film with a voice, then an endless row of ads. */
export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <h2 id="work-h" className="big-h">
          Our work
        </h2>
        <StudioFilm />
      </div>
      <AdLoop />
    </section>
  );
}
