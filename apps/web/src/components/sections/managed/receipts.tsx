"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { crew, crewHref } from "@/data/crew";
import { receipts } from "@/data/managed-service";

/**
 * A month of work as four receipts, one per agent. They print when they scroll into view, then the pen marks and stamps land.
 * Without JavaScript or with reduced motion they are simply there. On phones the row slides sideways.
 */
export function Receipts() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches || list.getBoundingClientRect().top < innerHeight * 0.75) return;
    list.dataset.print = "wait";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        list.dataset.print = "go";
        io.disconnect();
      },
      { rootMargin: "0px 0px -28% 0px" },
    );
    io.observe(list);
    return () => io.disconnect();
  }, []);

  return (
    <div className="slips">
      <ul ref={ref} tabIndex={0} aria-label="What each agent does in a month">
        {receipts.map((r, i) => {
          const agent = crew.find((a) => a.id === r.agent)!;
          return (
            <li key={r.agent} className={`slip slip--${r.agent}`} style={{ "--i": i } as CSSProperties}>
              <div className="slip__slot" aria-hidden="true" />
              <div className="slip__out">
                <div className="slip__paper">
                  <LogoMark className="slip__mark" />
                  <h3>
                    <a href={crewHref(agent)}>{agent.name}</a>
                  </h3>
                  <p className="slip__small">One month of work</p>
                  <ul className="slip__jobs">
                    {r.jobs.map((job, n) => (
                      <li key={job.text} style={{ "--n": n } as CSSProperties}>
                        <svg viewBox="0 0 20 18" aria-hidden="true">
                          <path pathLength={1} d="M2 10.4c2 1 3.6 3 4.6 5.6C9 9.8 12.4 5 18 1.6" />
                        </svg>
                        <span>
                          {job.text}
                          {job.note && <small>{job.note}</small>}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <dl>
                    <div className="slip__alone">
                      <dt>AI tool on its own</dt>
                      <dd>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path pathLength={1} d="M2.5 2.5c4 3 7 6.5 11 11M13 2C9 5.5 6 9 2.5 14" />
                        </svg>
                        {r.alone}
                      </dd>
                    </div>
                    <div className="slip__left">
                      <dt>Left for you</dt>
                      <dd>
                        <span>
                          {r.left}
                          <svg viewBox="0 0 240 74" preserveAspectRatio="none" aria-hidden="true">
                            <path pathLength={1} d="M205 13C150 0 48 1 16 24c-28 22 22 45 106 45 76 0 118-17 114-38C232 12 170 3 92 9" />
                          </svg>
                        </span>
                        <em>{r.aside}</em>
                      </dd>
                    </div>
                  </dl>
                  <p className="slip__stamp">{r.stamp}</p>
                  <div className="slip__code" aria-hidden="true" />
                  <p className="slip__small">Checked by a person</p>
                </div>
                <div className="slip__roll" aria-hidden="true" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
