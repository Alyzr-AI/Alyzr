"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Follows the scroll through a tall `track` whose `pin` sticks to the window. `onMove` gets how far it has come, from 0 to 1,
 * eased a little so that a mouse wheel feels smooth. Does nothing while `on` is false.
 */
export function useScrollThrough(track: RefObject<HTMLElement | null>, pin: RefObject<HTMLElement | null>, on: boolean, onMove: (progress: number) => void) {
  const move = useRef(onMove);
  useEffect(() => {
    move.current = onMove;
  });

  useEffect(() => {
    const outer = track.current, inner = pin.current;
    if (!outer || !inner || !on) return;
    let shown = -1, raf = 0, last = 0;
    const goal = () => {
      // Not innerHeight: on phones that changes while the browser's own bars slide away.
      const r = outer.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - inner.getBoundingClientRect().height)));
    };
    const tick = (now: number) => {
      const to = goal(), dt = Math.min(Math.max(now - last, 0), 100);
      last = now;
      shown = shown < 0 || Math.abs(to - shown) < 0.0006 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 95));
      move.current(shown);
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
  }, [track, pin, on]);
}
