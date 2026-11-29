import { memo } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/common'
import { HeaderCards } from './HeaderCards'
import type { HeaderCardSection } from './headerCardsData'
import { HeaderImage } from './HeaderImage'
import type { HeaderSlideItem } from './slides'

export interface HeaderProps {
  /** Optional custom logical sections rendered in HeaderCards below the banner */
  sections?: readonly HeaderCardSection[]
  /** Content for the left card */
  left?: ReactNode
  /** Content for the middle card */
  middle?: ReactNode
  /** Alias for middle card content */
  center?: ReactNode
  /** Content for the right card */
  right?: ReactNode
  /** Optional full-width content replacing the default platform sections grid */
  children?: ReactNode
  /** Optional custom overlay slides for the header banner slider */
  slides?: readonly HeaderSlideItem[]
  /** Pause slider auto-advance externally (e.g. while SplashScreen is visible) */
  paused?: boolean
  /** Whether to render the Cloudinary header-image banner section (default: true) */
  showBanner?: boolean
  /** Optional extra classes on the outer header container */
  className?: string
}

export const Header = memo(function Header({
  sections,
  left,
  middle,
  center,
  right,
  children,
  slides,
  paused = false,
  showBanner = true,
  className = '',
}: HeaderProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-[calc(100dvh-var(--edunexus-navbar-height,3.375rem))] w-full flex-col border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
        className,
      )}
    >
      {showBanner && <HeaderImage slides={slides} paused={paused} />}

      {children === undefined ? (
        <HeaderCards
          sections={sections}
          left={left}
          middle={middle ?? center}
          right={right}
          paused={paused}
        />
      ) : (
        <div className="flex w-full flex-1 flex-col px-2 py-3 sm:px-2.5 sm:py-3.5 lg:px-3.5 lg:py-4">
          {children}
        </div>
      )}
    </div>
  )
})

export default Header
