import type { CSSProperties } from "react";
import { Stack } from "@/components/ui/stack";
import { ClayFilm } from "@/components/clay/clay-film";
import { makeItems } from "@/data/make";

/** What we make: tall coloured panels that stack on top of each other while scrolling, each with its own film. */
export function Make() {
  return (
    <section className="section make" id="make" aria-labelledby="make-h">
      <div className="wrap">
        <h2 id="make-h" className="big-h">
          What we make
        </h2>
        <Stack className="make__stack">
          {makeItems.map((item, i) => (
            <article key={item.film} className={`make__panel make__panel--${item.tone}`} style={{ "--i": i } as CSSProperties}>
              <div className="make__copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <ClayFilm name={item.film} />
            </article>
          ))}
        </Stack>
      </div>
    </section>
  );
}
