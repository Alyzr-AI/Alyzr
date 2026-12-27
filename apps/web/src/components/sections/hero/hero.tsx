import Link from "next/link";
import { LogoMark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { growthCallUrl, howItWorksHref } from "@/data/navigation";
import { approvalRows, beforeNotes, beforeSheet, calendarRows } from "@/data/hero";
import { HeroPlatforms } from "./hero-platforms";
import { HeroStage } from "./hero-stage";
import { PostRows } from "./post-rows";
import { ReelPreview } from "./reel-preview";
import { SceneList } from "./scene-list";

export function Hero() {
  return (
    <section className="hero hero--stage" data-enter aria-labelledby="hero-h">
      <HeroStage
        intro={
          <>
            <p className="pill-label hero__label e1">
              <LogoMark />
              AI agents, reviewed by people
            </p>
            <h1 id="hero-h" className="e2">
              <span className="hero__line">
                A specialized team of <span className="c-amber">AI agents</span>,
              </span>{" "}
              <span className="hero__line">
                building your <span className="c-indigo">brand</span>.
              </span>
            </h1>
            <HeroPlatforms className="e3" />
            <p className="lead hero__sub e3">
              Launch videos, ad videos, claymation and social content for seed to Series A tech startups.
            </p>
            <p className="hero__how e3">You brief. Agents build. We review. You approve.</p>
            <div className="btn-row e4">
              <a className="btn btn--primary" href={growthCallUrl}>
                Book a call
                <ArrowIcon />
              </a>
              <Link className="btn btn--secondary" href={howItWorksHref}>
                See how it works
              </Link>
            </div>
          </>
        }
        left={<ContentCalendar />}
        center={<GrowthConsole />}
        right={<ApprovalList />}
        landing={
          <h2 className="hs__title" id="hs-h">
            Most founders make every video by hand. <span className="muted">With Alyzr, you just approve.</span>
          </h2>
        }
        before={<BeforeDesk />}
      />
    </section>
  );
}

function WindowBar({ title, chip, ok }: { title: string; chip: string; ok?: boolean }) {
  return (
    <div className="sw__bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
      <b className={ok ? "sw__chip sw__chip--ok" : "sw__chip"}>{chip}</b>
    </div>
  );
}

function ContentCalendar() {
  return (
    <>
      <WindowBar title="Content calendar" chip="Week of Dec 15" />
      <div className="cal">
        <div className="cal__h">
          <span />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        {calendarRows.map((row) => (
          <div className="cal__r" key={row.channel}>
            <small>{row.channel}</small>
            {row.events.map((ev) => (
              <i
                key={ev.label}
                className={`ev ev--${ev.tone}${"live" in ev && ev.live ? " ev--live" : ""}`}
                style={{ gridColumn: ev.cols }}
              >
                {ev.label}
              </i>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function ApprovalList() {
  return (
    <>
      <WindowBar title="Ready for you" chip="5 to approve" ok />
      <ul className="inbox">
        {approvalRows.map((r) => (
          <li key={r.id} className={"on" in r && r.on ? "on" : undefined}>
            <span className="avatar">{r.id}</span>
            <span>
              <b>{r.title}</b>
              <small>{r.note}</small>
            </span>
            <em>Reviewed</em>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The live Alyzr console in the middle window. */
function GrowthConsole() {
  return (
    <div
      className="app"
      role="img"
      aria-label="The Alyzr console: the storyboard of a launch video, the video being edited, and approved posts being scheduled"
    >
      <div className="app__bar">
        <span className="app__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="app__path">alyzr / your-startup / launch</span>
        <span className="app__status">
          <span className="live-dot" />4 agents working
        </span>
      </div>
      <div className="app__body">
        <div className="pane pane--trends">
          <div className="pane__head">
            <span className="tag tag--amber">Strategy Agent</span>
            <span className="mono dim">Storyboard</span>
          </div>
          <SceneList />
        </div>
        <ReelPreview />
        <div className="pane pane--posts">
          <div className="pane__head">
            <span className="tag tag--indigo">Social Agent</span>
            <span className="mono dim">Approved → scheduled</span>
          </div>
          <PostRows />
        </div>
      </div>
    </div>
  );
}

/** The "Before" picture: a video tracker full of late items and a notes file of post ideas. */
function BeforeDesk() {
  return (
    <div className="desk" aria-label="Before Alyzr: a spreadsheet of videos, many of them late, and a notes file of post ideas" role="img">
      <div className="xl">
        <div className="xl__bar">
          <span>{beforeSheet.file}</span>
          <i>File</i>
          <i>Edit</i>
          <i>Data</i>
        </div>
        <div className="xl__fx">
          <b>fx</b>
          {'=IF(D2="Late", "ask again", "")'}
        </div>
        <table>
          <thead>
            <tr>
              <th />
              {beforeSheet.columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {beforeSheet.rows.map((row, i) => (
              <tr key={row[0]}>
                <td>{i + 2}</td>
                {row.map((cell, j) => (
                  <td key={j} className={j === 3 ? `st st--${cell === "Late" ? "bad" : "meh"}` : undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="note">
        <div className="note__bar">{beforeNotes.file}</div>
        <ul>
          {beforeNotes.lines.map((l) => (
            <li key={l.text} className={l.done ? "done" : undefined}>
              {l.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
