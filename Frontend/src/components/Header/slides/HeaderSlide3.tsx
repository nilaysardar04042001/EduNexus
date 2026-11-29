import { memo } from 'react'
import type { MouseEventHandler } from 'react'
import { SLIDE_3_DEFAULT_DATA } from './defaultSlidesData'
import { HeaderSlideContent } from './HeaderSlideContent'
import type { HeaderSlideProps } from './types'

export interface HeaderSlide3Props extends HeaderSlideProps {
  startPracticingHref?: string
  takeQuizHref?: string
  onStartPracticing?: MouseEventHandler<HTMLAnchorElement>
  onTakeQuiz?: MouseEventHandler<HTMLAnchorElement>
}

/** Slide 3 — Practice & Improve (hydrated from DB or instant default fallback). */
export const HeaderSlide3 = memo(function HeaderSlide3({
  data = SLIDE_3_DEFAULT_DATA,
  index,
  total,
  isActive,
  ariaLabel,
  className,
  children,
  startPracticingHref,
  takeQuizHref,
  onStartPracticing,
  onTakeQuiz,
}: HeaderSlide3Props) {
  return (
    <HeaderSlideContent
      data={data}
      index={index}
      total={total}
      isActive={isActive}
      ariaLabel={ariaLabel}
      className={className}
      primaryCtaHref={startPracticingHref}
      secondaryCtaHref={takeQuizHref}
      onPrimaryCtaClick={onStartPracticing}
      onSecondaryCtaClick={onTakeQuiz}
    >
      {children}
    </HeaderSlideContent>
  )
})

export default HeaderSlide3
