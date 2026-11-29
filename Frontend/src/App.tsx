import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { PageProgressBar } from './components/common'
import { Navbar } from './components/Navbar'
import type { NavSectionId } from './components/Navbar'
import { PageView, prefetchPage } from './pages'
import { readStorage, writeStorage } from './utils/common'
import { initFontManagement } from './utils/fonts'
import {
  commitRouteToHistory,
  getPageMeta,
  getRouteFromLocation,
  resolveHrefToRoute,
  scrollForRoute,
} from './utils/navigation'
import type { PageRoute } from './utils/navigation'

const SplashScreen = lazy(() => import('./components/SplashScreen'))

const SPLASH_SEEN_KEY = 'edunexus_splash_seen'
const PROGRESS_SETTLE_MS = 220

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

function isSameRoute(a: PageRoute, b: PageRoute): boolean {
  return a.page === b.page && a.slug === b.slug && a.hash === b.hash
}

function App() {
  const [showSplash, setShowSplash] = useState<boolean>(shouldShowInitialSplash)
  const [route, setRoute] = useState<PageRoute>(getRouteFromLocation)
  const [isRouteLoading, setIsRouteLoading] = useState<boolean>(false)

  const mainRef = useRef<HTMLElement | null>(null)
  const routeRef = useRef<PageRoute>(route)
  const progressTimerRef = useRef<number | null>(null)

  useEffect(() => {
    routeRef.current = route
  }, [route])

  useEffect(() => initFontManagement(), [])

  // Keep browser document.title synced with the active EduNexus page
  useEffect(() => {
    document.title = getPageMeta(route.page).title
  }, [route.page, route.slug])

  // Clear pending top progress bar timer on unmount
  useEffect(() => {
    return () => {
      if (progressTimerRef.current !== null) {
        window.clearTimeout(progressTimerRef.current)
      }
    }
  }, [])

  const clearProgressTimer = useCallback(() => {
    if (progressTimerRef.current !== null) {
      window.clearTimeout(progressTimerRef.current)
      progressTimerRef.current = null
    }
  }, [])

  const navigateToRoute = useCallback(
    (nextRoute: PageRoute, replace = false) => {
      if (isSameRoute(routeRef.current, nextRoute)) {
        scrollForRoute(nextRoute)
        return
      }

      clearProgressTimer()
      commitRouteToHistory(nextRoute, replace)
      setIsRouteLoading(true)
      setRoute(nextRoute)

      if (nextRoute.page === 'home') {
        requestAnimationFrame(() => scrollForRoute(nextRoute))
      }
    },
    [clearProgressTimer],
  )

  const handleNavigateUrl = useCallback(
    (href: string) => {
      const resolved = resolveHrefToRoute(href)
      if (resolved) {
        navigateToRoute(resolved)
      }
    },
    [navigateToRoute],
  )

  const handleNavigate = useCallback(
    (section: NavSectionId) => {
      navigateToRoute({ page: section, slug: null, hash: '' })
    },
    [navigateToRoute],
  )

  const handlePreloadSection = useCallback((section: NavSectionId) => {
    prefetchPage(section)
  }, [])

  const handleRouteReady = useCallback(() => {
    clearProgressTimer()
    progressTimerRef.current = window.setTimeout(() => {
      setIsRouteLoading(false)
      progressTimerRef.current = null
    }, PROGRESS_SETTLE_MS)
  }, [clearProgressTimer])

  // Sync browser Back/Forward (`popstate`), hash updates, and internal SPA links inside <main>
  useEffect(() => {
    const syncFromWindowLocation = () => {
      const nextRoute = getRouteFromLocation()
      if (isSameRoute(routeRef.current, nextRoute)) {
        scrollForRoute(nextRoute)
        return
      }
      clearProgressTimer()
      setIsRouteLoading(true)
      setRoute(nextRoute)
      if (nextRoute.page === 'home') {
        requestAnimationFrame(() => scrollForRoute(nextRoute))
      }
    }

    const mainEl = mainRef.current
    const handleMainLinkClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) {
        return
      }

      const rawHref = anchor.getAttribute('href')
      if (!rawHref) return

      const nextRoute = resolveHrefToRoute(rawHref)
      if (!nextRoute) return

      event.preventDefault()
      navigateToRoute(nextRoute)
    }

    window.addEventListener('popstate', syncFromWindowLocation)
    window.addEventListener('hashchange', syncFromWindowLocation)
    mainEl?.addEventListener('click', handleMainLinkClick)

    return () => {
      window.removeEventListener('popstate', syncFromWindowLocation)
      window.removeEventListener('hashchange', syncFromWindowLocation)
      mainEl?.removeEventListener('click', handleMainLinkClick)
    }
  }, [clearProgressTimer, navigateToRoute])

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
        <Navbar
          activeSection={route.page}
          paused={showSplash}
          onNavigate={handleNavigate}
          onPreloadSection={handlePreloadSection}
        />
        <PageProgressBar isLoading={isRouteLoading} />
        <main ref={mainRef} id="main-content" className="flex flex-1 flex-col">
          <PageView
            route={route}
            paused={showSplash}
            onNavigateUrl={handleNavigateUrl}
            onRouteReady={handleRouteReady}
          />
        </main>
      </div>
    </div>
  )
}

export default App
