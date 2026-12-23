// "Lead developer" sun sticker on the TeachComputing.org tile. Its rays and glow move on hover (see globals.css).
// Converted from the Claude Design mock (MockHomeSplit); decorative only.
export default function LeadSticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 100" aria-hidden="true" className={className}>
      <defs>
      <radialGradient id="leadglow">
      <stop offset="55%" stopColor="#f2c14e" stopOpacity=".35" />
      <stop offset="100%" stopColor="#f2c14e" stopOpacity="0" />
      </radialGradient>
      </defs>
      <circle className="sticker-glow" cx="65" cy="50" r="58" fill="url(#leadglow)" />
      <g className="sticker-rays">
      <line x1="111.0" y1="50.0" x2="121.0" y2="50.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="109.4" y1="61.9" x2="114.3" y2="63.2" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="104.8" y1="73.0" x2="113.5" y2="78.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="97.5" y1="82.5" x2="101.1" y2="86.1" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="88.0" y1="89.8" x2="93.0" y2="98.5" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="76.9" y1="94.4" x2="78.2" y2="99.3" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="65.0" y1="96.0" x2="65.0" y2="106.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="53.1" y1="94.4" x2="51.8" y2="99.3" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="42.0" y1="89.8" x2="37.0" y2="98.5" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="32.5" y1="82.5" x2="28.9" y2="86.1" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="25.2" y1="73.0" x2="16.5" y2="78.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="20.6" y1="61.9" x2="15.7" y2="63.2" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="19.0" y1="50.0" x2="9.0" y2="50.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="20.6" y1="38.1" x2="15.7" y2="36.8" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="25.2" y1="27.0" x2="16.5" y2="22.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="32.5" y1="17.5" x2="28.9" y2="13.9" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="42.0" y1="10.2" x2="37.0" y2="1.5" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="53.1" y1="5.6" x2="51.8" y2="0.7" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="65.0" y1="4.0" x2="65.0" y2="-6.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="76.9" y1="5.6" x2="78.2" y2="0.7" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="88.0" y1="10.2" x2="93.0" y2="1.5" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="97.5" y1="17.5" x2="101.1" y2="13.9" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <line x1="104.8" y1="27.0" x2="113.5" y2="22.0" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <line x1="109.4" y1="38.1" x2="114.3" y2="36.8" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      </g>
      <circle cx="65" cy="50" r="40" fill="#f2c14e" />
      <circle cx="65" cy="50" r="40" fill="none" stroke="#f7d06d" strokeWidth="3" />
      <path d="M38 36 A32 32 0 0 1 60 19" fill="none" stroke="#fbe3a0" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
      <text x="65" y="45" textAnchor="middle" style={{ fontWeight: 800, fontSize: "11.5px", letterSpacing: ".02em" }} fill="#1c2b22">LEAD</text>
      <text x="65" y="57" textAnchor="middle" style={{ fontWeight: 800, fontSize: "11.5px", letterSpacing: ".02em" }} fill="#1c2b22">DEVELOPER</text>
      <path d="M120 84 Q120 89 125 89 Q120 89 120 94 Q120 89 115 89 Q120 89 120 84 Z" fill="#f2c14e" />
    </svg>
  )
}
