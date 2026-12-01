import IconButton from '@mui/material/IconButton'
import type { SxProps, Theme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { memo } from 'react'
import { EDUNEXUS_THEMES, getNextThemeId, getThemeMeta } from '../../utils/theme'
import type { EduNexusThemeId } from '../../utils/theme'
import { ThemeModeIcon } from './NavbarIcons'

export interface NavbarThemeToggleProps {
  activeTheme: EduNexusThemeId
  onToggle: () => void
}

const THEME_BTN_SX: SxProps<Theme> = {
  width: 38,
  height: 38,
}

/**
 * Single Material UI Theme button cycling seamlessly through all 5 modern EduNexus themes:
 * Aurora (Light) -> Obsidian (Dark) -> Lagoon (Ocean) -> Botanical (Forest) -> Ember (Sunset).
 */
export const NavbarThemeToggle = memo(function NavbarThemeToggle({
  activeTheme,
  onToggle,
}: NavbarThemeToggleProps) {
  const currentMeta = getThemeMeta(activeTheme)
  const nextMeta = getThemeMeta(getNextThemeId(activeTheme))
  const currentIndex = EDUNEXUS_THEMES.findIndex((item) => item.id === activeTheme) + 1
  const totalThemes = EDUNEXUS_THEMES.length
  const tooltip = `${currentMeta.label} (${currentIndex}/${totalThemes}) → ${nextMeta.label}`
  const ariaLabel = `Current theme: ${currentMeta.label} (${currentIndex} of ${totalThemes}). Switch to ${nextMeta.label} theme`

  return (
    <Tooltip title={tooltip} placement="bottom-end">
      <IconButton
        type="button"
        onClick={onToggle}
        aria-label={ariaLabel}
        data-active-theme={activeTheme}
        size="small"
        className="edunexus-mui-btn-theme"
        sx={THEME_BTN_SX}
      >
        <ThemeModeIcon themeId={activeTheme} />
      </IconButton>
    </Tooltip>
  )
})
