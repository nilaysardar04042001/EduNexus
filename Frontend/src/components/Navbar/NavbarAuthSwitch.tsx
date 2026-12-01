import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import type { SxProps, Theme } from '@mui/material/styles'
import { memo } from 'react'
import type { MouseEvent } from 'react'
import { LoginIcon, RegisterIcon } from './NavbarIcons'
import type { NavAuthAction } from './types'

export interface NavbarAuthSwitchProps {
  activeAction: NavAuthAction
  onAuthClick: (event: MouseEvent<HTMLAnchorElement>) => void
  fullWidth?: boolean
}

const LOGIN_START_ICON = <LoginIcon />
const REGISTER_START_ICON = <RegisterIcon />

const AUTH_BUTTON_SX: SxProps<Theme> = {
  px: { xs: 1.6, lg: 1.85 },
  py: 0.6,
  minHeight: 36,
  whiteSpace: 'nowrap',
  fontWeight: 600,
}

/**
 * Material UI Login & Registration button pair styled with distinct theme-colored
 * tonal (Login) and multi-stop gradient (Register) button surfaces per active theme.
 */
export const NavbarAuthSwitch = memo(function NavbarAuthSwitch({
  activeAction,
  onAuthClick,
  fullWidth = false,
}: NavbarAuthSwitchProps) {
  return (
    <Stack direction={fullWidth ? 'column' : 'row'} spacing={1} useFlexGap>
      <Button
        component="a"
        href="#login"
        size="small"
        fullWidth={fullWidth}
        startIcon={LOGIN_START_ICON}
        data-auth-action="login"
        aria-current={activeAction === 'login' ? 'true' : undefined}
        onClick={onAuthClick}
        className="edunexus-mui-btn-login"
        sx={AUTH_BUTTON_SX}
      >
        Login
      </Button>
      <Button
        component="a"
        href="#register"
        size="small"
        fullWidth={fullWidth}
        startIcon={REGISTER_START_ICON}
        data-auth-action="register"
        aria-current={activeAction === 'register' ? 'true' : undefined}
        onClick={onAuthClick}
        className="edunexus-mui-btn-register"
        sx={AUTH_BUTTON_SX}
      >
        Register
      </Button>
    </Stack>
  )
})
