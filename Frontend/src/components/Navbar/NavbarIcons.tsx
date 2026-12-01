import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import DarkModeRounded from '@mui/icons-material/DarkModeRounded'
import HomeRounded from '@mui/icons-material/HomeRounded'
import LightModeRounded from '@mui/icons-material/LightModeRounded'
import LoginRounded from '@mui/icons-material/LoginRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import MenuRounded from '@mui/icons-material/MenuRounded'
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded'
import NotificationsRounded from '@mui/icons-material/NotificationsRounded'
import ParkRounded from '@mui/icons-material/ParkRounded'
import PersonAddRounded from '@mui/icons-material/PersonAddRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import WaterRounded from '@mui/icons-material/WaterRounded'
import WbTwilightRounded from '@mui/icons-material/WbTwilightRounded'
import type { EduNexusThemeId } from '../../utils/theme'
import type { NavSectionId } from './types'

export type NavIconName = NavSectionId

export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  switch (name) {
    case 'home':
      return <HomeRounded fontSize="small" aria-hidden="true" className={className} />
    case 'courses':
      return <MenuBookRounded fontSize="small" aria-hidden="true" className={className} />
    case 'practices':
      return <CodeRounded fontSize="small" aria-hidden="true" className={className} />
    case 'development':
      return <TerminalRounded fontSize="small" aria-hidden="true" className={className} />
    case 'resources':
      return <AutoStoriesRounded fontSize="small" aria-hidden="true" className={className} />
  }
}

export function ThemeModeIcon({
  themeId,
  className,
}: {
  themeId: EduNexusThemeId
  className?: string
}) {
  switch (themeId) {
    case 'light':
      return <LightModeRounded fontSize="small" aria-hidden="true" className={className} />
    case 'dark':
      return <DarkModeRounded fontSize="small" aria-hidden="true" className={className} />
    case 'ocean':
      return <WaterRounded fontSize="small" aria-hidden="true" className={className} />
    case 'forest':
      return <ParkRounded fontSize="small" aria-hidden="true" className={className} />
    case 'sunset':
      return <WbTwilightRounded fontSize="small" aria-hidden="true" className={className} />
  }
}

export function NotificationBellIcon({
  active = false,
  className,
}: {
  active?: boolean
  className?: string
}) {
  return active ? (
    <NotificationsRounded fontSize="small" aria-hidden="true" className={className} />
  ) : (
    <NotificationsNoneRounded fontSize="small" aria-hidden="true" className={className} />
  )
}

export function MenuBarsIcon({ className }: { className?: string }) {
  return <MenuRounded aria-hidden="true" className={className} />
}

export function CloseMenuIcon({ className }: { className?: string }) {
  return <CloseRounded aria-hidden="true" className={className} />
}

export function RegisterIcon({ className }: { className?: string }) {
  return <PersonAddRounded fontSize="small" aria-hidden="true" className={className} />
}

export function LoginIcon({ className }: { className?: string }) {
  return <LoginRounded fontSize="small" aria-hidden="true" className={className} />
}

export function SunIcon({ className }: { className?: string }) {
  return <LightModeRounded fontSize="small" aria-hidden="true" className={className} />
}

export function MoonIcon({ className }: { className?: string }) {
  return <DarkModeRounded fontSize="small" aria-hidden="true" className={className} />
}
