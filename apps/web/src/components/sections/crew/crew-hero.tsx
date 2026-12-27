import { ClayActor } from "@/components/clay/clay-actor";
import { crew } from "@/data/crew";

/** The four agents side by side. Each card jumps to that agent's part of the page. */
export function CrewHero() {
  return (
    <section className="crew-hero" aria-labelledby="crew-h">
      <div className="wrap">
        <h1 id="crew-h">Meet the agents</h1>
        <p>Four agents, one job each. They pass your project along until it is ready for you, and our team checks every step.</p>
        <ol className="crew-row">
          {crew.map((a, i) => (
            <li key={a.id}>
              <a className={`crew-card crew-tone--${a.id}`} href={`#${a.slug}`}>
                <ClayActor sheet={a.sheet} wait={i * 6} />
                <b>{a.name}</b>
                <span>{a.job}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
