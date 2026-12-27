import { ClayActor } from "@/components/clay/clay-actor";
import { crew, crewHref } from "@/data/crew";
import { agentWork, peopleWork } from "@/data/managed-service";

/** Four agents, each a clay character dressed for its work, then what they do next to what the team does. */
export function WhoDoesWhat() {
  return (
    <section className="ms-sec ms-sec--alt" aria-labelledby="who-h">
      <div className="wrap">
        <h2 id="who-h" className="big-h">
          Four agents make it. People check it.
        </h2>
        <ul className="ms-crew">
          {crew.map((a, i) => (
            <li key={a.id}>
              <ClayActor sheet={a.sheet} lazy label={`Make the ${a.name} jump`} wait={i * 5} />
              <h3>
                <a href={crewHref(a)}>{a.name}</a>
              </h3>
              <p>{a.job}</p>
            </li>
          ))}
        </ul>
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
