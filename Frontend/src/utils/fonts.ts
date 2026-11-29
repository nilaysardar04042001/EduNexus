export type FontRole = 'brand' | 'display' | 'heading' | 'body' | 'ui' | 'mono' | 'editorial'

export type FontPresetId = 'default' | 'editorial' | 'technical' | 'system'

export interface FontRoleConfig {
  readonly role: FontRole
  readonly family: string
  readonly cssVar: `--edunexus-font-${FontRole}`
  readonly utilityClass: string
  readonly weights: string
  readonly purpose: string
}

export interface FontPresetConfig {
  readonly id: FontPresetId
  readonly label: string
  readonly description: string
}

const STORAGE_KEY = 'edunexus_font_preset'

/**
 * Canonical batched Google Fonts CSS2 stylesheet covering all 7 semantic typography roles.
 * Kept in sync with Frontend/index.html and Frontend/public/_headers CSP allowlist.
 */
export const GOOGLE_FONTS_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Inter:wght@500..700&family=JetBrains+Mono:wght@400..600&family=Outfit:wght@600..800&family=Plus+Jakarta+Sans:wght@400..700&family=Sora:wght@500..700&family=Space+Grotesk:wght@500..700&display=swap'

/**
 * Central EduNexus Typography Registry.
 * Assigns a dedicated Google Font to every UI role so headings, brand marks,
 * body copy, UI controls, editorial accents, and technical metadata stay visually distinct.
 */
export const FONT_ROLES: Readonly<Record<FontRole, FontRoleConfig>> = {
  brand: {
    role: 'brand',
    family: 'Outfit',
    cssVar: '--edunexus-font-brand',
    utilityClass: 'font-brand',
    weights: '600..800',
    purpose: 'Brand wordmarks, navbar logo title, and splash identity lockups',
  },
  display: {
    role: 'display',
    family: 'Space Grotesk',
    cssVar: '--edunexus-font-display',
    utilityClass: 'font-display',
    weights: '500..700',
    purpose: 'Primary hero h1 headlines, slide display titles, and marquee banners',
  },
  heading: {
    role: 'heading',
    family: 'Sora',
    cssVar: '--edunexus-font-heading',
    utilityClass: 'font-heading',
    weights: '500..700',
    purpose: 'Section h2-h4 headings, feature pillar titles, card headers, and labels',
  },
  body: {
    role: 'body',
    family: 'Plus Jakarta Sans',
    cssVar: '--edunexus-font-body',
    utilityClass: 'font-sans',
    weights: '400..700',
    purpose: 'Readable paragraphs, course descriptions, cards, and long-form prose',
  },
  ui: {
    role: 'ui',
    family: 'Inter',
    cssVar: '--edunexus-font-ui',
    utilityClass: 'font-ui',
    weights: '500..700',
    purpose: 'Navigation items, CTA buttons, form controls, menus, and compact UI chrome',
  },
  mono: {
    role: 'mono',
    family: 'JetBrains Mono',
    cssVar: '--edunexus-font-mono',
    utilityClass: 'font-mono',
    weights: '400..600',
    purpose: 'Code blocks, technical track chips, eyebrows, taglines, and status readouts',
  },
  editorial: {
    role: 'editorial',
    family: 'Fraunces',
    cssVar: '--edunexus-font-editorial',
    utilityClass: 'font-editorial',
    weights: '500..700',
    purpose: 'Expressive subheadings, editorial callouts, pull-quotes, and highlights',
  },
} as const

export const FONT_PRESETS: readonly FontPresetConfig[] = [
  {
    id: 'default',
    label: 'EduNexus Multi-Font',
    description: 'Distinct Google Fonts assigned across all 7 brand, display, editorial, UI, body, and code roles.',
  },
  {
    id: 'editorial',
    label: 'Editorial Focus',
    description: 'Highlights Fraunces serif display & headings paired with Plus Jakarta Sans prose.',
  },
  {
    id: 'technical',
    label: 'Developer Focus',
    description: 'Emphasizes Space Grotesk geometric headings with JetBrains Mono and Inter UI.',
  },
  {
    id: 'system',
    label: 'System Native',
    description: 'Uses zero-download OS native fonts for maximum speed or user preference.',
  },
] as const

export function isFontPresetId(value: string | null | undefined): value is FontPresetId {
  return (
    value === 'default' ||
    value === 'editorial' ||
    value === 'technical' ||
    value === 'system'
  )
}

export function getFontRoleConfig(role: FontRole): FontRoleConfig {
  return FONT_ROLES[role]
}

export function getFontFamilyVar(role: FontRole): string {
  return `var(${FONT_ROLES[role].cssVar})`
}

function readStoredFontPreset(): FontPresetId {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isFontPresetId(stored) ? stored : 'default'
  } catch {
    return 'default'
  }
}

function applyFontPresetToDocument(preset: FontPresetId): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (preset === 'default') {
    delete root.dataset.fontPreset
  } else {
    root.dataset.fontPreset = preset
  }
}

export function getFontPreset(): FontPresetId {
  if (typeof document === 'undefined') return 'default'
  const current = document.documentElement.dataset.fontPreset
  return isFontPresetId(current) ? current : 'default'
}

/**
 * Switches the active site-wide font pairing via `data-font-preset` (zero inline styles, strict CSP safe)
 * and persists non-default overrides to localStorage.
 */
export function setFontPreset(preset: FontPresetId): void {
  try {
    if (preset === 'default') {
      window.localStorage.removeItem(STORAGE_KEY)
    } else {
      window.localStorage.setItem(STORAGE_KEY, preset)
    }
  } catch {
    // Persistence may be blocked; still apply preset to the active document
  }

  applyFontPresetToDocument(preset)
}

/**
 * Initializes the document font preset from storage and subscribes to cross-tab updates.
 */
export function initFontManagement(): () => void {
  applyFontPresetToDocument(readStoredFontPreset())

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return
    applyFontPresetToDocument(readStoredFontPreset())
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    window.removeEventListener('storage', handleStorage)
  }
}

/**
 * Resolves once active Google Fonts finish loading (or immediately when FontFaceSet is unavailable).
 */
export async function waitForFontsReady(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return
  await document.fonts.ready
}
