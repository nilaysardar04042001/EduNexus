import BoltRounded from '@mui/icons-material/BoltRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import GroupsRounded from '@mui/icons-material/GroupsRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import SignalCellularAltRounded from '@mui/icons-material/SignalCellularAltRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import Button from '@mui/material/Button'
import type { SxProps, Theme } from '@mui/material/styles'
import { memo, useCallback } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { isNavSectionId } from '../../../components/Navbar/types'
import type { NavSectionId } from '../../../components/Navbar/types'
import { navigateToNavSection } from '../../../utils/navigation'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type {
  HeaderActionVariant,
  HomeHeaderAboutContent,
  HomeHeaderLabelValue,
} from './headerContent'

export interface HeaderDescriptionProps {
  about?: HomeHeaderAboutContent
  metadata?: readonly HomeHeaderLabelValue[]
  onNavigate?: (section: NavSectionId) => void
}

const TRUST_ICONS: readonly ReactElement[] = [
  <GroupsRounded key="audience" fontSize="inherit" aria-hidden="true" />,
  <SignalCellularAltRounded key="level" fontSize="inherit" aria-hidden="true" />,
  <BoltRounded key="mode" fontSize="inherit" aria-hidden="true" />,
]

const ACTION_ICONS: Readonly<Record<string, ReactElement>> = {
  courses: <MenuBookRounded fontSize="small" aria-hidden="true" />,
  practices: <CodeRounded fontSize="small" aria-hidden="true" />,
  projects: <TerminalRounded fontSize="small" aria-hidden="true" />,
}

const ACTION_VARIANT_CLASSES: Readonly<Record<HeaderActionVariant, string>> = {
  primary: 'edunexus-header-cta edunexus-header-cta-primary',
  secondary: 'edunexus-header-cta edunexus-header-cta-secondary',
  outline: 'edunexus-header-cta edunexus-header-cta-outline',
}

const HEADER_CTA_SX: SxProps<Theme> = {
  px: 1.5,
  py: 0.6,
  minHeight: 38,
  fontSize: '0.82rem',
  fontWeight: 650,
  whiteSpace: 'nowrap',
  '& .MuiButton-startIcon': {
    mr: 0.65,
  },
}

/**
 * Above-the-fold Hero Actions, Post-CTA Friction Reducers & Value Checkpoints:
 * - Renders the 3 primary navigation CTAs directly beneath the hero typewriter (no About button)
 * - Places audience, skill level & access mode directly under the CTAs (eye-tracking trust anchor)
 * - Displays 3 borderless, hairline-accented value checkpoints for instant scannability
 */
export const HeaderDescription = memo(function HeaderDescription({
  about = DEFAULT_HOME_HEADER_CONTENT.about,
  metadata = DEFAULT_HOME_HEADER_CONTENT.brand.metadata,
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
      <div className="edunexus-header-cta-block">
        <div className="edunexus-header-actions">
          {about.actions.map((action) => (
            <Button
              key={action.id}
              component="a"
              href={action.href}
              data-section={action.section}
              onClick={handleActionClick}
              startIcon={ACTION_ICONS[action.iconKey] ?? ACTION_ICONS.courses}
              size="small"
              className={ACTION_VARIANT_CLASSES[action.variant]}
              sx={HEADER_CTA_SX}
            >
              {action.label}
            </Button>
          ))}
        </div>

        {metadata.length > 0 ? (
          <ul className="edunexus-cta-trust-strip" aria-label="Who EduNexus is built for">
            {metadata.map((item, index) => (
              <li key={item.label} className="edunexus-cta-trust-item">
                <span className="edunexus-cta-trust-icon">
                  {TRUST_ICONS[index % TRUST_ICONS.length]}
                </span>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {about.valuePillars.length > 0 ? (
        <ol className="edunexus-value-list" aria-label={about.valueHeading}>
          {about.valuePillars.map((item) => (
            <li key={item.number} className="edunexus-value-item">
              <span className="edunexus-value-num" aria-hidden="true">
                {item.number}
              </span>
              <div className="edunexus-value-text">
                <strong className="edunexus-value-title">{item.title}</strong>
                <span className="edunexus-value-desc">{item.description}</span>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  )
})

export default HeaderDescription
