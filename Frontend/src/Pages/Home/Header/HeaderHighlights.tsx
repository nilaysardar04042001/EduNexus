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

type HighlightAccent = 'sky' | 'green' | 'red' | 'orange'

interface HighlightCardItem {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly accent: HighlightAccent
  readonly icon: ReactElement
}

const LEARNING_HUB_ICON = <MenuBookRounded fontSize="small" aria-hidden="true" />
const PRACTICE_ZONE_ICON = <QuizRounded fontSize="small" aria-hidden="true" />
const CODING_PLAYGROUND_ICON = <CodeRounded fontSize="small" aria-hidden="true" />
const PROJECT_WORKSPACE_ICON = <TerminalRounded fontSize="small" aria-hidden="true" />
const DIGITAL_LIBRARY_ICON = <AutoStoriesRounded fontSize="small" aria-hidden="true" />
const PERFORMANCE_ANALYTICS_ICON = <TrendingUpRounded fontSize="small" aria-hidden="true" />
const EXAM_PREPARATION_ICON = <SchoolRounded fontSize="small" aria-hidden="true" />
const DEVELOPER_CORNER_ICON = (
  <IntegrationInstructionsRounded fontSize="small" aria-hidden="true" />
)

const PLATFORM_HIGHLIGHTS: readonly HighlightCardItem[] = [
  {
    id: 'learning-hub',
    title: 'Learning Hub',
    description: 'Structured courses, tutorials and subject-wise learning.',
    accent: 'sky',
    icon: LEARNING_HUB_ICON,
  },
  {
    id: 'practice-zone',
    title: 'Practice Zone',
    description: 'MCQs, quizzes, mock tests and interactive exercises.',
    accent: 'green',
    icon: PRACTICE_ZONE_ICON,
  },
  {
    id: 'coding-playground',
    title: 'Coding Playground',
    description: 'Write, execute, test and experiment with code.',
    accent: 'red',
    icon: CODING_PLAYGROUND_ICON,
  },
  {
    id: 'project-workspace',
    title: 'Project Workspace',
    description: 'Build, organize and manage practical projects.',
    accent: 'orange',
    icon: PROJECT_WORKSPACE_ICON,
  },
  {
    id: 'digital-library',
    title: 'Digital Library',
    description: 'Educational notes, documents and reference materials.',
    accent: 'sky',
    icon: DIGITAL_LIBRARY_ICON,
  },
  {
    id: 'performance-analytics',
    title: 'Performance Analytics',
    description: 'Monitor learning progress and assessment results.',
    accent: 'green',
    icon: PERFORMANCE_ANALYTICS_ICON,
  },
  {
    id: 'exam-preparation',
    title: 'Exam Preparation',
    description: 'Exam-oriented resources, previous questions and tests.',
    accent: 'red',
    icon: EXAM_PREPARATION_ICON,
  },
  {
    id: 'developer-corner',
    title: 'Developer Corner',
    description: 'Programming insights, technical guides and development tips.',
    accent: 'orange',
    icon: DEVELOPER_CORNER_ICON,
  },
] as const

/**
 * Part 4 (Bottom-Right): 8 compact Platform Features & Highlights cards
 * arranged in a responsive 2x4 (or 4x2 on wide containers) bento grid.
 */
export const HeaderHighlights = memo(function HeaderHighlights() {
  return (
    <div className="edunexus-header-highlights">
      <div className="edunexus-highlights-head">
        <span className="edunexus-section-kicker">Platform Overview</span>
        <h2 className="edunexus-section-heading">Platform Features &amp; Highlights</h2>
      </div>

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
