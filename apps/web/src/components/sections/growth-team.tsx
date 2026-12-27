import type { CSSProperties } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { Spotlight } from "@alyzr/ui/components/spotlight";
import { learnings } from "@/data/team";

export function GrowthTeam() {
  return (
    <section className="section section--alt" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="team__head">
          <h2 id="team-h">All the output of a creative team, without hiring one.</h2>
          <p className="sub">
            Research, scripts, video and social posts are done by four agents and reviewed by our team. You brief them
            like a team and approve the result.
          </p>
        </div>
        <div className="team__grid">
          <Spotlight as="article" className="panel card team__card">
            <h3>Ask in plain words</h3>
            <p>
              An ad for a new feature, a claymation short, a clip from your podcast. Send a short brief the way you would
              message a colleague.
            </p>
            <div className="chat" aria-hidden="true">
              <div className="chat__row">
                <span className="avatar">YOU</span>
                <p className="bubble">
                  Can we make a claymation short about our new pricing, with our mascot in it?
                </p>
              </div>
              <div className="chat__row chat__row--bot">
                <LogoMark />
                <p className="bubble bubble--bot">
                  Done. The first cut is ready, and our team has reviewed it.
                </p>
              </div>
              <div className="chat__task">
                <b>Claymation short</b>
                <span className="mono dim">0:21 · pricing launch</span>
                <span className="chip">Waiting for you</span>
                <span className="approve">Approve</span>
              </div>
            </div>
          </Spotlight>
          <Spotlight as="article" className="panel card team__card">
            <h3>Sharper every month</h3>
            <p>
              On Growth and Scale, the Strategy Agent researches competitors and trends, reports back every month and adjusts
              the next plan.
            </p>
            <ul className="learns" aria-hidden="true">
              {learnings.map((l, i) => (
                <li key={l.title} style={{ "--i": i } as CSSProperties}>
                  <span className={l.indigo ? "plus plus--i" : "plus"} />
                  <span>
                    <b>{l.title}</b>
                    <small>{l.source}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Spotlight>
        </div>
        <p className="team__foot">Scripts, videos, posts and revisions are all part of your monthly plan.</p>
      </div>
    </section>
  );
}
