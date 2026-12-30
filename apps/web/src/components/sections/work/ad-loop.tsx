"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { workAds } from "@/data/work";
import { useReducedMotion } from "@/hooks/use-media-query";

/** The row is this many times as long as the list, so it always reaches past both edges, also on very wide screens. */
const COPIES = 3;
const GAP = 12;
/** Pixels per second. */
const SPEED = 46;

const cards = Array.from({ length: COPIES }, (_, copy) => workAds.map((ad) => ({ ...ad, copy }))).flat();

/**
 * An endless row of ads along the inside of a wide curve: it fills the screen from edge to edge and keeps moving by itself.
 * It holds still under the mouse, follows a drag or a swipe, and runs a little faster while the page scrolls.
 * With reduced motion it only moves by hand. Without JavaScript it is a plain row.
 */
export function AdLoop() {
  const rowRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  /** What the visitor chose; until then their motion setting decides. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const running = choice ?? !reduced;
  const runningRef = useRef(running);
  /** Distance still to go after a press on an arrow or the end of a drag. */
  const pushRef = useRef(0);
  const wakeRef = useRef<() => void>(undefined);

  useEffect(() => {
    runningRef.current = running;
    wakeRef.current?.();
  }, [running]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const items = [...row.children] as HTMLElement[], films = items.map((el) => el.querySelector("video"));
    let width = 0, radius = 0, total = 0, at = 0, speed = 0, raf = 0, last = 0, inView = false, held = false;
    let centers: number[] = [];
    let drag: { id: number; x: number; from: number; speed: number; time: number } | null = null;
    let lastScroll = scrollY;

    const measure = () => {
      const height = row.clientHeight;
      width = row.clientWidth;
      radius = Math.max(width * 0.95, 640);
      let x = 0;
      centers = cards.map((ad) => {
        const w = (height * ad.width) / ad.height, center = x + w / 2;
        x += w + GAP;
        return center;
      });
      total = x;
    };

    const place = () => {
      items.forEach((el, i) => {
        // Along the curve, wrapped around so that the middle of the screen is 0.
        const s = ((((centers[i] - at + total / 2) % total) + total) % total) - total / 2;
        const angle = s / radius, seen = Math.abs(s) < width * 0.72 + 300 && Math.abs(angle) < 1.2;
        el.style.visibility = seen ? "visible" : "hidden";
        if (seen) el.style.transform = `translate(-50%, 0) translate3d(${(radius * Math.sin(angle)).toFixed(2)}px, 0, ${(radius * (1 - Math.cos(angle))).toFixed(2)}px) rotateY(${(-angle).toFixed(4)}rad)`;
        const film = films[i];
        if (!film) return;
        const play = inView && runningRef.current && Math.abs(s) < width / 2;
        if (play && film.paused) film.play().catch(() => {});
        else if (!play && !film.paused) film.pause();
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 60) / 1000;
      last = now;
      if (!drag) {
        const goal = runningRef.current && !held ? SPEED : 0;
        speed += (goal - speed) * (1 - Math.exp(-dt / 0.28));
        const push = pushRef.current * (1 - Math.exp(-dt / 0.22));
        pushRef.current = Math.abs(pushRef.current) < 0.5 ? 0 : pushRef.current - push;
        at += speed * dt + push;
      }
      place();
      const still = !drag && !pushRef.current && Math.abs(speed) < 0.5 && (held || !runningRef.current);
      raf = inView && !still ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf || !inView) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const onScroll = () => {
      const moved = scrollY - lastScroll;
      lastScroll = scrollY;
      if (!inView || !runningRef.current || drag) return;
      pushRef.current += Math.max(-60, Math.min(60, moved)) * 0.5;
      wake();
    };
    const onEnter = (e: PointerEvent) => {
      held = e.pointerType === "mouse";
    };
    const onLeave = () => {
      held = false;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button) return;
      drag = { id: e.pointerId, x: e.clientX, from: at, speed: 0, time: performance.now() };
      pushRef.current = 0;
      row.setPointerCapture(e.pointerId);
      row.classList.add("is-dragged");
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const next = drag.from - (e.clientX - drag.x) * 1.1, now = performance.now();
      drag.speed = drag.speed * 0.6 + ((next - at) / Math.max(1, now - drag.time)) * 0.4;
      drag.time = now;
      at = next;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // Rolls on in the direction of the throw.
      pushRef.current = performance.now() - drag.time < 90 ? Math.max(-900, Math.min(900, drag.speed * 320)) : 0;
      drag = null;
      row.classList.remove("is-dragged");
      wake();
    };

    row.classList.add("is-live");
    measure();
    place();
    const ro = new ResizeObserver(() => {
      measure();
      place();
    });
    ro.observe(row);
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) wake();
        else {
          cancelAnimationFrame(raf);
          raf = 0;
          films.forEach((film) => film?.pause());
        }
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(row);
    addEventListener("scroll", onScroll, { passive: true });
    row.addEventListener("pointerenter", onEnter);
    row.addEventListener("pointerleave", onLeave);
    row.addEventListener("pointerdown", onDown);
    row.addEventListener("pointermove", onMove);
    row.addEventListener("pointerup", onUp);
    row.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("scroll", onScroll);
      row.removeEventListener("pointerenter", onEnter);
      row.removeEventListener("pointerleave", onLeave);
      row.removeEventListener("pointerdown", onDown);
      row.removeEventListener("pointermove", onMove);
      row.removeEventListener("pointerup", onUp);
      row.removeEventListener("pointercancel", onUp);
      row.classList.remove("is-live", "is-dragged");
    };
  }, []);

  const step = (way: 1 | -1) => {
    pushRef.current += way * (rowRef.current?.clientHeight ?? 400) * 0.68;
    wakeRef.current?.();
  };

  return (
    <div className="ad-loop">
      <ul className="ad-loop__row" ref={rowRef}>
        {cards.map((ad) => (
          <li key={`${ad.id}-${ad.copy}`} style={{ "--r": (ad.width / ad.height).toFixed(4) } as CSSProperties} aria-hidden={ad.copy > 0 || undefined}>
            <div className="ad-loop__pic">
              <Image src={ad.src} alt={ad.copy ? "" : ad.alt} width={ad.width} height={ad.height} sizes="(max-width: 639px) 70vw, 480px" draggable={false} />
              {ad.video && <video src={ad.video} muted loop playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden="true" />}
            </div>
            <p>
              <b>{ad.title}</b>
              <span>{ad.kind}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="ad-loop__buttons">
        <button type="button" aria-label="Previous ad" onClick={() => step(-1)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M7.5 2.5 4 6l3.5 3.5" />
          </svg>
        </button>
        <button type="button" aria-label={running ? "Stop the moving ads" : "Let the ads move"} onClick={() => setChoice(!running)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={running ? "M3.5 2v8M8.5 2v8" : "M3.5 2 10 6 3.5 10Z"} fill={running ? "none" : "currentColor"} />
          </svg>
        </button>
        <button type="button" aria-label="Next ad" onClick={() => step(1)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M4.5 2.5 8 6 4.5 9.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
