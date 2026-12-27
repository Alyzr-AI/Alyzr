"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Plays a silent video while `run` is true. Phones can refuse to start one by themselves, for example in Low Power Mode:
 * then this returns true, so a play button can show, and the next touch anywhere on the page starts it.
 */
export function useFilm(ref: RefObject<HTMLVideoElement | null>, run: boolean, src?: string) {
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!run) {
      video.pause();
      return;
    }
    let live = true;
    const start = () => {
      // React leaves the attribute out of the page, and phones only start videos they know are silent.
      video.muted = true;
      video.play().then(
        () => live && setRefused(false),
        (e: DOMException) => live && e.name === "NotAllowedError" && setRefused(true),
      );
    };
    const retry = () => video.paused && start();
    start();
    addEventListener("touchend", retry, { passive: true });
    return () => {
      live = false;
      removeEventListener("touchend", retry);
    };
  }, [ref, run, src]);

  return run && refused;
}
