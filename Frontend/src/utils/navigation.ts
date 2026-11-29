import type { NavSectionId } from '../components/Navbar/types'
import { scrollToElementById, scrollToTop } from './common'

export type PageId = NavSectionId

export interface PageMeta {
  readonly id: PageId
  readonly path: string
  readonly label: string
  readonly title: string
  readonly loadingLabel: string
}

export interface PageRoute {
  readonly page: PageId
  readonly slug: string | null
  readonly hash: string
}

export interface PlatformJourneyStage {
  readonly order: string
  readonly navSection: NavSectionId
  readonly slideId: string
  readonly sectionAnchor: string
  readonly label: string
  readonly cardIds: readonly string[]
}

/** Canonical metadata & clean URL paths for every top-level EduNexus page. */
export const PAGE_META_MAP: Readonly<Record<PageId, PageMeta>> = {
  home: {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'EduNexus — Learn • Practice • Create • Excel',
    loadingLabel: 'Loading Home...',
  },
  courses: {
    id: 'courses',
    path: '/courses',
    label: 'Courses',
    title: 'Courses & Digital Library | EduNexus',
    loadingLabel: 'Loading Courses...',
  },
  practice: {
    id: 'practice',
    path: '/practice',
    label: 'Practice',
    title: 'Practice Zone & Exam Prep | EduNexus',
    loadingLabel: 'Loading Practice Zone...',
  },
  projects: {
    id: 'projects',
    path: '/projects',
    label: 'Projects',
    title: 'Coding Playground & Projects | EduNexus',
    loadingLabel: 'Loading Projects & Playground...',
  },
  about: {
    id: 'about',
    path: '/about',
    label: 'About',
    title: 'Performance Analytics & Developer Corner | EduNexus',
    loadingLabel: 'Loading Analytics & Community...',
  },
} as const

/**
 * Canonical logical order of the EduNexus user journey:
 *   00 Home -> 01 Learning -> 02 Practice -> 03 Development -> 04 Tracking & Community
 */
export const PLATFORM_JOURNEY_STAGES: readonly PlatformJourneyStage[] = [
  {
    order: '00',
    navSection: 'home',
    slideId: 'slide-1',
    sectionAnchor: 'home',
    label: 'Home',
    cardIds: [],
  },
  {
    order: '01',
    navSection: 'courses',
    slideId: 'slide-2',
    sectionAnchor: 'courses',
    label: 'Learning',
    cardIds: ['learning-hub', 'digital-library'],
  },
  {
    order: '02',
    navSection: 'practice',
    slideId: 'slide-3',
    sectionAnchor: 'practice',
    label: 'Practice',
    cardIds: ['practice-zone', 'exam-preparation'],
  },
  {
    order: '03',
    navSection: 'projects',
    slideId: 'slide-4',
    sectionAnchor: 'projects',
    label: 'Development',
    cardIds: ['coding-playground', 'project-workspace'],
  },
  {
    order: '04',
    navSection: 'about',
    slideId: 'slide-5',
    sectionAnchor: 'about',
    label: 'Tracking & Community',
    cardIds: ['performance-analytics', 'developer-corner'],
  },
] as const

/** Maps every valid in-page anchor or CTA alias to its owning top-level page/Navbar section. */
export const HASH_TO_NAV_SECTION: Readonly<Record<string, NavSectionId>> = {
  // 00 Home
  home: 'home',
  // 01 Learning / Courses
  courses: 'courses',
  learn: 'courses',
  'learning-hub': 'courses',
  'digital-library': 'courses',
  // 02 Practice
  practice: 'practice',
  quiz: 'practice',
  'practice-zone': 'practice',
  'exam-preparation': 'practice',
  // 03 Development / Projects
  projects: 'projects',
  'coding-playground': 'projects',
  'project-workspace': 'projects',
  // 04 Tracking & Community / About
  about: 'about',
  progress: 'about',
  'performance-analytics': 'about',
  'developer-corner': 'about',
}

/** Resolves semantic shorthand CTA hashes (e.g. `#learn`, `#quiz`, `#progress`) to DOM anchor IDs. */
export const HASH_TARGET_ALIAS: Readonly<Record<string, string>> = {
  learn: 'learning-hub',
  quiz: 'exam-preparation',
  progress: 'performance-analytics',
}

/** Strips leading `#` and lowercases a URL hash token. */
export function normalizeHash(rawHash: string): string {
  return rawHash.replace(/^#/, '').trim().toLowerCase()
}

/** Returns the top-level Page/Navbar section owning a given hash, or `undefined` when unrecognized. */
export function resolveNavSectionFromHash(rawHash: string): NavSectionId | undefined {
  const normalized = normalizeHash(rawHash)
  return normalized ? HASH_TO_NAV_SECTION[normalized] : undefined
}

/** Resolves any hash (including CTA aliases) to its canonical DOM anchor ID. */
export function resolveTargetIdFromHash(rawHash: string): string {
  const normalized = normalizeHash(rawHash)
  return HASH_TARGET_ALIAS[normalized] ?? normalized
}

/** Parses any clean pathname + optional hash into a typed `PageRoute`. */
export function parseRoute(pathname: string, rawHash = ''): PageRoute {
  const segments = pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .split('/')
    .filter(Boolean)

  const normalizedHash = normalizeHash(rawHash)
  const resolvedHash = resolveTargetIdFromHash(normalizedHash)
  const firstSegment = segments[0] ?? ''

  if (firstSegment === 'courses') {
    return { page: 'courses', slug: segments[1] ?? null, hash: resolvedHash }
  }
  if (firstSegment === 'practice') {
    return { page: 'practice', slug: null, hash: resolvedHash }
  }
  if (firstSegment === 'projects') {
    return { page: 'projects', slug: null, hash: resolvedHash }
  }
  if (firstSegment === 'about') {
    return { page: 'about', slug: null, hash: resolvedHash }
  }

  // Upgrade legacy root hash URLs (e.g. `/#courses`, `/#digital-library`) directly to their page
  if (firstSegment === '' && normalizedHash) {
    const hashTargetPage = HASH_TO_NAV_SECTION[normalizedHash]
    if (hashTargetPage && hashTargetPage !== 'home') {
      const subHash =
        resolvedHash === 'courses' ||
        resolvedHash === 'practice' ||
        resolvedHash === 'projects' ||
        resolvedHash === 'about'
          ? ''
          : resolvedHash
      return { page: hashTargetPage, slug: null, hash: subHash }
    }
  }

  return { page: 'home', slug: null, hash: resolvedHash }
}

/** Reads the active `PageRoute` from `window.location`. */
export function getRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') {
    return { page: 'home', slug: null, hash: '' }
  }
  return parseRoute(window.location.pathname, window.location.hash)
}

/** Builds a clean browser URL from a `PageRoute` (preserving `?splash=1` only when explicitly kept). */
export function buildRouteUrl(route: PageRoute): string {
  const basePath = PAGE_META_MAP[route.page].path
  const pathWithSlug =
    route.page === 'courses' && route.slug ? `${basePath}/${encodeURIComponent(route.slug)}` : basePath
  return route.hash ? `${pathWithSlug}#${route.hash}` : pathWithSlug
}

/** Resolves an internal link href (`/courses`, `/courses/slug`, `#learn`, `#coding-playground`) to a `PageRoute`. */
export function resolveHrefToRoute(href: string): PageRoute | null {
  const trimmed = href.trim()
  if (!trimmed) return null

  if (trimmed.startsWith('#')) {
    const normalized = normalizeHash(trimmed)
    if (!normalized) return null
    const targetPage = HASH_TO_NAV_SECTION[normalized]
    if (!targetPage) return null
    const resolvedHash = resolveTargetIdFromHash(normalized)
    // Top-level section names map directly to the top of their dedicated page
    const subHash =
      resolvedHash === 'home' ||
      resolvedHash === 'courses' ||
      resolvedHash === 'practice' ||
      resolvedHash === 'projects' ||
      resolvedHash === 'about'
        ? ''
        : resolvedHash
    return { page: targetPage, slug: null, hash: subHash }
  }

  if (trimmed.startsWith('/')) {
    const [rawPath = '/', rawHash = ''] = trimmed.split('#')
    return parseRoute(rawPath, rawHash)
  }

  return null
}

/** Returns page metadata (`title`, `path`, `loadingLabel`) for a given `PageId`. */
export function getPageMeta(page: PageId): PageMeta {
  return PAGE_META_MAP[page]
}

/** Reads the initial active Navbar section safely from `window.location`. */
export function getInitialNavSection(): NavSectionId {
  return getRouteFromLocation().page
}

/** Pushes or replaces a `PageRoute` into browser history without full page reload. */
export function commitRouteToHistory(route: PageRoute, replace = false): void {
  if (typeof window === 'undefined') return
  const nextUrl = buildRouteUrl(route)
  const currentUrl = `${window.location.pathname}${window.location.hash}`
  if (currentUrl === nextUrl) return
  if (replace) {
    window.history.replaceState(null, '', nextUrl)
  } else {
    window.history.pushState(null, '', nextUrl)
  }
}

/** Scrolls smoothly to a page's target hash anchor (or top of page when no hash is set). */
export function scrollForRoute(route: PageRoute): void {
  if (route.hash && scrollToElementById(route.hash)) {
    return
  }
  scrollToTop()
}

/** Legacy helper preserved for direct section scrolling. */
export function navigateToNavSection(section: NavSectionId): void {
  const nextRoute: PageRoute = { page: section, slug: null, hash: '' }
  commitRouteToHistory(nextRoute, false)
  scrollToTop()
}

/** Legacy helper preserved for hash-target resolution. */
export function navigateToHashTarget(rawHash: string): NavSectionId | undefined {
  const resolved = resolveHrefToRoute(`#${normalizeHash(rawHash)}`)
  if (!resolved) return undefined
  commitRouteToHistory(resolved, true)
  scrollForRoute(resolved)
  return resolved.page
}
