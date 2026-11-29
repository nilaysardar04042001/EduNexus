import { memo } from 'react'
import type { MouseEventHandler } from 'react'
import { SLIDE_5_DEFAULT_DATA } from './defaultSlidesData'
import { HeaderSlideContent } from './HeaderSlideContent'
import type { HeaderSlideProps } from './types'

export interface HeaderSlide5Props extends HeaderSlideProps {
  viewProgressHref?: string
  startLearningHref?: string
  onViewProgress?: MouseEventHandler<HTMLAnchorElement>
  onStartLearning?: MouseEventHandler<HTMLAnchorElement>
}

/** Slide 5 — Analyze & Track (hydrated from DB or instant default fallback). */
export const HeaderSlide5 = memo(function HeaderSlide5({
  data = SLIDE_5_DEFAULT_DATA,
  index,
  total,
  isActive,
  ariaLabel,
  className,
  children,
  viewProgressHref,
  startLearningHref,
  onViewProgress,
  onStartLearning,
}: HeaderSlide5Props) {
  return (
    <HeaderSlideContent
      data={data}
      index={index}
      total={total}
      isActive={isActive}
      ariaLabel={ariaLabel}
      className={className}
      primaryCtaHref={viewProgressHref}
      secondaryCtaHref={startLearningHref}
      onPrimaryCtaClick={onViewProgress}
      onSecondaryCtaClick={onStartLearning}
    >
      {children}
    </HeaderSlideContent>
  )
})

export default HeaderSlide5
