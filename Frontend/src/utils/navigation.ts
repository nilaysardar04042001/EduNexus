import type { NavSectionId } from '../components/Navbar/types'
import { scrollToElementById, scrollToTop } from './common'

export interface PlatformJourneyStage {
  readonly order: string
  readonly navSection: NavSectionId
  readonly slideId: string
  readonly sectionAnchor: string
  readonly label: string
  readonly cardIds: readonly string[]
}

/**
 * Canonical logical order of the EduNexus primary navigation sections:
 *   00 Home -> 01 Courses -> 02 Practices -> 03 Development -> 04 Resources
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
    label: 'Courses',
    cardIds: ['learning-hub'],
  },
  {
    order: '02',
    navSection: 'practices',
    slideId: 'slide-3',
    sectionAnchor: 'practices',
    label: 'Practices',
    cardIds: ['practice-zone', 'exam-preparation'],
  },
  {
    order: '03',
    navSection: 'development',
    slideId: 'slide-4',
    sectionAnchor: 'development',
    label: 'Development',
    cardIds: ['coding-playground', 'project-workspace'],
  },
  {
    order: '04',
    navSection: 'resources',
    slideId: 'slide-5',
    sectionAnchor: 'resources',
    label: 'Resources',
    cardIds: ['digital-library', 'developer-corner'],
  },
] as const

/** Maps every valid in-page anchor or legacy alias to its owning top-level Navbar section. */
export const HASH_TO_NAV_SECTION: Readonly<Record<string, NavSectionId>> = {
  // 00 Home
  home: 'home',
  // 01 Courses
  courses: 'courses',
  learn: 'courses',
  'learning-hub': 'courses',
  // 02 Practices
  practices: 'practices',
  practice: 'practices',
  quiz: 'practices',
  'practice-zone': 'practices',
  'exam-preparation': 'practices',
  // 03 Development
  development: 'development',
  projects: 'development',
  'coding-playground': 'development',
  'project-workspace': 'development',
  // 04 Resources
  resources: 'resources',
  resourses: 'resources',
  about: 'resources',
  progress: 'resources',
  'digital-library': 'resources',
  'performance-analytics': 'resources',
  'developer-corner': 'resources',
}

/** Resolves semantic shorthand CTA hashes (e.g. `#learn`, `#quiz`, `#progress`) to DOM element IDs. */
export const HASH_TARGET_ALIAS: Readonly<Record<string, string>> = {
  learn: 'courses',
  practice: 'practices',
  quiz: 'practices',
  projects: 'development',
  resourses: 'resources',
  progress: 'resources',
}

/** Strips leading `#` and lowercases a URL hash token. */
export function normalizeHash(rawHash: string): string {
  return rawHash.replace(/^#/, '').trim().toLowerCase()
}

/** Returns the Navbar section owning a given hash, or `undefined` when unrecognized. */
export function resolveNavSectionFromHash(rawHash: string): NavSectionId | undefined {
  const normalized = normalizeHash(rawHash)
  return normalized ? HASH_TO_NAV_SECTION[normalized] : undefined
}

/** Resolves any hash (including CTA aliases) to its canonical DOM anchor ID. */
export function resolveTargetIdFromHash(rawHash: string): string {
  const normalized = normalizeHash(rawHash)
  return HASH_TARGET_ALIAS[normalized] ?? normalized
}

/** Reads the initial active Navbar section from `window.location.hash` safely. */
export function getInitialNavSection(): NavSectionId {
  if (typeof window === 'undefined') return 'home'
  return resolveNavSectionFromHash(window.location.hash) ?? 'home'
}

/** Smoothly navigates to a top-level Navbar section and keeps `window.location.hash` in sync. */
export function navigateToNavSection(section: NavSectionId): void {
  if (section === 'home') {
    if (window.location.hash !== '' && window.location.hash !== '#home') {
      window.history.replaceState(null, '', '#home')
    }
    scrollToTop()
    return
  }

  window.history.replaceState(null, '', `#${section}`)
  scrollToElementById(section)
}

/** Resolves a hash target (canonical ID or CTA alias), normalizes the URL hash, and scrolls smoothly. */
export function navigateToHashTarget(rawHash: string): NavSectionId | undefined {
  const normalized = normalizeHash(rawHash)
  if (!normalized) return undefined

  const mappedSection = HASH_TO_NAV_SECTION[normalized]

  if (normalized === 'home') {
    scrollToTop()
    return mappedSection
  }

  const resolvedTargetId = resolveTargetIdFromHash(normalized)
  if (resolvedTargetId !== normalized) {
    window.history.replaceState(null, '', `#${resolvedTargetId}`)
  }
  scrollToElementById(resolvedTargetId)
  return mappedSection
}
