import type { EduNexusThemeId } from '../../utils/theme'

export type NavSectionId = 'home' | 'courses' | 'practices' | 'development' | 'resources'
export type NavAuthAction = 'login' | 'register'

export interface NavSwitchItem {
  id: NavSectionId
  label: string
  href: string
}

export interface NavNotificationItem {
  readonly id: string
  readonly title: string
  readonly body: string
  readonly timeLabel: string
  readonly unread?: boolean
}

export interface NavbarProps {
  /** Currently active section/page identifier for aria-current="page" */
  activeSection?: NavSectionId
  /** Currently active/highlighted auth button (defaults to 'register') */
  activeAuthAction?: NavAuthAction
  /** Active EduNexus theme ID (one of 5 themes controlled by the single Theme button) */
  activeTheme?: EduNexusThemeId
  /** Whether the user is currently logged in (controls Notification center vs Login/Register state) */
  isAuthenticated?: boolean
  /** Notifications displayed in the Notification popover after login */
  notifications?: readonly NavNotificationItem[]
  /** Callback invoked when user selects a navigation link or Brand Home button */
  onNavigate?: (section: NavSectionId) => void
  /** Callback invoked when user clicks Login or Registration */
  onAuthAction?: (action: NavAuthAction) => void
  /** Callback invoked when user clicks the single 5-theme cycle button */
  onCycleTheme?: () => void
  /** Pause ambient animations while SplashScreen covers the viewport */
  paused?: boolean
  /** Optional extra classes on the outer AppBar */
  className?: string
}

export const NAV_SWITCH_ITEMS: readonly NavSwitchItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'courses', label: 'Courses', href: '#courses' },
  { id: 'practices', label: 'Practices', href: '#practices' },
  { id: 'development', label: 'Development', href: '#development' },
  { id: 'resources', label: 'Resources', href: '#resources' },
] as const

export function isNavSectionId(value: string | undefined): value is NavSectionId {
  return (
    value === 'home' ||
    value === 'courses' ||
    value === 'practices' ||
    value === 'development' ||
    value === 'resources'
  )
}

export function isNavAuthAction(value: string | undefined): value is NavAuthAction {
  return value === 'login' || value === 'register'
}
