import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

/*
  The glass screens of "How it works" and of the managed service page. They are pictures of an example project for an example brand, not real data.
  Each part has --s, the moment it appears in its step (0 to 1), and how.css turns the scroll into --on from it.
*/

const from = (s: number) => ({ "--s": s }) as CSSProperties;

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="glass screen">
      <div className="screen__bar">
        <b>{title}</b>
        <span>Example</span>
      </div>
      {children}
    </div>
  );
}

const Tick = () => (
  <svg viewBox="0 0 16 16">
    <path d="M3.4 8.6 6.5 11.6 12.8 4.8" />
  </svg>
);

const brief = "We make iced oat coffee. Summer is coming and we want people to stop and look.".split(" ");

/** With `recording`, a founder's own video goes along instead of the two ways to reach us. */
export function BriefScreen({ recording = false }: { recording?: boolean }) {
  return (
    <Screen title="Your brief">
      <div className="screen__note">
        <small>What do you want to make?</small>
        <p>
          {brief.map((word, i) => (
            <span key={i} style={from(0.02 + (i / brief.length) * 0.4)}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
      <ul className="screen__chips">
        {["Launch video", "Ad videos", "Social posts"].map((t, i) => (
          <li key={t} className="pops" style={from(0.44 + i * 0.05)}>
            {t}
          </li>
        ))}
      </ul>
      <div className="screen__pair">
        <div className="pops" style={from(0.52)}>
          <small>{recording ? "Your recording" : "Talk to us"}</small>
          <b>{recording ? "Founder video" : "30-minute call"}</b>
        </div>
        <div className="pops" style={from(0.58)}>
          <small>{recording ? "Your words" : "Or write to us"}</small>
          <b>A short brief</b>
        </div>
      </div>
    </Screen>
  );
}

const making = [
  ["Growth Director", "Plans the month"],
  ["Strategy Agent", "Writes hooks and scripts"],
  ["Video Agent", "Makes the videos"],
  ["Social Agent", "Writes the posts"],
];
const finishing = ["Our team", "Finishes every piece"];

/** `team` adds the people who finish the work, where they have no screen of their own. */
export function MakingScreen({ team = true }: { team?: boolean }) {
  return (
    <Screen title="In the studio">
      <div className="screen__making">
        <ul>
          {(team ? [...making, finishing] : making).map(([who, what], i) => (
            <li key={who} style={from(0.04 + i * 0.12)}>
              <i>
                <Tick />
              </i>
              <span>
                <b>{who}</b>
                <small>{what}</small>
              </span>
            </li>
          ))}
        </ul>
        <div className="screen__develop" style={from(0.1)}>
          <Image src="/assets/ads/now-2.webp" alt="" width={864} height={1152} sizes="320px" />
        </div>
      </div>
    </Screen>
  );
}

const week = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function ApproveScreen() {
  return (
    <Screen title="Ready for you">
      <div className="screen__approve">
        <Image src="/assets/ads/now-2.webp" alt="" width={864} height={1152} sizes="240px" />
        <div>
          <p>Happy with this one?</p>
          <div className="screen__answers">
            <span>Ask for a change</span>
            <span className="screen__yes" style={from(0.22)}>
              <em>Approve</em>
              <em>
                <Tick />
                Approved
              </em>
            </span>
          </div>
          <ul className="screen__chips">
            {["Instagram", "YouTube", "LinkedIn", "X"].map((t, i) => (
              <li key={t} className="pops" style={from(0.36 + i * 0.05)}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ol className="screen__week">
        {week.map((d, i) => (
          <li key={d}>
            <small>{d}</small>
            {i % 2 === 1 && (
              <span className="pops" style={from(i === 1 ? 0.56 : 0.66)}>
                <Image src="/assets/ads/now-2.webp" alt="" width={864} height={1152} sizes="80px" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </Screen>
  );
}

const topics = ["Your product", "Your audience", "What you are launching"];

export function CallScreen() {
  return (
    <Screen title="30-minute call">
      <div className="screen__call">
        <div className="screen__voice">
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} style={{ ...from(0.02 + i * 0.016), "--tall": (0.24 + 0.76 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))).toFixed(2) } as CSSProperties} />
          ))}
        </div>
        <ul>
          {topics.map((t, i) => (
            <li key={t} style={from(0.1 + i * 0.13)}>
              <i>
                <Tick />
              </i>
              <b>{t}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="screen__plan pops" style={from(0.52)}>
        <span>
          <small>We recommend a plan</small>
          <b>Growth</b>
        </span>
        <em>Fits your launch</em>
      </div>
    </Screen>
  );
}

const checks = ["Your voice and your facts", "Brand risk", "The quality of the cut", "Your feedback"];

export function ReviewScreen() {
  return (
    <Screen title="A person checks it">
      <div className="screen__making">
        <ul>
          {checks.map((t, i) => (
            <li key={t} style={from(0.08 + i * 0.13)}>
              <i>
                <Tick />
              </i>
              <span>
                <b>{t}</b>
              </span>
            </li>
          ))}
        </ul>
        <div className="screen__review">
          <Image src="/assets/ads/now-1.webp" alt="" width={864} height={1152} sizes="320px" />
          <span className="pops" style={from(0.62)}>
            <Tick />
            Ready for you
          </span>
        </div>
      </div>
    </Screen>
  );
}
