import type {
  HeaderSlideAccentKey,
  HeaderSlideCardData,
  HeaderSlideData,
  HeaderSlideMediaData,
  HeaderSlideThemeKey,
} from '../components/Header/slides/types'

const VALID_THEMES = new Set<HeaderSlideThemeKey>([
  'welcome',
  'courses',
  'practice',
  'build',
  'analyze',
])

const VALID_ACCENTS = new Set<HeaderSlideAccentKey>([
  'sky',
  'emerald',
  'teal',
  'amber',
  'orange',
  'violet',
  'pink',
  'rose',
])

let cachedDbSlides: readonly HeaderSlideData[] | null = null
let inFlightSlidesPromise: Promise<readonly HeaderSlideData[] | null> | null = null

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseMedia(raw: unknown): HeaderSlideMediaData | null {
  if (!isRecord(raw) || typeof raw.publicId !== 'string' || raw.publicId.length === 0) {
    return null
  }

  return {
    publicId: raw.publicId,
    version: typeof raw.version === 'string' ? raw.version : undefined,
    extension: typeof raw.extension === 'string' ? raw.extension : 'png',
    aspect: raw.aspect === 'wide' ? 'wide' : 'square',
    alt: typeof raw.alt === 'string' ? raw.alt : '',
  }
}

function parseCard(raw: unknown): HeaderSlideCardData | null {
  if (
    !isRecord(raw) ||
    typeof raw.id !== 'string' ||
    typeof raw.title !== 'string' ||
    typeof raw.description !== 'string' ||
    typeof raw.iconKey !== 'string'
  ) {
    return null
  }

  const accentKey: HeaderSlideAccentKey =
    typeof raw.accentKey === 'string' && VALID_ACCENTS.has(raw.accentKey as HeaderSlideAccentKey)
      ? (raw.accentKey as HeaderSlideAccentKey)
      : 'sky'

  return {
    id: raw.id,
    title: raw.title,
    ...(typeof raw.tag === 'string' ? { tag: raw.tag } : {}),
    description: raw.description,
    iconKey: raw.iconKey,
    accentKey,
  }
}

function parseSlide(raw: unknown): HeaderSlideData | null {
  if (
    !isRecord(raw) ||
    typeof raw.id !== 'string' ||
    typeof raw.eyebrow !== 'string' ||
    typeof raw.headingPrefix !== 'string' ||
    typeof raw.headingHighlight !== 'string' ||
    typeof raw.subheading !== 'string' ||
    typeof raw.description !== 'string' ||
    typeof raw.cardsSectionTitle !== 'string' ||
    typeof raw.cardsTabLabel !== 'string' ||
    typeof raw.pointsSectionTitle !== 'string' ||
    typeof raw.pointsTabLabel !== 'string' ||
    typeof raw.closingLead !== 'string' ||
    typeof raw.mottoBrand !== 'string' ||
    typeof raw.mottoTagline !== 'string' ||
    !isRecord(raw.primaryCta) ||
    !isRecord(raw.secondaryCta) ||
    typeof raw.primaryCta.label !== 'string' ||
    typeof raw.primaryCta.href !== 'string' ||
    typeof raw.primaryCta.iconKey !== 'string' ||
    typeof raw.secondaryCta.label !== 'string' ||
    typeof raw.secondaryCta.href !== 'string' ||
    typeof raw.secondaryCta.iconKey !== 'string' ||
    !Array.isArray(raw.cards) ||
    !Array.isArray(raw.points)
  ) {
    return null
  }

  const themeKey: HeaderSlideThemeKey =
    typeof raw.themeKey === 'string' && VALID_THEMES.has(raw.themeKey as HeaderSlideThemeKey)
      ? (raw.themeKey as HeaderSlideThemeKey)
      : 'welcome'

  const variant: 0 | 1 | 2 = raw.variant === 1 || raw.variant === 2 ? raw.variant : 0
  const cards = raw.cards.map(parseCard).filter((c): c is HeaderSlideCardData => c !== null)
  const points = raw.points.filter((p): p is string => typeof p === 'string')

  return {
    id: raw.id,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 0,
    themeKey,
    variant,
    eyebrow: raw.eyebrow,
    headingPrefix: raw.headingPrefix,
    headingHighlight: raw.headingHighlight,
    subheading: raw.subheading,
    description: raw.description,
    cardsSectionTitle: raw.cardsSectionTitle,
    cardsTabLabel: raw.cardsTabLabel,
    pointsSectionTitle: raw.pointsSectionTitle,
    pointsTabLabel: raw.pointsTabLabel,
    closingLead: raw.closingLead,
    mottoBrand: raw.mottoBrand,
    mottoTagline: raw.mottoTagline,
    primaryCta: {
      label: raw.primaryCta.label,
      href: raw.primaryCta.href,
      iconKey: raw.primaryCta.iconKey,
    },
    secondaryCta: {
      label: raw.secondaryCta.label,
      href: raw.secondaryCta.href,
      iconKey: raw.secondaryCta.iconKey,
    },
    media: parseMedia(raw.media),
    cards,
    points,
  }
}

const SLIDES_FETCH_TIMEOUT_MS = 4500

async function requestSlidesOnce(): Promise<{
  slides: readonly HeaderSlideData[] | null
  retryable: boolean
}> {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => {
    controller.abort()
  }, SLIDES_FETCH_TIMEOUT_MS)

  try {
    const response = await fetch('/api/slides', {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    if (!response.ok) {
      return { slides: null, retryable: response.status >= 500 }
    }

    const contentType = response.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
      return { slides: null, retryable: false }
    }

    const body: unknown = await response.json()
    if (!isRecord(body) || !Array.isArray(body.data)) {
      return { slides: null, retryable: false }
    }

    const parsed = body.data.map(parseSlide).filter((s): s is HeaderSlideData => s !== null)
    return { slides: parsed.length > 0 ? parsed : null, retryable: false }
  } catch {
    return { slides: null, retryable: false }
  } finally {
    window.clearTimeout(timeoutId)
  }
}

/**
 * Fetches published header slides from GET /api/slides (DB-backed & TTL-cached).
 * Deduplicates concurrent mounts (zero canceled requests in React StrictMode),
 * retries once if the local backend is still booting (5xx), and falls back silently
 * when running as a static frontend build.
 */
export function fetchHeaderSlides(): Promise<readonly HeaderSlideData[] | null> {
  if (cachedDbSlides !== null) {
    return Promise.resolve(cachedDbSlides)
  }

  if (inFlightSlidesPromise !== null) {
    return inFlightSlidesPromise
  }

  inFlightSlidesPromise = (async () => {
    const firstAttempt = await requestSlidesOnce()
    if (firstAttempt.slides !== null) {
      cachedDbSlides = firstAttempt.slides
      return firstAttempt.slides
    }

    if (firstAttempt.retryable) {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 1200)
      })
      const retryAttempt = await requestSlidesOnce()
      if (retryAttempt.slides !== null) {
        cachedDbSlides = retryAttempt.slides
        return retryAttempt.slides
      }
    }

    return null
  })().finally(() => {
    inFlightSlidesPromise = null
  })

  return inFlightSlidesPromise
}
