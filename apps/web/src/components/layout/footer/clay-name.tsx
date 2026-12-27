"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ClayActor } from "@/components/clay/clay-actor";

/** Left edge and width of each letter picture, in the scene's 24 units (LETTERS in tools/clay/render.html). */
const letters = [
  { name: "A", x: -10.9, w: 7 },
  { name: "l", x: -4.6, w: 2.2 },
  { name: "y", x: -3.2, w: 5.6 },
  { name: "z", x: 1.5, w: 5.4 },
  { name: "r", x: 6.6, w: 4.4 },
];

/** Who sits where: the feet, as a share of the scene. */
const friends = [
  { id: "sprout", x: "35.4%", y: "21.4%" },
  { id: "party", x: "62.6%", y: "37.4%" },
  { id: "headphones", x: "88.6%", y: "39%" },
];

/**
 * "Alyzr" made of clay, at night. The letters grow out of the ground when they scroll into view, squash under the
 * mouse or a tap, and three characters live on top of them.
 */
export function ClayName() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"still" | "waiting" | "growing">("still");
  const [pressed, setPressed] = useState<{ i: number; n: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Hide the letters only while nobody can see them; from then on they grow once.
        if (!entry.isIntersecting) setStage((s) => (s === "still" ? "waiting" : s));
        else if (entry.intersectionRatio >= 0.35) setStage((s) => (s === "waiting" ? "growing" : s));
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const press = (i: number) => setPressed((p) => ({ i, n: (p?.n ?? 0) + 1 }));

  return (
    <div ref={ref} className={`clay-name is-${stage}`}>
      <div className="clay-name__scene">
        <Image src="/assets/clay/foot-ground.webp" alt="" fill unoptimized draggable={false} />
        {letters.map((l, i) => (
          <div
            key={l.name}
            className="clay-name__letter"
            style={{ "--i": i, left: `${50 + (l.x / 24) * 100}%`, width: `${(l.w / 24) * 100}%` } as CSSProperties}
          >
            <span
              // A new key restarts the squash.
              key={pressed?.i === i ? pressed.n : 0}
              className={pressed?.i === i ? "is-pressed" : undefined}
            >
              <Image src={`/assets/clay/foot-letter-${i}.webp`} alt="" fill unoptimized draggable={false} />
            </span>
            <i onPointerEnter={(e) => e.pointerType === "mouse" && press(i)} onClick={() => press(i)} />
          </div>
        ))}
        {friends.map((f, i) => (
          <ClayActor
            key={f.id}
            sheet={`/assets/clay/perch-${f.id}.webp`}
            label={`Make the ${f.id === "party" ? "party hat" : f.id} character jump`}
            wait={10 + i * 4}
            greet={i === 1 ? "dance" : "wave"}
            className="clay-actor--on-scene"
            style={{ "--x": f.x, "--y": f.y } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
