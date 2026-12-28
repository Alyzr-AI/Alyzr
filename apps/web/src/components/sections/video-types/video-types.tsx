"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ClayFilm } from "@/components/clay/clay-film";
import { videoTypes } from "@/data/make";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";

/** Must match the pinned blocks in video-types.css: wide screens, then phones and tablets held upright. */
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference), (max-width: 1023.98px) and (min-height: 500px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
const COUNT = videoTypes.length;
/** Where in its share of the scroll a film starts to give way to the next one. */
const LEAVE = 0.5;
/** The next name takes over halfway through that change. */
const SWITCH = (1 + LEAVE) / 2;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Every kind of video. The section pins, and scrolling goes through the names while each film slides over the last one.
 * JS sets --at, the position in the list (0 for the first), and --fill, how far the line under the name has come.
 * On sideways phones the list plays through itself instead; with reduced motion it waits for a choice.
 */
export function VideoTypes() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  /** What the visitor chose; until then their motion setting decides. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const pinned = useMediaQuery(PIN_QUERY);
  const next = videoTypes[(active + 1) % COUNT];
  const paused = !(choice ?? !reduced);
  const playing = inView && !paused;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Any part of it: when it is pinned the section is many screens tall.
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "-25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Have the next film's picture ready before the list reaches it.
  useEffect(() => {
    if (inView) new Image().src = `/assets/clay/loop-${next.film}.webp`;
  }, [inView, next.film]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !pinned) return;
    let shown = -1, raf = 0, last = 0;

    /** Position in the scroll, from 0 to the number of names. */
    const goal = () => {
      // Not innerHeight: on phones that changes while the browser's own bars slide away.
      const r = track.getBoundingClientRect(), screen = pinRef.current?.getBoundingClientRect().height ?? innerHeight;
      return clamp(-r.top / Math.max(1, r.height - screen), 0, 1) * COUNT;
    };
    const tick = (now: number) => {
      const to = goal(), dt = clamp(now - last, 0, 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.002 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 90));
      const i = Math.min(COUNT - 1, Math.floor(shown)), k = i === COUNT - 1 ? 0 : clamp((shown - i - LEAVE) / (1 - LEAVE), 0, 1);
      const at = i + k * k * (3 - 2 * k), current = Math.round(at);
      track.style.setProperty("--at", at.toFixed(4));
      track.style.setProperty("--fill", clamp(shown - current + (current ? 1 - SWITCH : 0), 0, 1).toFixed(4));
      setActive(current);
      raf = shown === to ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pinned]);

  const choose = (i: number) => {
    const track = trackRef.current, pin = pinRef.current;
    if (!pinned || !track || !pin) {
      setActive(i);
      setChoice(false);
      return;
    }
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + 0.25) / COUNT) * (r.height - pin.getBoundingClientRect().height) });
  };

  const what = pinned ? "films" : "list";

  return (
    <section ref={ref} className={`vtypes${playing ? "" : " is-paused"}`} id="types" aria-labelledby="types-h">
      <div className="vtypes__track" ref={trackRef} style={{ "--n": COUNT } as CSSProperties}>
        <div className="vtypes__pin" ref={pinRef}>
          <div className="wrap vtypes__grid">
            <div className="vtypes__names">
              <h2 id="types-h">Every kind of video</h2>
              <div className="vtypes__window">
                <ul className="vtypes__list">
                  {videoTypes.map((t, i) => (
                    <li key={t.name} style={{ "--i": i } as CSSProperties}>
                      <button type="button" aria-pressed={i === active} onClick={() => choose(i)}>
                        {t.name}
                        {i === active && (
                          <i aria-hidden="true">
                            <b onAnimationEnd={() => setActive((active + 1) % COUNT)} />
                          </i>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vtypes__stage">
              {videoTypes.map((t, i) => (
                <div
                  key={t.name}
                  className={`vtypes__slide vtypes__slide--${t.tone}${i === active ? " is-active" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                  aria-hidden={i !== active}
                >
                  {Math.abs(i - active) <= (pinned ? 1 : 0) ? <ClayFilm name={t.film} playing={!paused} ready={inView} /> : <div className="clay-film" />}
                  <p>{t.text}</p>
                </div>
              ))}
              <button type="button" className="vtypes__pause" aria-label={`${paused ? "Play" : "Pause"} the ${what}`} onClick={() => setChoice(paused)}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
