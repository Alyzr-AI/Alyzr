"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { chores } from "@/data/managed-service";
import { growthCallUrl } from "@/data/navigation";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScrollThrough } from "@/hooks/use-scroll-through";

/** Must match the pinned block in hand-over.css. */
const PIN_QUERY = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
const YOURS = chores.filter((c) => c.tone === "you").length;
/** The part of the scroll in which the jobs move over; before and after it the list rests. */
const FROM = 0.1, TO = 0.86;

/** When a job moves over, from 0 to 1. The ones that stay with the customer never do. */
const moves = chores.filter((c) => c.tone !== "you");
const moment = (text: string) => FROM + ((moves.findIndex((c) => c.text === text) + 0.5) / moves.length) * (TO - FROM);

/**
 * What it takes to make content with AI tools, as one long to-do list. While you scroll, one job after the other
 * slides from "You" to the agent or the person who does it at Alyzr, and the number on your list goes down to two.
 */
export function HandOver() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinned = useMediaQuery(PIN_QUERY);
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (!pinned) pinRef.current?.style.setProperty("--go", "1");
  }, [pinned]);

  useScrollThrough(trackRef, pinRef, pinned, (progress) => {
    pinRef.current?.style.setProperty("--go", progress.toFixed(4));
    setDone(moves.filter((c) => progress >= moment(c.text)).length);
  });
  const left = pinned ? chores.length - done : YOURS;

  return (
    <section className="hand" aria-labelledby="hand-h">
      <div className="hand__track" ref={trackRef}>
        <div className="hand__pin" ref={pinRef}>
          <div className="wrap hand__grid">
            <div className="hand__copy">
              <h2 id="hand-h" className="big-h">
                Learning AI is a job. <span>Let it be ours.</span>
              </h2>
              <p>New tools every week, prompts to learn, videos to redo. It is slow, and it gets boring. We handle everything from first call to first post, and build your content and your audience.</p>
              <p className="hand__count">
                <b aria-hidden="true">
                  {/* Both digits roll, like a counter. */}
                  <i key={left}>{left}</i>
                </b>
                <span aria-hidden="true">{left === YOURS ? "things left on your list" : "things on your list"}</span>
                <span className="sr-only">
                  Of {chores.length} jobs, {YOURS} stay with you.
                </span>
              </p>
              <a className="btn btn--primary" href={growthCallUrl}>
                Start a project
                <ArrowIcon />
              </a>
            </div>
            <div className="hand__stage">
              <div className="glass hand__list">
                <div className="hand__head" aria-hidden="true">
                  <span>With AI tools, you</span>
                  <span>With Alyzr</span>
                </div>
                <ul>
                  {chores.map((c) => (
                    <li key={c.text} className={`hand__job hand__job--${c.tone}`} style={{ "--s": c.tone === "you" ? 9 : moment(c.text).toFixed(3) } as CSSProperties}>
                      <span className="hand__text">
                        <span>{c.text}</span>
                      </span>
                      <span className="hand__rail">
                        <span className="hand__knob">
                          <em aria-hidden="true">You</em>
                          <em>
                            {c.tone !== "you" && (
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M3.4 8.6 6.5 11.6 12.8 4.8" />
                              </svg>
                            )}
                            {c.by}
                          </em>
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
