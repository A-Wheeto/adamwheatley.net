import Link from 'next/link'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/site'
import LogoMark from '@/components/home/LogoMark'
import { buttonHover } from '@/components/styles'

// Logo and main navigation used at the top of each redesigned page.
// The pill sizes shrink once the nearest @container is narrower than 620px,
// so every page that uses this must sit inside an element with @container.
// Below 620px the links get a row of their own under the logo, and the "Next" link
// moves up beside the logo, so nothing hangs off the right-hand edge.

const pill = `rounded-full px-[15px] py-[9px] text-sm font-bold ${buttonHover} @max-[620px]:px-[11px] @max-[620px]:py-[7px] @max-[620px]:text-[13px] @max-[375px]:px-[8px] @max-[375px]:text-xs`
const pillLight = `${pill} bg-white hover:bg-sage hover:text-sage-ink`
const pillCurrent = `${pill} bg-sage text-sage-ink`
const pillDark = `${pill} bg-ink text-cream hover:bg-forest`
// Peach, like the "Next case study" card at the bottom of the page, so the two read as a pair.
const pillNext = `${pill} group inline-flex items-center gap-1.5 bg-peach text-peach-deep hover:bg-peach-ink hover:text-white @max-[375px]:gap-1`

type Props = {
  // The page this header is on, so its link is marked as the current page.
  current?: 'about'
  className?: string
  logoClassName?: string
  logoWidth?: number
  // An extra outlined link after the nav, to the next case study. The label is the page's name;
  // "Next:" is added in front (and only read out on the narrowest screens, to save space).
  next?: { href: string; label: string }
}

export default function SiteHeader({ current, className = '', logoClassName = '', logoWidth, next }: Props) {
  return (
    <header className={`flex flex-wrap justify-between gap-3 @max-[620px]:gap-y-6 ${className}`}>
      <Link
        href="/"
        aria-label="Adam Wheatley, home"
        className={`logo-link relative z-[5] block leading-[0] ${logoClassName}`}
      >
        <LogoMark width={logoWidth} />
      </Link>
      {/* On narrow screens this wrapper drops out of the layout (display: contents), so the nav
          and the "Next" link can be placed on separate rows. */}
      <div className="flex flex-wrap items-center justify-end gap-2 @max-[620px]:contents">
        <nav
          aria-label="Main"
          className="flex flex-wrap justify-end gap-2 @max-[620px]:order-2 @max-[620px]:w-full @max-[620px]:justify-start @max-[480px]:justify-between @max-[620px]:gap-1.5 @max-[375px]:gap-1"
        >
          <Link
            href="/about"
            aria-current={current === 'about' ? 'page' : undefined}
            className={current === 'about' ? pillCurrent : pillLight}
          >
            About
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={pillLight}>GitHub</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={pillLight}>LinkedIn</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={pillDark}>Get in touch</a>
        </nav>
        {next && (
          <Link href={next.href} className={`${pillNext} ml-2 @max-[620px]:order-1 @max-[620px]:ml-0`}>
            <span className="font-semibold text-peach-ink transition-colors duration-150 group-hover:text-peach @max-[360px]:sr-only">
              Next<span className="sr-only">:</span>
            </span>
            <span>{next.label}</span>
            <span aria-hidden="true" className="transition-transform duration-150 motion-safe:group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        )}
      </div>
    </header>
  )
}
