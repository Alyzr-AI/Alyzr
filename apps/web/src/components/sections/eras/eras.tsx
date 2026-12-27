"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ClayFilm } from "@/components/clay/clay-film";
import { eras } from "@/data/eras";

/** Must match the pinned block in eras.css. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
const LAST = eras.length - 1;
/** Extra scroll, in eras, while the first and the last one rest. */
const REST = 0.35;
const TICKS = 80;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Ads from the 1980s to 2027. On desktop the section pins and scrolling moves a marker along a ruler of years.
 * JS sets --at, the position in the list (0 for the first); eras.css places the marker and the pictures from it.
 * On phones, and with reduced motion, it is a plain row to swipe through.
 */
export function Eras() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pin = matchMedia(PIN_QUERY);
    let shown = -1, raf = 0, last = 0;

    const goal = () => {
      const r = track.getBoundingClientRect();
      const progress = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
      const q = clamp(progress * (LAST + REST * 2) - REST, 0, LAST);
      // Each era rests for a third of its share of the scroll, with a soft start and stop in between.
      const i = Math.floor(q), k = clamp((q - i - 0.17) / 0.66, 0, 1);
      return i + k * k * (3 - 2 * k);
    };
    const tick = (now: number) => {
      const to = goal(), dt = clamp(now - last, 0, 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.001 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 90));
      track.style.setProperty("--at", shown.toFixed(4));
      setActive(Math.round(shown));
      raf = shown === to ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      if (raf || !pin.matches) return;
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
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + REST) / (LAST + REST * 2)) * (r.height - innerHeight) });
  };

  return (
    <section className="eras" id="eras" aria-labelledby="eras-h" data-era={eras[active].id}>
      <div className="eras__track" ref={trackRef}>
        <div className="eras__pin">
          <div className="wrap eras__frame">
            <h2 id="eras-h">
              Ads have changed a lot. <span>People haven&apos;t.</span>
            </h2>

            <div className="eras__ruler" role="group" aria-label="Go to a decade">
              <div className="eras__labels">
                {eras.map((e, i) => (
                  <button key={e.id} type="button" aria-current={i === active || undefined} onClick={() => goTo(i)}>
                    {e.label}
                  </button>
                ))}
              </div>
              <div className="eras__ticks" aria-hidden="true">
                {Array.from({ length: TICKS + 1 }, (_, i) => (
                  <i key={i} style={{ "--k": (i / TICKS).toFixed(4) } as CSSProperties} />
                ))}
                <b />
              </div>
            </div>

            <ol className="eras__list">
              {eras.map((e, i) => (
                <li key={e.id} className={`eras__item eras__item--${e.id}${i === active ? " is-active" : ""}`} style={{ "--i": i } as CSSProperties}>
                  <div className="eras__copy">
                    <p className="eras__year">{e.label}</p>
                    <h3>{e.title}</h3>
                    <p className="eras__text">{e.text}</p>
                    <p className="eras__worked">
                      <span>{e.id === "2027" ? "What will work" : e.id === "2026" ? "What works" : "What worked"}</span>
                      {e.worked}
                    </p>
                  </div>
                  <div className="eras__art">
                    {e.film ? (
                      <>
                        <ClayFilm name={e.film} />
                        <span className="sr-only">{e.alt}</span>
                      </>
                    ) : (
                      <Image src={`/assets/clay/era-${e.id}.webp`} alt={e.alt} width={960} height={1200} sizes="(max-width: 1023px) 80vw, 520px" />
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="eras__note">Every ad here is made by Alyzr, in the style of its time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
