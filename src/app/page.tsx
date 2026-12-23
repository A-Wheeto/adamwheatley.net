import Link from 'next/link'
import { CAREER_START, CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, yearsSince } from '@/data/site'
import HomeIllustration from '@/components/home/HomeIllustration'
import LogoMark from '@/components/home/LogoMark'
import CareerSteps from '@/components/home/CareerSteps'
import SoloSticker from '@/components/home/SoloSticker'
import LeadSticker from '@/components/home/LeadSticker'
import RotatingLine from '@/components/home/RotatingLine'

// Layout follows the "Home with illustration (one screen)" board. From 1120px
// wide the illustration sits on the left and stays put while the page scrolls.
// The panel's width is worked out in globals.css (.home-art-panel): half the
// screen where there's room, as on 1920x1080;
// on screens tall enough (about 900px) everything fits without scrolling.
// Narrower than that, the illustration becomes a banner above the content.
// The content column is a container, so the tiles stack once that column (not
// the viewport) is narrower than 620px.

// Rebuild once a day so "years in tech" ticks over without a deploy.
export const revalidate = 86400

const buttonHover = 'transition-[background-color,border-color,color,translate] duration-150 motion-safe:hover:-translate-y-0.5'
const pill = `rounded-full px-[15px] py-[9px] text-sm font-bold ${buttonHover} @max-[620px]:px-[11px] @max-[620px]:py-[7px] @max-[620px]:text-[13px]`
const pillLight = `${pill} bg-white hover:bg-sage hover:text-sage-ink`
const pillDark = `${pill} bg-ink text-cream hover:bg-forest`
// Only the tiles that are links move on hover, so the others don't look clickable.
const tileLink = `rounded-3xl motion-safe:transition-transform motion-safe:duration-200 project-tile relative flex flex-col gap-2 bg-white px-6 py-[22px] hover:shadow-[0_14px_30px_rgba(28,43,34,0.10)] motion-safe:hover:-translate-y-1`
const sticker = 'absolute -right-[30px] h-[100px] w-[130px] overflow-visible @max-[620px]:-right-2 @max-[620px]:-top-[30px] @max-[620px]:h-[85px] @max-[620px]:w-[110px]'
const eyebrow = 'text-xs font-bold uppercase tracking-[0.08em]'
const contactButton = `rounded-full px-[18px] py-3 text-[15px] font-extrabold focus-visible:outline-white ${buttonHover}`

export default function HomePage() {
  return (
    <div className="min-[1120px]:flex">
      <div
        aria-hidden="true"
        className="relative h-[360px] overflow-hidden bg-ink min-[1120px]:sticky min-[1120px]:top-0 min-[1120px]:h-screen min-[1120px]:w-1/2 home-art-panel min-[1120px]:flex-none"
      >
        <HomeIllustration />
      </div>

      <div className="@container min-w-0 flex-1 min-[1120px]:flex min-[1120px]:min-h-screen min-[1120px]:flex-col min-[1120px]:justify-center">
        {/* .home-content scales up on very large screens (globals.css) */}
        <div className="home-content mx-auto flex w-full max-w-[820px] flex-col gap-3 px-9 py-3.5 @max-[620px]:p-4">
          <header className="flex flex-wrap items-start justify-between gap-3 @max-[620px]:justify-start">
            <Link
              href="/"
              aria-label="Adam Wheatley, home"
              className="logo-link relative z-[5] -mb-[46px] -ml-2.5 -mt-1.5 block leading-[0] @max-[620px]:hidden"
            >
              <LogoMark />
            </Link>
            <nav aria-label="Main" className="flex flex-wrap justify-end gap-2 @max-[620px]:gap-1.5">
              <Link href="/about" className={pillLight}>About</Link>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={pillLight}>GitHub</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={pillLight}>LinkedIn</a>
              <a href={`mailto:${CONTACT_EMAIL}`} className={pillDark}>Get in touch</a>
            </nav>
          </header>

          <main className="flex flex-col gap-3">
            <section className="flex flex-col gap-2.5 rounded-3xl bg-white px-8 pb-[22px] pt-[34px]">
              <h1 className="text-[60px] font-extrabold leading-[62px] tracking-[-0.04em] @max-[620px]:text-[44px] @max-[620px]:leading-[46px]">
                Hi, I&apos;m Adam.
              </h1>
              <RotatingLine className="text-2xl font-bold leading-[34px]" />
              <p className="max-w-[60ch] text-[17px] leading-[27px] text-ink-muted">
                I like software that&apos;s simple to use and easy to keep running. I started out on the IT
                support desk, so I&apos;ve seen what happens when it isn&apos;t.
              </p>
            </section>

            <div className="grid grid-cols-2 gap-3 @max-[620px]:grid-cols-1">
              <section className="flex flex-col gap-2.5 rounded-3xl bg-ink px-6 py-[22px] text-cream">
                <h2 className={`${eyebrow} text-sage-muted`}>Right now</h2>
                <p className="text-[17px] font-semibold leading-[25px]">
                  Leading development on TeachComputing.org at STEM Learning, with a Ruby and Rails
                  upgrade shipped in 2026.
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
                  {['Ruby on Rails', 'Rails upgrade', 'Strapi 5'].map((chip) => (
                    <li key={chip} className="rounded-full bg-pine px-[11px] py-[5px] text-[12.5px] font-bold text-sage">
                      {chip}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="flex flex-col justify-between gap-3 rounded-3xl bg-peach px-6 py-[22px]">
                <CareerSteps />
                <p className="flex items-end gap-4">
                  <span className="text-[80px] font-extrabold leading-[64px] tracking-[-0.05em]">{yearsSince(CAREER_START)}</span>
                  <span className="text-base font-semibold leading-[23px] text-peach-ink">
                    years in tech, from first-line support to full stack
                  </span>
                </p>
              </section>

              <Link href="/projects/clipdin" className={`${tileLink} z-[4]`}>
                <SoloSticker className={`${sticker} -top-9`} />
                <span className={`${eyebrow} text-ink-muted`}>Personal project</span>
                <h2 className="text-2xl font-extrabold leading-7 tracking-[-0.02em]">ClipdIn</h2>
                <span className="text-[15px] leading-[22px] text-ink-muted">
                  A climbing partner app I designed, built and run on my own.
                </span>
                <span className="mt-auto pt-1.5 text-sm font-extrabold">
                  Read the case study <span aria-hidden="true">→</span>
                </span>
              </Link>

              <Link href="/projects/teachcomputing" className={`${tileLink} z-[3]`}>
                <LeadSticker className={`${sticker} -top-[38px]`} />
                <span className={`${eyebrow} text-ink-muted`}>Work at STEM Learning</span>
                <h2 className="text-2xl font-extrabold leading-7 tracking-[-0.02em]">TeachComputing.org</h2>
                <span className="text-[15px] leading-[22px] text-ink-muted">
                  The National Centre for Computing Education&apos;s platform for UK teachers.
                </span>
                <span className="mt-auto pt-1.5 text-sm font-extrabold">
                  Read the case study <span aria-hidden="true">→</span>
                </span>
              </Link>
            </div>

            <section className="flex flex-wrap items-center justify-between gap-3.5 rounded-3xl bg-forest px-7 py-[22px] text-white">
              <h2 className="text-2xl font-extrabold leading-[30px] tracking-[-0.02em]">
                Let&apos;s build something good together.
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/about"
                  className={`${contactButton} border-2 border-mint-line text-white hover:border-white hover:bg-white/15`}
                >
                  More about me
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`${contactButton} bg-white text-ink hover:bg-sage hover:text-sage-ink`}
                >
                  Email me
                </a>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
