import type { CSSProperties } from "react";
import { monthPlan, scheduledPosts, storyboard, type AgentId } from "@/data/agents";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function MonthPlan() {
  return (
    <ul className="agv agv-plan">
      {monthPlan.map((w, i) => (
        <li key={w.week} style={order(i)}>
          <small>{w.week}</small>
          <span>
            {w.items.map((item, k) => (
              <b key={item} className={(i + k) % 2 ? "is-indigo" : undefined}>
                {item}
              </b>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Storyboard() {
  return (
    <ol className="agv agv-board">
      {storyboard.map((frame, i) => (
        <li key={frame} style={order(i)}>
          <i>
            <u />
          </i>
          <span>{frame}</span>
        </li>
      ))}
    </ol>
  );
}

/** Editor tracks, reusing the timeline look of the closing band. */
function Timeline() {
  return (
    <div className="agv agv-edit">
      <div className="trk">
        <small>Video</small>
        <i className="clip a" style={{ flex: 2 }} />
        <i className="clip b" style={{ flex: 3 }} />
        <i className="clip c" style={{ flex: 1.5 }} />
        <i className="clip d" style={{ flex: 2 }} />
      </div>
      <div className="trk">
        <small>Captions</small>
        {[1, 2, 1.2, 2.2, 1].map((flex, i) => (
          <i key={i} className="cap" style={{ flex }} />
        ))}
      </div>
      <div className="trk">
        <small>Music</small>
        <i className="wave" />
      </div>
      <b className="agv-edit__head" />
    </div>
  );
}

function Schedule() {
  return (
    <ul className="agv agv-posts">
      {scheduledPosts.map((p, i) => (
        <li key={p.platform} style={order(i)}>
          <span>
            <b>{p.title}</b>
            <small>
              {p.platform} · {p.time}
            </small>
          </span>
          <em>Scheduled</em>
        </li>
      ))}
    </ul>
  );
}

/** What each agent hands over, as a small picture. Decorative: the card text says the same. */
export const agentVisuals: Record<AgentId, () => React.ReactNode> = {
  director: MonthPlan,
  strategy: Storyboard,
  video: Timeline,
  social: Schedule,
};
