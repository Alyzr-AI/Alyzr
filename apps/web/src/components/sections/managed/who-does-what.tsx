import { agentWork, peopleWork } from "@/data/managed-service";
import { Receipts } from "./receipts";

/** A receipt for each of the four agents, then what they do next to what the team does. */
export function WhoDoesWhat() {
  return (
    <section className="ms-sec ms-sec--alt" aria-labelledby="who-h">
      <div className="wrap">
        <h2 id="who-h" className="big-h slips__h">
          Don’t Let Your Competitors Own The Spotlight.
        </h2>
        <p className="slips__sub">Our AI agents make sure the world sees you, too.</p>
        <Receipts />
        <p className="slips__line">
          <span>Four agents make it.</span> <span>People check it.</span>
        </p>
        <div className="ms-who">
          <div className="panel ms-who__agents">
            <h3>What the agents do</h3>
            <ul>
              {agentWork.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="ms-who__people">
            <h3>What our team does</h3>
            <dl>
              {peopleWork.map((w) => (
                <div key={w.title}>
                  <dt>{w.title}</dt>
                  <dd>{w.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
