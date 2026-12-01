import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded'
import { memo } from 'react'
import type { ReactElement } from 'react'

type HighlightAccent = 'sky' | 'green' | 'red' | 'orange'

interface HighlightCardItem {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly accent: HighlightAccent
  readonly icon: ReactElement
}

const LEARN_ICON = <AutoStoriesRounded fontSize="small" aria-hidden="true" />
const PRACTICE_ICON = <CodeRounded fontSize="small" aria-hidden="true" />
const CREATE_ICON = <TerminalRounded fontSize="small" aria-hidden="true" />
const TRACK_ICON = <TrendingUpRounded fontSize="small" aria-hidden="true" />

const PLATFORM_HIGHLIGHTS: readonly HighlightCardItem[] = [
  {
    id: 'learn-discover',
    title: 'Learn & Discover',
    description: 'Explore courses, tutorials and concepts.',
    accent: 'sky',
    icon: LEARN_ICON,
  },
  {
    id: 'practice-improve',
    title: 'Practice & Improve',
    description: 'Test knowledge with quizzes and exercises.',
    accent: 'green',
    icon: PRACTICE_ICON,
  },
  {
    id: 'create-develop',
    title: 'Create & Develop',
    description: 'Experiment with code and build projects.',
    accent: 'red',
    icon: CREATE_ICON,
  },
  {
    id: 'track-grow',
    title: 'Track & Grow',
    description: 'Monitor learning and improve your skills.',
    accent: 'orange',
    icon: TRACK_ICON,
  },
] as const

/**
 * Bottom-Right Home Header quadrant: 4 compact Platform Highlights feature cards.
 * Uses sequential heading levels (h2 -> h3) and semantic list structure.
 */
export const HeaderHighlights = memo(function HeaderHighlights() {
  return (
    <div className="edunexus-header-highlights">
      <h2 className="edunexus-highlights-heading">Platform Highlights</h2>

      <ul className="edunexus-highlights-grid">
        {PLATFORM_HIGHLIGHTS.map((item) => (
          <li key={item.id} className="edunexus-highlights-item">
            <article className="edunexus-highlight-card" data-accent={item.accent}>
              <span className="edunexus-highlight-icon" aria-hidden="true">
                {item.icon}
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
