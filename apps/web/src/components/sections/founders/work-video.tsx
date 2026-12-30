"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "@/data/founders";
import { useMediaQuery } from "@/hooks/use-media-query";

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d={playing ? "M3.5 2v8M8.5 2v8" : "M3.5 2 10 6 3.5 10Z"} fill={playing ? "none" : "currentColor"} />
    </svg>
  );
}

/**
 * A muted video that plays while the mouse is over it, or after a tap.
 * With `auto`, and on every touch screen, it plays by itself while on screen, unless the visitor prefers reduced motion. `wide` is 16:9, otherwise 9:16.
 */
export function WorkVideo({ item, auto = false, wide = auto }: { item: WorkItem; auto?: boolean; wide?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set once the visitor pauses the film, so scrolling back does not restart it.
  const stopped = useRef(false);
  // Same width as the 4:5 frame in small-screens.css.
  const phone = useMediaQuery("(max-width: 639px)");
  const { src, poster } = (phone && item.phone) || item;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const byItself = (auto || matchMedia("(hover: none)").matches) && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    const start = () => {
      if (!byItself || !seen || stopped.current || !video.paused) return;
      video.muted = true;
      video.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        if (seen) start();
        else video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    // Low Power Mode refuses to start videos until the page is touched.
    const onTouch = (e: TouchEvent) => {
      if (!video.parentElement?.contains(e.target as Node)) start();
    };
    addEventListener("touchend", onTouch, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("touchend", onTouch);
    };
  }, [auto, src]);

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
          src={src}
          poster={poster}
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
