import { memo, Suspense, useCallback, useEffect } from 'react'
import type { ReactElement } from 'react'
import { PageErrorBoundary, PageLoader } from '../components/common'
import type { PageId, PageRoute } from '../utils/navigation'
import { HomePage } from './HomePage'
import {
  LazyAboutPage,
  LazyCoursesPage,
  LazyPracticePage,
  LazyProjectsPage,
} from './pageRegistry'

export interface PageViewProps {
  route: PageRoute
  paused?: boolean
  onNavigateUrl: (href: string) => void
  onRouteReady?: (routeKey: string) => void
}

const PAGE_LOADER_FALLBACKS: Readonly<Record<PageId, ReactElement>> = {
  home: <PageLoader label="Loading Home..." />,
  courses: (
    <PageLoader
      label="Loading Courses..."
      subtitle="Preparing Computer Science tracks, modules, and digital library"
      skeletonCount={4}
    />
  ),
  practice: (
    <PageLoader
      label="Loading Practice Zone..."
      subtitle="Preparing interactive CS MCQs and timed exam tracks"
      skeletonCount={4}
    />
  ),
  projects: (
    <PageLoader
      label="Loading Projects & Playground..."
      subtitle="Preparing multi-language code starters and guided blueprints"
      skeletonCount={4}
    />
  ),
  about: (
    <PageLoader
      label="Loading Analytics & Community..."
      subtitle="Fetching live EduNexus curriculum telemetry and developer spaces"
      skeletonCount={4}
    />
  ),
}

interface RouteReadySignalProps {
  routeKey: string
  onRouteReady?: (routeKey: string) => void
}

/** Fires once the resolved lazy page finishes mounting inside Suspense. */
const RouteReadySignal = memo(function RouteReadySignal({
  routeKey,
  onRouteReady,
}: RouteReadySignalProps) {
  useEffect(() => {
    onRouteReady?.(routeKey)
  }, [onRouteReady, routeKey])

  return null
})

/**
 * Central EduNexus Page Loader view controller:
 * - Renders `HomePage` synchronously for zero-waterfall initial Hero LCP.
 * - Dynamically loads `CoursesPage`, `PracticePage`, `ProjectsPage`, and `AboutPage`
 *   through `React.lazy()` + `Suspense` (`PageLoader` fallback) + `PageErrorBoundary`.
 */
export const PageView = memo(function PageView({
  route,
  paused = false,
  onNavigateUrl,
  onRouteReady,
}: PageViewProps) {
  const handleReturnHome = useCallback(() => {
    onNavigateUrl('/')
  }, [onNavigateUrl])

  const routeKey = `${route.page}:${route.slug ?? ''}:${route.hash}`

  if (route.page === 'home') {
    return (
      <>
        <HomePage paused={paused} />
        <RouteReadySignal routeKey={routeKey} onRouteReady={onRouteReady} />
      </>
    )
  }

  return (
    <PageErrorBoundary key={routeKey} onReturnHome={handleReturnHome}>
      <Suspense fallback={PAGE_LOADER_FALLBACKS[route.page]}>
        {route.page === 'courses' ? (
          <LazyCoursesPage
            selectedSlug={route.slug}
            targetHash={route.hash}
            onNavigateUrl={onNavigateUrl}
          />
        ) : null}
        {route.page === 'practice' ? (
          <LazyPracticePage targetHash={route.hash} onNavigateUrl={onNavigateUrl} />
        ) : null}
        {route.page === 'projects' ? (
          <LazyProjectsPage targetHash={route.hash} onNavigateUrl={onNavigateUrl} />
        ) : null}
        {route.page === 'about' ? (
          <LazyAboutPage targetHash={route.hash} onNavigateUrl={onNavigateUrl} />
        ) : null}
        <RouteReadySignal routeKey={routeKey} onRouteReady={onRouteReady} />
      </Suspense>
    </PageErrorBoundary>
  )
})

export default PageView
