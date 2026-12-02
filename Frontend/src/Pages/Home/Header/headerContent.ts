import type { NavSectionId } from '../../../components/Navbar/types'
import { isNavSectionId } from '../../../components/Navbar/types'
import {
  EDUNEXUS_HERO_BANNER_PUBLIC_ID,
  EDUNEXUS_HERO_BANNER_VERSION,
  EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID,
  EDUNEXUS_HOME_HEADER_BG_VERSION,
} from '../../../utils/cloudinary'

export type HeaderActionVariant = 'primary' | 'secondary' | 'outline'
export type HeaderHighlightAccent = 'sky' | 'green' | 'red' | 'orange'

export interface HomeHeaderLabelValue {
  readonly label: string
  readonly value: string
}

export interface HomeHeaderHeroBadge {
  readonly id: string
  readonly label: string
  readonly subtitle: string
  readonly iconKey: string
  readonly accentKey: string
}

export interface HomeHeaderValuePillar {
  readonly number: string
  readonly title: string
  readonly description: string
}

export interface HomeHeaderActionItem {
  readonly id: string
  readonly section: NavSectionId
  readonly href: string
  readonly label: string
  readonly variant: HeaderActionVariant
  readonly iconKey: string
}

export interface HomeHeaderHighlightCard {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly iconKey: string
  readonly accent: HeaderHighlightAccent
}

export interface HomeHeaderBrandContent {
  readonly platformBadge: string
  readonly brandName: string
  readonly primaryHeading: string
  readonly shortDescription: string
  readonly taglines: readonly string[]
  readonly typewriterKicker: string
  readonly typewriterPhrases: readonly string[]
  readonly metadata: readonly HomeHeaderLabelValue[]
}

export interface HomeHeaderVisualContent {
  readonly heroMedia: {
    readonly publicId: string
    readonly version: string
    readonly extension: string
    readonly alt: string
  }
  readonly bgMedia: {
    readonly publicId: string
    readonly version: string
    readonly extension: string
  }
  readonly badges: readonly HomeHeaderHeroBadge[]
  readonly slogan: string
}

export interface HomeHeaderAboutContent {
  readonly kicker: string
  readonly heading: string
  readonly paragraphs: readonly string[]
  readonly valueHeading: string
  readonly valuePillars: readonly HomeHeaderValuePillar[]
  readonly actions: readonly HomeHeaderActionItem[]
}

export interface HomeHeaderHighlightsContent {
  readonly kicker: string
  readonly heading: string
  readonly cards: readonly HomeHeaderHighlightCard[]
}

export interface HomeHeaderContent {
  readonly slug: string
  readonly brand: HomeHeaderBrandContent
  readonly visual: HomeHeaderVisualContent
  readonly about: HomeHeaderAboutContent
  readonly highlights: HomeHeaderHighlightsContent
}

/**
 * Zero-CLS initial fallback snapshot mirroring the default Turso/SQLite seed record.
 * Guarantees 0ms First Paint on static edge deploys and hydrates live from GET /api/header when available.
 */
export const DEFAULT_HOME_HEADER_CONTENT: HomeHeaderContent = {
  slug: 'default',
  brand: {
    platformBadge: 'Learning & Technology Platform',
    brandName: 'EduNexus',
    primaryHeading: 'Your Gateway to Learning, Technology & Innovation.',
    shortDescription:
      'Bridge classroom theory and hands-on engineering—uniting Computer Science, programming, interactive practice, and real-world projects in one connected workspace.',
    taglines: ['Learn Smarter. Practice Better. Create More.'],
    typewriterKicker: "What You'll Master",
    typewriterPhrases: [
      'Explore Computer Science & Technology',
      'Master Programming & Web Development',
      'Practice with Interactive Challenges',
      'Build Real-World Software Projects',
      'Prepare for Competitive Examinations',
    ],
    metadata: [
      { label: 'Built For', value: 'Students, Educators & Developers' },
      { label: 'Skill Level', value: 'Beginner to Advanced' },
      { label: 'Access Mode', value: 'Self-Paced • Interactive' },
    ],
  },
  visual: {
    heroMedia: {
      publicId: EDUNEXUS_HERO_BANNER_PUBLIC_ID,
      version: EDUNEXUS_HERO_BANNER_VERSION,
      extension: 'png',
      alt: 'EduNexus Hero Banner',
    },
    bgMedia: {
      publicId: EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID,
      version: EDUNEXUS_HOME_HEADER_BG_VERSION,
      extension: 'jpg',
    },
    badges: [
      {
        id: 'core',
        label: 'Unified Core',
        subtitle: 'Connected Architecture',
        iconKey: 'logo',
        accentKey: 'sky',
      },
      {
        id: 'knowledge',
        label: 'Knowledge Base',
        subtitle: 'Guided Curriculum',
        iconKey: 'learning',
        accentKey: 'green',
      },
      {
        id: 'engine',
        label: 'Code Engine',
        subtitle: 'Live Sandbox Runtime',
        iconKey: 'code',
        accentKey: 'red',
      },
      {
        id: 'graph',
        label: 'Skill Graph',
        subtitle: 'Visual Mastery Map',
        iconKey: 'graph',
        accentKey: 'orange',
      },
    ],
    slogan: 'One Platform. Endless Possibilities.',
  },
  about: {
    kicker: 'Introduction',
    heading: 'About EduNexus',
    paragraphs: [
      'Whether you are building foundational skills, preparing for competitive exams, or shipping full-stack applications, follow structured study roadmaps, verify accuracy with timed drills, and experiment directly in the browser while tracking measurable growth at every step.',
    ],
    valueHeading: 'Why EduNexus?',
    valuePillars: [
      {
        number: '01',
        title: 'Theory to Practice',
        description: 'Concepts straight into runnable code.',
      },
      {
        number: '02',
        title: 'All-in-One Workflow',
        description: 'Study, test, and ship in one hub.',
      },
      {
        number: '03',
        title: 'Built for Mastery',
        description: 'Track gaps and grow deliberately.',
      },
    ],
    actions: [
      {
        id: 'explore-courses',
        section: 'courses',
        href: '#courses',
        label: 'Explore Courses',
        variant: 'primary',
        iconKey: 'courses',
      },
      {
        id: 'start-practicing',
        section: 'practices',
        href: '#practices',
        label: 'Start Practicing',
        variant: 'secondary',
        iconKey: 'practices',
      },
      {
        id: 'explore-projects',
        section: 'development',
        href: '#development',
        label: 'Explore Projects',
        variant: 'outline',
        iconKey: 'projects',
      },
    ],
  },
  highlights: {
    kicker: 'Core Capabilities',
    heading: 'Explore the Platform',
    cards: [
      {
        id: 'learning-hub',
        title: 'Learning Hub',
        description: 'Structured courses, tutorials & roadmaps.',
        iconKey: 'learning-hub',
        accent: 'sky',
      },
      {
        id: 'practice-zone',
        title: 'Practice Zone',
        description: 'Topic-wise MCQs, quizzes & live drills.',
        iconKey: 'practice-zone',
        accent: 'green',
      },
      {
        id: 'coding-playground',
        title: 'Coding Playground',
        description: 'Write, execute & debug code in-browser.',
        iconKey: 'coding-playground',
        accent: 'red',
      },
      {
        id: 'project-workspace',
        title: 'Project Workspace',
        description: 'Plan, organize & ship practical builds.',
        iconKey: 'project-workspace',
        accent: 'orange',
      },
      {
        id: 'digital-library',
        title: 'Digital Library',
        description: 'Curated notes, cheat sheets & guides.',
        iconKey: 'digital-library',
        accent: 'sky',
      },
      {
        id: 'performance-analytics',
        title: 'Performance Analytics',
        description: 'Progress tracking, accuracy & insights.',
        iconKey: 'performance-analytics',
        accent: 'green',
      },
      {
        id: 'exam-preparation',
        title: 'Exam Preparation',
        description: 'Previous papers, revision & mock tests.',
        iconKey: 'exam-preparation',
        accent: 'red',
      },
      {
        id: 'developer-corner',
        title: 'Developer Corner',
        description: 'Architecture patterns & coding tips.',
        iconKey: 'developer-corner',
        accent: 'orange',
      },
    ],
  },
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0
}

function isActionVariant(value: unknown): value is HeaderActionVariant {
  return value === 'primary' || value === 'secondary' || value === 'outline'
}

function isHighlightAccent(value: unknown): value is HeaderHighlightAccent {
  return value === 'sky' || value === 'green' || value === 'red' || value === 'orange'
}

function isValidHomeHeaderContent(value: unknown): value is HomeHeaderContent {
  if (!isRecord(value)) return false
  const { brand, visual, about, highlights } = value
  if (!isRecord(brand) || !isRecord(visual) || !isRecord(about) || !isRecord(highlights)) {
    return false
  }
  if (
    !isNonEmptyString(brand.brandName) ||
    !Array.isArray(brand.typewriterPhrases) ||
    brand.typewriterPhrases.length === 0 ||
    !Array.isArray(visual.badges) ||
    !Array.isArray(about.paragraphs) ||
    !Array.isArray(about.actions) ||
    !Array.isArray(highlights.cards)
  ) {
    return false
  }
  const badgesValid = visual.badges.every(
    (item) =>
      isRecord(item) &&
      isNonEmptyString(item.id) &&
      isNonEmptyString(item.label) &&
      isNonEmptyString(item.subtitle),
  )
  const actionsValid = about.actions.every(
    (item) =>
      isRecord(item) &&
      isNonEmptyString(item.id) &&
      isNavSectionId(typeof item.section === 'string' ? item.section : undefined) &&
      isActionVariant(item.variant),
  )
  const highlightsValid = highlights.cards.every(
    (item) =>
      isRecord(item) &&
      isNonEmptyString(item.id) &&
      isNonEmptyString(item.title) &&
      isHighlightAccent(item.accent),
  )
  return badgesValid && actionsValid && highlightsValid
}

function resolveHeaderEndpoint(): string {
  const configuredBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim()
  if (configuredBase) {
    return `${configuredBase.replace(/\/+$/, '')}/header`
  }
  return '/api/header'
}

let cachedHeaderContent: HomeHeaderContent | null = null
let inFlightHeaderRequest: Promise<HomeHeaderContent | null> | null = null

export function getCachedHomeHeaderContent(): HomeHeaderContent | null {
  return cachedHeaderContent
}

/**
 * Fetches database-backed Home Header content from GET /api/header with module-level
 * request deduplication and safe static-hosting fallback (ignores non-JSON SPA responses).
 */
export async function loadHomeHeaderContent(): Promise<HomeHeaderContent | null> {
  if (cachedHeaderContent) return cachedHeaderContent
  if (inFlightHeaderRequest) return inFlightHeaderRequest

  inFlightHeaderRequest = (async () => {
    try {
      const response = await fetch(resolveHeaderEndpoint(), {
        headers: { Accept: 'application/json' },
      })
      const contentType = (response.headers.get('content-type') ?? '').toLowerCase()
      if (!response.ok || !contentType.includes('application/json')) {
        return null
      }

      const json: unknown = await response.json()
      const data = isRecord(json) ? json.data : null
      if (!isValidHomeHeaderContent(data)) {
        return null
      }

      cachedHeaderContent = data
      return data
    } catch {
      return null
    } finally {
      inFlightHeaderRequest = null
    }
  })()

  return inFlightHeaderRequest
}
