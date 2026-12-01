import type { NavSectionId } from '../../../components/Navbar/types'
import { isNavSectionId } from '../../../components/Navbar/types'
import {
  EDUNEXUS_HERO_BANNER_PUBLIC_ID,
  EDUNEXUS_HERO_BANNER_VERSION,
  EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID,
  EDUNEXUS_HOME_HEADER_BG_VERSION,
} from '../../../utils/cloudinary'

export type HeaderActionVariant = 'primary' | 'secondary' | 'outline' | 'subtle'
export type HeaderHighlightAccent = 'sky' | 'green' | 'red' | 'orange'

export interface HomeHeaderLabelValue {
  readonly label: string
  readonly value: string
}

export interface HomeHeaderHeroBadge {
  readonly id: string
  readonly label: string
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
  readonly versionLabel: string
  readonly statusLabel: string
  readonly welcomeText: string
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
  readonly powerStrip: readonly HomeHeaderLabelValue[]
}

/**
 * Zero-CLS initial fallback snapshot mirroring the default Turso/SQLite seed record.
 * Guarantees 0ms First Paint on static edge deploys and hydrates live from GET /api/header when available.
 */
export const DEFAULT_HOME_HEADER_CONTENT: HomeHeaderContent = {
  slug: 'default',
  brand: {
    platformBadge: 'Learning & Technology Platform',
    versionLabel: 'EduNexus v1.0.0',
    statusLabel: 'Learning Beyond Boundaries',
    welcomeText: 'Welcome to the World of EduNexus',
    brandName: 'EduNexus',
    primaryHeading: 'Your Gateway to Learning, Technology & Innovation.',
    shortDescription:
      'A unified learning and development platform where knowledge meets creativity, practical skills, and innovation.',
    taglines: [
      'Learn Smarter. Practice Better. Create More.',
      'Knowledge to Skills. Ideas to Innovation.',
      'Discover Knowledge. Develop Skills. Build the Future.',
    ],
    typewriterKicker: 'Learn. Explore. Innovate.',
    typewriterPhrases: [
      'Explore Computer Science & Technology',
      'Master Programming & Development',
      'Practice with Interactive Challenges',
      'Build Real-World Projects',
      'Prepare for Competitive Examinations',
      'Transform Ideas into Innovation',
    ],
    metadata: [
      { label: 'Platform category', value: 'Education & Technology' },
      { label: 'Learning approach', value: 'Learn • Practice • Create' },
      { label: 'Audience', value: 'Students, Learners, Programmers & Developers' },
      { label: 'Platform focus', value: 'Knowledge, Skills & Innovation' },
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
      { id: 'brand', label: 'EduNexus', iconKey: 'logo', accentKey: 'brand' },
      { id: 'code', label: 'Code & Dev', iconKey: 'code', accentKey: 'sky' },
      { id: 'learning', label: 'Digital Learning', iconKey: 'learning', accentKey: 'green' },
      { id: 'graph', label: 'Knowledge Graph', iconKey: 'graph', accentKey: 'orange' },
    ],
    slogan: 'One Platform. Endless Possibilities.',
  },
  about: {
    kicker: 'Platform Introduction',
    heading: 'About EduNexus',
    paragraphs: [
      'EduNexus is a comprehensive educational and technology platform designed to bridge the gap between theoretical knowledge and practical learning.',
      'It brings together Computer Science, Programming, Web Development, Digital Learning Resources, Interactive Assessments, and Project-Based Development in one connected learning environment.',
      'From understanding fundamental concepts to mastering advanced technologies, learners can explore structured educational content, strengthen their knowledge through practice, experiment with programming, and develop practical projects.',
      'Our goal is to create an engaging digital learning ecosystem that encourages curiosity, critical thinking, creativity, problem-solving, and continuous improvement.',
    ],
    valueHeading: 'What makes EduNexus valuable?',
    valuePillars: [
      {
        number: '01',
        title: 'Structured Learning',
        description: 'Learn concepts through organized subjects and topics.',
      },
      {
        number: '02',
        title: 'Interactive Practice',
        description: 'Strengthen knowledge through quizzes, MCQs, and challenges.',
      },
      {
        number: '03',
        title: 'Practical Development',
        description: 'Apply concepts through coding and project development.',
      },
      {
        number: '04',
        title: 'Learning Resources',
        description: 'Access notes, references, tutorials, and educational materials.',
      },
      {
        number: '05',
        title: 'Skill Development',
        description: 'Improve technical knowledge and problem-solving abilities.',
      },
      {
        number: '06',
        title: 'Continuous Growth',
        description: 'Track learning activities and identify improvement areas.',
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
      {
        id: 'about-edunexus',
        section: 'resources',
        href: '#resources',
        label: 'About EduNexus',
        variant: 'subtle',
        iconKey: 'about',
      },
    ],
  },
  highlights: {
    kicker: 'Platform Overview',
    heading: 'Platform Features & Highlights',
    cards: [
      {
        id: 'learning-hub',
        title: 'Learning Hub',
        description: 'Structured courses, tutorials and subject-wise learning.',
        iconKey: 'learning-hub',
        accent: 'sky',
      },
      {
        id: 'practice-zone',
        title: 'Practice Zone',
        description: 'MCQs, quizzes, mock tests and interactive exercises.',
        iconKey: 'practice-zone',
        accent: 'green',
      },
      {
        id: 'coding-playground',
        title: 'Coding Playground',
        description: 'Write, execute, test and experiment with code.',
        iconKey: 'coding-playground',
        accent: 'red',
      },
      {
        id: 'project-workspace',
        title: 'Project Workspace',
        description: 'Build, organize and manage practical projects.',
        iconKey: 'project-workspace',
        accent: 'orange',
      },
      {
        id: 'digital-library',
        title: 'Digital Library',
        description: 'Educational notes, documents and reference materials.',
        iconKey: 'digital-library',
        accent: 'sky',
      },
      {
        id: 'performance-analytics',
        title: 'Performance Analytics',
        description: 'Monitor learning progress and assessment results.',
        iconKey: 'performance-analytics',
        accent: 'green',
      },
      {
        id: 'exam-preparation',
        title: 'Exam Preparation',
        description: 'Exam-oriented resources, previous questions and tests.',
        iconKey: 'exam-preparation',
        accent: 'red',
      },
      {
        id: 'developer-corner',
        title: 'Developer Corner',
        description: 'Programming insights, technical guides and development tips.',
        iconKey: 'developer-corner',
        accent: 'orange',
      },
    ],
  },
  powerStrip: [
    { label: 'Mission', value: 'Empowering learners through knowledge and technology' },
    { label: 'Vision', value: 'Making learning practical, accessible and innovative' },
    { label: 'Core Values', value: 'Knowledge • Creativity • Innovation • Excellence' },
    { label: 'Audience', value: 'Students • Educators • Developers' },
    { label: 'Technology Focus', value: 'Computer Science • Programming • Digital Skills' },
  ],
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0
}

function isActionVariant(value: unknown): value is HeaderActionVariant {
  return value === 'primary' || value === 'secondary' || value === 'outline' || value === 'subtle'
}

function isHighlightAccent(value: unknown): value is HeaderHighlightAccent {
  return value === 'sky' || value === 'green' || value === 'red' || value === 'orange'
}

function isValidHomeHeaderContent(value: unknown): value is HomeHeaderContent {
  if (!isRecord(value)) return false
  const { brand, visual, about, highlights, powerStrip } = value
  if (!isRecord(brand) || !isRecord(visual) || !isRecord(about) || !isRecord(highlights)) {
    return false
  }
  if (
    !isNonEmptyString(brand.brandName) ||
    !Array.isArray(brand.typewriterPhrases) ||
    brand.typewriterPhrases.length === 0 ||
    !Array.isArray(about.paragraphs) ||
    !Array.isArray(about.actions) ||
    !Array.isArray(highlights.cards) ||
    !Array.isArray(powerStrip)
  ) {
    return false
  }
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
  return actionsValid && highlightsValid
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
