"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { frameAt } from "@/components/clay/poses";
import { weekDays, weekLanes, type WeekItem } from "@/data/managed-service";

/** Timings, in ms: one day, the finished week on hold, the fade before it starts over. */
const DAY = 1500, HOLD = 2600, FADE = 450;
const DAYS = weekDays.length;
/** A little past Friday, so the last ticks finish. */
const END = DAYS + 0.25;

/** The character hops along with the week, then celebrates. */
const HOP = [8, 9, 10, 10, 9, 11], CHEER = [10, 10, 9, 11, 6, 7, 6, 7], POSE_MS = 125;

const dayRange = ({ day, span }: WeekItem) =>
  span === 1 ? weekDays[day - 1] : `${weekDays[day - 1]} to ${weekDays[day + span - 2]}`;

function ItemText({ item }: { item: WeekItem }) {
  return (
    <>
      <small>{dayRange(item)}</small>
      <span>{item.text}</span>
    </>
  );
}

/**
 * An example week in three lanes. A playhead runs from Monday to Friday and each task fills in and gets
 * its tick as the playhead crosses it. JS only sets --t (days elapsed); the CSS works out every bar.
 * Without JS, or with reduced motion, the finished week shows.
 */
export function WeekBoard() {
  const boardRef = useRef<HTMLElement>(null);
  const riderRef = useRef<HTMLElement>(null);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const days = [...board.querySelectorAll<HTMLElement>("[data-day]")];
    const show = (t: number, fade: number) => {
      board.style.setProperty("--t", t.toFixed(4));
      board.style.setProperty("--fade", fade.toFixed(3));
      days.forEach((d, i) => d.classList.toggle("is-now", t < DAYS && Math.floor(t) === i));
    };
    const pose = (frame: number) => {
      if (riderRef.current) riderRef.current.style.backgroundPosition = frameAt(frame);
    };
    if (reduce) {
      pose(6);
      show(END, 1);
      return;
    }

    let raf = 0, last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // A long gap means the tab was in the background: carry on from where it stopped.
      elapsed.current += Math.min(now - last, 100);
      last = now;
      const run = END * DAY;
      if (elapsed.current > run + HOLD + FADE) elapsed.current = 0;
      const raw = Math.min(END, elapsed.current / DAY), day = Math.floor(raw), part = raw - day;
      // Each day eases in and out, so the playhead settles briefly at every day line.
      const t = raw >= DAYS ? raw : day + part * 0.4 + part * part * (3 - 2 * part) * 0.6;
      const moves = raw < DAYS ? HOP : CHEER;
      pose(moves[Math.floor(elapsed.current / POSE_MS) % moves.length]);
      show(t, 1 - Math.max(0, (elapsed.current - run - HOLD) / FADE));
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting || paused) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    io.observe(board);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [paused, reduce]);

  return (
    <figure className="week" ref={boardRef}>
      <div className="week__days" aria-hidden="true">
        {weekDays.map((d) => (
          <span key={d} data-day>
            {d}
          </span>
        ))}
      </div>
      <i className="week__head" aria-hidden="true" />
      <i className="week__rider" ref={riderRef} aria-hidden="true" />
      {weekLanes.map((lane) => (
        <div key={lane.id} className={`week__lane week__lane--${lane.id}`}>
          <h2 className="week__name">
            <i aria-hidden="true" />
            {lane.name}
          </h2>
          <ul>
            {lane.items.map((item) => (
              <li
                key={item.text}
                style={
                  {
                    "--col": `${item.day} / span ${item.span}`,
                    "--row": item.row ?? 1,
                    "--start": item.day - 1,
                    "--span": item.span,
                  } as CSSProperties
                }
              >
                <div className="week__item">
                  <ItemText item={item} />
                </div>
                <div className="week__item week__item--done" aria-hidden="true">
                  <ItemText item={item} />
                </div>
                <svg className="week__tick" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 8.4 6.8 11 12 5.4" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <figcaption>
        Example week on the Growth plan
        {!reduce && (
          <button type="button" onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
