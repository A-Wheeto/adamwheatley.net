'use client'

import { useEffect, useState } from 'react'

const WORDS = ['Rails apps', 'Next.js sites', 'tools teachers use', 'things that last']
const LAST = WORDS.length - 1
const INTERVAL_MS = 2200

// The "I build ___" line in the hero. It steps through the words once and stops
// on the last one, so nothing keeps changing on screen (WCAG 2.2.2). Visitors
// who prefer reduced motion see the last word straight away.
//
// Every version of the line sits in the same grid cell with only the current one
// visible, so the line always takes the space of the longest version and the
// content below doesn't jump as the words change.
export default function RotatingLine({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= LAST) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(
      () => setIndex(reduceMotion ? LAST : index + 1),
      reduceMotion ? 0 : INTERVAL_MS,
    )
    return () => clearTimeout(timer)
  }, [index])

  return (
    <p className={`grid ${className ?? ''}`}>
      {WORDS.map((word, i) => (
        <span key={word} className={`[grid-area:1/1] ${i === index ? '' : 'invisible'}`}>
          I build{' '}
          {/* On narrow columns "tools teachers use" can't share a line with "I build",
              so every word goes on its own line there and the height never changes. */}
          <span className="whitespace-nowrap rounded-[10px] bg-sage px-2.5 text-sage-ink @max-[440px]:mt-1 @max-[440px]:block @max-[440px]:w-fit">
            {word}
          </span>
        </span>
      ))}
    </p>
  )
}
