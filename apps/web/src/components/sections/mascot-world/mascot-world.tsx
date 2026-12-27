"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Image from "next/image";
import { frameAt, moves, TICK } from "@/components/clay/poses";
import { useReducedMotion } from "@/hooks/use-media-query";

const characters = [
  { id: "block", name: "Block hat", sheet: "/assets/clay/mascot.webp" },
  { id: "sprout", name: "Sprout", sheet: "/assets/clay/mascot-sprout.webp" },
  { id: "party", name: "Party hat", sheet: "/assets/clay/mascot-party.webp" },
  { id: "headphones", name: "Headphones", sheet: "/assets/clay/mascot-headphones.webp" },
];

const actions = [
  { label: "Wave", move: moves.wave },
  { label: "Jump", move: moves.hop },
  { label: "Dance", move: moves.dance },
];

/** Where the character may stand, as a share of the scene's width, and how far one hop carries it. */
const EDGE = { min: 0.2, max: 0.8 };
const HOP = 0.09;

type Pose = { frame: number; x?: number };

/** A night scene to play in: choose a character, make it move, or press the ground and it hops there. */
export function MascotWorld() {
  const viewRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const queue = useRef<Pose[]>([]);
  const x = useRef(0.5);
  const [character, setCharacter] = useState(characters[0]);
  const reduced = useReducedMotion();

  const show = (pose: Pose) => {
    const el = mascotRef.current;
    if (!el) return;
    el.style.backgroundPosition = frameAt(pose.frame);
    if (pose.x !== undefined) {
      x.current = pose.x;
      el.style.left = `${pose.x * 100}%`;
    }
  };

  // Plays whatever is queued, one pose per tick, then stands still with a blink now and then.
  useEffect(() => {
    // The window onto the scene, not the scene: on phones that is far wider than the screen and never counts as visible.
    const view = viewRef.current;
    if (!view || reduced) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let greeted = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        if (!greeted) queue.current.push(...moves.wave.map((frame) => ({ frame })));
        greeted = true;
        let rest = 0;
        timer = setInterval(() => {
          const next = queue.current.shift();
          if (next) {
            rest = 0;
            show(next);
          } else if (rest++ < 30) show({ frame: rest % 24 > 21 ? 3 : 0 });
        }, TICK);
      },
      { threshold: 0.3 },
    );
    io.observe(view);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [reduced]);

  const act = (move: readonly number[]) => {
    // Without motion, show the pose the move is about and keep it.
    if (reduced) show({ frame: move === moves.wave ? 6 : move === moves.hop ? 9 : 10 });
    else queue.current = move.map((frame) => ({ frame }));
  };

  const goTo = (target: number) => {
    const to = Math.min(EDGE.max, Math.max(EDGE.min, target));
    if (reduced) return show({ frame: 0, x: to });
    const from = x.current;
    const hops = Math.max(1, Math.ceil(Math.abs(to - from) / HOP));
    const side = to < from ? 4 : 5;
    queue.current = [{ frame: side }, { frame: side }];
    for (let i = 0; i < hops; i++) {
      const at = (part: number) => from + ((to - from) * (i + part)) / hops;
      queue.current.push({ frame: 8 }, { frame: 9, x: at(0.3) }, { frame: 10, x: at(0.6) }, { frame: 9, x: at(0.9) }, { frame: 11, x: at(1) });
    }
    queue.current.push({ frame: 0 });
  };

  const onGround = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    // Keep the character on screen where the scene is wider than the window.
    const half = 0.09;
    const min = Math.max(0, -box.left / box.width) + half;
    const max = Math.min(1, (innerWidth - box.left) / box.width) - half;
    goTo(Math.min(max, Math.max(min, (e.clientX - box.left) / box.width)));
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(x.current + (e.key === "ArrowLeft" ? -HOP : HOP));
  };

  return (
    <section className="mworld" id="mascot" aria-labelledby="mworld-h">
      <div className="wrap mworld__copy">
        <h2 id="mworld-h" className="big-h">
          Every brand gets its own character
        </h2>
        <p>Pick one and play. Press the ground and it hops over.</p>
        <div className="mworld__panel">
          <div className="mworld__pick" role="group" aria-label="Choose a character">
            {characters.map((c) => (
              <button key={c.id} type="button" aria-pressed={c.id === character.id} aria-label={c.name} onClick={() => setCharacter(c)}>
                <span style={{ backgroundImage: `url("${c.sheet}")` }} />
              </button>
            ))}
          </div>
          <div className="mworld__acts" role="group" aria-label="Make it move">
            {actions.map((a) => (
              <button key={a.label} type="button" onClick={() => act(a.move)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div ref={viewRef} className="mworld__view">
        <div className="mworld__stage" onClick={onGround}>
          <Image src="/assets/clay/night.webp" alt="" fill unoptimized draggable={false} />
          <div ref={mascotRef} className="mworld__mascot" style={{ backgroundImage: `url("${character.sheet}")` }}>
            <button
              type="button"
              className="clay__poke"
              aria-label="Make the character jump. Use the left and right arrow keys to move it."
              onClick={(e) => {
                e.stopPropagation();
                act(moves.hop);
              }}
              onKeyDown={onKey}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
