import type { CSSProperties } from "react";
import { ClayActor } from "@/components/clay/clay-actor";
import { ClaySet } from "@/components/clay/clay-set";

/** The studio as a clay machine: briefs go in on the left, videos come out on the right. */
export function StudioLine() {
  const at = (x: string, y: string) => ({ "--x": x, "--y": y }) as CSSProperties;
  return (
    <div className="ms-line">
      <div className="ms-line__scene">
        <ClayActor sheet="/assets/clay/perch-party.webp" className="clay-actor--on-scene" style={at("26.8%", "71.5%")} />
        <ClayActor sheet="/assets/clay/perch-headphones.webp" className="clay-actor--on-scene" greet="dance" style={at("73.2%", "71.5%")} />
        <ClaySet name="line" eager hoverRoot=".ms-line" />
        <ClayActor
          sheet="/assets/clay/perch-block.webp"
          label="Make the character on the machine jump"
          className="clay-actor--on-scene ms-line__boss"
          wait={6}
          style={at("53.6%", "23.5%")}
        />
      </div>
    </div>
  );
}
