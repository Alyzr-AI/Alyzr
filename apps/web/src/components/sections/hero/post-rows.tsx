"use client";

import { useEffect, useState } from "react";
import { postQueue } from "@/data/hero";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";

type Row = { id: number; post: (typeof postQueue)[number]; scheduled: boolean };

/** The first `count` posts, newest on top, already scheduled. */
const initialRows = (count: number): Row[] =>
  Array.from({ length: count }, (_, i) => ({ id: i, post: postQueue[i], scheduled: true })).reverse();

/** Approved posts arrive every few seconds, show "Approved", then turn "Scheduled". */
export function PostRows() {
  const reduce = useReducedMotion();
  const max = useMediaQuery("(max-width: 639px)") ? 3 : 4;
  const [rows, setRows] = useState<Row[] | null>(null); // null until the first new post

  useEffect(() => {
    if (reduce) return;
    const maxRows = () => (innerWidth < 640 ? 3 : 4);
    let next = maxRows();
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const addPost = () => {
      const id = next++;
      const row: Row = { id, post: postQueue[id % postQueue.length], scheduled: false };
      setRows((prev) => [row, ...(prev ?? initialRows(maxRows()))].slice(0, maxRows()));
      const t = setTimeout(() => {
        timers.delete(t);
        setRows((prev) => prev && prev.map((r) => (r.id === id ? { ...r, scheduled: true } : r)));
      }, 1400);
      timers.add(t);
    };
    const interval = setInterval(addPost, 3000);
    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <ul className="postrows" id="postrows">
      {(rows ?? initialRows(max)).map(({ id, post: [initials, title, platform, slot], scheduled }) => (
        <li key={id} className="postrow">
          <span className="avatar">{initials}</span>
          <span>
            <b>{title}</b>
            <small>{platform}</small>
          </span>
          <span className="sig">{slot}</span>
          <span className={scheduled ? "pill pill--ok" : "pill pill--wait"}>{scheduled ? "Scheduled" : "Approved"}</span>
        </li>
      ))}
    </ul>
  );
}
