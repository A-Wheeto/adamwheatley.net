import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import SiteHeader from '@/components/SiteHeader'
import PageDecor from '@/components/PageDecor'
import { eyebrow } from '@/components/styles'

// The building blocks shared by the case study pages (the "Case study" boards in the Claude Design
// mock). The page is a container: four columns on desktop, two once it's narrower than 900px, one
// below 560px. Each page supplies its own words and pictures.

const spans = {
  2: 'col-span-2 @max-[560px]:col-span-1',
  4: 'col-span-4 @max-[900px]:col-span-2 @max-[560px]:col-span-1',
}

/** Body copy inside a tile. Add a text colour to suit the tile. */
export const caseBody = 'flex flex-col gap-3 text-[17px] leading-7'

export function CaseStudyLayout({ next, children }: { next: { href: string; label: string }; children: ReactNode }) {
  return (
    <div className="@container relative min-h-screen overflow-hidden">
      <PageDecor />

      <div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-4 px-8 pb-16 pt-10 @max-[620px]:px-4 @max-[620px]:pb-10 @max-[620px]:pt-4">
        <SiteHeader className="mb-5 items-center @max-[620px]:mb-0" logoClassName="-my-2.5 -ml-2.5" logoWidth={108} next={next} />
        <main className="grid grid-cols-4 gap-4 @max-[900px]:grid-cols-2 @max-[560px]:grid-cols-1">{children}</main>
      </div>
    </div>
  )
}

export function Tile({ span, className = '', children }: { span: 2 | 4; className?: string; children: ReactNode }) {
  return <section className={`${spans[span]} rounded-[28px] p-8 @max-[560px]:p-6 ${className}`}>{children}</section>
}

/**
 * The big white tile at the top left: a label chip, a sticker, the page's h1 and a short intro.
 * Pass shortLabel when the label is long enough to run under the sticker on small phones.
 */
export function CaseStudyHero({
  label,
  shortLabel,
  labelClassName,
  sticker,
  title,
  titleClassName = 'text-[56px] leading-[58px] @max-[560px]:text-[40px] @max-[560px]:leading-[44px]',
  children,
}: {
  label: string
  shortLabel?: string
  labelClassName: string
  sticker: ReactNode
  title: string
  titleClassName?: string
  children: ReactNode
}) {
  return (
    <section className="relative col-span-2 row-span-2 flex min-h-[360px] flex-col justify-between gap-6 rounded-[28px] bg-white p-9 @max-[900px]:row-span-1 @max-[560px]:col-span-1 @max-[560px]:min-h-0 @max-[560px]:p-6">
      <p className={`self-start rounded-full px-3 py-1.5 text-[13px] font-bold ${labelClassName}`}>
        {shortLabel ? (
          <>
            <span className="@max-[420px]:hidden">{label}</span>
            <span className="hidden @max-[420px]:inline">{shortLabel}</span>
          </>
        ) : (
          label
        )}
      </p>
      {sticker}
      <div>
        <h1 className={`mb-4 font-extrabold tracking-[-0.04em] ${titleClassName}`}>{title}</h1>
        <p className="max-w-[42ch] text-[19px] leading-[30px] text-ink-muted @max-[560px]:text-[17px] @max-[560px]:leading-[27px]">
          {children}
        </p>
      </div>
    </section>
  )
}

/**
 * The screenshot beside the hero. Screenshots are taken at 1180x762 so they match the tile's shape on
 * desktop; when the tiles stack, the tile takes the screenshot's own shape so nothing is cropped.
 */
export function HeroPicture({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div
      className={`relative col-span-2 row-span-2 min-h-[360px] overflow-hidden rounded-[28px] border border-oat-line @max-[900px]:row-span-1 @max-[900px]:aspect-[1180/762] @max-[900px]:min-h-0 @max-[560px]:col-span-1 ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 600px" className="object-cover object-top" priority />
    </div>
  )
}

export function StackTile({ items }: { items: string[] }) {
  return (
    <Tile span={2} className="flex flex-col gap-3.5 bg-oat">
      <h2 className={`${eyebrow} text-[13px] text-ink-muted`}>Built with</h2>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-oat-line bg-white px-3.5 py-2 text-sm font-bold">
            {item}
          </li>
        ))}
      </ul>
    </Tile>
  )
}

/** The forest-green tile with a link out to the live site. */
export function LiveTile({
  label,
  heading,
  href,
  linkText,
  children,
}: {
  label: string
  heading: string
  href: string
  linkText: string
  children: ReactNode
}) {
  return (
    <Tile span={2} className="flex flex-col justify-between gap-[18px] bg-forest text-white">
      <div className="flex flex-col gap-2">
        <h2 className={`${eyebrow} text-[13px] text-mint-line`}>{label}</h2>
        <p className="text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]">
          {heading}
        </p>
        <p className="text-base leading-[25px] text-mint-line">{children}</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start rounded-full bg-white px-6 py-4 text-[17px] font-extrabold text-ink transition-[background-color,color,translate] duration-150 focus-visible:outline-white hover:bg-sage hover:text-sage-ink motion-safe:hover:-translate-y-0.5"
      >
        {linkText} <span aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Tile>
  )
}

/**
 * A tile's small label (with an optional section number) and its h2. The label is decoration
 * above the heading, so the heading is what screen readers list.
 */
export function SectionTitle({
  number,
  label,
  labelClassName = 'text-ink-muted',
  children,
}: {
  number?: string
  label: string
  labelClassName?: string
  children: ReactNode
}) {
  return (
    <>
      <p className="flex items-center gap-3">
        {number && (
          <span aria-hidden="true" className="text-[40px] font-extrabold leading-10 tracking-[-0.04em]">
            {number}
          </span>
        )}
        <span className={`${eyebrow} text-[13px] ${labelClassName}`}>{label}</span>
      </p>
      <h2 className="text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] @max-[560px]:text-2xl @max-[560px]:leading-[30px]">
        {children}
      </h2>
    </>
  )
}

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

export function Stats({ stats, note }: { stats: { value: string; label: string }[]; note: string }) {
  return (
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
      <p className="text-sm text-ink-muted">{note}</p>
    </div>
  )
}

/** The peach card at the bottom that links to the other case study. */
export function NextCaseStudy({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className={`${spans[4]} flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-peach p-9 transition-[translate,box-shadow] duration-200 hover:shadow-[0_14px_30px_rgba(28,43,34,0.10)] motion-safe:hover:-translate-y-1 @max-[560px]:p-6`}
    >
      <span>
        <span className={`${eyebrow} mb-2 block text-[13px] text-peach-ink`}>Next case study</span>
        <span className="block text-4xl font-extrabold leading-10 tracking-[-0.03em] @max-[560px]:text-[28px] @max-[560px]:leading-[34px]">
          {title}
        </span>
        <span className="mt-1.5 block text-base text-peach-ink">{description}</span>
      </span>
      <span aria-hidden="true" className="text-[40px] font-extrabold">
        →
      </span>
    </Link>
  )
}
