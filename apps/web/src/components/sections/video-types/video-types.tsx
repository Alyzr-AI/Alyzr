"use client";

import { useEffect, useRef, useState } from "react";
import { ClayFilm } from "@/components/clay/clay-film";
import { videoTypes } from "@/data/make";
import { useReducedMotion } from "@/hooks/use-media-query";

/**
 * Every kind of video, as a list that plays through itself: the line under a name fills, then the next one starts.
 * Choosing a name stops the list there. The CSS animation keeps the time, so pausing it pauses everything.
 */
export function VideoTypes() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  /** What the visitor chose; until then their motion setting decides. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const item = videoTypes[active];
  const next = videoTypes[(active + 1) % videoTypes.length];
  const paused = !(choice ?? !reduced);
  const playing = inView && !paused;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Have the next film's picture ready before the list reaches it.
  useEffect(() => {
    if (inView) new Image().src = `/assets/clay/loop-${next.film}.webp`;
  }, [inView, next.film]);

  return (
    <section ref={ref} className={`vtypes${playing ? "" : " is-paused"}`} id="types" aria-labelledby="types-h">
      <div className="wrap vtypes__grid">
        <div>
          <h2 id="types-h">Every kind of video</h2>
          <ul className="vtypes__list">
            {videoTypes.map((t, i) => (
              <li key={t.name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => {
                    setActive(i);
                    setChoice(false);
                  }}
                >
                  {t.name}
                  {i === active && (
                    <i aria-hidden="true">
                      <b onAnimationEnd={() => setActive((active + 1) % videoTypes.length)} />
                    </i>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className={`vtypes__stage vtypes__stage--${item.tone}`}>
          <ClayFilm key={item.name} name={item.film} playing={!paused} />
          <p key={item.text}>{item.text}</p>
          <button type="button" className="vtypes__pause" aria-label={paused ? "Play the list" : "Pause the list"} onClick={() => setChoice(paused)}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
