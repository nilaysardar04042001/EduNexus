import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Navbar } from './components/Navbar'
import type { NavSectionId } from './components/Navbar'
import { initFontManagement } from './utils/fonts'

const SplashScreen = lazy(() => import('./components/SplashScreen'))

const SPLASH_SEEN_KEY = 'edunexus_splash_seen'

const SPLASH_FALLBACK = (
  <div
    className="fixed inset-0 z-100 bg-[radial-gradient(ellipse_at_top,#081d58_0%,#030e30_48%,#02081f_100%)]"
    aria-hidden="true"
  />
)

const HASH_TO_NAV_SECTION: Readonly<Record<string, NavSectionId>> = {
  home: 'home',
  courses: 'courses',
  learn: 'courses',
  'learning-hub': 'courses',
  'digital-library': 'courses',
  practice: 'practice',
  quiz: 'practice',
  'practice-zone': 'practice',
  'exam-preparation': 'practice',
  projects: 'projects',
  'coding-playground': 'projects',
  'project-workspace': 'projects',
  about: 'about',
  progress: 'about',
  'performance-analytics': 'about',
  'developer-corner': 'about',
}

const HASH_TARGET_ALIAS: Readonly<Record<string, string>> = {
  learn: 'learning-hub',
  quiz: 'exam-preparation',
  progress: 'performance-analytics',
}

function shouldShowInitialSplash(): boolean {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('splash') === '1') return true
    return window.sessionStorage.getItem(SPLASH_SEEN_KEY) !== '1'
  } catch {
    return false
  }
}

function markSplashSeen(): void {
  try {
    window.sessionStorage.setItem(SPLASH_SEEN_KEY, '1')
  } catch {
    // Ignore storage access errors in restricted contexts
  }
}

function getInitialNavSection(): NavSectionId {
  if (typeof window === 'undefined') return 'home'
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase()
  return HASH_TO_NAV_SECTION[rawHash] ?? 'home'
}

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined') return 'auto'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function scrollToTargetId(targetId: string): boolean {
  const el = document.getElementById(targetId)
  if (!el) return false
  el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' })
  return true
}

function App() {
  const [showSplash, setShowSplash] = useState<boolean>(shouldShowInitialSplash)
  const [activeSection, setActiveSection] = useState<NavSectionId>(getInitialNavSection)
  const mainRef = useRef<HTMLElement | null>(null)

  useEffect(() => initFontManagement(), [])

  // Keep Navbar active section & alias hash anchors (#learn, #quiz, #progress) synced cleanly
  useEffect(() => {
    const syncFromHash = (shouldScroll: boolean) => {
      const rawHash = window.location.hash.replace(/^#/, '').toLowerCase()
      if (!rawHash) return

      const mappedSection = HASH_TO_NAV_SECTION[rawHash]
      if (mappedSection) {
        setActiveSection(mappedSection)
      }

      if (!shouldScroll) return

      if (rawHash === 'home') {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() })
        return
      }

      const resolvedTargetId = HASH_TARGET_ALIAS[rawHash] ?? rawHash
      if (resolvedTargetId !== rawHash) {
        window.history.replaceState(null, '', `#${resolvedTargetId}`)
      }
      scrollToTargetId(resolvedTargetId)
    }

    const handleHashChange = () => {
      syncFromHash(true)
    }

    // Handle repeated clicks on already-active in-page hash links (e.g., Slide CTAs or Hub Cards)
    const mainEl = mainRef.current
    const handleInPageLinkClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href^="#"]')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const rawHash = anchor.getAttribute('href')?.replace(/^#/, '').toLowerCase()
      if (!rawHash) return

      const mappedSection = HASH_TO_NAV_SECTION[rawHash]
      if (mappedSection) {
        setActiveSection(mappedSection)
      }

      const resolvedTargetId = HASH_TARGET_ALIAS[rawHash] ?? rawHash
      if (resolvedTargetId !== rawHash) {
        event.preventDefault()
        window.history.replaceState(null, '', `#${resolvedTargetId}`)
        scrollToTargetId(resolvedTargetId)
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

    if (section === 'home') {
      if (window.location.hash !== '' && window.location.hash !== '#home') {
        window.history.replaceState(null, '', '#home')
      }
      window.scrollTo({ top: 0, behavior: getScrollBehavior() })
      return
    }

    window.history.replaceState(null, '', `#${section}`)
    scrollToTargetId(section)
  }, [])

  const handleSplashFinish = useCallback(() => {
    markSplashSeen()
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
