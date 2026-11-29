import type { ComponentType, ReactNode } from 'react'

export type HeaderSlideThemeKey = 'welcome' | 'courses' | 'practice' | 'build' | 'analyze'

export type HeaderSlideAccentKey =
  | 'sky'
  | 'emerald'
  | 'teal'
  | 'amber'
  | 'orange'
  | 'violet'
  | 'pink'
  | 'rose'

export interface HeaderSlideCtaData {
  readonly label: string
  readonly href: string
  readonly iconKey: string
}

export interface HeaderSlideMediaData {
  readonly publicId: string
  readonly version?: string
  readonly extension: string
  readonly aspect: 'square' | 'wide'
  readonly alt: string
}

export interface HeaderSlideCardData {
  readonly id: string
  readonly title: string
  readonly tag?: string
  readonly description: string
  readonly iconKey: string
  readonly accentKey: HeaderSlideAccentKey
}

export interface HeaderSlideData {
  readonly id: string
  readonly sortOrder: number
  readonly themeKey: HeaderSlideThemeKey
  readonly variant: 0 | 1 | 2
  readonly eyebrow: string
  readonly headingPrefix: string
  readonly headingHighlight: string
  readonly subheading: string
  readonly description: string
  readonly cardsSectionTitle: string
  readonly cardsTabLabel: string
  readonly pointsSectionTitle: string
  readonly pointsTabLabel: string
  readonly closingLead: string
  readonly mottoBrand: string
  readonly mottoTagline: string
  readonly primaryCta: HeaderSlideCtaData
  readonly secondaryCta: HeaderSlideCtaData
  readonly media: HeaderSlideMediaData | null
  readonly cards: readonly HeaderSlideCardData[]
  readonly points: readonly string[]
}

export interface HeaderSlideProps {
  /** Zero-based position of the slide inside the slider track */
  index: number
  /** Total number of slides in the slider */
  total: number
  /** Whether this slide is currently the active slide */
  isActive: boolean
  /** Optional database-backed slide payload overriding default slide content */
  data?: HeaderSlideData
  /** Optional accessible label override for this slide */
  ariaLabel?: string
  /** Optional extra CSS classes appended to the slide root */
  className?: string
  /** Optional custom content rendered inside the slide */
  children?: ReactNode
}

export type HeaderSlideComponent = ComponentType<HeaderSlideProps>

export interface HeaderSlideItem {
  /** Unique stable key for the slide */
  id: string
  /** Optional accessible label override for this slide */
  label?: string
  /** Dedicated React component representing this slide */
  Component?: HeaderSlideComponent
  /** Optional structured slide data (e.g. hydrated from GET /api/slides) */
  data?: HeaderSlideData
  /** Optional ReactNode content (passed as children to Component, or wrapped in HeaderSlideFrame) */
  content?: ReactNode
}
