import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Navbar } from './components/Navbar'
import type { NavSectionId } from './components/Navbar'
import { readStorage, writeStorage } from './utils/common'
import { initFontManagement } from './utils/fonts'
import {
  getInitialNavSection,
  navigateToHashTarget,
  navigateToNavSection,
  normalizeHash,
  resolveNavSectionFromHash,
  resolveTargetIdFromHash,
} from './utils/navigation'

const SplashScreen = lazy(() => import('./components/SplashScreen'))

const SPLASH_SEEN_KEY = 'edunexus_splash_seen'

const SPLASH_FALLBACK = (
  <div
    className="fixed inset-0 z-100 bg-[radial-gradient(ellipse_at_top,#081d58_0%,#030e30_48%,#02081f_100%)]"
    aria-hidden="true"
  />
)

function shouldShowInitialSplash(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  if (params.get('splash') === '1') return true
  return readStorage(SPLASH_SEEN_KEY, 'session') !== '1'
}

function App() {
  const [showSplash, setShowSplash] = useState<boolean>(shouldShowInitialSplash)
  const [activeSection, setActiveSection] = useState<NavSectionId>(getInitialNavSection)
  const mainRef = useRef<HTMLElement | null>(null)

  useEffect(() => initFontManagement(), [])

  // Keep Navbar active section & in-page anchor/CTA links synchronized via the central navigation map
  useEffect(() => {
    const handleHashChange = () => {
      const mappedSection = navigateToHashTarget(window.location.hash)
      if (mappedSection) {
        setActiveSection(mappedSection)
      }
    }

    const mainEl = mainRef.current
    const handleInPageLinkClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href^="#"]')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref) return

      const normalized = normalizeHash(rawHref)
      if (!normalized) return

      const mappedSection = resolveNavSectionFromHash(normalized)
      if (mappedSection) {
        setActiveSection(mappedSection)
      }

      const resolvedTargetId = resolveTargetIdFromHash(normalized)
      if (resolvedTargetId !== normalized) {
        event.preventDefault()
        navigateToHashTarget(normalized)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    mainEl?.addEventListener('click', handleInPageLinkClick)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      mainEl?.removeEventListener('click', handleInPageLinkClick)
    }
  }, [])

  const handleNavigate = useCallback((section: NavSectionId) => {
    setActiveSection(section)
    navigateToNavSection(section)
  }, [])

  const handleSplashFinish = useCallback(() => {
    writeStorage(SPLASH_SEEN_KEY, '1', 'session')
    setShowSplash(false)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {showSplash && (
        <Suspense fallback={SPLASH_FALLBACK}>
          <SplashScreen duration={1500} onFinish={handleSplashFinish} />
        </Suspense>
      )}

      <div className="flex flex-1 flex-col" inert={showSplash}>
        <a href="#main-content" className="edunexus-skip-link">
          Skip to main content
        </a>
        <Navbar activeSection={activeSection} paused={showSplash} onNavigate={handleNavigate} />
        <main ref={mainRef} id="main-content" className="flex flex-1 flex-col">
          <Header paused={showSplash} />
        </main>
      </div>
    </div>
  )
}

export default App
