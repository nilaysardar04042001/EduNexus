import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import type { SxProps, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { memo, useMemo } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { NavbarAuthSwitch } from './NavbarAuthSwitch'
import { CloseMenuIcon, NavIcon } from './NavbarIcons'
import { NAV_SWITCH_ITEMS } from './types'
import type { NavAuthAction, NavSectionId } from './types'

export interface NavbarNavMenuProps {
  drawerId: string
  mobileOpen: boolean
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

const DRAWER_PAPER_SLOT = {
  sx: {
    width: 'min(82dvw, 19rem)',
    backgroundImage: 'none',
  },
} as const

const DRAWER_MODAL_PROPS = {
  disableRestoreFocus: true,
} as const

const DRAWER_HEADER_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  px: 2,
  py: 1.5,
}

const DRAWER_TITLE_SX: SxProps<Theme> = {
  fontFamily: 'var(--edunexus-font-brand, "Outfit", system-ui, sans-serif)',
  fontWeight: 700,
  fontSize: '1.05rem',
}

const DRAWER_LIST_SX: SxProps<Theme> = {
  px: 1.25,
  py: 1,
}

const DRAWER_ITEM_BTN_SX: SxProps<Theme> = {
  borderRadius: 2,
  mb: 0.5,
  '&.Mui-selected': {
    color: 'primary.main',
    fontWeight: 700,
  },
}

const DRAWER_ICON_SX: SxProps<Theme> = {
  minWidth: 36,
  color: 'inherit',
}

const DRAWER_FOOTER_SX: SxProps<Theme> = {
  p: 2,
  mt: 'auto',
}

/**
 * Material UI responsive primary navigation:
 * - Desktop (lg+): semantic <nav aria-label="Primary"> with 5 MUI Button links in natural Tab order.
 * - Compact (< lg): slide-over MUI Drawer with List links & Login/Register actions.
 */
export const NavbarNavMenu = memo(function NavbarNavMenu({
  drawerId,
  mobileOpen,
  activeSection,
  activeAuthAction,
  isAuthenticated = false,
  onMobileClose,
  onDrawerExited,
  onNavLinkClick,
  onAuthClick,
}: NavbarNavMenuProps) {
  const drawerSlotProps = useMemo(
    () => ({
      paper: DRAWER_PAPER_SLOT,
      transition: {
        onExited: onDrawerExited,
      },
    }),
    [onDrawerExited],
  )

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

      <Drawer
        id={drawerId}
        anchor="right"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={DRAWER_MODAL_PROPS}
        slotProps={drawerSlotProps}
      >
        <Box sx={DRAWER_HEADER_SX}>
          <Typography component="span" sx={DRAWER_TITLE_SX}>
            EduNexus Menu
          </Typography>
          <IconButton
            type="button"
            onClick={onMobileClose}
            aria-label="Close navigation menu"
            size="small"
          >
            <CloseMenuIcon />
          </IconButton>
        </Box>
        <Divider />

        <Box component="nav" aria-label="Mobile primary">
          <List sx={DRAWER_LIST_SX}>
            {NAV_SWITCH_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <ListItem key={item.id} disablePadding>
                  <ListItemButton
                    component="a"
                    href={item.href}
                    data-section={item.id}
                    selected={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onNavLinkClick}
                    sx={DRAWER_ITEM_BTN_SX}
                  >
                    <ListItemIcon sx={DRAWER_ICON_SX}>{NAV_START_ICONS[item.id]}</ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              )
            })}
          </List>
        </Box>

        {isAuthenticated ? null : (
          <>
            <Divider />
            <Box sx={DRAWER_FOOTER_SX}>
              <NavbarAuthSwitch
                activeAction={activeAuthAction}
                onAuthClick={onAuthClick}
                fullWidth
              />
            </Box>
          </>
        )}
      </Drawer>
    </>
  )
})
