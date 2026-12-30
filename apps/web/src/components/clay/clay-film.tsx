"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@alyzr/ui/lib/utils";
import { useFilm } from "@/hooks/use-film";
import { useReducedMotion } from "@/hooks/use-media-query";

/** Short films shot by tools/clay (LOOPS in shots.js), without sound. */
export type ClayFilmName =
  | "launch" | "funding" | "product" | "ugc" | "ads" | "clips" | "explainer" | "motion" | "clay" | "town"
  | "content" | "claymation" | "world" | "social"
  | "talk" | "step-1" | "step-2" | "step-3" | "review";

/**
 * A claymation film that loops while it is on screen. Decorative: the text next to it says the same thing.
 * It loads shortly before it is needed. With reduced motion it is a still picture.
 * `playing` overrules that.
 * Pass `ready` to load it while it still waits out of sight inside a frame.
 */
export function ClayFilm({ name, className, playing, ready }: { name: ClayFilmName; className?: string; playing?: boolean; ready?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [close, setClose] = useState(false);
  const near = close || !!ready;
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const wanted = playing ?? !reduced;
  useFilm(videoRef, near && inView && wanted);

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
    </div>
  );
}
