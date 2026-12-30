"use client";

import type { ComponentPropsWithoutRef, PointerEvent, TouchEvent } from "react";

/** Tells the glass under the pointer where the light falls: --mx and --my, in its own pixels. */
function shine(from: EventTarget, clientX: number, clientY: number) {
  const glass = (from as Element).closest?.<HTMLElement>(".glass");
  if (!glass) return;
  const r = glass.getBoundingClientRect(), scale = glass.offsetWidth / r.width;
  glass.style.setProperty("--mx", `${((clientX - r.left) * scale).toFixed(0)}px`);
  glass.style.setProperty("--my", `${((clientY - r.top) * scale).toFixed(0)}px`);
}

/** Holds panes of glass (`.glass` in glass.css) that catch the light where a mouse or a finger touches them. */
export function SoftGlass(props: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      onPointerMove={(e: PointerEvent) => shine(e.target, e.clientX, e.clientY)}
      onTouchMove={(e: TouchEvent) => shine(e.target, e.touches[0].clientX, e.touches[0].clientY)}
    />
  );
}
