"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";

const ads = ["popcrunch", "now-1", "aurelia", "atlas", "now-2", "pasture", "solene"];
/** Screens on each wall, in two rows. */
const PER_ROW = ads.length;

const screens = [-1, 1].flatMap((wall) =>
  [0, 1].flatMap((row) =>
    ads.map((_, i) => ({
      wall,
      row,
      ad: ads[(i * 3 + row * 2 + (wall > 0 ? 4 : 0)) % ads.length],
      // Where on its way down the corridor it is, from 0 to 1. The rows are shifted by half a screen.
      way: (i + row * 0.5) / PER_ROW,
    })),
  ),
);

/**
 * The last call to action, at the bright end of a corridor. Glass screens with ads hang on both walls and glide past slowly.
 * Moving or dragging over the screens pulls out a photo that follows the pointer or the finger.
 * CSS moves the screens (closing.css); JS only places the photo. With reduced motion the corridor stands still.
 */
export function AdCorridor({ children }: { children: ReactNode }) {
  const roomRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const room = roomRef.current, photo = photoRef.current;
    if (!room || !photo) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, hide: ReturnType<typeof setTimeout> | undefined;
    const aim = { x: 0, y: 0 }, now = { x: 0, y: 0, vx: 0, vy: 0 };
    let shown = false;

    const place = () => {
      const tilt = Math.max(-13, Math.min(13, now.vx * 0.016));
      photo.style.transform = `translate3d(${now.x.toFixed(1)}px, ${now.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
    };
    const tick = (time: number) => {
      const dt = Math.min(time - last, 34) / 1000;
      last = time;
      now.vx += ((aim.x - now.x) * 120 - now.vx * 15) * dt;
      now.vy += ((aim.y - now.y) * 120 - now.vy * 15) * dt;
      now.x += now.vx * dt;
      now.y += now.vy * dt;
      place();
      const resting = Math.abs(now.vx) + Math.abs(now.vy) < 2 && Math.hypot(aim.x - now.x, aim.y - now.y) < 0.5;
      raf = resting ? 0 : requestAnimationFrame(tick);
    };

    const show = (clientX: number, clientY: number) => {
      const r = room.getBoundingClientRect(), scale = room.offsetWidth / r.width, w = photo.offsetWidth, h = photo.offsetHeight;
      // Beside the pointer, never outside the room.
      aim.x = Math.max(12, Math.min(room.offsetWidth - w - 12, (clientX - r.left) * scale - w / 2));
      aim.y = Math.max(12, Math.min(room.offsetHeight - h - 12, (clientY - r.top) * scale - h * 0.55));
      // Never on top of the headline: beside it, or on upright screens above or below the words.
      const words = room.querySelector<HTMLElement>(".corridor__copy"), title = words?.querySelector<HTMLElement>("h2");
      if (words && room.offsetWidth < Math.min(1024, room.offsetHeight)) {
        const above = (clientY - r.top) * scale < words.offsetTop + words.offsetHeight / 2;
        aim.y = above ? Math.min(aim.y, words.offsetTop - h - 10) : Math.max(aim.y, words.offsetTop + words.offsetHeight + 10);
      } else if (words && title) {
        const left = words.offsetLeft + title.offsetLeft, right = left + title.offsetWidth;
        aim.x = (clientX - r.left) * scale < room.offsetWidth / 2 ? Math.min(aim.x, left - w - 14) : Math.max(aim.x, right + 14);
      }
      clearTimeout(hide);
      if (!shown || still.matches) Object.assign(now, { x: aim.x, y: aim.y, vx: 0, vy: 0 });
      if (!shown) {
        shown = true;
        photo.classList.add("is-out");
      }
      if (still.matches) {
        place();
        return;
      }
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const putBack = (after: number) => {
      clearTimeout(hide);
      hide = setTimeout(() => {
        shown = false;
        photo.classList.remove("is-out");
      }, after);
    };
    /** The words and the button stay free. */
    const onCopy = (x: number, y: number) => {
      const c = room.querySelector(".corridor__copy")?.getBoundingClientRect();
      return !!c && x > c.left - 8 && x < c.right + 8 && y > c.top - 8 && y < c.bottom + 8;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (onCopy(e.clientX, e.clientY) && !e.buttons) putBack(120);
      else show(e.clientX, e.clientY);
    };
    const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && putBack(120);
    // Touch events, not pointer events: those stop as soon as the finger starts to scroll the page.
    const onTouch = (e: TouchEvent) => {
      if ((e.target as Element).closest("a, button")) return;
      show(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => putBack(1100);

    room.addEventListener("pointermove", onMove);
    room.addEventListener("pointerleave", onLeave);
    room.addEventListener("touchstart", onTouch, { passive: true });
    room.addEventListener("touchmove", onTouch, { passive: true });
    room.addEventListener("touchend", onTouchEnd);
    room.addEventListener("touchcancel", onTouchEnd);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "80px 0px" });
    io.observe(room);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hide);
      io.disconnect();
      room.removeEventListener("pointermove", onMove);
      room.removeEventListener("pointerleave", onLeave);
      room.removeEventListener("touchstart", onTouch);
      room.removeEventListener("touchmove", onTouch);
      room.removeEventListener("touchend", onTouchEnd);
      room.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return (
    <div ref={roomRef} className={`corridor${inView && !paused ? " is-moving" : ""}`}>
      <div className="corridor__walls" aria-hidden="true">
        {screens.map((s, i) => (
          <div
            key={i}
            className="corridor__screen"
            style={{ "--wall": s.wall, "--row": s.row ? 1 : -1, "--way": s.way.toFixed(4) } as CSSProperties}
          >
            <Image src={`/assets/ads/${s.ad}.webp`} alt="" width={864} height={1152} sizes="360px" draggable={false} />
          </div>
        ))}
      </div>
      <div className="corridor__photo" ref={photoRef} aria-hidden="true">
        <Image src="/assets/ads/tools.webp" alt="" width={831} height={1248} sizes="280px" draggable={false} />
      </div>
      {children}
      <button type="button" className="corridor__pause" aria-label={paused ? "Play the moving screens" : "Pause the moving screens"} onClick={() => setPaused((v) => !v)}>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d={paused ? "M3.5 2 10 6 3.5 10Z" : "M3.5 2v8M8.5 2v8"} fill={paused ? "currentColor" : "none"} />
        </svg>
      </button>
    </div>
  );
}
