// Decoration in the page margins on the About and case study pages, from the mock boards:
// a lilac planet with sparkles at the top right and a moon at the bottom left.
// Only shown when the screen is wide enough for them to sit beside the tiles
// rather than behind them. Like the other planets, the ring's far side passes
// behind the planet: it's drawn whole first, then its near half again on top.
export default function PageDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none hidden min-[1220px]:block">
      <svg viewBox="0 0 160 160" className="absolute right-1 top-[120px] h-[110px] w-[110px]">
        <defs>
          <clipPath id="decor-planet-ring-front">
            {/* everything below a line through the ring's centre, at its -20° tilt */}
            <path d="M-50 18.2 L50 -18.2 L50 40 L-50 40 Z" />
          </clipPath>
        </defs>
        <g transform="translate(92 70)">
          <ellipse rx="40" ry="9" fill="none" stroke="#f6b89a" strokeWidth="4" transform="rotate(-20)" />
          <circle r="22" fill="#e9e2f4" />
          <path d="M-22 0 A22 22 0 0 0 22 0 Z" fill="#c9bde3" />
          <g clipPath="url(#decor-planet-ring-front)">
            <ellipse rx="40" ry="9" fill="none" stroke="#f6b89a" strokeWidth="4" transform="rotate(-20)" />
          </g>
        </g>
        <path d="M30 21 Q30 30 39 30 Q30 30 30 39 Q30 30 21 30 Q30 30 30 21 Z" fill="#f2c14e" />
        <path d="M140 133 Q140 140 147 140 Q140 140 140 147 Q140 140 133 140 Q140 140 140 133 Z" fill="#2f6b4f" />
        <path d="M24 115 Q24 120 29 120 Q24 120 24 125 Q24 120 19 120 Q24 120 24 115 Z" fill="#e8553d" />
        <circle cx="60" cy="140" r="2.5" fill="#2f6b4f" />
        <circle cx="148" cy="20" r="2" fill="#2f6b4f" />
      </svg>
      <svg viewBox="0 0 120 200" className="absolute bottom-20 left-1 h-[166px] w-[100px]">
        <circle cx="50" cy="60" r="16" fill="#f4f1ea" stroke="#e8553d" strokeWidth="2" />
        <circle cx="57" cy="54" r="14" fill="#f4f1ea" />
        <path d="M90 122 Q90 130 98 130 Q90 130 90 138 Q90 130 82 130 Q90 130 90 122 Z" fill="#f2c14e" />
        <path d="M30 164 Q30 170 36 170 Q30 170 30 176 Q30 170 24 170 Q30 170 30 164 Z" fill="#2f6b4f" />
        <circle cx="100" cy="30" r="2.5" fill="#e8553d" />
        <circle cx="14" cy="110" r="2" fill="#2f6b4f" />
      </svg>
    </div>
  )
}
