"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { SoftGlass } from "@/components/ui/soft-glass";
import { howSteps } from "@/data/make";
import { howItWorksHref } from "@/data/navigation";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ApproveScreen, BriefScreen, MakingScreen } from "./screens";

/** Must match the pinned blocks in how.css: wide screens, then phones and tablets held upright. */
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference), (max-width: 1023.98px) and (min-height: 540px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
const COUNT = howSteps.length;
/** Where in its share of the scroll a screen starts to make room for the next one. */
const LEAVE = 0.72;
const screens = [BriefScreen, MakingScreen, ApproveScreen];

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * How it works, in three steps. The section pins: scrolling fills each glass screen, then slides in the next one.
 * JS sets --at, the position between the screens, and --go, how far the whole scroll has come (0 to 3); how.css does the rest.
 * Where it does not pin, the steps are buttons and every screen shows its finished state.
 */
export function How() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pinned = useMediaQuery(PIN_QUERY);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin || pinned) return;
    pin.style.setProperty("--at", String(active));
    pin.style.setProperty("--go", String(COUNT));
  }, [active, pinned]);

  useEffect(() => {
    const track = trackRef.current, pin = pinRef.current;
    if (!track || !pin || !pinned) return;
    let shown = -1, raf = 0, last = 0;
    const goal = () => {
      // Not innerHeight: on phones that changes while the browser's own bars slide away.
      const r = track.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - pin.getBoundingClientRect().height), 0, 1) * COUNT;
    };
    const tick = (now: number) => {
      const to = goal(), dt = clamp(now - last, 0, 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.002 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 95));
      const i = Math.min(COUNT - 1, Math.floor(shown)), k = i === COUNT - 1 ? 0 : clamp((shown - i - LEAVE) / (1 - LEAVE), 0, 1);
      const at = i + k * k * (3 - 2 * k);
      pin.style.setProperty("--go", shown.toFixed(4));
      pin.style.setProperty("--at", at.toFixed(4));
      setActive(Math.round(at));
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
      return;
    }
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + 0.45) / COUNT) * (r.height - pin.getBoundingClientRect().height) });
  };

  return (
    <section className="how" id="how" aria-labelledby="how-h">
      <div className="how__track" ref={trackRef} style={{ "--count": COUNT } as CSSProperties}>
        <div className="how__pin" ref={pinRef}>
          <div className="wrap how__grid">
            <div className="how__copy">
              <h2 id="how-h" className="big-h">
                How it works
              </h2>
              <ol className="how__steps">
                {howSteps.map((step, i) => (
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
              <Link className="btn btn--secondary how__more" href={howItWorksHref}>
                See every step
                <ArrowIcon />
              </Link>
            </div>
            {/* The screens show an example of what the steps say. */}
            <SoftGlass className="how__stage" aria-hidden="true">
              {screens.map((Screen, i) => (
                <div key={i} className={`how__slide${i === active ? " is-active" : ""}`} style={{ "--i": i } as CSSProperties}>
                  <Screen />
                </div>
              ))}
            </SoftGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
