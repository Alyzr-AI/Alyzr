"use client";

import { useEffect, useRef } from "react";

const CELL = 22;
const FRAME_MS = 50;
/** Posts and mentions on the left turn into approved ones on the right. */
const POSTS = ["#", "@", "+", "?", "/"];
const APPROVED = ["✓", "✓", "✓", "→", "+"];

/** Stable pseudo-random number from 0 to 1 for a cell. */
const hash = (x: number, y: number, seed = 0) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * Field of small signals behind the footer wordmark: amber posts drift into indigo ticks from left to right.
 * It shimmers slowly, brightens around the pointer, and draws one still frame when motion is reduced.
 */
export function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono") || "monospace";
    let w = 0, h = 0, raf = 0, last = 0, onScreen = false;
    let px = -999, py = -999, glow = 0, glowTo = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const cx = (x + 0.5) * CELL, cy = (y + 0.5) * CELL;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.32 - t * 0.0009 + Math.sin(y * 0.45 + t * 0.0005) * 1.6);
          const rise = Math.min(1, Math.max(0, cy / h - 0.08) * 1.9);
          const near = glow * Math.max(0, 1 - Math.hypot(cx - px, cy - py) / 190);
          const alpha = rise * (0.16 + 0.7 * wave * hash(x, y)) + near * 0.75;
          if (alpha < 0.03) continue;
          const approved = hash(x, y, 1) < (x / cols) * 1.3 - 0.15;
          const set = approved ? APPROVED : POSTS;
          const turn = Math.floor(t / 2600 + hash(x, y, 2) * 9);
          ctx.fillStyle = approved ? `rgba(129,132,255,${Math.min(1, alpha)})` : `rgba(255,176,32,${Math.min(1, alpha)})`;
          ctx.fillText(set[Math.floor(hash(x, y, turn) * set.length)], cx, cy);
        }
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      glow += (glowTo - glow) * 0.18;
      draw(now);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) draw(0);
      else if (onScreen) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = area.clientWidth;
      h = area.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 13px ${mono}, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      draw(reduce.matches ? 0 : performance.now());
    };

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      glowTo = 1;
    };
    const onLeave = () => (glowTo = 0);

    const ro = new ResizeObserver(resize);
    ro.observe(area);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(area);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return <canvas className="foot__field" ref={ref} aria-hidden="true" />;
}
