"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { posters, storyCredit, storyLines } from "@/data/story";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";

/** Must match the pinned block in story.css. */
const PIN_QUERY = "(min-height: 500px) and (prefers-reduced-motion: no-preference)";
const ROWS = 5;
/** Each row is this many times as long as the list, so it also fills very wide screens. Phones show less, see story.css. */
const COPIES = 3;

const rows = Array.from({ length: ROWS }, (_, r) => posters.map((_, i) => posters[(i * 3 + r * 4) % posters.length]));
const words = storyLines.map((line) => line.split(" "));
const WORDS = words.flat().length;

/**
 * A wall of black and white ads whose rows never stop moving, with our promise in front of it.
 * The section pins: the wall starts leaning back, floats up as you scroll, and the words light up one by one.
 * JS only sets --go, how far the scroll has come (0 to 1); story.css does the rest.
 */
export function StoryWall() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinned = useMediaQuery(PIN_QUERY);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = pinRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current, pin = pinRef.current;
    if (!track || !pin) return;
    if (!pinned) {
      pin.style.setProperty("--go", "1");
      return;
    }
    let shown = -1, raf = 0, last = 0;
    const goal = () => {
      // Counts from the moment the wall comes into the window, so it is already moving when it pins.
      const r = track.getBoundingClientRect(), h = pin.getBoundingClientRect().height;
      return Math.min(1, Math.max(0, (h - r.top) / Math.max(1, r.height)));
    };
    const tick = (now: number) => {
      const to = goal(), dt = Math.min(now - last, 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.0006 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 110));
      pin.style.setProperty("--go", shown.toFixed(4));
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

  return (
    <section className="story" id="story" aria-labelledby="story-h">
      <div className="story__track" ref={trackRef}>
        <div className={`story__pin${inView && !paused ? " is-moving" : ""}`} ref={pinRef}>
          <div className="story__wall" aria-hidden="true">
            {rows.map((row, r) => (
              <div key={r} className="story__row" style={{ "--way": r % 2 ? 1 : -1 } as CSSProperties}>
                <div className="story__belt" style={{ "--time": `${74 + r * 9}s` } as CSSProperties}>
                  {Array.from({ length: COPIES }, () => row)
                    .flat()
                    .map((p, i) => (
                      <div key={i} className="story__poster" style={{ aspectRatio: `${p.width}/${p.height}` }}>
                        <Image src={`/assets/wall/${p.id}.webp`} alt="" width={p.width} height={p.height} sizes="320px" draggable={false} />
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <div className="story__card">
            <h2 id="story-h">
              {words.map((line, l) => (
                <span key={l}>
                  {line.map((word, i) => (
                    <i key={i} style={{ "--w": ((l * words[0].length + i) / WORDS).toFixed(3) } as CSSProperties}>
                      {word}{" "}
                    </i>
                  ))}
                </span>
              ))}
            </h2>
            <p>{storyCredit}</p>
          </div>
          {!reduced && (
            <button type="button" className="story__pause" aria-label={paused ? "Play the moving wall" : "Pause the moving wall"} onClick={() => setPaused((v) => !v)}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
