import { CurvedLoop } from "@/components/ui/curved-loop";
import { videoTypes } from "@/data/video-types";

const items = videoTypes.map(({ say, ...type }) => ({
  ...type,
  card: say && (
    <div className={`vtypes__say vtypes__say--${type.id}`} aria-hidden="true">
      {say.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  ),
}));

/** Every kind of video: one endless strip of films, side by side without gaps, each with its name below. */
export function VideoTypes() {
  return (
    <section className="vtypes" id="types" aria-labelledby="types-h">
      <div className="wrap">
        <h2 id="types-h" className="big-h">
          Every kind of video
        </h2>
      </div>
      <CurvedLoop items={items} gap={0} back thing="video" className="ad-loop--strip" />
    </section>
  );
}
