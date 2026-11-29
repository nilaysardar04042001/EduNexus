/**
 * Common reusable frontend utilities shared across EduNexus components & modules.
 * Centralizes class merging, reduced-motion/visibility subscriptions, smooth scrolling,
 * safe browser storage access, and timeout-bounded JSON fetches to prevent code bloat.
 */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Joins non-empty CSS class tokens cleanly without extra whitespace. */
export function cn(...classes: readonly (string | false | null | undefined)[]): string {
  return classes.filter((token): token is string => Boolean(token && token.length > 0)).join(' ')
}

/** Type guard for non-null plain JSON/object records. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/** Returns true when the user has enabled OS/browser reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

/** Subscribes to live changes in `prefers-reduced-motion`. */
export function subscribeReducedMotion(onChange: (matches: boolean) => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }

  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
  const handleChange = (event: MediaQueryListEvent) => {
    onChange(event.matches)
  }

  mediaQuery.addEventListener('change', handleChange)
  return () => {
    mediaQuery.removeEventListener('change', handleChange)
  }
}

/** Returns true when the current browser tab is backgrounded/hidden. */
export function isDocumentHidden(): boolean {
  return typeof document !== 'undefined' && document.hidden
}

/** Subscribes to browser tab visibility changes (`document.hidden`). */
export function subscribeDocumentVisibility(onChange: (hidden: boolean) => void): () => void {
  if (typeof document === 'undefined') {
    return () => {}
  }

  const handleVisibilityChange = () => {
    onChange(document.hidden)
  }

  document.addEventListener('visibilitychange', handleVisibilityChange)
  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
}

/** Returns `'auto'` under reduced motion and `'smooth'` otherwise. */
export function getPreferredScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth'
}

/** Smoothly scrolls the window back to the top (respecting reduced motion). */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() })
}

/** Smoothly scrolls an element by ID into view (respecting reduced motion). */
export function scrollToElementById(targetId: string, block: ScrollLogicalPosition = 'start'): boolean {
  if (typeof document === 'undefined') return false
  const target = document.getElementById(targetId)
  if (!target) return false
  target.scrollIntoView({ behavior: getPreferredScrollBehavior(), block })
  return true
}

export type StorageKind = 'local' | 'session'

function getStorage(kind: StorageKind): Storage | null {
  if (typeof window === 'undefined') return null
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage
  } catch {
    return null
  }
}

/** Reads a key from localStorage/sessionStorage safely (never throws in restricted contexts). */
export function readStorage(key: string, kind: StorageKind = 'local'): string | null {
  try {
    return getStorage(kind)?.getItem(key) ?? null
  } catch {
    return null
  }
}

/** Writes a key to localStorage/sessionStorage safely. */
export function writeStorage(key: string, value: string, kind: StorageKind = 'local'): void {
  try {
    getStorage(kind)?.setItem(key, value)
  } catch {
    // Ignore storage access errors in private/restricted browser contexts
  }
}

/** Removes a key from localStorage/sessionStorage safely. */
export function removeStorage(key: string, kind: StorageKind = 'local'): void {
  try {
    getStorage(kind)?.removeItem(key)
  } catch {
    // Ignore storage access errors in private/restricted browser contexts
  }
}

/** Subscribes to cross-tab `localStorage` changes for a specific storage key. */
export function subscribeStorageKey(key: string, onChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return
    onChange()
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    window.removeEventListener('storage', handleStorage)
  }
}

export interface JsonFetchResult {
  ok: boolean
  status: number
  data: unknown
  retryable: boolean
}

/** Performs a timeout-bounded JSON GET request without throwing on network/abort errors. */
export async function fetchJsonWithTimeout(
  url: string,
  timeoutMs = 4500,
): Promise<JsonFetchResult> {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => {
    controller.abort()
  }, timeoutMs)

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    if (!response.ok) {
      return { ok: false, status: response.status, data: null, retryable: response.status >= 500 }
    }

    const contentType = response.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
      return { ok: false, status: response.status, data: null, retryable: false }
    }

    const data: unknown = await response.json()
    return { ok: true, status: response.status, data, retryable: false }
  } catch {
    return { ok: false, status: 0, data: null, retryable: false }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
