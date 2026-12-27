import type { CSSProperties } from "react";
import { crew, crewHref } from "@/data/crew";
import { agentsHref } from "@/data/navigation";

/** The four agents as small cards, for the top bar's menu and the phone menu. Each opens its own part of the agents page. */
export function AgentsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <ul className="agents-menu__list">
        {crew.map((a, i) => (
          <li key={a.id} style={{ "--i": i } as CSSProperties}>
            <a className={`agents-menu__card agents-menu__card--${a.id}`} href={crewHref(a)} onClick={onNavigate}>
              <span className="agents-menu__pic" aria-hidden="true" />
              <b>{a.name}</b>
              <span className="agents-menu__job">{a.job}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="agents-menu__all" href={agentsHref} onClick={onNavigate}>
        Meet all four agents
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M1 6h8M5 2.5 8.5 6 5 9.5" />
        </svg>
      </a>
    </>
  );
}
