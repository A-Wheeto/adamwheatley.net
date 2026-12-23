import Link from 'next/link'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/site'
import LogoMark from '@/components/home/LogoMark'
import { buttonHover } from '@/components/styles'

// Logo and main navigation used at the top of each redesigned page.
// The pill sizes shrink once the nearest @container is narrower than 620px,
// so every page that uses this must sit inside an element with @container.

const pill = `rounded-full px-[15px] py-[9px] text-sm font-bold ${buttonHover} @max-[620px]:px-[11px] @max-[620px]:py-[7px] @max-[620px]:text-[13px]`
const pillLight = `${pill} bg-white hover:bg-sage hover:text-sage-ink`
const pillCurrent = `${pill} bg-sage text-sage-ink`
const pillDark = `${pill} bg-ink text-cream hover:bg-forest`
const pillOutline = `${pill} border-2 border-ink !px-[13px] !py-[7px] hover:bg-ink hover:text-cream @max-[620px]:!px-[9px] @max-[620px]:!py-[5px]`

type Props = {
  // The page this header is on, so its link is marked as the current page.
  current?: 'about'
  className?: string
  logoClassName?: string
  logoWidth?: number
  // An extra outlined link at the end of the nav, e.g. to the next case study.
  next?: { href: string; label: string }
}

export default function SiteHeader({ current, className = '', logoClassName = '', logoWidth, next }: Props) {
  return (
    <header className={`flex flex-wrap justify-between gap-3 ${className}`}>
      <Link
        href="/"
        aria-label="Adam Wheatley, home"
        className={`logo-link relative z-[5] block leading-[0] ${logoClassName}`}
      >
        <LogoMark width={logoWidth} />
      </Link>
      <nav aria-label="Main" className="flex flex-wrap justify-end gap-2 @max-[620px]:gap-1.5">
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
        {next && (
          <Link href={next.href} className={pillOutline}>
            {next.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </header>
  )
}
