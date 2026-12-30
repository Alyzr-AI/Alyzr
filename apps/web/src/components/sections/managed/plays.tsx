"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { plays } from "@/data/managed-service";

/** Must match the pinned block in managed.css. */
const PIN_QUERY = "(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
const LAST = plays.length - 1;
/** Extra scroll, in plays, while the first and the last card rest. */
const REST = 0.3;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Example plays, one at a time. On desktop the section pins and scrolling slides each card over the one before.
 * JS sets --at, the position in the deck (0 to 3); the CSS places the cards and the pill in the list.
 * On phones and short windows the cards stack with position: sticky, and with reduced motion they are a plain list.
 */
export function Plays() {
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
      // Each card rests for half its share of the scroll and moves for the other half.
      const card = Math.floor(q);
      return card + clamp((q - card - 0.25) / 0.5, 0, 1);
    };
    const tick = (now: number) => {
      const to = goal(), dt = clamp(now - last, 0, 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.001 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 80));
      track.style.setProperty("--at", shown.toFixed(4));
      setActive(Math.round(shown));
      raf = shown === to ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      if (raf || !pin.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    // Stacking: a card taller than the screen scrolls to its end before it sticks, so the CSS needs its height.
    const ro = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        card.style.setProperty("--h", `${card.offsetHeight}px`);
      }
    });
    track.querySelectorAll(".ms-plays__card").forEach((card) => ro.observe(card));

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      ro.disconnect();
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
    <section className="ms-sec ms-plays" aria-labelledby="plays-h">
      <div className="ms-plays__track" ref={trackRef}>
        <div className="ms-plays__pin">
          <div className="wrap">
            <h2 id="plays-h" className="big-h">
              What we can make for you
            </h2>
            <div className="ms-plays__grid">
              <div className="ms-plays__nav" role="group" aria-label="Go to an example">
                {plays.map((p, i) => (
                  <button key={p.id} type="button" aria-current={i === active || undefined} onClick={() => goTo(i)}>
                    {p.name}
                  </button>
                ))}
                <div className="ms-plays__pill" aria-hidden="true">
                  {plays.map((p) => (
                    <span key={p.id}>{p.name}</span>
                  ))}
                </div>
              </div>
              <div className="ms-plays__deck">
                {plays.map((play, i) => (
                  <article key={play.id} className={`ms-plays__card ms-plays__card--${play.id}`} style={{ "--i": i } as CSSProperties}>
                    {/* The same ad out of focus gives the glass its colours. */}
                    <Image className="ms-plays__glow" src={`/assets/${play.pictures[0]}.webp`} alt="" width={864} height={1152} sizes="120px" />
                    <div className="ms-plays__text">
                      <h3>{play.name}</h3>
                      <p className="ms-plays__goal">{play.goal}</p>
                      <dl>
                        <div>
                          <dt>Good for</dt>
                          <dd>{play.goodFor}</dd>
                        </div>
                        <div>
                          <dt>Where it goes</dt>
                          <dd>{play.channels}</dd>
                        </div>
                        <div>
                          <dt>What we make</dt>
                          <dd>
                            <ul>
                              {play.work.map((w) => (
                                <li key={w}>{w}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                        <div className="ms-plays__you">
                          <dt>What you do</dt>
                          <dd>{play.you}</dd>
                        </div>
                      </dl>
                    </div>
                    {/* One ad in front, the others behind it. They spread out as the card arrives. */}
                    <div className="ms-plays__fan" aria-hidden="true">
                      <span className="ms-plays__tag">{play.id === "claymation" ? "Example characters" : "Concept ads, example brands"}</span>
                      {play.pictures.map((src, n) => (
                        <div key={src} className="ms-plays__pic" style={{ "--n": n } as CSSProperties}>
                          <Image src={`/assets/${src}.webp`} alt="" width={864} height={1152} sizes="(max-width: 899px) 60vw, 360px" draggable={false} />
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
