import { agentWork, peopleWork } from "@/data/managed-service";

export function WhoDoesWhat() {
  return (
    <section className="ms-sec ms-sec--alt" aria-labelledby="who-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="who-h">
            Agents do the repetitive part. <span className="muted">People make the calls.</span>
          </h2>
        </div>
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
            <p>On Growth, one dedicated operator runs your account and coordinates both agents.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
