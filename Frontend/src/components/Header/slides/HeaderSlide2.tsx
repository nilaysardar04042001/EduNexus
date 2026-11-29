import { memo } from 'react'
import type { MouseEventHandler } from 'react'
import { SLIDE_2_DEFAULT_DATA } from './defaultSlidesData'
import { HeaderSlideContent } from './HeaderSlideContent'
import type { HeaderSlideProps } from './types'

export interface HeaderSlide2Props extends HeaderSlideProps {
  exploreCoursesHref?: string
  startLearningHref?: string
  onExploreCourses?: MouseEventHandler<HTMLAnchorElement>
  onStartLearning?: MouseEventHandler<HTMLAnchorElement>
}

/** Slide 2 — Explore Courses & Learning (hydrated from DB or instant default fallback). */
export const HeaderSlide2 = memo(function HeaderSlide2({
  data = SLIDE_2_DEFAULT_DATA,
  index,
  total,
  isActive,
  ariaLabel,
  className,
  children,
  exploreCoursesHref,
  startLearningHref,
  onExploreCourses,
  onStartLearning,
}: HeaderSlide2Props) {
  return (
    <HeaderSlideContent
      data={data}
      index={index}
      total={total}
      isActive={isActive}
      ariaLabel={ariaLabel}
      className={className}
      primaryCtaHref={exploreCoursesHref}
      secondaryCtaHref={startLearningHref}
      onPrimaryCtaClick={onExploreCourses}
      onSecondaryCtaClick={onStartLearning}
    >
      {children}
    </HeaderSlideContent>
  )
})

export default HeaderSlide2
