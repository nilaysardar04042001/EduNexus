import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import type { SxProps, Theme } from '@mui/material/styles'
import { lazy, memo, Suspense } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { loadNavbarMobileDrawer } from './drawerLoader'
import { NavIcon } from './NavbarIcons'
import { NAV_SWITCH_ITEMS } from './types'
import type { NavAuthAction, NavSectionId } from './types'

const NavbarMobileDrawer = lazy(loadNavbarMobileDrawer)

export interface NavbarNavMenuProps {
  drawerId: string
  mobileOpen: boolean
  hasOpenedDrawer: boolean
  activeSection: NavSectionId
  activeAuthAction: NavAuthAction
  isAuthenticated?: boolean
  onMobileClose: () => void
  onDrawerExited: () => void
  onNavLinkClick: (event: MouseEvent<HTMLAnchorElement>) => void
  onAuthClick: (event: MouseEvent<HTMLAnchorElement>) => void
}

const NAV_START_ICONS: Readonly<Record<NavSectionId, ReactElement>> = {
  home: <NavIcon name="home" />,
  courses: <NavIcon name="courses" />,
  practices: <NavIcon name="practices" />,
  development: <NavIcon name="development" />,
  resources: <NavIcon name="resources" />,
}

const DESKTOP_NAV_SX: SxProps<Theme> = {
  display: { xs: 'none', lg: 'flex' },
  alignItems: 'center',
}

const DESKTOP_LINK_SX: SxProps<Theme> = {
  position: 'relative',
  px: { lg: 1.35, xl: 1.75 },
  py: 0.75,
  minHeight: 38,
  whiteSpace: 'nowrap',
  color: 'text.secondary',
  '&:hover': {
    color: 'text.primary',
  },
  '&[aria-current="page"]': {
    fontWeight: 700,
  },
}

/**
 * Material UI responsive primary navigation:
 * - Desktop (lg+): semantic <nav aria-label="Primary"> with 5 MUI Button links in natural Tab order.
 * - Compact (< lg): lazy-loaded slide-over MUI Drawer mounted only once opened.
 */
export const NavbarNavMenu = memo(function NavbarNavMenu({
  drawerId,
  mobileOpen,
  hasOpenedDrawer,
  activeSection,
  activeAuthAction,
  isAuthenticated = false,
  onMobileClose,
  onDrawerExited,
  onNavLinkClick,
  onAuthClick,
}: NavbarNavMenuProps) {
  return (
    <>
      <Box component="nav" aria-label="Primary" sx={DESKTOP_NAV_SX}>
        <Stack direction="row" spacing={0.5} useFlexGap>
          {NAV_SWITCH_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <Button
                key={item.id}
                component="a"
                href={item.href}
                data-section={item.id}
                onClick={onNavLinkClick}
                aria-current={isActive ? 'page' : undefined}
                startIcon={NAV_START_ICONS[item.id]}
                className="edunexus-mui-nav-link"
                sx={DESKTOP_LINK_SX}
              >
                {item.label}
              </Button>
            )
          })}
        </Stack>
      </Box>

      {hasOpenedDrawer ? (
        <Suspense fallback={null}>
          <NavbarMobileDrawer
            drawerId={drawerId}
            mobileOpen={mobileOpen}
            activeSection={activeSection}
            activeAuthAction={activeAuthAction}
            isAuthenticated={isAuthenticated}
            onMobileClose={onMobileClose}
            onDrawerExited={onDrawerExited}
            onNavLinkClick={onNavLinkClick}
            onAuthClick={onAuthClick}
          />
        </Suspense>
      ) : null}
    </>
  )
})
