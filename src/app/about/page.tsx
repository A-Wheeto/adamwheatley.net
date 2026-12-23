import type { Metadata } from 'next'
import Link from 'next/link'
import { CAREER_START, CONTACT_EMAIL, inWords, yearsSince } from '@/data/site'
import { experience } from '@/data/experience'
import SiteHeader from '@/components/SiteHeader'
import PageDecor from '@/components/PageDecor'
import { contactButtonOutline, contactButtonSolid, eyebrow } from '@/components/styles'

// Layout follows the "About" board. The page is a container, so the two tile
// columns stack once it's narrower than 760px, whatever the screen size.

// Rebuild once a day so the years in the heading tick over without a deploy.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'About',
  description:
    'Full-stack developer at STEM Learning, leading development on TeachComputing.org. From the IT support desk to Rails and Next.js.',
  alternates: { canonical: '/about' },
  // A page's openGraph replaces the root one entirely, so the image is named again here.
  openGraph: {
    type: 'profile',
    locale: 'en_GB',
    url: '/about',
    siteName: 'Adam Wheatley Portfolio',
    title: 'About Adam Wheatley',
    description: 'Full-stack developer at STEM Learning, leading development on TeachComputing.org.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Adam Wheatley — Full-Stack Developer' }],
  },
}

const tile = 'rounded-[28px] p-7 @max-[620px]:p-5'
const skillGroups = [
  {
    name: 'Code',
    items: ['Ruby on Rails', 'Next.js', 'TypeScript', 'PostgreSQL', 'RSpec', 'Stimulus', 'Python', 'Flask'],
  },
  {
    name: 'Tools and platforms',
    items: [
      'Strapi', 'Contentful', 'Auth0', 'Vercel', 'Fly.io', 'Docker',
      'Sentry', 'GitHub', 'Linear', 'Microsoft Dynamics',
    ],
  },
]
// Each line is TeachComputing work that shipped, and can be checked against the public repo.
const leadWork = [
  { title: 'Rails 6.1 → 8.1', detail: 'two upgrades on TeachComputing.org, and Curriculum to 8.1 too.' },
  { title: 'Strapi 5', detail: 'upgraded the CMS and moved pages such as Isaac Computer Science into it.' },
  { title: 'For teachers', detail: 'clearer course pages, and achievements carried over in the certificate refresh.' },
  { title: 'Security', detail: 'regular dependency updates, and tighter checks on key endpoints.' },
]
// Each chip has its own colour and tilt, so the tile looks hand-placed.
const hobbyGroups = [
  {
    name: 'Active',
    items: [
      { name: 'Climbing', className: 'bg-white -rotate-[4deg]' },
      { name: 'Bouldering', className: 'bg-ink text-cream rotate-[3deg]' },
      { name: 'Running', className: 'bg-sage -rotate-[2deg]' },
      { name: 'Swimming', className: 'bg-white rotate-[2deg]' },
    ],
  },
  {
    name: 'Music',
    items: [
      { name: 'Electric guitar', className: 'bg-ink text-cream -rotate-[3deg]' },
      { name: 'Drums', className: 'bg-white rotate-[4deg]' },
    ],
  },
]

export default function AboutPage() {
  const years = yearsSince(CAREER_START)

  return (
    <div className="@container relative min-h-screen overflow-hidden">
      <PageDecor />

      <div className="relative z-[1] mx-auto flex max-w-[1100px] flex-col gap-4 px-8 pb-16 pt-9 @max-[620px]:px-4 @max-[620px]:pb-10 @max-[620px]:pt-4">
        <SiteHeader current="about" className="mb-5 items-center @max-[620px]:mb-0" logoClassName="-my-2.5 -ml-2.5" logoWidth={108} />

        <main className="flex flex-col gap-4">
          <section className="mt-2 rounded-[28px] bg-white p-9 @max-[620px]:mt-0 @max-[620px]:p-6">
            <p className={`${eyebrow} mb-2.5 text-[13px] text-ink-muted`}>About</p>
            <h1 className="mb-3 text-[52px] font-extrabold leading-[56px] tracking-[-0.04em] @max-[620px]:text-[36px] @max-[620px]:leading-[40px]">
              {inWords(years)} years, from the support desk to the codebase.
            </h1>
            <p className="max-w-[60ch] text-[19px] leading-[30px] text-ink-muted @max-[620px]:text-[17px] @max-[620px]:leading-[27px]">
              I spent five years in IT support while building websites with Python and Flask. Showing those sites
              got me a junior developer role at STEM Learning in 2024, where I worked alongside a senior Rails developer
              before becoming a full-stack developer. Next, I&apos;m aiming for a senior role.
            </p>
          </section>

          <div className="grid grid-cols-2 gap-4 @max-[760px]:grid-cols-1">
            {/* The list fills the tile: when the tiles beside it are taller, each row gets taller too. */}
            <section className={`${tile} row-span-2 flex flex-col bg-white @max-[760px]:row-span-1`}>
              <h2 className={`${eyebrow} mb-3 text-[13px] text-ink-muted`}>Experience</h2>
              <ol className="flex flex-1 flex-col">
                {experience.map((role) => (
                  <li
                    key={`${role.title}-${role.start}`}
                    className="flex grow flex-col justify-center border-b border-rule py-3 last:border-b-0 last:pb-0"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <b className="font-bold">{role.title}</b>
                      <span className="whitespace-nowrap text-sm text-ink-muted">
                        {role.start} – {role.end ?? 'now'}
                      </span>
                    </span>
                    <span className="text-sm text-ink-muted">{role.company}</span>
                    {role.summary && (
                      <span className="mt-1.5 text-sm leading-[21px] text-ink-muted">{role.summary}</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section className={`${tile} flex flex-col gap-2.5 bg-lilac`}>
              <p className={`${eyebrow} text-[13px] text-lilac-ink`}>What I lead</p>
              <h2 className="text-2xl font-extrabold leading-[30px]">TeachComputing.org</h2>
              <p className="text-base leading-[25px] text-lilac-deep">
                The National Centre for Computing Education&apos;s platform for UK teachers.
              </p>
              <ul className="flex flex-col gap-2 pt-1">
                {leadWork.map((item) => (
                  <li key={item.title} className="rounded-2xl bg-white/70 px-3.5 py-2.5 text-[15px] leading-[22px] text-lilac-deep">
                    <b className="font-extrabold text-ink">{item.title}</b>: {item.detail}
                  </li>
                ))}
              </ul>
              <Link
                href="/projects/teachcomputing"
                className="mt-auto self-start pt-1.5 text-sm font-extrabold underline-offset-4 hover:underline"
              >
                Read the case study <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section className={`${tile} flex flex-col gap-4 bg-peach`}>
              <h2 className={`${eyebrow} text-[13px] text-peach-ink`}>Off the clock</h2>
              <p className="text-xl font-bold leading-7 text-peach-deep">
                Usually climbing, running, swimming or making noise.
              </p>
              {hobbyGroups.map((group) => (
                <div key={group.name} className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-peach-ink">{group.name}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((hobby) => (
                      <li key={hobby.name} className={`rounded-full px-4 py-2.5 text-[15px] font-extrabold ${hobby.className}`}>
                        {hobby.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className={`${tile} col-span-2 flex flex-col gap-3.5 bg-oat @max-[760px]:col-span-1`}>
              <h2 className={`${eyebrow} text-[13px] text-ink-muted`}>What I work with</h2>
              {skillGroups.map((group) => (
                <div key={group.name} className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-ink-muted">{group.name}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-oat-line bg-white px-3.5 py-2 text-sm font-bold">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section
              className={`${tile} col-span-2 flex flex-wrap items-center justify-between gap-[18px] bg-forest text-white @max-[760px]:col-span-1`}
            >
              <h2 className="text-[30px] font-extrabold leading-[34px] tracking-[-0.03em] @max-[620px]:text-2xl @max-[620px]:leading-[30px]">
                See what I&apos;ve built.
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/projects/clipdin" className={contactButtonOutline}>ClipdIn case study</Link>
                <Link href="/projects/teachcomputing" className={contactButtonOutline}>TeachComputing case study</Link>
                <a href={`mailto:${CONTACT_EMAIL}`} className={contactButtonSolid}>Email me</a>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
