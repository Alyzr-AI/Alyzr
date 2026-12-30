"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SoftGlass } from "@/components/ui/soft-glass";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScrollThrough } from "@/hooks/use-scroll-through";

/** Must match the pinned blocks in how.css: wide screens, then phones and tablets held upright. */
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference), (max-width: 1023.98px) and (min-height: 600px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
/** Where in its share of the scroll a screen starts to make room for the next one. */
const LEAVE = 0.72;

/**
 * Steps on the left, a glass screen for each on the right. The section pins: scrolling fills each screen, then slides in the next one.
 * JS sets --at, the position between the screens, and --go, how far the whole scroll has come (one per step); how.css does the rest.
 * Where it does not pin, the steps are buttons and every screen shows its finished state.
 * `words` is the room for the longest text of a step on narrow screens, in pixels.
 */
export function GlassSteps({ id, title, steps, screens, words = 92, children }: { id: string; title: string; steps: { title: string; text: string }[]; screens: ReactNode[]; words?: number; children?: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pinned = useMediaQuery(PIN_QUERY);
  const count = steps.length;

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin || pinned) return;
    pin.style.setProperty("--at", String(active));
    pin.style.setProperty("--go", String(count));
  }, [active, pinned, count]);

  useScrollThrough(trackRef, pinRef, pinned, (progress) => {
    const go = progress * count, i = Math.min(count - 1, Math.floor(go));
    const k = i === count - 1 ? 0 : Math.max(0, (go - i - LEAVE) / (1 - LEAVE)), at = i + k * k * (3 - 2 * k);
    pinRef.current?.style.setProperty("--go", go.toFixed(4));
    pinRef.current?.style.setProperty("--at", at.toFixed(4));
    setActive(Math.round(at));
  });

  const choose = (i: number) => {
    const track = trackRef.current, pin = pinRef.current;
    if (!pinned || !track || !pin) {
      setActive(i);
      return;
    }
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + 0.45) / count) * (r.height - pin.getBoundingClientRect().height) });
  };

  return (
    <section className="how" id={id} aria-labelledby={`${id}-h`} style={{ "--count": count, "--words": `${words}px` } as CSSProperties}>
      <div className="how__track" ref={trackRef}>
        <div className="how__pin" ref={pinRef}>
          <div className="wrap how__grid">
            <div className="how__copy">
              <h2 id={`${id}-h`} className="big-h">
                {title}
              </h2>
              <ol className="how__steps">
                {steps.map((step, i) => (
                  <li key={step.title} className={i === active ? "is-active" : undefined} style={{ "--i": i } as CSSProperties}>
                    <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => choose(i)}>
                      <span className="how__n">{i + 1}</span>
                      <b>{step.title}</b>
                      <span className="how__text">
                        <span>{step.text}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              {children}
            </div>
            {/* The screens show an example of what the steps say. */}
            <SoftGlass className="how__stage" aria-hidden="true">
              {screens.map((screen, i) => (
                <div key={i} className={`how__slide${i === active ? " is-active" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {screen}
                </div>
              ))}
            </SoftGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
