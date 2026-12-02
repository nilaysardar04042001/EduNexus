import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import IntegrationInstructionsRounded from '@mui/icons-material/IntegrationInstructionsRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import QuizRounded from '@mui/icons-material/QuizRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded'
import { memo, useCallback } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { isNavSectionId } from '../../../components/Navbar/types'
import type { NavSectionId } from '../../../components/Navbar/types'
import { navigateToNavSection } from '../../../utils/navigation'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderHighlightsContent, HomeHeaderLabelValue } from './headerContent'

export interface HeaderHighlightsProps {
  highlights?: HomeHeaderHighlightsContent
  metadata?: readonly HomeHeaderLabelValue[]
  onNavigate?: (section: NavSectionId) => void
}

const HIGHLIGHT_ICONS: Readonly<Record<string, ReactElement>> = {
  'learning-hub': <MenuBookRounded fontSize="small" aria-hidden="true" />,
  'practice-zone': <QuizRounded fontSize="small" aria-hidden="true" />,
  'coding-playground': <CodeRounded fontSize="small" aria-hidden="true" />,
  'project-workspace': <TerminalRounded fontSize="small" aria-hidden="true" />,
  'digital-library': <AutoStoriesRounded fontSize="small" aria-hidden="true" />,
  'performance-analytics': <TrendingUpRounded fontSize="small" aria-hidden="true" />,
  'exam-preparation': <SchoolRounded fontSize="small" aria-hidden="true" />,
  'developer-corner': <IntegrationInstructionsRounded fontSize="small" aria-hidden="true" />,
}

const HIGHLIGHT_DESTINATIONS: Readonly<Record<string, NavSectionId>> = {
  'learning-hub': 'courses',
  'practice-zone': 'practices',
  'coding-playground': 'development',
  'project-workspace': 'development',
  'digital-library': 'resources',
  'performance-analytics': 'resources',
  'exam-preparation': 'practices',
  'developer-corner': 'development',
}

/**
 * Tier 2 (Bottom Capabilities Dock): Full-width compact 4×2 interactive quick-launch module grid.
 * Each card uses a single native destination link wrapping its <article> for clean keyboard & touch navigation.
 */
export const HeaderHighlights = memo(function HeaderHighlights({
  highlights = DEFAULT_HOME_HEADER_CONTENT.highlights,
  metadata = DEFAULT_HOME_HEADER_CONTENT.brand.metadata,
  onNavigate,
}: HeaderHighlightsProps) {
  const handleCardClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return
      }
      const section = event.currentTarget.dataset.section
      if (isNavSectionId(section)) {
        event.preventDefault()
        if (onNavigate) {
          onNavigate(section)
        } else {
          navigateToNavSection(section)
        }
      }
    },
    [onNavigate],
  )

  return (
    <section className="edunexus-header-highlights" aria-labelledby="edunexus-highlights-heading">
      <div className="edunexus-highlights-head">
        <div className="edunexus-highlights-title-group">
          <span className="edunexus-section-kicker">{highlights.kicker}</span>
          <h2 id="edunexus-highlights-heading" className="edunexus-section-heading">
            {highlights.heading}
          </h2>
        </div>

        {metadata.length > 0 ? (
          <ul className="edunexus-highlights-meta" aria-label="Platform highlights summary">
            {metadata.map((item) => (
              <li key={item.label} className="edunexus-highlights-meta-item">
                <span className="edunexus-highlights-meta-value">{item.value}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <ul className="edunexus-highlights-grid">
        {highlights.cards.map((item) => {
          const targetSection: NavSectionId = HIGHLIGHT_DESTINATIONS[item.id] ?? 'courses'
          const titleId = `edunexus-highlight-title-${item.id}`
          return (
            <li key={item.id} className="edunexus-highlights-item">
              <a
                href={`#${targetSection}`}
                data-section={targetSection}
                onClick={handleCardClick}
                aria-labelledby={titleId}
                className="edunexus-highlight-link"
              >
                <article className="edunexus-highlight-card" data-accent={item.accent}>
                  <span className="edunexus-highlight-icon" aria-hidden="true">
                    {HIGHLIGHT_ICONS[item.iconKey] ?? HIGHLIGHT_ICONS['learning-hub']}
                  </span>
                  <div className="edunexus-highlight-copy">
                    <h3 id={titleId} className="edunexus-highlight-title">
                      {item.title}
                    </h3>
                    <p className="edunexus-highlight-desc">{item.description}</p>
                  </div>
                  <span className="edunexus-highlight-arrow" aria-hidden="true">
                    <ArrowForwardRounded fontSize="inherit" />
                  </span>
                </article>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
})

export default HeaderHighlights
