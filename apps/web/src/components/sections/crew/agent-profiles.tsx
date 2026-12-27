import { ClayActor } from "@/components/clay/clay-actor";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { crew } from "@/data/crew";
import { howItWorksHref } from "@/data/navigation";

/** One agent after the other, in the order they work: the character at work, what it does, and who gets it next. */
export function AgentProfiles() {
  return (
    <div className="profiles">
      {crew.map((a, i) => {
        const next = crew[i + 1];
        return (
          <section key={a.id} className="profile" id={a.slug} aria-labelledby={`${a.slug}-h`}>
            <div className="wrap profile__grid">
              <div className={`profile__stage crew-tone--${a.id}`}>
                <ClayActor sheet={a.sheet} lazy label={`Make the ${a.name} jump`} wait={3} greet={i % 2 ? "hop" : "wave"} />
              </div>
              <div className="profile__copy">
                <span className={`profile__n crew-tone--${a.id}`} aria-hidden="true">
                  {i + 1}
                </span>
                <h2 id={`${a.slug}-h`}>{a.name}</h2>
                <p className="profile__lead">{a.lead}</p>
                <h3>What it does</h3>
                <ul>
                  {a.does.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <dl>
                  <div>
                    <dt>Starts with</dt>
                    <dd>{a.needs}</dd>
                  </div>
                  <div>
                    <dt>Hands over</dt>
                    <dd>{a.makes}</dd>
                  </div>
                  <div>
                    <dt>Who checks</dt>
                    <dd>{a.check}</dd>
                  </div>
                </dl>
                <a className="profile__next" href={next ? `#${next.slug}` : howItWorksHref}>
                  {next ? `Next: ${next.name}` : "See every step"}
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
