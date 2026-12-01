import CodeRounded from '@mui/icons-material/CodeRounded'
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

interface HeaderActionItem {
  readonly id: NavSectionId
  readonly href: string
  readonly label: string
  readonly className: string
  readonly icon: ReactElement
}

const EXPLORE_LEARNING_ICON = <MenuBookRounded fontSize="small" aria-hidden="true" />
const START_PRACTICING_ICON = <CodeRounded fontSize="small" aria-hidden="true" />
const EXPLORE_PROJECTS_ICON = <TerminalRounded fontSize="small" aria-hidden="true" />

const HEADER_ACTIONS: readonly HeaderActionItem[] = [
  {
    id: 'courses',
    href: '#courses',
    label: 'Explore Learning',
    className: 'edunexus-header-cta edunexus-header-cta-primary',
    icon: EXPLORE_LEARNING_ICON,
  },
  {
    id: 'practices',
    href: '#practices',
    label: 'Start Practicing',
    className: 'edunexus-header-cta edunexus-header-cta-secondary',
    icon: START_PRACTICING_ICON,
  },
  {
    id: 'development',
    href: '#development',
    label: 'Explore Projects',
    className: 'edunexus-header-cta edunexus-header-cta-outline',
    icon: EXPLORE_PROJECTS_ICON,
  },
] as const

const HEADER_CTA_SX: SxProps<Theme> = {
  px: 1.75,
  py: 0.7,
  minHeight: 38,
  fontSize: '0.84rem',
  fontWeight: 600,
  whiteSpace: 'nowrap',
}

/**
 * Bottom-Left Home Header quadrant: Full EduNexus platform description & 3 primary action buttons.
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
      <div className="edunexus-header-description-copy">
        <p className="edunexus-header-description-lead">
          Welcome to EduNexus — a modern learning and development platform designed to connect
          knowledge with practical skills.
        </p>
        <p className="edunexus-header-description-body">
          Explore Computer Science, Programming, Web Development, and emerging technologies through
          structured learning resources, interactive practice, coding activities, and project-based
          experiences.
        </p>
        <p className="edunexus-header-description-body">
          Whether you are starting your learning journey, preparing for examinations, or developing
          your technical skills, EduNexus provides a place to learn, experiment, create, and grow.
        </p>
      </div>

      <div className="edunexus-header-actions">
        {HEADER_ACTIONS.map((action) => (
          <Button
            key={action.id}
            component="a"
            href={action.href}
            data-section={action.id}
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
