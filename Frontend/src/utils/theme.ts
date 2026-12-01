import { readStorage, removeStorage, subscribeStorageKey, writeStorage } from './common'

const COLOR_SCHEME_STORAGE_KEY = 'color-scheme'
const THEME_STORAGE_KEY = 'edunexus-theme'

export type ExplicitColorScheme = 'light' | 'dark'
export type EduNexusThemeId = 'light' | 'dark' | 'ocean' | 'forest' | 'sunset'

export interface EduNexusThemeMeta {
  readonly id: EduNexusThemeId
  readonly label: string
  readonly colorScheme: ExplicitColorScheme
}

/** Canonical ordered cycle of the 5 modern EduNexus themes controlled by the single Navbar Theme button. */
export const EDUNEXUS_THEMES: readonly EduNexusThemeMeta[] = [
  { id: 'light', label: 'Aurora', colorScheme: 'light' },
  { id: 'dark', label: 'Obsidian', colorScheme: 'dark' },
  { id: 'ocean', label: 'Lagoon', colorScheme: 'dark' },
  { id: 'forest', label: 'Botanical', colorScheme: 'light' },
  { id: 'sunset', label: 'Ember', colorScheme: 'dark' },
] as const

const THEME_META_MAP: Readonly<Record<EduNexusThemeId, EduNexusThemeMeta>> = {
  light: EDUNEXUS_THEMES[0],
  dark: EDUNEXUS_THEMES[1],
  ocean: EDUNEXUS_THEMES[2],
  forest: EDUNEXUS_THEMES[3],
  sunset: EDUNEXUS_THEMES[4],
}

export function isEduNexusThemeId(value: string | null | undefined): value is EduNexusThemeId {
  return (
    value === 'light' ||
    value === 'dark' ||
    value === 'ocean' ||
    value === 'forest' ||
    value === 'sunset'
  )
}

export function getThemeMeta(themeId: EduNexusThemeId): EduNexusThemeMeta {
  return THEME_META_MAP[themeId]
}

export function getNextThemeId(current: EduNexusThemeId): EduNexusThemeId {
  const index = EDUNEXUS_THEMES.findIndex((item) => item.id === current)
  const nextIndex = index === -1 ? 0 : (index + 1) % EDUNEXUS_THEMES.length
  return EDUNEXUS_THEMES[nextIndex].id
}

function readStoredScheme(): ExplicitColorScheme | null {
  const value = readStorage(COLOR_SCHEME_STORAGE_KEY)
  return value === 'light' || value === 'dark' ? value : null
}

function readStoredTheme(): EduNexusThemeId | null {
  const value = readStorage(THEME_STORAGE_KEY)
  return isEduNexusThemeId(value) ? value : null
}

function getSystemScheme(): ExplicitColorScheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getMetaColorScheme(): HTMLMetaElement | null {
  if (typeof document === 'undefined') return null
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
}

function applySchemeToMeta(scheme: ExplicitColorScheme | null): void {
  const meta = getMetaColorScheme()
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
}

function applyThemeToDocument(themeId: EduNexusThemeId | null): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (themeId === null) {
    delete root.dataset.theme
    applySchemeToMeta(null)
    return
  }
  root.dataset.theme = themeId
  applySchemeToMeta(THEME_META_MAP[themeId].colorScheme)
}

/** Resolves the currently active visual color scheme (`light` or `dark`). */
export function getRenderedColorScheme(): ExplicitColorScheme {
  const activeTheme = getActiveThemeId()
  return THEME_META_MAP[activeTheme].colorScheme
}

/** Resolves the currently active EduNexus theme (`light` | `dark` | `ocean` | `forest` | `sunset`). */
export function getActiveThemeId(): EduNexusThemeId {
  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.dataset.theme
    if (isEduNexusThemeId(domTheme)) {
      return domTheme
    }
  }
  const storedTheme = readStoredTheme()
  if (storedTheme) {
    return storedTheme
  }
  const currentMeta = getMetaColorScheme()?.content
  if (currentMeta === 'light' || currentMeta === 'dark') {
    return currentMeta
  }
  return getSystemScheme()
}

/** Applies one of the 5 EduNexus themes immediately and persists it to localStorage. */
export function applyTheme(themeId: EduNexusThemeId): EduNexusThemeId {
  const scheme = THEME_META_MAP[themeId].colorScheme
  writeStorage(THEME_STORAGE_KEY, themeId)
  writeStorage(COLOR_SCHEME_STORAGE_KEY, scheme)
  applyThemeToDocument(themeId)
  return themeId
}

/** Cycles the single Navbar Theme button cleanly across all 5 EduNexus themes. */
export function cycleTheme(): EduNexusThemeId {
  const next = getNextThemeId(getActiveThemeId())
  return applyTheme(next)
}

/** Legacy 2-state helper preserved for compatibility. */
export function toggleColorScheme(): void {
  const systemScheme = getSystemScheme()
  const renderedScheme = getRenderedColorScheme()
  const targetScheme: ExplicitColorScheme = renderedScheme === 'dark' ? 'light' : 'dark'
  const nextStored: ExplicitColorScheme | null = targetScheme === systemScheme ? null : targetScheme

  if (nextStored === null) {
    removeStorage(COLOR_SCHEME_STORAGE_KEY)
    removeStorage(THEME_STORAGE_KEY)
    applyThemeToDocument(null)
  } else {
    applyTheme(nextStored)
  }
}

/** Keeps `<html data-theme>` and `<meta name="color-scheme">` synced across tabs. */
export function subscribeColorSchemeStorageSync(): () => void {
  const stopTheme = subscribeStorageKey(THEME_STORAGE_KEY, () => {
    const stored = readStoredTheme()
    applyThemeToDocument(stored)
  })
  const stopScheme = subscribeStorageKey(COLOR_SCHEME_STORAGE_KEY, () => {
    if (!readStoredTheme()) {
      applySchemeToMeta(readStoredScheme())
    }
  })
  return () => {
    stopTheme()
    stopScheme()
  }
}

/**
 * Subscribes to live 5-theme changes from `<html data-theme>`, `<meta name="color-scheme">`,
 * OS preference changes, and cross-tab storage synchronization.
 */
export function subscribeActiveTheme(callback: (themeId: EduNexusThemeId) => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const emitCurrent = () => {
    callback(getActiveThemeId())
  }

  const stopStorageSync = subscribeColorSchemeStorageSync()

  const rootObserver =
    typeof MutationObserver === 'undefined' ? null : new MutationObserver(emitCurrent)
  rootObserver?.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  const meta = getMetaColorScheme()
  const metaObserver =
    meta && typeof MutationObserver !== 'undefined' ? new MutationObserver(emitCurrent) : null
  if (meta) {
    metaObserver?.observe(meta, { attributes: true, attributeFilter: ['content'] })
  }

  const mql =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null
  mql?.addEventListener('change', emitCurrent)

  return () => {
    stopStorageSync()
    rootObserver?.disconnect()
    metaObserver?.disconnect()
    mql?.removeEventListener('change', emitCurrent)
  }
}

/** Subscribes to the resolved Light/Dark scheme of the active theme. */
export function subscribeRenderedColorScheme(
  callback: (scheme: ExplicitColorScheme) => void,
): () => void {
  return subscribeActiveTheme((themeId) => {
    callback(THEME_META_MAP[themeId].colorScheme)
  })
}
