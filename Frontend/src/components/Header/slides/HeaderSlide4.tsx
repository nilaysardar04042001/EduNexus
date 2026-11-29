import { memo } from 'react'
import type { MouseEventHandler } from 'react'
import { SLIDE_4_DEFAULT_DATA } from './defaultSlidesData'
import { HeaderSlideContent } from './HeaderSlideContent'
import type { HeaderSlideProps } from './types'

export interface HeaderSlide4Props extends HeaderSlideProps {
  imageSrc?: string
  imageSrcSet?: string
  imageSizes?: string
  imageAlt?: string
  startBuildingHref?: string
  exploreProjectsHref?: string
  onStartBuilding?: MouseEventHandler<HTMLAnchorElement>
  onExploreProjects?: MouseEventHandler<HTMLAnchorElement>
}

/** Slide 4 — Create & Build (hydrated from DB or instant default fallback). */
export const HeaderSlide4 = memo(function HeaderSlide4({
  data = SLIDE_4_DEFAULT_DATA,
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
  startBuildingHref,
  exploreProjectsHref,
  onStartBuilding,
  onExploreProjects,
}: HeaderSlide4Props) {
  return (
    <HeaderSlideContent
      data={data}
      index={index}
      total={total}
      isActive={isActive}
      ariaLabel={ariaLabel}
      className={className}
      primaryCtaHref={startBuildingHref}
      secondaryCtaHref={exploreProjectsHref}
      onPrimaryCtaClick={onStartBuilding}
      onSecondaryCtaClick={onExploreProjects}
      imageSrcOverride={imageSrc}
      imageSrcSetOverride={imageSrcSet}
      imageSizesOverride={imageSizes}
      imageAltOverride={imageAlt}
    >
      {children}
    </HeaderSlideContent>
  )
})

export default HeaderSlide4
