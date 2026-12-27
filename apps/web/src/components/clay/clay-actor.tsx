"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@alyzr/ui/lib/utils";
import { useReducedMotion } from "@/hooks/use-media-query";
import { frameAt, moves, TICK } from "./poses";

/**
 * A character that greets when it scrolls into view, waves back at the mouse and hops when pressed. In between it stands still.
 * `label` makes it a button; without one it is only a picture. `wait` delays the greeting, in ticks. `lazy` fetches the pictures shortly before they are needed.
 */
export function ClayActor({ sheet, label, wait = 0, greet = "wave", lazy, className, style }: {
  sheet: string;
  label?: string;
  wait?: number;
  greet?: "wave" | "hop" | "dance";
  lazy?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const act = useRef<(move: readonly number[]) => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !lazy) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.backgroundImage = `url("${sheet}")`;
        near.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    near.observe(el);
    return () => near.disconnect();
  }, [lazy, sheet]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let queue: number[] = [];
    const show = (frame: number) => {
      el.style.backgroundPosition = frameAt(frame);
    };
    const run = (next: readonly number[]) => {
      if (reduced) return show(next === moves.hop ? 10 : 6);
      queue = [...next, 0];
      timer ??= setInterval(() => {
        const frame = queue.shift();
        if (frame !== undefined) return show(frame);
        clearInterval(timer);
        timer = undefined;
      }, TICK);
    };
    act.current = run;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduced) run([...Array<number>(wait).fill(0), ...moves[greet], ...moves.idle, ...moves.blink]);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [reduced, wait, greet]);

  return (
    <div
      ref={ref}
      className={cn("clay-actor", className)}
      style={{ ...(!lazy && { backgroundImage: `url("${sheet}")` }), ...style }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !reduced) act.current(moves.wave);
      }}
    >
      {label && <button type="button" className="clay__poke" aria-label={label} onClick={() => act.current(moves.hop)} />}
    </div>
  );
}
