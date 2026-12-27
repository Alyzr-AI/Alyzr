"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@alyzr/ui/lib/utils";

/** Each set is one picture sheet, drawn by tools/clay (SETS in render.html). */
const sheets = {
  line: { frames: 12, across: 2 },
  "plan-starter": { frames: 4, across: 2 },
  "plan-growth": { frames: 4, across: 2 },
  "plan-scale": { frames: 4, across: 2 },
} as const;

export type ClaySetName = keyof typeof sheets;

const HOLD = 170;
/** Plays for under five seconds when it scrolls into view, then again whenever the pointer is over it. */
const FRAMES_PER_VISIT = 26;

/**
 * A small clay scene that moves like stop-motion. Decorative: the text next to it says the same thing.
 * It moves again while the mouse is over the closest `hoverRoot`. `eager` skips the lazy loading.
 */
export function ClaySet({ name, className, hoverRoot, eager }: { name: ClaySetName; className?: string; hoverRoot?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { frames, across } = sheets[name];
    const down = frames / across;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let frame = 0;
    let left = 0;
    let hovered = false;

    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const start = () => {
      if (timer || reduce.matches) return;
      timer = setInterval(() => {
        if (left <= 0 && !hovered) return stop();
        left -= 1;
        frame = (frame + 1) % frames;
        el.style.backgroundPosition = `${((frame % across) / (across - 1)) * 100}% ${(Math.floor(frame / across) / (down - 1)) * 100}%`;
      }, HOLD);
    };

    // Fetch the picture shortly before it is needed.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.backgroundImage = `url("/assets/clay/set-${name}.webp")`;
        near.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          left = FRAMES_PER_VISIT;
          start();
        } else {
          hovered = false;
          stop();
        }
      },
      { threshold: 0.35 },
    );
    near.observe(el);
    seen.observe(el);

    const area = (hoverRoot && el.closest<HTMLElement>(hoverRoot)) || el;
    const onEnter = () => {
      hovered = true;
      start();
    };
    const onLeave = () => {
      hovered = false;
    };
    area.addEventListener("pointerenter", onEnter);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      near.disconnect();
      seen.disconnect();
      area.removeEventListener("pointerenter", onEnter);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [name, hoverRoot]);

  const { frames, across } = sheets[name];
  return (
    <div
      ref={ref}
      className={cn("clay-set", className)}
      style={{ "--sheet": `${across * 100}% ${(frames / across) * 100}%`, ...(eager && { backgroundImage: `url("/assets/clay/set-${name}.webp")` }) } as CSSProperties}
      aria-hidden="true"
    />
  );
}
