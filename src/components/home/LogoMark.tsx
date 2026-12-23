// The AW planet mark used as the home link.
// Converted from the Claude Design mock (MockHomeSplit); decorative only.
export default function LogoMark() {
  return (
    <svg viewBox="0 0 72 48" width="132" height="88" aria-hidden="true">
      <defs>
      <clipPath id="awdisc">
      <circle cx="36" cy="24" r="17" />
      </clipPath>
      <clipPath id="awfront">
      <path d="M-4 36.6 L76 25.4 L76 60 L-4 60 Z" />
      </clipPath>
      </defs>
      <ellipse cx="36" cy="31" rx="32" ry="7" fill="none" stroke="#f2c14e" strokeWidth="2.6" transform="rotate(-8 36 31)" />
      <circle cx="36" cy="24" r="17" fill="#2f6b4f" />
      <g clipPath="url(#awdisc)">
      <circle cx="45" cy="32" r="17" fill="#24533d" />
      <circle cx="30" cy="15" r="5" fill="#3f8a66" opacity=".7" />
      </g>
      <text x="36" y="27" textAnchor="middle" style={{ fontWeight: 800, fontSize: "13px", letterSpacing: "-.03em" }} fill="#f4f1ea">AW</text>
      <g clipPath="url(#awfront)">
      <ellipse cx="36" cy="31" rx="32" ry="7" fill="none" stroke="#f2c14e" strokeWidth="2.6" transform="rotate(-8 36 31)" />
      </g>
      <circle cx="62" cy="9" r="3" fill="#e8553d" />
      <circle cx="61" cy="8" r="1" fill="#f26b52" />
    </svg>
  )
}
