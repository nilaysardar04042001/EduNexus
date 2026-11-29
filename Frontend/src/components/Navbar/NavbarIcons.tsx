import { faBars } from '@fortawesome/free-solid-svg-icons/faBars'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons/faCircleInfo'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faCubes } from '@fortawesome/free-solid-svg-icons/faCubes'
import { faHouse } from '@fortawesome/free-solid-svg-icons/faHouse'
import { faMoon } from '@fortawesome/free-solid-svg-icons/faMoon'
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons/faRightToBracket'
import { faSun } from '@fortawesome/free-solid-svg-icons/faSun'
import { faUserPlus } from '@fortawesome/free-solid-svg-icons/faUserPlus'
import { SvgIcon } from '../common'
import type { FaIconDefinition } from '../common'
import type { NavSectionId } from './types'

export type NavIconName = NavSectionId

const NAV_ICON_MAP: Record<NavIconName, FaIconDefinition> = {
  home: faHouse,
  courses: faBookOpen,
  practice: faCode,
  projects: faCubes,
  about: faCircleInfo,
}

export function NavIcon({
  name,
  className = 'edunexus-nav-icon',
}: {
  name: NavIconName
  className?: string
}) {
  return <SvgIcon icon={NAV_ICON_MAP[name]} className={`svg-inline--fa ${className}`} />
}

export function MenuBarsIcon({ className = 'edunexus-menu-icon' }: { className?: string }) {
  return <SvgIcon icon={faBars} className={`svg-inline--fa ${className}`} />
}

export function RegisterIcon({ className = 'edunexus-auth-icon' }: { className?: string }) {
  return <SvgIcon icon={faUserPlus} className={`svg-inline--fa ${className}`} />
}

export function LoginIcon({ className = 'edunexus-auth-icon' }: { className?: string }) {
  return <SvgIcon icon={faRightToBracket} className={`svg-inline--fa ${className}`} />
}

export function SunIcon({ className = 'edunexus-theme-icon' }: { className?: string }) {
  return <SvgIcon icon={faSun} className={`svg-inline--fa ${className}`} />
}

export function MoonIcon({ className = 'edunexus-theme-icon' }: { className?: string }) {
  return <SvgIcon icon={faMoon} className={`svg-inline--fa ${className}`} />
}
