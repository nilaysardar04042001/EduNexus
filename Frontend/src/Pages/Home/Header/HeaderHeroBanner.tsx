import { memo } from 'react'
import {
  EDUNEXUS_HERO_BANNER_DEFAULT_URL,
  EDUNEXUS_HERO_BANNER_SIZES,
  EDUNEXUS_HERO_BANNER_SRCSET,
} from '../../../utils/cloudinary'

/**
 * Modern Top-Right Hero Banner showcasing the EduNexus hero emblem inside a
 * container-query-scaled frosted oklab glass frame with responsive Cloudinary delivery.
 */
export const HeaderHeroBanner = memo(function HeaderHeroBanner() {
  return (
    <figure className="edunexus-hero-banner-stage">
      <div className="edunexus-hero-banner-aura" aria-hidden="true" />
      <div className="edunexus-hero-banner-frame">
        <img
          src={EDUNEXUS_HERO_BANNER_DEFAULT_URL}
          srcSet={EDUNEXUS_HERO_BANNER_SRCSET}
          sizes={EDUNEXUS_HERO_BANNER_SIZES}
          alt="EduNexus Hero Banner"
          width={640}
          height={640}
          decoding="async"
          crossOrigin="anonymous"
          className="edunexus-hero-banner-img"
        />
      </div>
    </figure>
  )
})

export default HeaderHeroBanner
