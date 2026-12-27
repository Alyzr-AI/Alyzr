"use client";

import { useEffect, useState } from "react";
import { scenes, trendGradients } from "@/data/hero";
import { every } from "@/lib/motion";

/** Storyboard of the launch video: one scene at a time is picked, and the bars show how far the edit is. */
export function SceneList() {
  const [picked, setPicked] = useState(-1);

  useEffect(() => every(2600, () => setPicked((p) => (p + 1) % scenes.length)), []);

  return (
    <ul className="trends" id="trends">
      {scenes.map((s, i) => (
        <li key={s.meta} className={i === picked ? "trend is-picked" : "trend"}>
          <span className="trend__thumb" style={{ background: trendGradients[i] }} />
          <span>
            <span className="trend__hook" style={{ display: "block" }}>
              {s.line}
            </span>
            <span className="trend__meta">{s.meta}</span>
          </span>
          <span className="trend__views">{s.length}</span>
          <span className="trend__bar">
            <i style={{ width: i <= picked ? "100%" : "12%" }} />
          </span>
        </li>
      ))}
    </ul>
  );
}
