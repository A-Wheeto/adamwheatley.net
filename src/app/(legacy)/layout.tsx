import './legacy.css'
import NavBar from '@/components/NavBar'
import BackgroundLayers from '@/components/BackgroundLayers'
import { GITHUB_URL, LINKEDIN_URL } from '@/data/site'

// Chrome for the pages that haven't been redesigned yet. The (legacy) group
// doesn't change any URLs; it only keeps this nav, background and footer off
// the redesigned pages.
export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="legacy">
      <BackgroundLayers />
      <NavBar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </main>
      <footer className="footer">
        <span className="footer-brand">adam_wheatley · {new Date().getFullYear()}</span>
        <div className="flex gap-4">
          <a href={GITHUB_URL} className="footer-link" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN_URL} className="footer-link" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  )
}
