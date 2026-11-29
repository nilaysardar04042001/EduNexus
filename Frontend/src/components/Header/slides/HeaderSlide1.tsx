import { memo } from 'react'
import type { MouseEventHandler } from 'react'
import { SLIDE_1_DEFAULT_DATA } from './defaultSlidesData'
import { HeaderSlideContent } from './HeaderSlideContent'
import type { HeaderSlideProps } from './types'

export interface HeaderSlide1Props extends HeaderSlideProps {
  imageSrc?: string
  imageSrcSet?: string
  imageSizes?: string
  imageAlt?: string
  startLearningHref?: string
  exploreCoursesHref?: string
  onStartLearning?: MouseEventHandler<HTMLAnchorElement>
  onExploreCourses?: MouseEventHandler<HTMLAnchorElement>
}

/** Slide 1 — Welcome to EduNexus (hydrated from DB or instant default fallback). */
export const HeaderSlide1 = memo(function HeaderSlide1({
  data = SLIDE_1_DEFAULT_DATA,
  index,
  total,
  isActive,
  ariaLabel,
  className,
  children,
  imageSrc,
  imageSrcSet,
  imageSizes,
  imageAlt,
  startLearningHref,
  exploreCoursesHref,
  onStartLearning,
  onExploreCourses,
}: HeaderSlide1Props) {
  return (
    <HeaderSlideContent
      data={data}
      index={index}
      total={total}
      isActive={isActive}
      isPrimaryHero
      ariaLabel={ariaLabel}
      className={className}
      primaryCtaHref={startLearningHref}
      secondaryCtaHref={exploreCoursesHref}
      onPrimaryCtaClick={onStartLearning}
      onSecondaryCtaClick={onExploreCourses}
      imageSrcOverride={imageSrc}
      imageSrcSetOverride={imageSrcSet}
      imageSizesOverride={imageSizes}
      imageAltOverride={imageAlt}
    >
      {children}
    </HeaderSlideContent>
  )
})

export default HeaderSlide1
