import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import PageDecor from '@/components/PageDecor'
import LeadSticker from '@/components/home/LeadSticker'
import { eyebrow } from '@/components/styles'

// Layout follows the "Case study: TeachComputing" board, on the same grid as the ClipdIn page:
// four columns on desktop, two once it's narrower than 900px, one below 560px.
// Everything here can be checked against public sources: the live site and the public
// teachcomputing.org repo (December 2026). Internal figures such as analytics and costs are left out.

export const metadata: Metadata = {
  title: 'TeachComputing.org case study',
  description:
    'How I lead development on TeachComputing.org: two Rails upgrades from 6.1 to 8.1, a Strapi 5 upgrade and a CI test job three times faster.',
  alternates: { canonical: '/projects/teachcomputing' },
  // The preview image is opengraph-image.png in this folder.
  openGraph: {
    type: 'article',
    locale: 'en_GB',
    url: '/projects/teachcomputing',
    siteName: 'Adam Wheatley Portfolio',
    title: 'TeachComputing.org case study | Adam Wheatley',
    description: 'The National Centre for Computing Education platform I lead development on at STEM Learning.',
  },
}

const tile = 'rounded-[28px] p-8 @max-[560px]:p-6'
const sectionNumber = 'text-[40px] font-extrabold leading-10 tracking-[-0.04em]'
const sectionHeading = 'text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]'
const body = 'flex flex-col gap-3 text-[17px] leading-7'

const stack = [
  'Ruby on Rails', 'PostgreSQL', 'ViewComponent', 'Stimulus', 'RSpec', 'Sidekiq',
  'Strapi', 'Microsoft Dynamics', 'Heroku', 'CircleCI', 'Sentry',
]

const stats = [
  { value: '6.1 → 8.1', label: 'Rails, over two upgrades' },
  { value: '3×', label: 'faster CI test job' },
  { value: '949', label: 'of my commits on main' },
]

// The leadership side: work I planned or went looking for, not just what was asked for.
const leadWork = [
  {
    title: 'Planned and built',
    detail: 'the secondary certificate refresh, including carrying teachers’ achievements over to the new certificate.',
  },
  {
    title: 'Upgrades',
    detail: 'Rails 6.1 to 8.1, and the Strapi CMS to version 5, with the Isaac Computer Science pages moved into it.',
  },
  {
    title: 'Security',
    detail: 'tighter checks on the enrol and unenrol endpoints, and regular dependency updates.',
  },
  {
    title: 'Looked after the rest',
    detail: 'clearer, faster course components, and leftover code from a retired integration removed.',
  },
]

// Reads "6.1 → 8.1" as "6.1 to 8.1" in a screen reader.
function StatValue({ value }: { value: string }) {
  const [from, to] = value.split(' → ')
  if (to === undefined) return value
  return (
    <>
      {from} <span aria-hidden="true">→</span>
      <span className="sr-only"> to </span> {to}
    </>
  )
}

export default function TeachComputingCaseStudy() {
  return (
    <div className="@container relative min-h-screen overflow-hidden">
      <PageDecor />

      <div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-4 px-8 pb-16 pt-10 @max-[620px]:px-4 @max-[620px]:pb-10 @max-[620px]:pt-4">
        <SiteHeader
          className="mb-5 items-center"
          logoClassName="-my-2.5 -ml-2.5"
          logoWidth={108}
          next={{ href: '/projects/clipdin', label: 'Next: ClipdIn' }}
        />

        <main className="grid grid-cols-4 gap-4 @max-[900px]:grid-cols-2 @max-[560px]:grid-cols-1">
          <section className="relative col-span-2 row-span-2 flex min-h-[360px] flex-col justify-between gap-6 rounded-[28px] bg-white p-9 @max-[900px]:row-span-1 @max-[560px]:col-span-1 @max-[560px]:min-h-0 @max-[560px]:p-6">
            <p className="self-start rounded-full bg-blush px-3 py-1.5 text-[13px] font-bold">
              Case study · work
            </p>
            {/* Smaller where the four-column hero is narrowest, so it stays clear of the heading. */}
            <LeadSticker className="absolute right-[22px] top-[14px] h-[110px] w-[143px] overflow-visible @min-[900px]:@max-[1180px]:right-3 @min-[900px]:@max-[1180px]:top-2.5 @min-[900px]:@max-[1180px]:h-[78px] @min-[900px]:@max-[1180px]:w-[101px] @max-[560px]:right-2 @max-[560px]:top-2 @max-[560px]:h-[78px] @max-[560px]:w-[101px]" />
            <div>
              {/* "TeachComputing.org" is one long word, so its size follows the page width to stay on one line. */}
              <h1 className="mb-4 text-[length:min(48px,3.8cqw)] font-extrabold leading-[1.08] tracking-[-0.04em] @max-[900px]:text-[length:min(48px,8cqw)] @max-[560px]:text-[length:7.5cqw]">
                TeachComputing.org
              </h1>
              <p className="max-w-[42ch] text-[19px] leading-[30px] text-ink-muted @max-[560px]:text-[17px] @max-[560px]:leading-[27px]">
                The National Centre for Computing Education&apos;s platform, where computing teachers find
                courses, track their progress and earn certificates. I lead its development at STEM Learning.
              </p>
            </div>
          </section>

          {/* The public homepage, taken at 1180x762 so it matches the tile's shape on desktop.
              When the tiles stack, the tile takes the screenshot's own shape so nothing is cropped. */}
          <div className="relative col-span-2 row-span-2 min-h-[360px] overflow-hidden rounded-[28px] border border-oat-line bg-blush @max-[900px]:row-span-1 @max-[900px]:aspect-[1180/762] @max-[900px]:min-h-0 @max-[560px]:col-span-1">
            <Image
              src="/images/projects/teachcomputing-home.png"
              alt="The TeachComputing.org homepage: “Helping you teach computing”, with free courses, certification, teaching resources and guidance listed for teachers, schools and trusts, and Join for free and Learn more about us buttons."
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
              <h2 className={`${eyebrow} text-[13px] text-mint-line`}>See it live</h2>
              <p className="text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]">
                Free courses for computing teachers
              </p>
              <p className="text-base leading-[25px] text-mint-line">
                Courses for every experience level (free for state-funded educators), nationally recognised
                certification and curriculum resources.
              </p>
            </div>
            <a
              href="https://teachcomputing.org"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start rounded-full bg-white px-6 py-4 text-[17px] font-extrabold text-ink transition-[background-color,color,translate] duration-150 focus-visible:outline-white hover:bg-sage hover:text-sage-ink motion-safe:hover:-translate-y-0.5"
            >
              Visit teachcomputing.org <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </section>

          <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-white @max-[560px]:col-span-1`}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className={sectionNumber}>01</span>
              <span className={`${eyebrow} text-[13px] text-ink-muted`}>The problem</span>
            </p>
            <h2 className={sectionHeading}>A busy platform that has to keep moving</h2>
            <div className={`${body} text-ink-muted`}>
              <p>
                TeachComputing.org has been running since 2018. Teachers use it to find and join courses,
                work towards certificates and pick up teaching resources. Behind the scenes it talks to STEM
                Learning&apos;s sign-in, its Microsoft Dynamics CRM and a Strapi CMS, and it sends teachers to
                ClassMarker for the exams that lead to their certificates.
              </p>
              <p>
                All of that has to keep working through the school year while the code underneath it ages.
                When I joined in 2024 it was still on Rails 6.1, using the framework defaults from 6.0.
              </p>
            </div>
          </section>

          <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-ink text-cream @max-[560px]:col-span-1`}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className={sectionNumber}>02</span>
              <span className={`${eyebrow} text-[13px] text-sage-muted`}>The hardest part</span>
            </p>
            <h2 className={sectionHeading}>Two Rails upgrades, with teachers still using it</h2>
            <div className={`${body} text-[#e7efe4]`}>
              <p>
                I took the app from Rails 6.1 to 7.1 in January 2025. For 8.1, in June and July 2026, I planned
                the work in steps: first switch on the 7.1 framework defaults it had never adopted, then move to
                Rails 8.0 and ViewComponent 4, then to 8.1. That way I fixed one set of breakages at a time while
                teachers kept using the site.
              </p>
              <p>
                The breaking changes were small but everywhere: Rails 8 dropped the old way of declaring enums,
                ViewComponent renamed the settings behind its component previews, and some time arithmetic had
                to change for 8.1.
              </p>
            </div>
          </section>

          <section className={`${tile} col-span-4 flex flex-col gap-3.5 bg-lilac @max-[900px]:col-span-2 @max-[560px]:col-span-1`}>
            <h2 className={`${eyebrow} text-[13px] text-lilac-ink`}>How I lead it</h2>
            <p className={sectionHeading}>Lead Rails developer</p>
            <p className="max-w-[75ch] text-[17px] leading-7 text-lilac-deep">
              As well as building what&apos;s asked for, I decide what the codebase needs next and go looking for
              parts of the site that need attention.
            </p>
            <ul className="grid grid-cols-2 gap-2.5 pt-1 @max-[760px]:grid-cols-1">
              {leadWork.map((item) => (
                <li key={item.title} className="rounded-2xl bg-white/70 px-4 py-3 text-base leading-6 text-lilac-deep">
                  <b className="font-extrabold text-ink">{item.title}</b>: {item.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className={`${tile} col-span-4 flex flex-col gap-3.5 bg-white @max-[900px]:col-span-2 @max-[560px]:col-span-1`}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className={sectionNumber}>03</span>
              <span className={`${eyebrow} text-[13px] text-ink-muted`}>The result</span>
            </p>
            <h2 className={sectionHeading}>On Rails 8.1, with faster deploys</h2>
            <div className={`${body} max-w-[75ch] text-ink-muted`}>
              <p>
                Rails 8.1 shipped in July 2026. By then the CI test job took more than 15 minutes and was holding
                up deploys, so in October I made it about three times faster: the tests now run across four
                parallel streams with their own databases, compiled assets are cached and Chrome comes
                preinstalled.
              </p>
              <p>Next: Ruby 3.4.</p>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              <dl className="flex flex-wrap gap-x-10 gap-y-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="text-sm font-bold text-ink-muted">{stat.label}</dt>
                    <dd className="text-[40px] font-extrabold leading-[44px] tracking-[-0.04em]">
                      <StatValue value={stat.value} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-ink-muted">As of December 2026.</p>
            </div>
          </section>

          <Link
            href="/projects/clipdin"
            className="col-span-4 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-peach p-9 transition-[translate,box-shadow] duration-200 hover:shadow-[0_14px_30px_rgba(28,43,34,0.10)] motion-safe:hover:-translate-y-1 @max-[900px]:col-span-2 @max-[560px]:col-span-1 @max-[560px]:p-6"
          >
            <span>
              <span className={`${eyebrow} mb-2 block text-[13px] text-peach-ink`}>Next case study</span>
              <span className="block text-4xl font-extrabold leading-10 tracking-[-0.03em] @max-[560px]:text-[28px] @max-[560px]:leading-[34px]">
                ClipdIn
              </span>
              <span className="mt-1.5 block text-base text-peach-ink">A climbing partner app I built on my own</span>
            </span>
            <span aria-hidden="true" className="text-[40px] font-extrabold">→</span>
          </Link>
        </main>
      </div>
    </div>
  )
}
