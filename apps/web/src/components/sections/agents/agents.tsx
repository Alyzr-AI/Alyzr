import { Spotlight } from "@alyzr/ui/components/spotlight";
import { agents } from "@/data/agents";
import { agentVisuals } from "./agent-visuals";
import { ReelShowcase } from "./reel-showcase";

/** The four agents, one card each, then a moving row of sample reels. */
export function Agents() {
  return (
    <section className="section" id="agents" aria-labelledby="agents-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="agents-h">
            Four specialists. <span className="muted">One team on your brand.</span>
          </h2>
        </div>
        <div className="agents">
          {agents.map((agent) => {
            const Visual = agentVisuals[agent.id];
            return (
              <Spotlight as="article" key={agent.id} className={`panel card agents__card agents__card--${agent.tone}`}>
                <h3>{agent.name}</h3>
                <p>{agent.text}</p>
                <div className="agents__visual" aria-hidden="true">
                  <Visual />
                </div>
              </Spotlight>
            );
          })}
        </div>
        <div className="panel reels-panel" id="work">
          <ReelShowcase />
        </div>
        <p className="agent-trust">
          <span className="live-dot" aria-hidden="true" />
          Our team reviews every piece, and nothing goes live without your approval.
        </p>
      </div>
    </section>
  );
}
