"use client";

import { useEffect, useRef, useState } from "react";
import { workFilm } from "@/data/work";
import { useFilm } from "@/hooks/use-film";
import { useReducedMotion } from "@/hooks/use-media-query";

/**
 * The studio film. Browsers only let films start by themselves without sound, so it plays silently while on screen.
 * Pressing the film itself starts it from the beginning with its voice, and pressing it again makes it silent.
 */
export function StudioFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [sound, setSound] = useState(false);
  useFilm(ref, inView && (sound || !reduced), sound);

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
    }
    setSound(on);
  };

  return (
    <figure className="studio-film">
      <div className="studio-film__frame">
        <video ref={ref} src={workFilm.src} poster={workFilm.poster} muted loop playsInline preload="metadata" disablePictureInPicture tabIndex={-1} aria-label={workFilm.title} />
        <button type="button" aria-label={sound ? "Turn the sound of the film off" : "Play the film with sound"} onClick={toggleSound} />
      </div>
      <figcaption>
        <b>{workFilm.title}</b>
        <span>{workFilm.kind}</span>
      </figcaption>
    </figure>
  );
}
