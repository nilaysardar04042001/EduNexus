import IconButton from '@mui/material/IconButton'
import type { SxProps, Theme } from '@mui/material/styles'
import { memo, startTransition, useCallback, useEffect, useState } from 'react'
import {
  cycleTheme,
  EDUNEXUS_THEMES,
  getActiveThemeId,
  getNextThemeId,
  getThemeMeta,
  subscribeActiveTheme,
} from '../../utils/theme'
import type { EduNexusThemeId } from '../../utils/theme'
import { ThemeModeIcon } from './NavbarIcons'

export interface NavbarThemeToggleProps {
  activeTheme?: EduNexusThemeId
  onToggle?: () => void
}

const THEME_BTN_SX: SxProps<Theme> = {
  width: 38,
  height: 38,
}

/**
 * Single Material UI Theme button cycling seamlessly through all 5 modern EduNexus themes:
 * Aurora (Light) -> Obsidian (Dark) -> Lagoon (Ocean) -> Botanical (Forest) -> Ember (Sunset).
 *
 * Manages uncontrolled theme state locally inside this leaf button so clicking it never re-renders
 * `App`, `ThemeProvider`, `Navbar`, or `Home`; CSS custom properties repaint the page natively.
 */
export const NavbarThemeToggle = memo(function NavbarThemeToggle({
  activeTheme,
  onToggle,
}: NavbarThemeToggleProps) {
  const [internalTheme, setInternalTheme] = useState<EduNexusThemeId>(getActiveThemeId)
  const resolvedTheme = activeTheme ?? internalTheme

  useEffect(() => {
    if (activeTheme !== undefined) return undefined
    return subscribeActiveTheme((nextTheme) => {
      startTransition(() => {
        setInternalTheme(nextTheme)
      })
    })
  }, [activeTheme])

  const handleClick = useCallback(() => {
    if (onToggle) {
      onToggle()
      return
    }
    const nextTheme = cycleTheme()
    startTransition(() => {
      setInternalTheme(nextTheme)
    })
  }, [onToggle])

  const currentMeta = getThemeMeta(resolvedTheme)
  const nextMeta = getThemeMeta(getNextThemeId(resolvedTheme))
  const currentIndex = EDUNEXUS_THEMES.findIndex((item) => item.id === resolvedTheme) + 1
  const totalThemes = EDUNEXUS_THEMES.length
  const tooltip = `${currentMeta.label} (${currentIndex}/${totalThemes}) → ${nextMeta.label}`
  const ariaLabel = `Current theme: ${currentMeta.label} (${currentIndex} of ${totalThemes}). Switch to ${nextMeta.label} theme`

  return (
    <IconButton
      type="button"
      onClick={handleClick}
      title={tooltip}
      aria-label={ariaLabel}
      data-active-theme={resolvedTheme}
      size="small"
      className="edunexus-mui-btn-theme"
      sx={THEME_BTN_SX}
    >
      <ThemeModeIcon themeId={resolvedTheme} />
    </IconButton>
  )
})
