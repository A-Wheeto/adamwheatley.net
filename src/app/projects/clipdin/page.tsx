import type { Metadata } from 'next'
import Image from 'next/image'
import SoloSticker from '@/components/home/SoloSticker'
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

// Layout follows the "Case study: ClipdIn" board.
// The facts and numbers come from the ClipdIn repo (README, issues and pull requests,
// June to August 2026).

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
    <CaseStudyLayout next={{ href: '/projects/teachcomputing', label: 'TeachComputing.org' }}>
      <CaseStudyHero
        label="Case study · personal project"
        shortLabel="Personal project"
        labelClassName="bg-mist"
        sticker={
          <SoloSticker className="absolute right-[22px] top-[18px] h-[120px] w-[156px] overflow-visible @max-[560px]:right-2 @max-[560px]:top-2 @max-[560px]:h-[85px] @max-[560px]:w-[110px]" />
        }
        title="ClipdIn"
      >
        A climbing partner app I designed, built and run on my own. Find sessions at walls and crags near you, RSVP,
        chat with the group, or post your own.
      </CaseStudyHero>

      <HeroPicture
        src="/images/projects/clipdin.webp"
        alt="The ClipdIn landing page: “Find climbing partners” over a photo of a climber on a sea cliff, a Browse sessions button, and three steps: find a session, RSVP, meet and climb."
        className="bg-mist"
      />

      <StackTile items={stack} />

      <LiveTile
        label="Take a look"
        heading="Launching soon at clipdin.com"
        href="https://clipdin.com"
        linkText="Visit clipdin.com"
      >
        One layout for phone and desktop, and it installs to your home screen like an app.
      </LiveTile>

      <Tile span={2} className="flex flex-col gap-3.5 bg-white">
        <SectionTitle number="01" label="The problem">
          Climbing is better with someone
        </SectionTitle>
        <div className={`${caseBody} text-ink-muted`}>
          <p>
            I was always organising climbing sessions with friends over text. One place where people can arrange
            sessions and meet up to climb is much easier, and it encourages the social side of climbing.
          </p>
          <p>
            On ClipdIn, hosts post a session (a wall or crag, a time, a grade range and the vibe they&apos;re after),
            and other climbers browse what&apos;s on near them, RSVP and sort out the details in the session&apos;s
            group chat.
          </p>
        </div>
      </Tile>

      <Tile span={2} className="flex flex-col gap-3.5 bg-ink text-cream">
        <SectionTitle number="02" label="The hardest part" labelClassName="text-sage-muted">
          Running it properly, on my own
        </SectionTitle>
        <div className={`${caseBody} text-[#e7efe4]`}>
          <p>
            ClipdIn is built to hold real people&apos;s accounts and messages, and there&apos;s no team to catch my
            mistakes. So each environment has its own database, migrations run on deploy and stop it if they fail,
            and the demo-data script refuses to touch production. Every push runs linting, type checks and unit,
            component and integration tests.
          </p>
          <p>
            A review of the code still turned up bugs a second pair of eyes would have caught: a rate limiter you
            could beat by sending requests at the same time, a form that let a host change who owned a session, and
            sessions showing an hour late during British Summer Time. I fixed them all in August 2026.
          </p>
        </div>
      </Tile>

      {/* Text on the left, a phone-sized Discover screenshot on the right. They stack below 900px. */}
      <Tile
        span={4}
        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-10 bg-white @max-[900px]:grid-cols-1"
      >
        <div className="flex flex-col gap-3.5">
          <SectionTitle number="03" label="The result">
            Ready for launch
          </SectionTitle>
          <div className={`${caseBody} max-w-[75ch] text-ink-muted`}>
            <p>
              ClipdIn runs in production at clipdin.com ahead of its public launch, and I own all of it: design,
              front end, data, hosting and monitoring. Alongside sessions, RSVPs and group chat, it has a map of
              what&apos;s on, reminder and welcome emails, reporting and moderation tools, and account export and
              deletion.
            </p>
            <p>
              Next: the public launch, then a waitlist for full sessions, push notifications and pages for individual
              climbing walls.
            </p>
          </div>
          <Stats stats={stats} note="In the first two months, June to August 2026." />
        </div>
        {/* Signed-out Discover feed on a 390px-wide phone. The only person shown is me. */}
        <figure className="w-[240px] justify-self-center">
          <div className="overflow-hidden rounded-[30px] border-[6px] border-ink bg-mist shadow-[0_14px_30px_rgba(28,43,34,0.15)]">
            <Image
              src="/images/projects/clipdin-discover.webp"
              alt="The ClipdIn Discover feed on a phone: upcoming indoor bouldering sessions, each with a date, venue, grade or level, how many are going and an Attend button."
              width={780}
              height={1688}
              sizes="240px"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-2.5 text-center text-sm text-ink-muted">Discover, on a phone</figcaption>
        </figure>
      </Tile>

      <NextCaseStudy
        href="/projects/teachcomputing"
        title="TeachComputing.org"
        description="The platform I lead at STEM Learning"
      />
    </CaseStudyLayout>
  )
}
