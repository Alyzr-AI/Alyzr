import { serviceSteps } from "@/data/managed-service";

/** The five steps from first call to report. The line fills as the list scrolls past, where the browser supports it. */
export function ServiceSteps() {
  return (
    <section className="ms-sec" id="how" aria-labelledby="how-h">
      <div className="wrap ms-how">
        <div className="ms-how__head">
          <h2 id="how-h">From first call to first meeting</h2>
          <p className="sub">You keep your accounts, your lead lists and the final say. We do the work in between.</p>
        </div>
        <ol className="ms-how__list">
          {serviceSteps.map((s, i) => (
            <li key={s.title}>
              <span className="ms-how__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
