import Link from 'next/link'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/site'
import HomeIllustration from '@/components/home/HomeIllustration'
import LogoMark from '@/components/home/LogoMark'
import CareerSteps from '@/components/home/CareerSteps'
import SoloSticker from '@/components/home/SoloSticker'
import LeadSticker from '@/components/home/LeadSticker'
import RotatingWord from '@/components/home/RotatingWord'

// Layout follows the "Home with illustration (one screen)" board. On wide screens
// it's one screen: illustration on the left, content on the right. Below 900px
// the illustration becomes a banner above the content and the page scrolls.
// The content column is a container, so the tiles stack once that column (not
// the viewport) is narrower than 620px.

const buttonHover = 'transition-[background-color,border-color,color,translate] duration-150 motion-safe:hover:-translate-y-0.5'
const pill = `rounded-full px-[15px] py-[9px] text-sm font-bold ${buttonHover} @max-[620px]:px-[11px] @max-[620px]:py-[7px] @max-[620px]:text-[13px]`
const pillLight = `${pill} bg-white hover:bg-sage hover:text-sage-ink`
const pillDark = `${pill} bg-ink text-cream hover:bg-forest`
const tile = 'rounded-3xl motion-safe:transition-transform motion-safe:duration-200'
const tileWobble = `${tile} motion-safe:hover:-translate-y-[3px] motion-safe:hover:-rotate-[0.3deg]`
const tileLink = `${tile} project-tile relative flex flex-col gap-2 bg-white px-6 py-[22px] hover:shadow-[0_14px_30px_rgba(28,43,34,0.10)] motion-safe:hover:-translate-y-1`
const sticker = 'absolute -right-[30px] h-[100px] w-[130px] overflow-visible @max-[620px]:-right-2 @max-[620px]:-top-[30px] @max-[620px]:h-[85px] @max-[620px]:w-[110px]'
const eyebrow = 'text-xs font-bold uppercase tracking-[0.08em]'

export default function HomePage() {
  return (
    <div className="flex h-screen min-h-[760px] overflow-hidden max-[900px]:h-auto max-[900px]:flex-col max-[900px]:overflow-visible">
      <div aria-hidden="true" className="relative w-[44%] flex-none overflow-hidden bg-ink max-[900px]:h-[360px] max-[900px]:w-full">
        <HomeIllustration />
      </div>

      <main className="@container min-w-0 flex-1 overflow-auto max-[900px]:overflow-visible">
        <div className="mx-auto flex min-h-full max-w-[820px] flex-col justify-center gap-3 px-9 py-3.5 @max-[620px]:p-4">
          <header className="flex flex-wrap items-start justify-between gap-3 @max-[620px]:justify-start">
            <Link
              href="/"
              aria-label="Adam Wheatley, home"
              className="relative z-[5] -mb-[46px] -ml-2.5 -mt-1.5 block leading-[0] @max-[620px]:hidden"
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

          <section className={`${tileWobble} flex flex-col gap-2.5 bg-white px-8 pb-[22px] pt-[34px]`}>
            <h1 className="text-[60px] font-extrabold leading-[62px] tracking-[-0.04em] @max-[620px]:text-[44px] @max-[620px]:leading-[46px]">
              Hi, I&apos;m Adam.
            </h1>
            <p className="text-2xl font-bold leading-[34px]">
              I build <RotatingWord />
            </p>
            <p className="max-w-[60ch] text-[17px] leading-[27px] text-ink-muted">
              I like software that&apos;s simple to use and easy to keep running. I started out on the IT
              support desk, so I&apos;ve seen what happens when it isn&apos;t.
            </p>
          </section>

          <div className="grid grid-cols-2 gap-3 @max-[620px]:grid-cols-1">
            <section className={`${tileWobble} flex flex-col gap-2.5 bg-ink px-6 py-[22px] text-cream`}>
              <h2 className={`${eyebrow} text-sage-muted`}>Right now</h2>
              <p className="text-[17px] font-semibold leading-[25px]">
                Leading development on TeachComputing.org at STEM Learning, with a Ruby and Rails
                upgrade shipped this year.
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
                {['Ruby on Rails', 'Rails upgrade', 'Strapi 5'].map((chip) => (
                  <li key={chip} className="rounded-full bg-pine px-[11px] py-[5px] text-[12.5px] font-bold text-sage">
                    {chip}
                  </li>
                ))}
              </ul>
            </section>

            <section className={`${tileWobble} flex flex-col justify-between gap-3 bg-peach px-6 py-[22px]`}>
              <CareerSteps />
              <p className="flex items-end gap-4">
                <span className="text-[80px] font-extrabold leading-[64px] tracking-[-0.05em]">8</span>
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
                className={`rounded-full border-2 border-mint-line px-[18px] py-3 text-[15px] font-extrabold text-white hover:border-white hover:bg-white/15 ${buttonHover}`}
              >
                More about me
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`rounded-full bg-white px-[18px] py-3 text-[15px] font-extrabold text-ink hover:bg-sage hover:text-sage-ink ${buttonHover}`}
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
