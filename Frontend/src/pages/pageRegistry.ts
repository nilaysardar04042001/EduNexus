import { lazy } from 'react'
import type { PageId } from '../utils/navigation'

const loadCoursesPage = () => import('./CoursesPage')
const loadPracticePage = () => import('./PracticePage')
const loadProjectsPage = () => import('./ProjectsPage')
const loadAboutPage = () => import('./AboutPage')

export const LazyCoursesPage = lazy(loadCoursesPage)
export const LazyPracticePage = lazy(loadPracticePage)
export const LazyProjectsPage = lazy(loadProjectsPage)
export const LazyAboutPage = lazy(loadAboutPage)

const PREFETCHERS: Readonly<Partial<Record<PageId, () => Promise<unknown>>>> = {
  courses: loadCoursesPage,
  practice: loadPracticePage,
  projects: loadProjectsPage,
  about: loadAboutPage,
}

const prefetchedPages = new Set<PageId>()

/**
 * Prefetches a lazy page chunk in the background (e.g. on Navbar hover/focus) so
 * route clicks transition almost instantaneously.
 */
export function prefetchPage(page: PageId): void {
  if (prefetchedPages.has(page)) return
  const loader = PREFETCHERS[page]
  if (!loader) return
  prefetchedPages.add(page)
  void loader().catch(() => {
    prefetchedPages.delete(page)
  })
}
