/**
 * Inline SVG sprite rendered once in the root layout.
 * - #mark: the Alyzr logo mark (amber + indigo squares, white overlap)
 * - #wm-z: the signature "z" of the wordmark
 * - #liquid: displacement filter used by the closing headline
 */
export function SvgSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="mark" viewBox="0 0 220 220">
          <rect x="0" y="0" width="155" height="155" rx="45" fill="#FFB020" />
          <rect x="65" y="65" width="155" height="155" rx="45" fill="#6366F1" />
          <path
            className="mark-hole"
            fill="#fff"
            d="M110 65H155V110A45 45 0 0 1 110 155H65V110A45 45 0 0 1 110 65Z"
          />
        </symbol>
        <symbol id="wm-z" viewBox="0 0 56 60">
          <path d="M8 8H48" stroke="#FFB020" strokeWidth="13.5" strokeLinecap="round" fill="none" />
          <path d="M8 52H48" stroke="#6366F1" strokeWidth="13.5" strokeLinecap="round" fill="none" />
          <path d="M45 11 11 49" stroke="#fff" strokeWidth="20.5" strokeLinecap="round" fill="none" />
          <path d="M45 11 11 49" stroke="currentColor" strokeWidth="13" strokeLinecap="round" fill="none" />
        </symbol>
        <filter id="liquid" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence
            id="liquid-noise"
            type="fractalNoise"
            baseFrequency="0.012 0.04"
            numOctaves={2}
            seed={4}
            result="n"
          />
          <feDisplacementMap
            id="liquid-map"
            in="SourceGraphic"
            in2="n"
            scale={0}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
