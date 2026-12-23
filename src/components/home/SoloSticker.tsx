// "Solo project" planet sticker on the ClipdIn tile. Its moon turns on hover (see globals.css).
// Converted from the Claude Design mock (MockHomeSplit); decorative only.
export default function SoloSticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 100" aria-hidden="true" className={className}>
      <defs>
      <clipPath id="soloclip">
      <circle cx="65" cy="50" r="38" />
      </clipPath>
      </defs>
      <ellipse cx="65" cy="50" rx="64" ry="38" fill="none" stroke="#e8553d" strokeWidth="1.6" strokeDasharray="2 5" transform="rotate(-14 65 50)" />
      <circle cx="65" cy="50" r="38" fill="#e8553d" />
      <g clipPath="url(#soloclip)">
      <rect x="20" y="20" width="90" height="7" fill="#f26b52" />
      <rect x="20" y="66" width="90" height="9" fill="#c23a26" />
      <rect x="20" y="80" width="90" height="5" fill="#f26b52" />
      </g>
      <text x="65" y="45" textAnchor="middle" style={{ fontWeight: 800, fontSize: "11.5px", letterSpacing: ".02em" }} fill="#ffffff">SOLO</text>
      <text x="65" y="57" textAnchor="middle" style={{ fontWeight: 800, fontSize: "11.5px", letterSpacing: ".02em" }} fill="#ffffff">PROJECT</text>
      <g className="sticker-moon">
      <circle cx="8" cy="72" r="7" fill="#f4f1ea" stroke="#e8553d" strokeWidth="1" />
      <circle cx="6" cy="70" r="2" fill="#ddd5c4" />
      </g>
      <path d="M114 86 Q114 91 119 91 Q114 91 114 96 Q114 91 109 91 Q114 91 114 86 Z" fill="#f2c14e" />
    </svg>
  )
}
