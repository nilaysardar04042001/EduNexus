import { memo } from 'react'
import {
  EDUNEXUS_HEADER_BANNER_MOBILE_DEFAULT_URL,
  EDUNEXUS_HEADER_BANNER_MOBILE_HEIGHT,
  EDUNEXUS_HEADER_BANNER_MOBILE_SIZES,
  EDUNEXUS_HEADER_BANNER_MOBILE_SRCSET,
  EDUNEXUS_HEADER_BANNER_MOBILE_WIDTH,
  EDUNEXUS_HEADER_BANNER_TABLET_HEIGHT,
  EDUNEXUS_HEADER_BANNER_TABLET_SIZES,
  EDUNEXUS_HEADER_BANNER_TABLET_SRCSET,
  EDUNEXUS_HEADER_BANNER_TABLET_WIDTH,
} from '../../utils/cloudinary'
import { HeaderImageSlider } from './HeaderImageSlider'
import type { HeaderSlideItem } from './slides'

export interface HeaderImageProps {
  /** Optional custom accessible description for the banner image */
  alt?: string
  /** Optional custom overlay slides; defaults to the 5 modular HeaderSlide1-HeaderSlide5 components */
  slides?: readonly HeaderSlideItem[]
  /** Pause slider auto-advance externally (e.g. while SplashScreen is covering the viewport) */
  paused?: boolean
  /** Optional extra classes on the outer header-image section */
  className?: string
}

/**
 * Responsive full-bleed EduNexus header-image banner served from Cloudinary CDN (`Header` folder),
 * centering the full 3:1 banner cleanly without edge-cropping across Mobile, Tablet, Laptop,
 * Desktop, and Ultrawide screens behind the 5-slide transparent overlay.
 */
export const HeaderImage = memo(function HeaderImage({
  alt = 'EduNexus — Learn, Practice, Create, Excel',
  slides,
  paused = false,
  className = '',
}: HeaderImageProps) {
  return (
    <div
      data-header-section="header-image"
      className={`w-full px-2 pt-1.5 sm:px-2.5 sm:pt-2 lg:px-3.5 lg:pt-2.5 ${className}`.trim()}
    >
      <div className="relative grid min-h-44 w-full grid-cols-1 overflow-hidden rounded-2xl border border-sky-400/30 bg-[radial-gradient(ellipse_at_center,#0b1c54_0%,#050b2b_72%,#03071e_100%)] shadow-[0_12px_32px_-14px_rgba(14,165,233,0.34)] ring-1 ring-inset ring-white/15 contain-[layout_style_paint] sm:min-h-48 sm:rounded-3xl md:min-h-52 lg:min-h-54 xl:min-h-58 2xl:min-h-60 dark:border-cyan-400/25 dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.78)]">
        <picture className="pointer-events-none absolute inset-0 block h-full w-full">
          <source
            media="(min-width: 1920px)"
            srcSet={EDUNEXUS_HEADER_BANNER_TABLET_SRCSET}
            sizes={EDUNEXUS_HEADER_BANNER_TABLET_SIZES}
            width={EDUNEXUS_HEADER_BANNER_TABLET_WIDTH}
            height={EDUNEXUS_HEADER_BANNER_TABLET_HEIGHT}
          />
          <img
            src={EDUNEXUS_HEADER_BANNER_MOBILE_DEFAULT_URL}
            srcSet={EDUNEXUS_HEADER_BANNER_MOBILE_SRCSET}
            sizes={EDUNEXUS_HEADER_BANNER_MOBILE_SIZES}
            alt={alt}
            width={EDUNEXUS_HEADER_BANNER_MOBILE_WIDTH}
            height={EDUNEXUS_HEADER_BANNER_MOBILE_HEIGHT}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            crossOrigin="anonymous"
            className="block h-full w-full object-contain object-center select-none md:object-cover md:object-center"
          />
        </picture>

        <HeaderImageSlider slides={slides} paused={paused} />
      </div>
    </div>
  )
})

export default HeaderImage
