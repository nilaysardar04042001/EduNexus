import { memo } from 'react'
import {
  EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL,
  EDUNEXUS_HOME_HEADER_BG_SRCSET,
} from '../../../utils/cloudinary'
import { HeaderHeroBanner } from './HeaderHeroBanner'
import { HeaderHexParticles } from './HeaderHexParticles'
import './Header.css'

/**
 * Full-viewport Home Page Header divided into 4 responsive CSS Grid quadrants:
 * - Part 1 (`top-left`): Intro / headline slot
 * - Part 2 (`top-right`): Modern Hero Banner (`EduNexus_-_HeroBanner_zetlae.png`)
 * - Part 3 (`bottom-left`): Primary actions / quick metrics slot
 * - Part 4 (`bottom-right`): Highlights / interactive preview slot
 */
export const Header = memo(function HomeHeader() {
  return (
    <header id="home-header" className="edunexus-home-header">
      <div className="edunexus-home-header-media" aria-hidden="true">
        <img
          src={EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL}
          srcSet={EDUNEXUS_HOME_HEADER_BG_SRCSET}
          sizes="100vw"
          alt=""
          decoding="async"
          fetchPriority="high"
          crossOrigin="anonymous"
          className="edunexus-home-header-bg-img"
        />
        <div className="edunexus-home-header-mix" />
        <HeaderHexParticles />
      </div>

      <div className="edunexus-home-header-content">
        <div className="edunexus-home-header-grid">
          <div className="edunexus-header-part edunexus-header-part-tl" data-header-part="top-left" />
          <div className="edunexus-header-part edunexus-header-part-tr" data-header-part="top-right">
            <HeaderHeroBanner />
          </div>
          <div
            className="edunexus-header-part edunexus-header-part-bl"
            data-header-part="bottom-left"
          />
          <div
            className="edunexus-header-part edunexus-header-part-br"
            data-header-part="bottom-right"
          />
        </div>
      </div>
    </header>
  )
})

export default Header
