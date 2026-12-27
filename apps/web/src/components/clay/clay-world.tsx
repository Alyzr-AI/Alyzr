"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@alyzr/ui/lib/utils";
import { useReducedMotion } from "@/hooks/use-media-query";
import { Mascot } from "./mascot";

/** A finished clay render or film (3:1) that replaces the built-in world. */
export type ClayArt = { type: "image"; src: string } | { type: "video"; src: string; poster: string };

/** For swapped-in renders. On small screens the scene is wider than the window. Matches .clay in clay-world.css. */
const SIZES = "(max-width: 1150px) 1150px, 100vw";

/**
 * The Alyzr clay world: the logo's two blocks as a small landscape, with a character living in the overlap.
 * To swap in a real render or film, pass `art`, for example:
 *   <ClayWorld art={{ type: "video", src: "/assets/clay/world.mp4", poster: "/assets/clay/world.webp" }} />
 */
export function ClayWorld({ art, className, eager = false }: { art?: ClayArt; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [playing]);

  // Mouse parallax: layers drift apart a few pixels, easing towards the pointer.
  useEffect(() => {
    const el = ref.current;
    if (!el || !playing || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let raf = 0;
    const step = () => {
      now.x += (goal.x - now.x) * 0.06;
      now.y += (goal.y - now.y) * 0.06;
      el.style.setProperty("--px", now.x.toFixed(4));
      el.style.setProperty("--py", now.y.toFixed(4));
      raf = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      goal.x = (e.clientX / innerWidth) * 2 - 1;
      goal.y = (e.clientY / innerHeight) * 2 - 1;
      raf ||= requestAnimationFrame(step);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [playing]);

  const layer = (name: "far" | "blocks" | "near") => (
    <Image
      className={`clay__layer clay__layer--${name}`}
      src={`/assets/clay/${name}.webp`}
      alt=""
      fill
      // Already small; resizing on request would make the world arrive after the character.
      unoptimized
      decoding="sync"
      onLoad={name === "blocks" ? () => setReady(true) : undefined}
      preload={eager && name === "blocks"}
      loading={eager && name !== "blocks" ? "eager" : undefined}
      draggable={false}
    />
  );

  return (
    <div ref={ref} className={cn("clay", !playing && "is-still", ready && "is-ready", className)}>
      <div className="clay__stage">
        {art?.type === "image" && <Image className="clay__art" src={art.src} alt="" fill sizes={SIZES} preload={eager} />}
        {art?.type === "video" && (
          <video ref={videoRef} className="clay__art" src={art.src} poster={art.poster} muted loop playsInline preload="metadata" aria-hidden="true" />
        )}
        {!art && (
          <>
            {layer("far")}
            <span className="clay__cloud clay__cloud--a" />
            <span className="clay__cloud clay__cloud--b" />
            {layer("blocks")}
            <Mascot playing={playing} />
            {layer("near")}
          </>
        )}
      </div>
      {!reduced && (
        <button
          className="clay__pause"
          type="button"
          aria-label={paused ? "Play the clay animation" : "Pause the clay animation"}
          onClick={() => setPaused((p) => !p)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
          </svg>
        </button>
      )}
    </div>
  );
}
