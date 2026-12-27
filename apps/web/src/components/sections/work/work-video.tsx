"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "@/data/work";

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d={playing ? "M3.5 2v8M8.5 2v8" : "M3.5 2 10 6 3.5 10Z"} fill={playing ? "none" : "currentColor"} />
    </svg>
  );
}

/**
 * A muted video that plays while the mouse is over it, or after a tap.
 * With `auto` it also plays by itself while on screen, unless the visitor prefers reduced motion. `wide` is 16:9, otherwise 9:16.
 */
export function WorkVideo({ item, auto = false, wide = auto }: { item: WorkItem; auto?: boolean; wide?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set once the visitor pauses the film, so scrolling back does not restart it.
  const stopped = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (auto && !stopped.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) video.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [auto]);

  const play = () => ref.current?.play().catch(() => {});
  const toggle = () => {
    stopped.current = playing;
    if (playing) ref.current?.pause();
    else play();
  };

  return (
    <figure className={`work-video${wide ? " work-video--film" : ""}${playing ? " is-playing" : ""}`}>
      <button
        type="button"
        className="work-video__btn"
        aria-label={`${playing ? "Pause" : "Play"}: ${item.title}`}
        onPointerEnter={(e) => {
          if (auto || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          play();
        }}
        onPointerLeave={(e) => {
          if (!auto && e.pointerType === "mouse") ref.current?.pause();
        }}
        onClick={toggle}
      >
        <video
          ref={ref}
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          preload={auto ? "metadata" : "none"}
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <span className="work-video__icon">
          <PlayIcon playing={playing} />
        </span>
      </button>
      <figcaption>
        <b>{item.title}</b>
        <span>{item.kind}</span>
      </figcaption>
    </figure>
  );
}
