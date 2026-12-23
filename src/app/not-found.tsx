import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import PageDecor from '@/components/PageDecor'
import { contactButtonOutline, contactButtonSolid, eyebrow } from '@/components/styles'

// Shown for any address that doesn't exist, such as a mistyped link or an old project page.
// The root layout has no navigation of its own, so this page brings the site header with it.

export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <div className="@container relative min-h-screen overflow-hidden">
      <PageDecor />

      <div className="relative z-[1] mx-auto flex max-w-[1100px] flex-col gap-4 px-8 pb-16 pt-9 @max-[620px]:px-4 @max-[620px]:pb-10 @max-[620px]:pt-4">
        <SiteHeader className="mb-5 items-center @max-[620px]:mb-0" logoClassName="-my-2.5 -ml-2.5" logoWidth={108} />

        <main className="flex flex-col gap-4">
          <section className="rounded-[28px] bg-white p-9 @max-[620px]:p-6">
            <p className={`${eyebrow} mb-2.5 text-[13px] text-ink-muted`}>404</p>
            <h1 className="mb-3 text-[52px] font-extrabold leading-[56px] tracking-[-0.04em] @max-[620px]:text-[36px] @max-[620px]:leading-[40px]">
              This page doesn&apos;t exist.
            </h1>
            <p className="max-w-[60ch] text-[19px] leading-[30px] text-ink-muted @max-[620px]:text-[17px] @max-[620px]:leading-[27px]">
              The link may be mistyped, or the page may have moved since the site was redesigned.
            </p>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-[18px] rounded-[28px] bg-forest p-7 text-white @max-[620px]:p-5">
            <h2 className="text-[30px] font-extrabold leading-[34px] tracking-[-0.03em] @max-[620px]:text-2xl @max-[620px]:leading-[30px]">
              Try one of these instead.
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/" className={contactButtonSolid}>Home page</Link>
              <Link href="/projects/clipdin" className={contactButtonOutline}>ClipdIn case study</Link>
              <Link href="/projects/teachcomputing" className={contactButtonOutline}>TeachComputing case study</Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
