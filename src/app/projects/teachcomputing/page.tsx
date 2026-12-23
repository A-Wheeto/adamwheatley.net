import type { Metadata } from 'next'
import LeadSticker from '@/components/home/LeadSticker'
import {
  CaseStudyHero,
  CaseStudyLayout,
  HeroPicture,
  LiveTile,
  NextCaseStudy,
  SectionTitle,
  StackTile,
  Stats,
  Tile,
  caseBody,
} from '@/components/CaseStudy'

// Layout follows the "Case study: TeachComputing" board.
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
    detail: 'tighter checks on key endpoints, and regular dependency updates.',
  },
  {
    title: 'Looked after the rest',
    detail: 'clearer, faster course components, and leftover code from a retired integration removed.',
  },
]

export default function TeachComputingCaseStudy() {
  return (
    <CaseStudyLayout next={{ href: '/projects/clipdin', label: 'Next: ClipdIn' }}>
      <CaseStudyHero
        label="Case study · work"
        labelClassName="bg-blush"
        // Smaller where the four-column hero is narrowest, so it stays clear of the heading.
        sticker={
          <LeadSticker className="absolute right-[22px] top-[14px] h-[110px] w-[143px] overflow-visible @min-[900px]:@max-[1180px]:right-3 @min-[900px]:@max-[1180px]:top-2.5 @min-[900px]:@max-[1180px]:h-[78px] @min-[900px]:@max-[1180px]:w-[101px] @max-[560px]:right-2 @max-[560px]:top-2 @max-[560px]:h-[78px] @max-[560px]:w-[101px]" />
        }
        title="TeachComputing.org"
        // One long word, so its size follows the page width to stay on one line.
        titleClassName="text-[length:min(48px,3.8cqw)] leading-[1.08] @max-[900px]:text-[length:min(48px,8cqw)] @max-[560px]:text-[length:7.5cqw]"
      >
        The National Centre for Computing Education&apos;s platform, where computing teachers find courses, track
        their progress and earn certificates. I lead its development at STEM Learning.
      </CaseStudyHero>

      <HeroPicture
        src="/images/projects/teachcomputing-home.webp"
        alt="The TeachComputing.org homepage: “Helping you teach computing”, with free courses, certification, teaching resources and guidance listed for teachers, schools and trusts, and Join for free and Learn more about us buttons."
        className="bg-blush"
      />

      <StackTile items={stack} />

      <LiveTile
        label="See it live"
        heading="Free courses for computing teachers"
        href="https://teachcomputing.org"
        linkText="Visit teachcomputing.org"
      >
        Courses for every experience level (free for state-funded educators), nationally recognised certification
        and curriculum resources.
      </LiveTile>

      <Tile span={2} className="flex flex-col gap-3.5 bg-white">
        <SectionTitle number="01" label="The problem">
          A busy platform that has to keep moving
        </SectionTitle>
        <div className={`${caseBody} text-ink-muted`}>
          <p>
            TeachComputing.org has been running since 2018. Teachers use it to find and join courses, work towards
            certificates and pick up teaching resources. Behind the scenes it talks to STEM Learning&apos;s sign-in,
            its Microsoft Dynamics CRM and a Strapi CMS, and it sends teachers to ClassMarker for the exams that lead
            to their certificates.
          </p>
          <p>
            All of that has to keep working through the school year while the code underneath it ages. When I joined
            in 2024 it was still on Rails 6.1, using the framework defaults from 6.0.
          </p>
        </div>
      </Tile>

      <Tile span={2} className="flex flex-col gap-3.5 bg-ink text-cream">
        <SectionTitle number="02" label="The hardest part" labelClassName="text-sage-muted">
          Two Rails upgrades, with teachers still using it
        </SectionTitle>
        <div className={`${caseBody} text-[#e7efe4]`}>
          <p>
            I took the app from Rails 6.1 to 7.1 in January 2025. For 8.1, in June and July 2026, I planned the work
            in steps: first switch on the 7.1 framework defaults it had never adopted, then move to Rails 8.0 and
            ViewComponent 4, then to 8.1. That way I fixed one set of breakages at a time while teachers kept using
            the site.
          </p>
          <p>
            The breaking changes were small but everywhere: Rails 8 dropped the old way of declaring enums,
            ViewComponent renamed the settings behind its component previews, and some time arithmetic had to change
            for 8.1.
          </p>
        </div>
      </Tile>

      <Tile span={4} className="flex flex-col gap-3.5 bg-lilac">
        <SectionTitle label="How I lead it" labelClassName="text-lilac-ink">
          Lead Rails developer
        </SectionTitle>
        <p className="max-w-[75ch] text-[17px] leading-7 text-lilac-deep">
          As well as building what&apos;s asked for, I decide what the codebase needs next and go looking for parts
          of the site that need attention.
        </p>
        <ul className="grid grid-cols-2 gap-2.5 pt-1 @max-[760px]:grid-cols-1">
          {leadWork.map((item) => (
            <li key={item.title} className="rounded-2xl bg-white/70 px-4 py-3 text-base leading-6 text-lilac-deep">
              <b className="font-extrabold text-ink">{item.title}</b>: {item.detail}
            </li>
          ))}
        </ul>
      </Tile>

      <Tile span={4} className="flex flex-col gap-3.5 bg-white">
        <SectionTitle number="03" label="The result">
          On Rails 8.1, with faster deploys
        </SectionTitle>
        <div className={`${caseBody} max-w-[75ch] text-ink-muted`}>
          <p>
            Rails 8.1 shipped in July 2026. By then the CI test job took more than 15 minutes and was holding up
            deploys, so in October I made it about three times faster: the tests now run across four parallel streams
            with their own databases, compiled assets are cached and Chrome comes preinstalled.
          </p>
          <p>Next: Ruby 3.4.</p>
        </div>
        <Stats stats={stats} note="As of December 2026." />
      </Tile>

      <NextCaseStudy
        href="/projects/clipdin"
        title="ClipdIn"
        description="A climbing partner app I built on my own"
      />
    </CaseStudyLayout>
  )
}
