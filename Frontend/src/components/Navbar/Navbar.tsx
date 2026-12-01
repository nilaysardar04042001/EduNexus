import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import type { SxProps, Theme } from '@mui/material/styles'
import { lazy, memo, Suspense, useCallback, useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { cn, isDocumentHidden, scrollToTop, subscribeDocumentVisibility } from '../../utils/common'
import { cycleTheme, getActiveThemeId, subscribeActiveTheme } from '../../utils/theme'
import type { EduNexusThemeId } from '../../utils/theme'
import { prefetchNavbarMobileDrawer } from './drawerLoader'
import { NavbarAuthSwitch } from './NavbarAuthSwitch'
import { NavbarBrand } from './NavbarBrand'
import { MenuBarsIcon } from './NavbarIcons'
import { NavbarNavMenu } from './NavbarNavMenu'
import { NavbarThemeToggle } from './NavbarThemeToggle'
import { isNavAuthAction, isNavSectionId } from './types'
import type { NavAuthAction, NavbarProps } from './types'
import './Navbar.css'

const NavbarNotifications = lazy(() => import('./NavbarNotifications'))

function getInitialAuthAction(): NavAuthAction {
  if (typeof window !== 'undefined' && window.location.hash === '#login') {
    return 'login'
  }
  return 'register'
}

const TOOLBAR_SX: SxProps<Theme> = {
  position: 'relative',
  zIndex: 1,
  minHeight: 'var(--edunexus-navbar-height, 4rem)',
  px: { xs: 1.5, sm: 2.5, lg: 3 },
  gap: { xs: 1, lg: 1.5 },
  justifyContent: 'space-between',
}

const RIGHT_CONTROLS_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1,
}

const DESKTOP_AUTH_SX: SxProps<Theme> = {
  display: { xs: 'none', sm: 'flex' },
  alignItems: 'center',
}

const VERTICAL_DIVIDER_SX: SxProps<Theme> = {
  display: { xs: 'none', sm: 'block' },
  height: 24,
}

const MOBILE_TRIGGER_SX: SxProps<Theme> = {
  display: { xs: 'inline-flex', lg: 'none' },
  width: 38,
  height: 38,
}

/**
 * EduNexus primary navigation bar built with Material UI:
 * - Animated oklab color-mixing gradient background across all 5 modern themes
 * - Links: Home, Courses, Practices, Development, Resources
 * - Right controls: Notification (logged-in only), Login & Register (logged-out), Single 5-Theme button
 */
export const Navbar = memo(function Navbar({
  activeSection = 'home',
  activeAuthAction,
  activeTheme,
  isAuthenticated = false,
  notifications,
  onNavigate,
  onAuthAction,
  onCycleTheme,
  paused = false,
  className = '',
}: NavbarProps) {
  const drawerId = `${useId()}-mobile-drawer`
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)

  const [mobileOpen, setMobileOpen] = useState(false)
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(isDocumentHidden)
  const [internalAuthAction, setInternalAuthAction] = useState<NavAuthAction>(getInitialAuthAction)
  const [internalTheme, setInternalTheme] = useState<EduNexusThemeId>(getActiveThemeId)

  const currentAuthAction = activeAuthAction ?? internalAuthAction
  const currentTheme = activeTheme ?? internalTheme
  const isAmbientPaused = paused || isTabHidden

  useEffect(() => subscribeDocumentVisibility(setIsTabHidden), [])

  useEffect(() => {
    if (activeTheme !== undefined) return undefined
    return subscribeActiveTheme(setInternalTheme)
  }, [activeTheme])

  const handleMobileOpen = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    setHasOpenedDrawer(true)
    setMobileOpen(true)
  }, [])

  const handleMobileClose = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    setMobileOpen(false)
  }, [])

  const handleDrawerExited = useCallback(() => {
    requestAnimationFrame(() => {
      const button = menuButtonRef.current
      if (button && button.offsetParent !== null) {
        button.focus()
      }
    })
  }, [])

  const handleNavLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return
      }
      const section = event.currentTarget.dataset.section
      if (isNavSectionId(section)) {
        event.preventDefault()
        onNavigate?.(section)
        setMobileOpen(false)
        if (!onNavigate && section === 'home') {
          scrollToTop()
        }
      }
    },
    [onNavigate],
  )

  const handleAuthLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const action = event.currentTarget.dataset.authAction
      if (isNavAuthAction(action)) {
        setInternalAuthAction(action)
        if (onAuthAction) {
          event.preventDefault()
          onAuthAction(action)
        }
        setMobileOpen(false)
      }
    },
    [onAuthAction],
  )

  const handleThemeCycleClick = useCallback(() => {
    if (onCycleTheme) {
      onCycleTheme()
      return
    }
    setInternalTheme(cycleTheme())
  }, [onCycleTheme])

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      className={cn('edunexus-mui-appbar', isAmbientPaused && 'is-paused', className)}
    >
      <div className="edunexus-mui-appbar-bg" aria-hidden="true" />

      <Toolbar disableGutters sx={TOOLBAR_SX}>
        {/* Left: EduNexus Brand Home Button */}
        <NavbarBrand onHomeClick={handleNavLinkClick} />

        {/* Center (Desktop) + Lazy Slide-over Drawer (Mobile/Tablet): Home, Courses, Practices, Development, Resources */}
        <NavbarNavMenu
          drawerId={drawerId}
          mobileOpen={mobileOpen}
          hasOpenedDrawer={hasOpenedDrawer}
          activeSection={activeSection}
          activeAuthAction={currentAuthAction}
          isAuthenticated={isAuthenticated}
          onMobileClose={handleMobileClose}
          onDrawerExited={handleDrawerExited}
          onNavLinkClick={handleNavLinkClick}
          onAuthClick={handleAuthLinkClick}
        />

        {/* Right: Notification (logged-in only) + Login & Register (logged-out) + Single 5-Theme Button + Menu Trigger */}
        <Box sx={RIGHT_CONTROLS_SX}>
          {isAuthenticated ? (
            <>
              <Suspense fallback={null}>
                <NavbarNotifications notifications={notifications} />
              </Suspense>
              <Divider orientation="vertical" flexItem sx={VERTICAL_DIVIDER_SX} />
            </>
          ) : (
            <>
              <Box sx={DESKTOP_AUTH_SX}>
                <NavbarAuthSwitch
                  activeAction={currentAuthAction}
                  onAuthClick={handleAuthLinkClick}
                />
              </Box>
              <Divider orientation="vertical" flexItem sx={VERTICAL_DIVIDER_SX} />
            </>
          )}

          <NavbarThemeToggle activeTheme={currentTheme} onToggle={handleThemeCycleClick} />

          <IconButton
            ref={menuButtonRef}
            type="button"
            onClick={handleMobileOpen}
            onPointerEnter={prefetchNavbarMobileDrawer}
            onFocus={prefetchNavbarMobileDrawer}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls={drawerId}
            size="small"
            className="edunexus-mui-btn-icon"
            sx={MOBILE_TRIGGER_SX}
          >
            <MenuBarsIcon />
          </IconButton>
        </Box>
      </Toolbar>
      <span className="edunexus-mui-appbar-edge" aria-hidden="true" />
    </AppBar>
  )
})

export default Navbar
