"use client";

import { useEffect, useRef, useState } from "react";
import { workFilm } from "@/data/work";
import { useFilm } from "@/hooks/use-film";
import { useReducedMotion } from "@/hooks/use-media-query";

/**
 * The studio film. Browsers only let films start by themselves without sound, so it plays silently while on screen,
 * and "Play with sound" starts it from the beginning with its voice. It never makes a sound that was not asked for.
 */
export function StudioFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [sound, setSound] = useState(false);
  /** What the visitor chose; until then their motion setting decides. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const wanted = choice ?? !reduced;
  const refused = useFilm(ref, inView && wanted, sound);
  const playing = wanted && !refused;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    const on = !sound;
    video.muted = !on;
    if (on) {
      video.currentTime = 0;
      // Has to start right here, inside the press, or phones keep it silent.
      video.play().catch(() => {});
      setChoice(true);
    }
    setSound(on);
  };

  return (
    <figure className="studio-film">
      <div className="studio-film__frame">
        <video ref={ref} src={workFilm.src} poster={workFilm.poster} muted loop playsInline preload="metadata" disablePictureInPicture tabIndex={-1} aria-label={workFilm.title} />
        <button
          type="button"
          className="studio-film__play"
          aria-label={playing ? "Pause the film" : "Play the film"}
          onClick={() => (refused ? ref.current?.play().catch(() => {}) : setChoice(!wanted))}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={playing ? "M3.5 2v8M8.5 2v8" : "M3.5 2 10 6 3.5 10Z"} fill={playing ? "none" : "currentColor"} />
          </svg>
        </button>
        <button type="button" className="studio-film__sound" onClick={toggleSound}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" />
            <path d={sound ? "M13 7.5a3.5 3.5 0 0 1 0 5M15.3 5a7 7 0 0 1 0 10" : "m13.2 8 4 4m0-4-4 4"} />
          </svg>
          {sound ? "Sound off" : "Play with sound"}
        </button>
      </div>
      <figcaption>
        <b>{workFilm.title}</b>
        <span>{workFilm.kind}</span>
      </figcaption>
    </figure>
  );
}
