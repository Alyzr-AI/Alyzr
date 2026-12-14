/** The Alyzr logo mark (drawn from the #mark symbol in SvgSprite). */
export function LogoMark({ className = "logo-mark" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href="#mark" />
    </svg>
  );
}

/** The "Alyzr" wordmark with its signature z. */
export function Wordmark() {
  return (
    <span className="wm" aria-hidden="true">
      Aly
      <svg className="wm-z">
        <use href="#wm-z" />
      </svg>
      r
    </span>
  );
}

/** Mark + wordmark, linking to the top of the page. */
export function Logo() {
  return (
    <a className="nav__logo" href="#top" aria-label="Alyzr home">
      <LogoMark />
      <Wordmark />
    </a>
  );
}
