import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import { GITHUB_URL } from '@/data/site'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://adamwheatley.net'),
  title: {
    default: 'Adam Wheatley | Full-Stack Developer',
    template: '%s | Adam Wheatley',
  },
  description:
    'Full-Stack Developer specialising in Ruby on Rails and Next.js. Career journey from IT support to development.',
  keywords: [
    'Adam Wheatley',
    'full-stack developer',
    'Ruby on Rails',
    'Next.js',
    'React',
    'TypeScript',
    'portfolio',
  ],
  authors: [{ name: 'Adam Wheatley' }],
  creator: 'Adam Wheatley',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://adamwheatley.net',
    title: 'Adam Wheatley | Full-Stack Developer',
    description: 'Full-Stack Developer specialising in Ruby on Rails and Next.js',
    siteName: 'Adam Wheatley Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Adam Wheatley — Full-Stack Developer',
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${manrope.variable} scroll-smooth`}>
      <body className="bg-cream text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Adam Wheatley',
              jobTitle: 'Full-Stack Developer',
              url: 'https://adamwheatley.net',
              sameAs: [GITHUB_URL, 'https://www.linkedin.com/in/adam-wheatley-643810195'],
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
