"use client";

import { useEffect, useRef } from "react";
import { Wordmark } from "@alyzr/ui/brand";

/** Size of one cell of the wall of lights, in pixels. Wide screens get larger cells, not more of them. */
const CELL = 19;
const MOST_COLUMNS = 84;
const FRAME = 1000 / 30;
const AMBER = [255, 176, 32], INDIGO = [112, 115, 255], PAPER = [255, 246, 226];

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * The name as large as the page, in front of a wall of small lights in the shapes we work with: tiles, play buttons and plus signs.
 * An amber and an indigo glow wander over the wall, and a third one follows the mouse or a finger.
 * Only drawn while on screen. With reduced motion it is a still picture.
 */
export function NameLights() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = ref.current, canvas = canvasRef.current, c = canvas?.getContext("2d");
    if (!box || !canvas || !c) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, seconds = 6, w = 0, h = 0, cell = CELL;
    const hand = { x: 0, y: 0, tx: 0, ty: 0, on: 0, goal: 0 };

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = box.offsetWidth;
      h = box.offsetHeight;
      cell = Math.max(CELL, w / MOST_COLUMNS);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      c.clearRect(0, 0, w, h);
      const t = seconds, reach = Math.max(w * 0.24, 190);
      const glows = [
        { x: w * (0.27 + 0.2 * Math.sin(t * 0.21)), y: h * (0.42 + 0.26 * Math.cos(t * 0.27)), r: reach * 1.2, color: INDIGO, k: 1 },
        { x: w * (0.74 + 0.18 * Math.sin(t * 0.17 + 2)), y: h * (0.4 + 0.28 * Math.sin(t * 0.23)), r: reach, color: AMBER, k: 1 },
        { x: hand.x, y: hand.y, r: reach * 0.62, color: PAPER, k: hand.on },
      ];
      const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = (i + 0.5) * cell, y = (j + 0.5) * cell;
          let light = 0, r = 0, g = 0, b = 0;
          for (const glow of glows) {
            if (glow.k < 0.01) continue;
            const dx = (x - glow.x) / glow.r, dy = (y - glow.y) / glow.r, part = glow.k * Math.exp(-(dx * dx + dy * dy) * 1.5);
            light += part;
            r += glow.color[0] * part;
            g += glow.color[1] * part;
            b += glow.color[2] * part;
          }
          const seed = hash(i, j);
          // Every light breathes at its own pace.
          const power = Math.min(1, light) * (0.5 + 0.5 * Math.sin(t * (0.7 + seed * 1.6) + seed * 40)) + light * 0.12;
          if (power < 0.035) {
            c.fillStyle = "rgba(255,255,255,.05)";
            c.fillRect(x - 1, y - 1, 2, 2);
            continue;
          }
          c.fillStyle = `rgba(${(r / light) | 0},${(g / light) | 0},${(b / light) | 0},${Math.min(0.95, 0.12 + power).toFixed(2)})`;
          const s = (1.6 + Math.min(1, power) * 5.2) * (cell / CELL);
          if (seed > 0.86) {
            c.beginPath();
            c.moveTo(x - s * 0.8, y - s);
            c.lineTo(x + s, y);
            c.lineTo(x - s * 0.8, y + s);
            c.fill();
          } else if (seed > 0.74) {
            c.fillRect(x - s, y - s * 0.3, s * 2, s * 0.6);
            c.fillRect(x - s * 0.3, y - s, s * 0.6, s * 2);
          } else {
            c.beginPath();
            c.roundRect(x - s, y - s, s * 2, s * 2, s * 0.58);
            c.fill();
          }
        }
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME - 2) return;
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      seconds += dt;
      const k = 1 - Math.exp(-dt / 0.14);
      hand.x += (hand.tx - hand.x) * k;
      hand.y += (hand.ty - hand.y) * k;
      hand.on += (hand.goal - hand.on) * (1 - Math.exp(-dt / (hand.goal ? 0.16 : 0.6)));
      draw();
    };

    const point = (clientX: number, clientY: number) => {
      const r = box.getBoundingClientRect(), scale = box.offsetWidth / r.width;
      hand.tx = (clientX - r.left) * scale;
      hand.ty = (clientY - r.top) * scale;
      if (hand.on < 0.05) Object.assign(hand, { x: hand.tx, y: hand.ty });
      hand.goal = 1;
    };
    const release = () => {
      hand.goal = 0;
    };
    const onPointer = (e: PointerEvent) => e.pointerType === "mouse" && point(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY);

    size();
    draw();
    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(box);
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (!entry.isIntersecting) return;
        box.classList.add("is-in");
        if (still) return;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.12 },
    );
    io.observe(box);
    if (!still) {
      box.addEventListener("pointermove", onPointer);
      box.addEventListener("pointerleave", release);
      box.addEventListener("touchstart", onTouch, { passive: true });
      box.addEventListener("touchmove", onTouch, { passive: true });
      box.addEventListener("touchend", release);
      box.addEventListener("touchcancel", release);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", onPointer);
      box.removeEventListener("pointerleave", release);
      box.removeEventListener("touchstart", onTouch);
      box.removeEventListener("touchmove", onTouch);
      box.removeEventListener("touchend", release);
      box.removeEventListener("touchcancel", release);
    };
  }, []);

  return (
    <div className="name-lights" ref={ref} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="name-lights__name">
        <Wordmark />
      </div>
    </div>
  );
}
