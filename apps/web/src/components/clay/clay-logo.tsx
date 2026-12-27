"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { frameAt, TICK } from "./poses";

const FRAMES = 12;

/** The Alyzr logo in clay. Its pieces hop one after another when the page opens and when the mouse reaches it. */
export function ClayLogo() {
  const ref = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const reduced = useReducedMotion();

  const hop = useCallback(() => {
    if (reduced || timer.current) return;
    let frame = 0;
    timer.current = setInterval(() => {
      frame = (frame + 1) % FRAMES;
      if (ref.current) ref.current.style.backgroundPosition = frameAt(frame);
      if (frame) return;
      clearInterval(timer.current);
      timer.current = undefined;
    }, TICK);
  }, [reduced]);

  useEffect(() => {
    const start = setTimeout(hop, 900);
    return () => {
      clearTimeout(start);
      clearInterval(timer.current);
      timer.current = undefined;
    };
  }, [hop]);

  return <span ref={ref} className="clay-logo" aria-hidden="true" onPointerEnter={hop} />;
}
