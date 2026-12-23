import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import PageDecor from '@/components/PageDecor'
import SoloSticker from '@/components/home/SoloSticker'
import { eyebrow } from '@/components/styles'

// Layout follows the "Case study: ClipdIn" board. The page is a container: four
// columns on desktop, two once it's narrower than 900px, one below 560px.
// The facts and numbers come from the ClipdIn repo (README, issues and pull
// requests, June to August 2026).

export const metadata: Metadata = {
  title: 'ClipdIn case study',
  description:
    'ClipdIn is a climbing partner app I designed, built and run on my own, with Next.js, TypeScript and Postgres on Neon.',
  alternates: { canonical: '/projects/clipdin' },
  // The preview image is opengraph-image.png in this folder.
  openGraph: {
    type: 'article',
    locale: 'en_GB',
    url: '/projects/clipdin',
    siteName: 'Adam Wheatley Portfolio',
    title: 'ClipdIn case study | Adam Wheatley',
    description: 'A climbing partner app I designed, built and run on my own.',
  },
}

const tile = 'rounded-[28px] p-8 @max-[560px]:p-6'
const sectionNumber = 'text-[40px] font-extrabold leading-10 tracking-[-0.04em]'
const sectionHeading = 'text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]'
const body = 'flex flex-col gap-3 text-[17px] leading-7'

const stack = [
  'Next.js', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'Neon Postgres', 'Auth.js',
  'Resend', 'Leaflet', 'Vitest', 'Vercel', 'Sentry', 'Vercel Analytics',
]

const stats = [
  { value: '500+', label: 'commits' },
  { value: '147', label: 'pull requests merged' },
  { value: '129', label: 'issues closed' },
]

export default function ClipdInCaseStudy() {
  return (
    <div className="@container relative min-h-screen overflow-hidden">
      <PageDecor />

      <div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-4 px-8 pb-16 pt-10 @max-[620px]:px-4 @max-[620px]:pb-10 @max-[620px]:pt-4">
        <SiteHeader
          className="mb-5 items-center"
          logoClassName="-my-2.5 -ml-2.5"
          logoWidth={108}
          next={{ href: '/projects/teachcomputing', label: 'Next: TeachComputing.org' }}
        />

        <main className="grid grid-cols-4 gap-4 @max-[900px]:grid-cols-2 @max-[560px]:grid-cols-1">
          <section className="relative col-span-2 row-span-2 flex min-h-[360px] flex-col justify-between gap-6 rounded-[28px] bg-white p-9 @max-[900px]:row-span-1 @max-[560px]:col-span-1 @max-[560px]:min-h-0 @max-[560px]:p-6">
            <p className="self-start rounded-full bg-mist px-3 py-1.5 text-[13px] font-bold">
              Case study · personal project
            </p>
            <SoloSticker className="absolute right-[22px] top-[18px] h-[120px] w-[156px] overflow-visible @max-[560px]:right-2 @max-[560px]:top-2 @max-[560px]:h-[85px] @max-[560px]:w-[110px]" />
            <div>
              <h1 className="mb-4 text-[56px] font-extrabold leading-[58px] tracking-[-0.04em] @max-[560px]:text-[40px] @max-[560px]:leading-[44px]">
                ClipdIn
              </h1>
              <p className="max-w-[34ch] text-[19px] leading-[30px] text-ink-muted @max-[560px]:text-[17px] @max-[560px]:leading-[27px]">
                A climbing partner app I designed, built and run on my own. Find sessions at walls and crags
                near you, RSVP, chat with the group, or post your own.
              </p>
            </div>
          </section>

          {/* The signed-out landing page, taken at 1180x762 so it matches the tile's shape on desktop.
              When the tiles stack, the tile takes the screenshot's own shape so nothing is cropped. */}
          <div className="relative col-span-2 row-span-2 min-h-[360px] overflow-hidden rounded-[28px] border border-oat-line bg-mist @max-[900px]:row-span-1 @max-[900px]:aspect-[1180/762] @max-[900px]:min-h-0 @max-[560px]:col-span-1">
            <Image
              src="/images/projects/clipdin.png"
              alt="The ClipdIn landing page: “Find climbing partners” over a photo of a climber on a sea cliff, a Browse sessions button, and three steps: find a session, RSVP, meet and climb."
              fill
              sizes="(max-width: 900px) 100vw, 600px"
              className="object-cover object-top"
              priority
            />
          </div>

          <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-oat @max-[560px]:col-span-1`}>
            <h2 className={`${eyebrow} text-[13px] text-ink-muted`}>Built with</h2>
            <ul className="flex flex-wrap gap-2">
              {stack.map((item) => (
                <li key={item} className="rounded-full border border-oat-line bg-white px-3.5 py-2 text-sm font-bold">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={`${tile} col-span-2 flex flex-col justify-between gap-[18px] bg-forest text-white @max-[560px]:col-span-1`}>
            <div className="flex flex-col gap-2">
              <h2 className={`${eyebrow} text-[13px] text-mint-line`}>Take a look</h2>
              <p className="text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]">
                Launching soon at clipdin.com
              </p>
              <p className="text-base leading-[25px] text-mint-line">
                One layout for phone and desktop, and it installs to your home screen like an app.
              </p>
            </div>
            <a
              href="https://clipdin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start rounded-full bg-white px-6 py-4 text-[17px] font-extrabold text-ink transition-[background-color,color,translate] duration-150 focus-visible:outline-white hover:bg-sage hover:text-sage-ink motion-safe:hover:-translate-y-0.5"
            >
              Visit clipdin.com <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </section>

          <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-white @max-[560px]:col-span-1`}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className={sectionNumber}>01</span>
              <span className={`${eyebrow} text-[13px] text-ink-muted`}>The problem</span>
            </p>
            <h2 className={sectionHeading}>Climbing is better with someone</h2>
            <div className={`${body} text-ink-muted`}>
              <p>
                I was always organising climbing sessions with friends over text. One place where people can
                arrange sessions and meet up to climb is much easier, and it encourages the social side of
                climbing.
              </p>
              <p>
                On ClipdIn, hosts post a session (a wall or crag, a time, a grade range and the vibe they&apos;re
                after), and other climbers browse what&apos;s on near them, RSVP and sort out the details in the
                session&apos;s group chat.
              </p>
            </div>
          </section>

          <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-ink text-cream @max-[560px]:col-span-1`}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className={sectionNumber}>02</span>
              <span className={`${eyebrow} text-[13px] text-sage-muted`}>The hardest part</span>
            </p>
            <h2 className={sectionHeading}>Running it properly, on my own</h2>
            <div className={`${body} text-[#e7efe4]`}>
              <p>
                ClipdIn is built to hold real people&apos;s accounts and messages, and there&apos;s no team to
                catch my mistakes. So each environment has its own database, migrations run on deploy and stop
                it if they fail, and the demo-data script refuses to touch production. Every push runs linting,
                type checks and unit, component and integration tests.
              </p>
              <p>
                A review of the code still turned up bugs a second pair of eyes would have caught: a rate limiter
                you could beat by sending requests at the same time, a form that let a host change who owned a
                session, and sessions showing an hour late during British Summer Time. I fixed them all in
                August 2026.
              </p>
            </div>
          </section>

          {/* Text on the left, a phone-sized Discover screenshot on the right. They stack below 900px. */}
          <section className={`${tile} col-span-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-10 bg-white @max-[900px]:col-span-2 @max-[900px]:grid-cols-1 @max-[560px]:col-span-1`}>
            <div className="flex flex-col gap-3.5">
              <p className="flex items-center gap-3">
                <span aria-hidden="true" className={sectionNumber}>03</span>
                <span className={`${eyebrow} text-[13px] text-ink-muted`}>The result</span>
              </p>
              <h2 className={sectionHeading}>Ready for launch</h2>
              <div className={`${body} max-w-[75ch] text-ink-muted`}>
                <p>
                  ClipdIn runs in production at clipdin.com ahead of its public launch, and I own all of it:
                  design, front end, data, hosting and monitoring. Alongside sessions, RSVPs and group chat, it
                  has a map of what&apos;s on, reminder and welcome emails, reporting and moderation tools, and
                  account export and deletion.
                </p>
                <p>
                  Next: the public launch, then a waitlist for full sessions, push notifications and pages for
                  individual climbing walls.
                </p>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                <dl className="flex flex-wrap gap-x-10 gap-y-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse">
                      <dt className="text-sm font-bold text-ink-muted">{stat.label}</dt>
                      <dd className="text-[40px] font-extrabold leading-[44px] tracking-[-0.04em]">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm text-ink-muted">In the first two months, June to August 2026.</p>
              </div>
            </div>
            {/* Signed-out Discover feed on a 390px-wide phone. The only person shown is me. */}
            <figure className="w-[240px] justify-self-center">
              <div className="overflow-hidden rounded-[30px] border-[6px] border-ink bg-mist shadow-[0_14px_30px_rgba(28,43,34,0.15)]">
                <Image
                  src="/images/projects/clipdin-discover.png"
                  alt="The ClipdIn Discover feed on a phone: upcoming indoor bouldering sessions, each with a date, venue, grade or level, how many are going and an Attend button."
                  width={780}
                  height={1688}
                  sizes="240px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2.5 text-center text-sm text-ink-muted">Discover, on a phone</figcaption>
            </figure>
          </section>

          <Link
            href="/projects/teachcomputing"
            className="col-span-4 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-peach p-9 transition-[translate,box-shadow] duration-200 hover:shadow-[0_14px_30px_rgba(28,43,34,0.10)] motion-safe:hover:-translate-y-1 @max-[900px]:col-span-2 @max-[560px]:col-span-1 @max-[560px]:p-6"
          >
            <span>
              <span className={`${eyebrow} mb-2 block text-[13px] text-peach-ink`}>Next case study</span>
              <span className="block text-4xl font-extrabold leading-10 tracking-[-0.03em] @max-[560px]:text-[28px] @max-[560px]:leading-[34px]">
                TeachComputing.org
              </span>
              <span className="mt-1.5 block text-base text-peach-ink">The platform I lead at STEM Learning</span>
            </span>
            <span aria-hidden="true" className="text-[40px] font-extrabold">→</span>
          </Link>
        </main>
      </div>
    </div>
  )
}
