"use client";

import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import Image from "next/image";
import { eras, type Era } from "@/data/eras";

/** Must match the pinned blocks in eras.css: wide screens, then phones and tablets held upright. */
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference), (max-width: 1023.98px) and (min-height: 500px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
const LAST = eras.length - 1;
/** Extra scroll, in eras, while the first and the last one rest. */
const REST = 0.35;
const TICKS = 80;

/** Width of an era's ads divided by their height, side by side. */
const ratio = (era?: Era) => (era ? era.ads.reduce((sum, ad) => sum + ad.width / ad.height, 0) : 0.8);

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Ads from the 1980s to now. The section pins and scrolling moves a marker along a ruler of years.
 * JS sets --at, the position in the list (0 for the first); eras.css places the marker and the pictures from it.
 * --r is the shape of an era's ads, --r1 and --r2 those of the one and two before it, so waiting ads stand right next to the current one.
 * On phones a sideways swipe also goes to the next ad. On sideways phones, and with reduced motion, it is a plain row to swipe through.
 */
export function Eras() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pin = matchMedia(PIN_QUERY);
    let shown = -1, raf = 0, last = 0;

    const goal = () => {
      // Not innerHeight: on phones that changes while the browser's own bars slide away.
      const r = track.getBoundingClientRect(), pinned = pinRef.current?.getBoundingClientRect().height ?? innerHeight;
      const progress = clamp(-r.top / Math.max(1, r.height - pinned), 0, 1);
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
    const track = trackRef.current, pin = pinRef.current;
    if (!track || !pin) return;
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + REST) / (LAST + REST * 2)) * (r.height - pin.getBoundingClientRect().height) });
  };

  const onSwipeEnd = (e: TouchEvent<HTMLOListElement>) => {
    const from = touch.current, to = e.changedTouches[0];
    touch.current = null;
    if (!from || !matchMedia(PIN_QUERY).matches) return;
    const dx = to.clientX - from.x, dy = to.clientY - from.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(clamp(active - Math.sign(dx), 0, LAST));
  };

  return (
    <section className="eras" id="eras" aria-labelledby="eras-h" data-era={eras[active].id}>
      <div className="eras__track" ref={trackRef}>
        <div className="eras__pin" ref={pinRef}>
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

            <ol
              className="eras__list"
              onTouchStart={(e) => {
                touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
              }}
              onTouchEnd={onSwipeEnd}
            >
              {eras.map((e, i) => (
                <li key={e.id} className={`eras__item eras__item--${e.id}${i === active ? " is-active" : ""}`} style={{ "--i": i, "--r": ratio(e).toFixed(4), "--r1": ratio(eras[i - 1]).toFixed(4), "--r2": ratio(eras[i - 2]).toFixed(4) } as CSSProperties}>
                  <div className="eras__copy">
                    <p className="eras__year">{e.label}</p>
                    <h3>{e.title}</h3>
                    <p className="eras__text">{e.text}</p>
                    <p className="eras__worked">
                      <span>{e.id === "now" ? "What works" : "What worked"}</span>
                      {e.worked}
                    </p>
                  </div>
                  <div className="eras__art">
                    {e.ads.map((ad) => (
                      <Image key={ad.src} src={ad.src} alt={ad.alt} width={ad.width} height={ad.height} sizes="(max-width: 1023px) 90vw, 660px" />
                    ))}
                  </div>
                  <p className="eras__note">{e.credit}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
