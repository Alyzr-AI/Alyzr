import type { CSSProperties } from "react";
import { ClayActor } from "@/components/clay/clay-actor";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { WorkVideo } from "@/components/sections/work/work-video";
import { founders } from "@/data/founders";
import { growthCallUrl } from "@/data/navigation";

/**
 * The founders' own films, each in a clay picture frame with a character sitting on top.
 * Off the home page for now. To bring it back: add <Founders /> to app/page.tsx, founders.css to globals.css and a link to data/navigation.ts.
 */
export function Founders() {
  return (
    <section className="section founders" id="founders" aria-labelledby="founders-h">
      <div className="wrap founders__grid">
        <div className="founders__copy">
          <h2 id="founders-h" className="big-h">
            Meet the founders
          </h2>
          <p>We&apos;re Samreen and Aditya. Start a project and you talk to us.</p>
          <a className="btn btn--primary" href={growthCallUrl}>
            Start a project <ArrowIcon />
          </a>
        </div>
        <ul className="founders__films">
          {founders.map((f, i) => (
            <li key={f.id} className={`founders__film founders__film--${f.frame}`}>
              <ClayActor
                sheet={`/assets/clay/perch-${f.friend}.webp`}
                className="clay-actor--on-scene"
                wait={i * 8}
                style={{ "--x": i ? "68%" : "32%", "--y": "2%" } as CSSProperties}
              />
              <WorkVideo item={f} auto wide={false} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
