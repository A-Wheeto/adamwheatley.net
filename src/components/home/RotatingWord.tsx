'use client'

import { useEffect, useState } from 'react'

const WORDS = ['Rails apps', 'Next.js sites', 'tools teachers use', 'things that last']
const INTERVAL_MS = 2200

// The "I build ___" phrase in the hero. Holds on the first word when the
// visitor prefers reduced motion, and picks up again if that preference changes.
export default function RotatingWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval> | undefined

    const start = () => {
      clearInterval(timer)
      if (query.matches) {
        setIndex(0)
        return
      }
      timer = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), INTERVAL_MS)
    }

    start()
    query.addEventListener('change', start)
    return () => {
      clearInterval(timer)
      query.removeEventListener('change', start)
    }
  }, [])

  return (
    <span className="whitespace-nowrap rounded-[10px] bg-sage px-2.5 text-sage-ink">
      {WORDS[index]}
    </span>
  )
}
