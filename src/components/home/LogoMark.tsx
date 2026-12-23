// The AW planet mark used as the home link.
// Converted from the Claude Design mock (MockHomeSplit); decorative only.
// The ring is drawn whole behind the planet and its near half again in front (clipped
// along the ring's tilt), so the far side passes behind the planet.
// On hover or keyboard focus of the link (.logo-link) the ring tilts, the planet
// swells and the moon makes one orbit (see globals.css). The two halves of the
// ring sit behind and in front of the planet, so both carry .logo-ring and tilt
// together; the front half's clip turns with it.
export default function LogoMark({ width = 132 }: { width?: number }) {
  return (
    <svg viewBox="0 0 72 48" width={width} height={(width * 2) / 3} aria-hidden="true" overflow="visible">
      <defs>
        <clipPath id="awdisc">
          <circle cx="36" cy="24" r="17" />
        </clipPath>
        <clipPath id="awfront">
          <path d="M-4 35.97 L76 16.03 L76 60 L-4 60 Z" />
        </clipPath>
      </defs>
      <ellipse className="logo-ring" cx="36" cy="26" rx="29" ry="10" fill="none" stroke="#f2c14e" strokeWidth="2" transform="rotate(-14 36 26)" />
      <g className="logo-planet">
        <circle cx="36" cy="24" r="17" fill="#2f6b4f" />
        <g clipPath="url(#awdisc)">
          <circle cx="45" cy="32" r="17" fill="#24533d" />
          <circle cx="30" cy="15" r="5" fill="#3f8a66" opacity=".7" />
        </g>
        <text x="36" y="27" textAnchor="middle" style={{ fontWeight: 800, fontSize: "13px", letterSpacing: "-.03em" }} fill="#f4f1ea">AW</text>
      </g>
      <g className="logo-ring">
        <g clipPath="url(#awfront)">
          <ellipse cx="36" cy="26" rx="29" ry="10" fill="none" stroke="#f2c14e" strokeWidth="2" transform="rotate(-14 36 26)" />
        </g>
      </g>
      <g className="logo-moon">
        <circle cx="62" cy="9" r="3" fill="#e8553d" />
        <circle cx="61" cy="8" r="1" fill="#f26b52" />
      </g>
    </svg>
  )
}
