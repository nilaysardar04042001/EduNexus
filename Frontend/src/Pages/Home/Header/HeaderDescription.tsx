import CodeRounded from '@mui/icons-material/CodeRounded'
import InfoRounded from '@mui/icons-material/InfoRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import Button from '@mui/material/Button'
import type { SxProps, Theme } from '@mui/material/styles'
import { memo, useCallback } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { isNavSectionId } from '../../../components/Navbar/types'
import type { NavSectionId } from '../../../components/Navbar/types'
import { navigateToNavSection } from '../../../utils/navigation'

export interface HeaderDescriptionProps {
  onNavigate?: (section: NavSectionId) => void
}

interface ValuePillarItem {
  readonly number: string
  readonly title: string
  readonly description: string
}

interface HeaderActionItem {
  readonly id: string
  readonly section: NavSectionId
  readonly href: string
  readonly label: string
  readonly className: string
  readonly icon: ReactElement
}

const VALUE_PILLARS: readonly ValuePillarItem[] = [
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
] as const

const EXPLORE_COURSES_ICON = <MenuBookRounded fontSize="small" aria-hidden="true" />
const START_PRACTICING_ICON = <CodeRounded fontSize="small" aria-hidden="true" />
const EXPLORE_PROJECTS_ICON = <TerminalRounded fontSize="small" aria-hidden="true" />
const ABOUT_EDUNEXUS_ICON = <InfoRounded fontSize="small" aria-hidden="true" />

const HEADER_ACTIONS: readonly HeaderActionItem[] = [
  {
    id: 'explore-courses',
    section: 'courses',
    href: '#courses',
    label: 'Explore Courses',
    className: 'edunexus-header-cta edunexus-header-cta-primary',
    icon: EXPLORE_COURSES_ICON,
  },
  {
    id: 'start-practicing',
    section: 'practices',
    href: '#practices',
    label: 'Start Practicing',
    className: 'edunexus-header-cta edunexus-header-cta-secondary',
    icon: START_PRACTICING_ICON,
  },
  {
    id: 'explore-projects',
    section: 'development',
    href: '#development',
    label: 'Explore Projects',
    className: 'edunexus-header-cta edunexus-header-cta-outline',
    icon: EXPLORE_PROJECTS_ICON,
  },
  {
    id: 'about-edunexus',
    section: 'resources',
    href: '#resources',
    label: 'About EduNexus',
    className: 'edunexus-header-cta edunexus-header-cta-subtle',
    icon: ABOUT_EDUNEXUS_ICON,
  },
] as const

const HEADER_CTA_SX: SxProps<Theme> = {
  px: 1.35,
  py: 0.62,
  minHeight: 38,
  fontSize: '0.8rem',
  fontWeight: 600,
  whiteSpace: 'nowrap',
}

/**
 * Part 3 (Bottom-Left): About EduNexus platform introduction, 6 numbered value pillars,
 * and 4 primary Call-to-Action buttons synced with primary navigation.
 */
export const HeaderDescription = memo(function HeaderDescription({
  onNavigate,
}: HeaderDescriptionProps) {
  const handleActionClick = useCallback(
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
    <div className="edunexus-header-description">
      <div className="edunexus-header-description-head">
        <span className="edunexus-section-kicker">Platform Introduction</span>
        <h2 className="edunexus-section-heading">About EduNexus</h2>
      </div>

      <div className="edunexus-header-description-copy">
        <p className="edunexus-header-description-lead">
          EduNexus is a comprehensive educational and technology platform designed to bridge the gap
          between theoretical knowledge and practical learning.
        </p>
        <p className="edunexus-header-description-body">
          It brings together Computer Science, Programming, Web Development, Digital Learning
          Resources, Interactive Assessments, and Project-Based Development in one connected
          learning environment.
        </p>
        <p className="edunexus-header-description-body">
          From understanding fundamental concepts to mastering advanced technologies, learners can
          explore structured educational content, strengthen their knowledge through practice,
          experiment with programming, and develop practical projects.
        </p>
        <p className="edunexus-header-description-body">
          Our goal is to create an engaging digital learning ecosystem that encourages curiosity,
          critical thinking, creativity, problem-solving, and continuous improvement.
        </p>
      </div>

      <div className="edunexus-value-section">
        <h3 className="edunexus-value-heading">What makes EduNexus valuable?</h3>
        <ol className="edunexus-value-list">
          {VALUE_PILLARS.map((item) => (
            <li key={item.number} className="edunexus-value-item">
              <span className="edunexus-value-num" aria-hidden="true">
                {item.number}
              </span>
              <div className="edunexus-value-text">
                <strong className="edunexus-value-title">{item.title}:</strong>{' '}
                <span>{item.description}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="edunexus-header-actions">
        {HEADER_ACTIONS.map((action) => (
          <Button
            key={action.id}
            component="a"
            href={action.href}
            data-section={action.section}
            onClick={handleActionClick}
            startIcon={action.icon}
            size="small"
            className={action.className}
            sx={HEADER_CTA_SX}
          >
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  )
})

export default HeaderDescription
