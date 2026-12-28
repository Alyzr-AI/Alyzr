"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@alyzr/ui/lib/utils";
import { useFilm } from "@/hooks/use-film";
import { useReducedMotion } from "@/hooks/use-media-query";

/** Short films shot by tools/clay (LOOPS in shots.js, and the newest ads in eras.js), without sound. */
export type ClayFilmName =
  | "launch" | "funding" | "product" | "ugc" | "ads" | "clips" | "explainer" | "motion" | "clay" | "town"
  | "content" | "claymation" | "world" | "social"
  | "talk" | "step-1" | "step-2" | "step-3" | "review"
  | "2026" | "2027";

/**
 * A claymation film that loops while it is on screen. Decorative: the text next to it says the same thing.
 * It loads shortly before it is needed. With reduced motion it waits for its play button.
 * Pass `playing` when something else already has a pause button; otherwise the film shows its own.
 * Pass `ready` to load it while it still waits out of sight inside a frame.
 */
export function ClayFilm({ name, className, playing, ready }: { name: ClayFilmName; className?: string; playing?: boolean; ready?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [close, setClose] = useState(false);
  const near = close || !!ready;
  const [inView, setInView] = useState(false);
  /** What the visitor chose with the button; until then their motion setting decides. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useReducedMotion();
  const wanted = playing ?? choice ?? !reduced;
  const refused = useFilm(videoRef, near && inView && wanted);
  const paused = !wanted || refused;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const nearIo = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setClose(true);
        nearIo.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    const viewIo = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    nearIo.observe(el);
    viewIo.observe(el);
    return () => {
      nearIo.disconnect();
      viewIo.disconnect();
    };
  }, []);

  return (
    <div ref={boxRef} className={cn("clay-film", className)}>
      <video
        ref={videoRef}
        src={near ? `/assets/clay/loop-${name}.mp4` : undefined}
        poster={near ? `/assets/clay/loop-${name}.webp` : undefined}
        muted
        loop
        playsInline
        preload={wanted ? "auto" : "none"}
        disablePictureInPicture
        tabIndex={-1}
        aria-hidden="true"
      />
      {playing === undefined && (
        <button type="button" className="clay-film__pause" aria-label={paused ? "Play the film" : "Pause the film"} onClick={() => (refused ? videoRef.current?.play().catch(() => {}) : setChoice(paused))}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
          </svg>
        </button>
      )}
    </div>
  );
}
