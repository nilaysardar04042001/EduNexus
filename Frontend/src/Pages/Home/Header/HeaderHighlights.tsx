import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import IntegrationInstructionsRounded from '@mui/icons-material/IntegrationInstructionsRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import QuizRounded from '@mui/icons-material/QuizRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded'
import { memo } from 'react'
import type { ReactElement } from 'react'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderHighlightsContent } from './headerContent'

export interface HeaderHighlightsProps {
  highlights?: HomeHeaderHighlightsContent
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

/**
 * Part 4 (Bottom-Right): Database-backed Platform Features & Highlights cards
 * arranged in a responsive 2x4 bento grid.
 */
export const HeaderHighlights = memo(function HeaderHighlights({
  highlights = DEFAULT_HOME_HEADER_CONTENT.highlights,
}: HeaderHighlightsProps) {
  return (
    <div className="edunexus-header-highlights">
      <div className="edunexus-highlights-head">
        <span className="edunexus-section-kicker">{highlights.kicker}</span>
        <h2 className="edunexus-section-heading">{highlights.heading}</h2>
      </div>

      <ul className="edunexus-highlights-grid">
        {highlights.cards.map((item) => (
          <li key={item.id} className="edunexus-highlights-item">
            <article className="edunexus-highlight-card" data-accent={item.accent}>
              <span className="edunexus-highlight-icon" aria-hidden="true">
                {HIGHLIGHT_ICONS[item.iconKey] ?? HIGHLIGHT_ICONS['learning-hub']}
              </span>
              <div className="edunexus-highlight-copy">
                <h3 className="edunexus-highlight-title">{item.title}</h3>
                <p className="edunexus-highlight-desc">{item.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
})

export default HeaderHighlights
