"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { frameAt, moves, TICK } from "./poses";

/** The clay character. It idles and looks towards the pointer; pressing it makes it hop. */
export function Mascot({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const queue = useRef<number[]>([]);
  const reduced = useReducedMotion();

  const show = useCallback((frame: number) => {
    if (ref.current) ref.current.style.backgroundPosition = frameAt(frame);
  }, []);

  // Start with a wave.
  useEffect(() => {
    queue.current = [...moves.idle, ...moves.wave];
  }, []);

  useEffect(() => {
    if (reduced) {
      show(0);
      return;
    }
    let pointerX: number | null = null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointerX = e.clientX;
    };
    addEventListener("pointermove", onMove, { passive: true });

    const timer = setInterval(() => {
      // While paused, only finish a hop the visitor asked for.
      if (!queue.current.length) {
        if (!playing) return;
        const roll = Math.random();
        const box = ref.current?.getBoundingClientRect();
        const side = pointerX === null || !box ? 0 : pointerX - (box.left + box.width / 2);
        pointerX = null;
        if (box && Math.abs(side) > box.width * 0.6) queue.current.push(...(side < 0 ? moves.lookLeft : moves.lookRight));
        else if (roll < 0.35) queue.current.push(...moves.blink);
        else if (roll < 0.43) queue.current.push(...moves.wave);
        queue.current.push(...moves.idle);
      }
      show(queue.current.shift() ?? 0);
    }, TICK);

    return () => {
      clearInterval(timer);
      removeEventListener("pointermove", onMove);
    };
  }, [playing, reduced, show]);

  const hop = () => {
    // Without motion, answer with a still wave instead of a jump.
    if (reduced) show(6);
    else queue.current = [...moves.hop];
  };

  return (
    <div ref={ref} className="clay__mascot">
      <button className="clay__poke" type="button" aria-label="Make the clay character jump" onClick={hop} />
    </div>
  );
}
