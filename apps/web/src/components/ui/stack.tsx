"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Cards that stack on top of each other while scrolling (position: sticky, set in the section's CSS).
 * A card taller than the screen must scroll to its end before it sticks, so each child gets its own height as --h.
 */
export function Stack({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        card.style.setProperty("--h", `${card.offsetHeight}px`);
      }
    });
    for (const card of ref.current?.children ?? []) ro.observe(card);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
