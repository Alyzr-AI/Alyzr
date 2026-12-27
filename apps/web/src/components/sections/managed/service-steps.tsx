"use client";

import { useEffect, useRef, useState } from "react";
import { ClayFilm } from "@/components/clay/clay-film";
import { serviceSteps } from "@/data/managed-service";

/** The five steps from first call to approval. On wide screens one clay scene stays beside them and changes with the step in the middle. */
export function ServiceSteps() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="ms-sec" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <h2 id="how-h" className="big-h">
          From first call to first post
        </h2>
        <div className="ms-how">
          <div className={`ms-how__stage ms-how__stage--${active}`}>
            <ClayFilm key={serviceSteps[active].film} name={serviceSteps[active].film} />
          </div>
          <ol className="ms-how__list" ref={listRef}>
            {serviceSteps.map((s, i) => (
              <li key={s.title} className={i === active ? "is-active" : undefined}>
                <ClayFilm name={s.film} />
                <span className="ms-how__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
