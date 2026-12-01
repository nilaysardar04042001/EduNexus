import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import type { SxProps, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { memo, useMemo } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { NavbarAuthSwitch } from './NavbarAuthSwitch'
import { CloseMenuIcon, NavIcon } from './NavbarIcons'
import { NAV_SWITCH_ITEMS } from './types'
import type { NavAuthAction, NavSectionId } from './types'

export interface NavbarMobileDrawerProps {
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

const DRAWER_NAV_ICONS: Readonly<Record<NavSectionId, ReactElement>> = {
  home: <NavIcon name="home" />,
  courses: <NavIcon name="courses" />,
  practices: <NavIcon name="practices" />,
  development: <NavIcon name="development" />,
  resources: <NavIcon name="resources" />,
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
 * Lazy-loaded compact (< lg) Material UI slide-over navigation Drawer.
 * Split from NavbarNavMenu so desktop visitors never download Drawer/Modal/List JS on first paint.
 */
export const NavbarMobileDrawer = memo(function NavbarMobileDrawer({
  drawerId,
  mobileOpen,
  activeSection,
  activeAuthAction,
  isAuthenticated = false,
  onMobileClose,
  onDrawerExited,
  onNavLinkClick,
  onAuthClick,
}: NavbarMobileDrawerProps) {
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
                  <ListItemIcon sx={DRAWER_ICON_SX}>{DRAWER_NAV_ICONS[item.id]}</ListItemIcon>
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
  )
})

export default NavbarMobileDrawer
