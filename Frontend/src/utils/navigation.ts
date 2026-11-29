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
 * Canonical logical order of the EduNexus user journey:
 *   00 Home -> 01 Learning -> 02 Practice -> 03 Development -> 04 Tracking & Community
 * Keeps Navbar items, 5 Hero Slides, Slide CTAs, and 8 Material Hub Cards in lockstep.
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

/** Maps every valid in-page anchor or CTA alias to its owning top-level Navbar section. */
export const HASH_TO_NAV_SECTION: Readonly<Record<string, NavSectionId>> = {
  // 00 Home
  home: 'home',
  // 01 Learning
  courses: 'courses',
  learn: 'courses',
  'learning-hub': 'courses',
  'digital-library': 'courses',
  // 02 Practice
  practice: 'practice',
  quiz: 'practice',
  'practice-zone': 'practice',
  'exam-preparation': 'practice',
  // 03 Development
  projects: 'projects',
  'coding-playground': 'projects',
  'project-workspace': 'projects',
  // 04 Tracking & Community
  about: 'about',
  progress: 'about',
  'performance-analytics': 'about',
  'developer-corner': 'about',
}

/** Resolves semantic shorthand CTA hashes (e.g. `#learn`, `#quiz`, `#progress`) to DOM element IDs. */
export const HASH_TARGET_ALIAS: Readonly<Record<string, string>> = {
  learn: 'learning-hub',
  quiz: 'exam-preparation',
  progress: 'performance-analytics',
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
